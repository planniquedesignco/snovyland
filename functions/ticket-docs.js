import QRCode from 'qrcode';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
const safe=s=>String(s??'').replace(/[^\x20-\x7e]/g,'?');
const money=n=>'RM '+(n/100).toFixed(2);
export const qr=code=>QRCode.toDataURL(code,{width:280,margin:4,errorCorrectionLevel:'M'});
export async function documents(o,tickets){
 const invoice=await PDFDocument.create(), font=await invoice.embedFont(StandardFonts.Helvetica), bold=await invoice.embedFont(StandardFonts.HelveticaBold);
 let p,y; const page=()=>{p=invoice.addPage([595,842]);y=790;};page();
 const line=(s,size=12,f=font)=>{if(y<60)page();for(const chunk of safe(s).match(/.{1,75}/g)||['']){p.drawText(chunk,{x:45,y,size,font:f});y-=size+9;if(y<60)page();}};
 line('SNOVYLAND KK',24,bold);line('PAID INVOICE',18,bold);line('Reference: '+o.id);line('Customer: '+o.name);line('Email: '+o.email);line('Paid (UTC): '+o.paid_at);line('');
 for(const i of o.items)line(i.name+' x '+i.qty+' | '+money(i.price*i.qty)+' | '+i.visit_date);
 const subtotal=o.items.reduce((n,i)=>n+i.price*i.qty,0);line('Subtotal: '+money(subtotal));line('Shipping: '+money(o.shipping));line('Discount: '+money(subtotal+o.shipping-o.total));line('Total paid: '+money(o.total),16,bold);
 const files=[{filename:o.id+'-invoice.pdf',content:await invoice.saveAsBase64()}];
 if(tickets.length){const doc=await PDFDocument.create(), f=await doc.embedFont(StandardFonts.Helvetica), b=await doc.embedFont(StandardFonts.HelveticaBold);for(const t of tickets){const p=doc.addPage([420,595]);p.drawRectangle({x:0,y:460,width:420,height:135,color:rgb(.88,.95,.99)});const text=(s,y,size=12,font=f)=>p.drawText(safe(s).slice(0,65),{x:30,y,size,font});text('SNOVYLAND KK',545,24,b);text('ADMISSION E-TICKET',510,16,b);text(t.name,430,14,b);text('Booking: '+o.id,405);text('Visit: '+(t.visit_date||'Subject to booking terms'),382);const img=await doc.embedPng(await qr(t.code));p.drawImage(img,{x:100,y:145,width:220,height:220});text(t.code,125,10);text('Present this ticket at the entrance.',90);text('Valid for one admission only.',68);}files.push({filename:o.id+'-tickets.pdf',content:await doc.saveAsBase64()});}return files;
}
