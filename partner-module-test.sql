-- Проверка установленного модуля: все фиктивные данные откатываются.
-- Запускать через SQL Editor с правами postgres. Не удалять BEGIN/ROLLBACK.
begin;
set local lock_timeout='3s';
set local statement_timeout='30s';

-- Фиктивные UUID и email; реальных пользователей не читаем и не меняем.
insert into auth.users(id,email,aud,role) values
 ('a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea1','partner-check-admin-7ab@example.invalid','authenticated','authenticated'),
 ('a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea2','partner-check-one-7ab@example.invalid','authenticated','authenticated'),
 ('a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea3','partner-check-two-7ab@example.invalid','authenticated','authenticated');
insert into public.salons(id,name,is_active,created_at) values
 ('refcheck7ab_new1','Тест партнёра 1',true,now()),
 ('refcheck7ab_new2','Тест партнёра 2',true,now()),
 ('refcheck7ab_old','Тест старого салона',true,now()-interval '1 day');
insert into public.salon_admins(email,salon_id,is_superadmin) values
 ('partner-check-admin-7ab@example.invalid','refcheck7ab_new1',true);

set local role authenticated;
select set_config('request.jwt.claims','{"sub":"a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea1","email":"partner-check-admin-7ab@example.invalid","role":"authenticated"}',true);
select set_config('request.jwt.claim.sub','a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea1',true);
do $test$
begin
  if not public.is_superadmin() or auth.uid() <> 'a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea1'::uuid then raise exception 'admin authentication failed'; end if;
end $test$;
insert into public.partner_accounts(user_id,display_name) values
 ('a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea2','Фиктивный партнёр 1'),
 ('a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea3','Фиктивный партнёр 2');
insert into public.partner_referrals(partner_id,salon_id,plan) values
 ('a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea2','refcheck7ab_new1','salon'),
 ('a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea3','refcheck7ab_new2','master');

do $test$
declare rejected boolean;
begin
  if (select reward_rub from public.partner_referrals where salon_id='refcheck7ab_new1') <> 600 or
    (select reward_rub from public.partner_referrals where salon_id='refcheck7ab_new2') <> 300 then raise exception 'reward mismatch'; end if;
  rejected:=false;
  begin
    insert into public.partner_referrals(partner_id,salon_id,plan) values ('a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea3','refcheck7ab_new1','salon');
  exception when unique_violation then rejected:=true;
  end;
  if not rejected then raise exception 'duplicate salon accepted'; end if;
  rejected:=false;
  begin
    insert into public.partner_referrals(partner_id,salon_id,plan) values ('a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea2','refcheck7ab_old','salon');
  exception when raise_exception then rejected:=true;
  end;
  if not rejected then raise exception 'old salon accepted'; end if;
  rejected:=false;
  begin
    update public.partner_referrals set status='paid',payout_ref='fake-skip-7ab' where salon_id='refcheck7ab_new1';
  exception when raise_exception then rejected:=true;
  end;
  if not rejected then raise exception 'transition skip accepted'; end if;
end $test$;

update public.partner_referrals set status='earned',first_payment_ref='fake-payment-one-7ab' where salon_id='refcheck7ab_new1';
update public.partner_referrals set status='paid',payout_ref='fake-payout-one-7ab' where salon_id='refcheck7ab_new1';
do $test$
declare rejected boolean:=false;
begin
  begin
    update public.partner_referrals set status='earned',first_payment_ref='fake-payment-one-7ab' where salon_id='refcheck7ab_new2';
  exception when unique_violation then rejected:=true;
  end;
  if not rejected then raise exception 'duplicate payment reference accepted'; end if;
