const encoder=new TextEncoder();
const hex=a=>Array.from(new Uint8Array(a),b=>b.toString(16).padStart(2,'0')).join('');
const digest=async s=>hex(await crypto.subtle.digest('SHA-256',encoder.encode(s)));
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const passwordHash=async(p,salt)=>hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encoder.encode(salt),iterations:100000},await crypto.subtle.importKey('raw',encoder.encode(p),'PBKDF2',false,['deriveBits']),256));
const fixedEqual=(a,b)=>{let diff=a.length^b.length;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^(b.charCodeAt(i)||0);return diff===0};
export function ticketCode(s){s=String(s??'').trim();if(s.length>500)return '';if(/^https?:\/\//i.test(s)){try{const u=new URL(s);if(!/^\/verify\/?$/.test(u.pathname))return '';s=u.hash.slice(1)}catch{return ''}}return /^[a-f0-9]{32}$/i.test(s)?s.toLowerCase():''}
export function ticketURL(base,code){return base.replace(/\/$/,'')+'/verify/#'+code}
const guestCount=n=>/\b5\s*persons?\b/i.test(n)?5:/\b2\s*persons?\b/i.test(n)?2:1;
const today=()=>new Date(Date.now()+28800000).toISOString().slice(0,10);
const viewStatus=t=>!t?'invalid':t.payment!=='paid'?'invalid':t.redeemed_at?'redeemed':t.visit_date&&t.visit_date<today()?'expired':t.visit_date&&t.visit_date>today()?'future':'valid';
export function admissionService({r,env,local,run,first,all,obj,out,err,rate,sameOrigin,getOrder,issue}){
 const cookie=(value,age)=>'snovy_staff='+value+'; Path=/api; HttpOnly; SameSite=Strict; Max-Age='+age+(local?'':'; Secure');
 const raw=()=> (r.headers.get('Cookie')||'').match(/(?:^|;\s*)snovy_staff=([a-f0-9]{64})(?:;|$)/)?.[1];
 const session=async(required=true)=>{const v=raw();const token=v?await digest(v):'';const s=token?await first('SELECT a.id,a.name,a.username FROM admission_sessions s JOIN admission_staff a ON a.id=s.staff_id WHERE s.token=? AND s.expires>? AND a.active=1',token,Date.now()):null;if(!s&&required)throw err('Sign in to your staff account.',401);return s?{...s,token}:null};
 const get=code=>first('SELECT t.*,o.name AS holder,o.status AS payment,a.actor FROM admission_tickets t JOIN orders o ON o.id=t.order_id LEFT JOIN admission_audit a ON a.ticket_id=t.id WHERE t.code=?',code);
 const display=(t,staff)=>{const status=viewStatus(t);if(!t)return {status};const d={status,name:t.name,visit_date:t.visit_date,guests:guestCount(t.name),redeemed_at:t.redeemed_at};return staff?{...d,code:t.code,order_id:t.order_id,holder:t.holder,payment:t.payment,actor:t.actor}:d};
 const scan=async(b,staff,owner=false)=>{const code=ticketCode(b.code);let t=code?await get(code):null;if(!t||b.redeem!==true)return display(t,true);
 if(viewStatus(t)!=='valid')return display(t,true);
 try{
 if(owner)await run('INSERT INTO admission_audit(ticket_id,staff_id,actor) VALUES (?,NULL,?)',t.id,'Owner admin');
 else {
 const result=await run('INSERT INTO admission_audit(ticket_id,staff_id,actor) SELECT ?,a.id,a.name FROM admission_sessions s JOIN admission_staff a ON a.id=s.staff_id WHERE s.token=? AND s.expires>? AND a.active=1',t.id,staff.token,Date.now());
 if(!result.meta.changes)throw err('Staff access expired or revoked.',401);
 }
 }catch(e){if(e.status)throw e;const latest=await get(code);if(viewStatus(latest)!=='valid')return display(latest,true);throw e}
 t=await get(code);return {...display(t,true),confirmed:true};
 };
 const history=async(day,limit=200)=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(day))throw err('Invalid date.');return (await all("SELECT t.name,t.visit_date,t.order_id,t.redeemed_at,COALESCE(a.actor,'Previous redemption (unrecorded staff)') AS actor FROM admission_tickets t LEFT JOIN admission_audit a ON a.ticket_id=t.id WHERE date(t.redeemed_at,'+8 hours')=? ORDER BY t.redeemed_at DESC LIMIT ?",day,limit)).map(t=>({...t,guests:guestCount(t.name)}))};
 const staffRoute=async(action)=>{
 sameOrigin();
 if(action==='login'&&r.method==='POST'){
 await rate('staff-login',12);const b=await obj(r),username=String(b.username||'').trim().toLowerCase(),password=String(b.password||'');
 if(username.length>40||password.length>128)throw err('Invalid username or password.',401);
 const a=await first('SELECT * FROM admission_staff WHERE username=?',username);
 const h=await passwordHash(password,a?.salt||'invalid-account-salt');
 if(!a||!a.active||!fixedEqual(h,a.password_hash))throw err('Invalid username or password.',401);
 const value=random();await run('DELETE FROM admission_sessions WHERE expires<=?',Date.now());
 const created=await run('INSERT INTO admission_sessions(token,staff_id,expires) SELECT ?,id,? FROM admission_staff WHERE id=? AND active=1 AND password_hash=?',await digest(value),Date.now()+43200000,a.id,a.password_hash);if(!created.meta.changes)throw err('Staff account changed. Sign in again.',401);
 return out({name:a.name,username:a.username},200,{'Set-Cookie':cookie(value,43200)});
 }
 if(action==='logout'&&r.method==='POST'){const v=raw();if(v)await run('DELETE FROM admission_sessions WHERE token=?',await digest(v));return out({ok:true},200,{'Set-Cookie':cookie('',0)})}
 const s=await session();
 if(action==='me'&&r.method==='GET')return out({name:s.name,username:s.username});
 if(action==='scan'&&r.method==='POST')return out(await scan(await obj(r),s));
 if(action==='search'&&r.method==='POST'){const b=await obj(r),ref=String(b.reference||'').trim().toUpperCase();if(!/^SN-[A-Z0-9-]{5,40}$/.test(ref))throw err('Enter the complete booking reference.');
 const found=await first('SELECT id,status FROM orders WHERE id=?',ref);if(found?.status==='paid')await issue(await getOrder(ref));
 const rows=await all('SELECT t.*,o.name AS holder,o.status AS payment,a.actor FROM admission_tickets t JOIN orders o ON o.id=t.order_id LEFT JOIN admission_audit a ON a.ticket_id=t.id WHERE t.order_id=? ORDER BY t.item_row,t.unit LIMIT 800',ref);return out({tickets:rows.map(t=>display(t,true))})}
 if(action==='history'&&r.method==='GET')return out({day:today(),records:await history(today())});
 throw err('Not found.',404);
 };
 const ownerRoute=async(action)=>{
 if(action==='staff'&&r.method==='GET')return out({staff:await all('SELECT id,username,name,active,created_at FROM admission_staff ORDER BY name')});
 if(action==='staff'&&r.method==='POST'){const b=await obj(r),id=String(b.id||'');if(b.action==='create'){const username=String(b.username||'').trim().toLowerCase(),name=String(b.name||'').trim(),p=String(b.password||'');if(!/^[a-z0-9._-]{3,40}$/.test(username)||!name||name.length>100||p.length<12||p.length>128)throw err('Use a name, username (3–40 letters/numbers . _ -), and a password of 12–128 characters.');if(await first('SELECT id FROM admission_staff WHERE username=?',username))throw err('Username already exists.',409);const salt=random();await run('INSERT INTO admission_staff(id,username,name,salt,password_hash) VALUES(?,?,?,?,?)',crypto.randomUUID(),username,name,salt,await passwordHash(p,salt));}
 else {if(!await first('SELECT id FROM admission_staff WHERE id=?',id))throw err('Staff account not found.',404);if(b.action==='active'){await env.DB.batch([env.DB.prepare('UPDATE admission_staff SET active=? WHERE id=?').bind(b.active===true?1:0,id),env.DB.prepare('DELETE FROM admission_sessions WHERE staff_id=?').bind(id)]);}
 else if(b.action==='reset'){const p=String(b.password||'');if(p.length<12||p.length>128)throw err('Use a password of 12–128 characters.');const salt=random(),h=await passwordHash(p,salt);await env.DB.batch([env.DB.prepare('UPDATE admission_staff SET salt=?,password_hash=? WHERE id=?').bind(salt,h,id),env.DB.prepare('DELETE FROM admission_sessions WHERE staff_id=?').bind(id)]);}
 else if(b.action==='revoke')await run('DELETE FROM admission_sessions WHERE staff_id=?',id);else throw err('Unknown action.')}
 return out({ok:true})}
 if(action==='admission-history'&&r.method==='GET'){const day=new URL(r.url).searchParams.get('day')||today();return out({day,records:await history(day,5000)})}
 if(action==='scan'&&r.method==='POST'){const v=await scan(await obj(r),null,true);if(v.confirmed||v.status==='valid')return out({...v,redeemed:!!v.confirmed});throw err(v.status==='redeemed'?'Already redeemed: '+v.redeemed_at:v.status==='future'||v.status==='expired'?'Ticket is not valid today.':'Ticket not found or payment invalid.',409)}
 return null;
 };
 const publicVerify=async()=>{sameOrigin();await rate('verify',120);const b=await obj(r),code=ticketCode(b.code);return out(display(code?await get(code):null,false))};
 return {staffRoute,ownerRoute,publicVerify};
}
