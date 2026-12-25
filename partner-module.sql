-- Мой визит: изолированный партнёрский модуль v1.
-- Применять целиком после проверки на тестовой копии. Не меняет таблицы записи.
begin;

create schema if not exists partner_private;
revoke all on schema partner_private from public, anon, authenticated;

create table public.partner_accounts (
  user_id uuid primary key references auth.users(id) on delete restrict,
  code text not null unique default upper(substr(replace(gen_random_uuid()::text, '-', ''),1,12))
    check (code ~ '^[A-F0-9]{12}$'),
  display_name text not null check (char_length(btrim(display_name)) between 1 and 100),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Идентификатор сохраняется в истории даже после удаления салона.
-- Один идентификатор салона может быть привязан только к одному партнёру.
create table public.partner_referrals (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null references public.partner_accounts(user_id) on delete restrict,
  salon_id text not null unique check (salon_id ~ '^[a-z0-9_-]{2,40}$'),
  plan text not null check (plan in ('master','salon')),
  reward_rub integer generated always as (case plan when 'master' then 300 when 'salon' then 600 end) stored,
  status text not null default 'trial' check (status in ('trial','earned','paid','cancelled')),
  trial_started_at timestamptz not null default now(),
  first_payment_at timestamptz,
  first_payment_ref text unique check (first_payment_ref is null or char_length(btrim(first_payment_ref)) between 1 and 100),
  payout_at timestamptz,
  payout_ref text unique check (payout_ref is null or char_length(btrim(payout_ref)) between 1 and 100),
  cancel_reason text check (cancel_reason is null or char_length(btrim(cancel_reason)) between 1 and 300),
  constraint referral_payment_pair check ((first_payment_at is null) = (first_payment_ref is null)),
  constraint referral_payout_pair check ((payout_at is null) = (payout_ref is null)),
  constraint referral_status_consistent check (
    (status='trial' and first_payment_ref is null and payout_ref is null and cancel_reason is null)
    or (status='earned' and first_payment_ref is not null and payout_ref is null and cancel_reason is null)
    or (status='paid' and first_payment_ref is not null and payout_ref is not null and cancel_reason is null)
    or (status='cancelled' and payout_ref is null and cancel_reason is not null)
  )
);
create index partner_referrals_partner_idx on public.partner_referrals(partner_id, trial_started_at desc);

create table public.partner_events (
  id uuid primary key default gen_random_uuid(),
  referral_id uuid not null references public.partner_referrals(id) on delete restrict,
  actor_id uuid not null,
  old_status text,
  new_status text not null,
  created_at timestamptz not null default now()
);
create index partner_events_referral_idx on public.partner_events(referral_id,created_at desc);

alter table public.partner_accounts enable row level security;
alter table public.partner_referrals enable row level security;
alter table public.partner_events enable row level security;
revoke all on public.partner_accounts, public.partner_referrals, public.partner_events from public, anon, authenticated;

grant select on public.partner_accounts,public.partner_referrals,public.partner_events to authenticated;
grant insert(user_id,display_name), update(active) on public.partner_accounts to authenticated;
grant insert(partner_id,salon_id,plan), update(status,first_payment_ref,payout_ref,cancel_reason)
  on public.partner_referrals to authenticated;

create policy partner_accounts_read on public.partner_accounts for select to authenticated
  using (user_id=(select auth.uid()) or ((select auth.uid()) is not null and (select public.is_superadmin())));
create policy partner_accounts_admin_insert on public.partner_accounts for insert to authenticated
  with check ((select auth.uid()) is not null and (select public.is_superadmin()));
create policy partner_accounts_admin_update on public.partner_accounts for update to authenticated
  using ((select auth.uid()) is not null and (select public.is_superadmin()))
  with check ((select auth.uid()) is not null and (select public.is_superadmin()));

create policy partner_referrals_read on public.partner_referrals for select to authenticated
  using (partner_id=(select auth.uid()) or ((select auth.uid()) is not null and (select public.is_superadmin())));
create policy partner_referrals_admin_insert on public.partner_referrals for insert to authenticated
  with check ((select auth.uid()) is not null and (select public.is_superadmin()));
create policy partner_referrals_admin_update on public.partner_referrals for update to authenticated
  using ((select auth.uid()) is not null and (select public.is_superadmin()))
  with check ((select auth.uid()) is not null and (select public.is_superadmin()));

create policy partner_events_admin_read on public.partner_events for select to authenticated
  using ((select auth.uid()) is not null and (select public.is_superadmin()));

-- Запрещает пропуск этапов, повторные выплаты и изменение реквизитов задним числом.
create function partner_private.validate_referral() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if (select auth.uid()) is null or not (select public.is_superadmin()) then
    raise exception 'Партнёрский учёт доступен только суперадминистратору' using errcode='42501';
  end if;
  if tg_op='INSERT' then
    if new.status <> 'trial' or not exists (
      select 1 from public.salons s cross join public.partner_accounts p
      where s.id=new.salon_id and s.is_active and p.user_id=new.partner_id and p.active
        and s.created_at >= p.created_at
    ) then
      raise exception 'Нужен новый активный салон, созданный после подключения активного партнёра';
    end if;
    return new;
  end if;
  if new.partner_id is distinct from old.partner_id or new.salon_id is distinct from old.salon_id
     or new.plan is distinct from old.plan or new.trial_started_at is distinct from old.trial_started_at then
    raise exception 'Привязку и тариф нельзя менять';
  end if;
  if old.status='trial' and new.status='earned' then
    if new.first_payment_ref is null or new.payout_ref is not null or new.cancel_reason is not null then
      raise exception 'Укажите внутренний идентификатор проверенной первой оплаты';
    end if;
    new.first_payment_ref := btrim(new.first_payment_ref);
    new.first_payment_at := now();
  elsif old.status='earned' and new.status='paid' then
    if new.payout_ref is null or new.first_payment_ref is distinct from old.first_payment_ref or new.cancel_reason is not null then
      raise exception 'Укажите внутренний идентификатор выполненной выплаты';
    end if;
    new.payout_ref := btrim(new.payout_ref);
    new.payout_at := now();
  elsif old.status in ('trial','earned') and new.status='cancelled' then
    if new.cancel_reason is null or new.first_payment_ref is distinct from old.first_payment_ref or new.payout_ref is not null then
      raise exception 'Укажите причину отмены';
    end if;
    new.cancel_reason := btrim(new.cancel_reason);
  else
    raise exception 'Недопустимый переход статуса';
  end if;
  return new;
end $$;
revoke all on function partner_private.validate_referral() from public,anon,authenticated;
create trigger partner_validate_referral before insert or update on public.partner_referrals
  for each row execute function partner_private.validate_referral();

-- Журнал создаётся триггером, не доступен на изменение через клиентский API.
create function partner_private.log_referral() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select auth.uid()) is null or not (select public.is_superadmin()) then
    raise exception 'Партнёрский учёт доступен только суперадминистратору';
  end if;
  insert into public.partner_events(referral_id,actor_id,old_status,new_status)
    values (new.id,auth.uid(),case when tg_op='INSERT' then null else old.status end,new.status);
  return new;
end $$;
revoke all on function partner_private.log_referral() from public,anon,authenticated;
create trigger partner_log_referral after insert or update on public.partner_referrals
  for each row execute function partner_private.log_referral();

commit;