end $test$;
update public.partner_referrals set status='earned',first_payment_ref='fake-payment-two-7ab' where salon_id='refcheck7ab_new2';
do $test$
declare rejected boolean:=false;
begin
  begin
    update public.partner_referrals set status='paid',payout_ref='fake-payout-one-7ab' where salon_id='refcheck7ab_new2';
  exception when unique_violation then rejected:=true;
  end;
  if not rejected then raise exception 'duplicate payout reference accepted'; end if;
  if (select count(*) from public.partner_events e join public.partner_referrals r on r.id=e.referral_id where r.salon_id in ('refcheck7ab_new1','refcheck7ab_new2')) <> 5 then raise exception 'audit log mismatch'; end if;
  rejected:=false;
  begin
    delete from public.partner_events where referral_id in (select id from public.partner_referrals where salon_id='refcheck7ab_new1');
  exception when insufficient_privilege then rejected:=true;
  end;
  if not rejected then raise exception 'audit events can be deleted'; end if;
end $test$;

-- Партнёр 1: не видит чужие данные или административный журнал, не меняет свои суммы.
select set_config('request.jwt.claims','{"sub":"a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea2","email":"partner-check-one-7ab@example.invalid","role":"authenticated"}',true);
select set_config('request.jwt.claim.sub','a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea2',true);
do $test$
declare changed integer; rejected boolean:=false;
begin
  if public.is_superadmin() then raise exception 'partner granted admin role'; end if;
  if (select count(*) from public.partner_accounts) <> 1 or (select count(*) from public.partner_referrals) <> 1 then raise exception 'partner data isolation failed'; end if;
  if exists(select from public.partner_referrals where salon_id='refcheck7ab_new2') then raise exception 'partner can read other referral'; end if;
  if coalesce((select status from public.partner_referrals where salon_id='refcheck7ab_new1'),'') <> 'paid' then raise exception 'partner cannot read own payment'; end if;
  if exists(select from public.partner_events) then raise exception 'partner can read admin journal'; end if;
  update public.partner_accounts set active=false where user_id=auth.uid();
  get diagnostics changed=row_count;if changed<>0 then raise exception 'partner can change own account'; end if;
  update public.partner_referrals set status='cancelled',cancel_reason='fake' where salon_id='refcheck7ab_new1';
  get diagnostics changed=row_count;if changed<>0 then raise exception 'partner can change own payout'; end if;
  begin
    insert into public.partner_referrals(partner_id,salon_id,plan) values (auth.uid(),'refcheck7ab_old','salon');
  exception when insufficient_privilege then rejected:=true;
  end;
  if not rejected then raise exception 'partner can create referrals'; end if;
end $test$;
-- Партнёр 2: видит только своё начисление.
select set_config('request.jwt.claims','{"sub":"a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea3","email":"partner-check-two-7ab@example.invalid","role":"authenticated"}',true);
select set_config('request.jwt.claim.sub','a7fe91a0-3fa0-47a5-b44e-f0b89c3b4ea3',true);
do $test$
begin
  if (select count(*) from public.partner_accounts) <> 1 or (select count(*) from public.partner_referrals) <> 1 then raise exception 'second partner data isolation failed'; end if;
  if coalesce((select status from public.partner_referrals where salon_id='refcheck7ab_new2'),'') <> 'earned' then raise exception 'second partner cannot read own reward'; end if;
  if exists(select from public.partner_referrals where salon_id='refcheck7ab_new1') then raise exception 'second partner can read other referral'; end if;
end $test$;

reset role;
set local role anon;
select set_config('request.jwt.claims','{"role":"anon"}',true);
select set_config('request.jwt.claim.sub','',true);
do $test$
declare rejected boolean:=false;
begin
  begin
    perform count(*) from public.partner_accounts;
  exception when insufficient_privilege then rejected:=true;
  end;
  if not rejected then raise exception 'anon can read accounts'; end if;
  rejected:=false;
  begin
    perform count(*) from public.partner_referrals;
  exception when insufficient_privilege then rejected:=true;
  end;
  if not rejected then raise exception 'anon can read referrals'; end if;
end $test$;
reset role;
rollback;
select 'PASS: RLS anon/partner/admin, reward 300/600, old/duplicate salon, duplicate payment/payout, transitions, audit, rollback' as result;
