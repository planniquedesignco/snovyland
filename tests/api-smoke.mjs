import assert from 'node:assert/strict';
const base=process.env.TEST_URL||'http://localhost:8788';
let cookie='';async function api(path,body,expect=200){let r=await fetch(base+'/api/'+path,{method:body?'POST':'GET',headers:{...(body?{'Content-Type':'application/json'}:{}),...(cookie?{Cookie:cookie}:{})},body:body?JSON.stringify(body):undefined});assert.equal(r.status,expect,await r.clone().text());if(r.headers.get('set-cookie'))cookie=r.headers.get('set-cookie').split(';')[0];return r.json()}
let c=await api('catalogue');assert.equal(c.products.length,14);assert.equal(c.config.salesEnabled,false);console.log('Catalogue: 14 verified-rate tickets');
await api('admin/data',null,401);await api('login',{password:'incorrect'},401);await api('login',{password:'snow-preview-2026'});assert(cookie);console.log('Authentication passed');
let future=new Date(Date.now()+86400000*2).toISOString().slice(0,10);
let b={name:'QA User',email:'qa@example.com',phone:'0123456789',items:[{id:'skate-2h',qty:2,date:future,price:1}]};
await api('checkout',{...b,items:[{id:'skate-2h',qty:-1,date:future}]},400);
let o=await api('checkout',b);let order=await api('order',{id:o.id,token:o.token});assert.equal(order.total,5000);assert.equal(order.status,'pending');
await api('track',{id:o.id,email:'wrong@example.com'},404);let r=await fetch(base+'/api/local-pay',{method:'POST',body:new URLSearchParams({id:o.id,token:o.token}),redirect:'manual'});assert.equal(r.status,303);
order=await api('track',{id:o.id,email:b.email});assert.equal(order.status,'paid');await api('admin/order',{id:o.id,action:'fulfil',fulfilment:'redeemed'});await api('admin/order',{id:o.id,action:'fulfil',fulfilment:'redeemed'},400);console.log('Server-calculated price, mock payment, order tracking and duplicate redemption protection passed');
let p={id:'qa-stock',name:'QA product',category:'QA',price:1200,description:'Test',type:'physical',stock:2,active:true,date_required:false};
await api('admin/product',p);let physical={...b,address:'Example address',region:'east',items:[{id:p.id,qty:2,date:''}]};let x=await api('checkout',physical);assert.equal((await api('order',{id:x.id,token:x.token})).total,3600);
await api('checkout',physical,409);await api('admin/order',{id:x.id,action:'cancel'});assert.equal((await api('admin/data')).products.find(p=>p.id==='qa-stock').stock,2);await api('admin/product-delete',{id:p.id});assert.equal((await api('admin/data')).products.find(p=>p.id==='qa-stock').active,0);console.log('Stock reservation, shipping, cancellation and safe archival passed');
await api('contact',{name:'QA Enquiry',email:'qa@example.com',type:'School visit',message:'Test enquiry'});let a=await api('admin/data');assert(a.enquiries.some(x=>x.name==='QA Enquiry'));assert(a.emails.some(x=>x.order_id===o.id));console.log('Contact and email status log passed');
let f=new FormData();f.append('file',new Blob([new Uint8Array([1,2,3])],{type:'image/png'}),'test.png');let up=await fetch(base+'/api/admin/upload',{method:'POST',body:f,headers:{Cookie:cookie}});assert.equal(up.status,200);let u=await up.json();let media=await fetch(base+u.url);assert.equal(media.status,200);assert.equal((await media.arrayBuffer()).byteLength,3);console.log('R2-compatible local upload flow passed');
console.log('ALL TESTS PASSED');
