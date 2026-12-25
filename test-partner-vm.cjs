// Test JS behaviour without connecting to Supabase or starting a browser.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const script=fs.readFileSync(__dirname+'/partner.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
class Element {
  constructor(tag='div',v=''){this.tag=tag;this.textContent=v;this.children=[];this.value='';this.hidden=false;this.handlers={};this.disabled=false;}
  addEventListener(name,fn){this.handlers[name]=fn;}
  append(...els){this.children.push(...els);}
  replaceChildren(...els){this.children=els;this.value='';}
  add(el){this.children.push(el); if(el.selected)this.value=el.value;}
  remove(){}
  select(){}
  reset(){}
  querySelector(){return new Element('button')}
}
class Opt extends Element{constructor(label,v){super('option',label);this.value=v;}}
const pid='11111111-1111-4111-8111-111111111111', aid='22222222-2222-4222-8222-222222222222';
function fixture(role,search=''){
 const ids=new Map(), get=id=>{if(!ids.has(id))ids.set(id,new Element());return ids.get(id);};
 let referrals=[{id:'one',partner_id:pid,salon_id:'new',plan:'salon',status:'trial',reward_rub:600,trial_started_at:'2026-12-25T01:00Z'},{id:'two',partner_id:pid,salon_id:'other',plan:'master',status:'earned',reward_rub:300,trial_started_at:'2026-12-25T01:00Z'}];
 const accounts=[{user_id:pid,display_name:'Партнёр <script>',code:'A1B2C3D4E5F6',active:true,created_at:'2026-12-24T00:00Z'}];
 const salons=[{id:'new',name:'Новый',is_active:true,created_at:'2026-12-25T00:00Z'},{id:'other',name:'Другой',is_active:true,created_at:'2026-12-25T00:00Z'},{id:'future',name:'Новый',is_active:true,created_at:'2026-12-25T00:00Z'},{id:'old',name:'Старый',is_active:true,created_at:'2026-12-23T00:00Z'}];
 const events=[];let calls=0;
 const mock=async(url,opt)=>{
   calls++;const u=new URL(url),p=u.pathname,m=opt.method;
   let data;
   if(p==='/auth/v1/token')data={access_token:'mock',user:{id:role==='admin'?aid:pid}};
   else if(p==='/auth/v1/logout')data={};
   else if(p==='/rest/v1/rpc/is_superadmin')data=role==='admin';
   else if(p==='/rest/v1/partner_accounts')data=accounts;
   else if(p==='/rest/v1/salons')data=salons;
   else if(p==='/rest/v1/partner_events')data=events;
   else if(p==='/rest/v1/partner_referrals'&&m==='PATCH'){
     assert.equal(role,'admin');const r=referrals.find(x=>'eq.'+x.id===u.searchParams.get('id'));
     assert.equal(u.searchParams.get('status'),'eq.'+r.status);const old=r.status;Object.assign(r,JSON.parse(opt.body));events.unshift({referral_id:r.id,old_status:old,new_status:r.status,created_at:'2026-12-25T02:00Z'});data=[r];
   }else if(p==='/rest/v1/partner_referrals')data=referrals;else throw Error('Unhandled '+p);
   return {ok:true,status:200,text:async()=>JSON.stringify(data)};
 };
 const ctx=vm.createContext({document:{getElementById:get,createElement:t=>new Element(t),body:new Element('body')},location:{href:'https://example.test/partner.html'+search,search},URL,URLSearchParams,Option:Opt,fetch:mock,console,confirm:()=>true,prompt:()=> 'internal-number'});
 vm.runInContext(script,ctx);
 return {get,ctx,calls:()=>calls,eval:source=>vm.runInContext(source,ctx)};
}
(async()=>{
 const p=fixture('partner');
 await p.eval("session={user:{id:'"+pid+"'},access_token:'test'};loadPartner()");
 assert.equal(p.get('partner').hidden,false);assert.equal(p.get('admin').hidden,true);
 assert.match(p.get('greeting').textContent,/<script>/);assert.match(p.get('earned').textContent,/300/);assert.equal(p.get('trial').textContent,'1');assert.match(p.get('shareLink').value,/ref=A1B2C3D4E5F6/);
 p.eval('clearData()');assert.equal(p.get('shareLink').value,'');
 const a=fixture('admin');await a.eval("session={user:{id:'"+aid+"'},access_token:'test'};loadAdmin()");
 a.get('partnerSelect').value=pid;a.eval('updateSalons()');
 assert.deepEqual(a.get('salonSelect').children.map(x=>x.value),['','future']); // no old or duplicate salons
 await a.eval("updateReferral(referrals[0],{status:'earned',first_payment_ref:'payment-1'})");
 await a.eval("updateReferral(referrals[0],{status:'paid',payout_ref:'payout-1'})");
 assert.equal(a.eval('referrals[0].status'),'paid');assert.equal(a.get('eventRows').children.length,2);
 const r=fixture('public','?ref=A1B2C3D4E5F6');assert.equal(r.get('offer').hidden,false);assert.match(r.get('messageText').textContent,/A1B2C3D4E5F6/);assert.equal(r.calls(),0);
 const bad=fixture('public','?ref=%3Cscript%3E');assert.equal(bad.get('offer').hidden,true);assert.match(bad.get('notice').textContent,/Некорректный/);assert.equal(bad.calls(),0);
 console.log('PASS: partner totals/link, isolation of screens, clear data, admin status progression, audit rendering, old/duplicate salon exclusion, client referral page, invalid code, no public API writes.');
})().catch(e=>{console.error(e);process.exit(1)});
