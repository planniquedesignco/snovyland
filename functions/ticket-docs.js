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
 const subtotal=o.items.reduce((n,i)=>n+i.price*i.qty,0);line('Subtotal: '+money(subtotal));if(o.shipping)line('Shipping: '+money(o.shipping));line('Discount: '+money(subtotal+o.shipping-o.total));line('Total paid: '+money(o.total),16,bold);
 const files=[{filename:o.id+'-invoice.pdf',content:await invoice.saveAsBase64()}];
 if(tickets.length){
 const doc=await PDFDocument.create(), f=await doc.embedFont(StandardFonts.Helvetica), b=await doc.embedFont(StandardFonts.HelveticaBold);
 const navy=rgb(.055,.19,.31), blue=rgb(.07,.38,.56), pale=rgb(.92,.96,.98), gray=rgb(.30,.39,.46), white=rgb(1,1,1);
 for(const [index,t] of tickets.entries()){
 const p=doc.addPage([420,595]);
 const text=(s,x,y,size=12,font=f,color=navy)=>p.drawText(safe(s),{x,y,size,font,color});
 const center=(s,y,size=12,font=f,color=navy)=>{s=safe(s);text(s,(420-font.widthOfTextAtSize(s,size))/2,y,size,font,color)};
 p.drawRectangle({x:0,y:475,width:420,height:120,color:navy});
 text('SNOVYLAND KK',28,550,25,b,white);text('OFFICIAL ADMISSION TICKET',28,520,12,b,white);text('KOTA KINABALU  /  SABAH',28,496,10,f,white);
 p.drawRectangle({x:24,y:365,width:372,height:92,color:pale});
 text('EXPERIENCE',36,438,9,b,gray);let name=safe(t.name);let size=16;while(b.widthOfTextAtSize(name,size)>348&&size>8)size--;text(name,36,416,size,b);
 const guests=t.name.includes('5 persons')?5:t.name.includes('2 persons')?2:1;
 text('VISIT DATE',36,393,9,b,gray);text('ADMISSION',260,393,9,b,gray);text(t.visit_date||'See booking terms',36,376,12,b);text(guests+' '+(guests===1?'guest / unit':'guests together'),260,376,11,b);
 const img=await doc.embedPng(await qr(t.code));p.drawImage(img,{x:100,y:130,width:220,height:220});
 center(t.code,119,10,f,gray);center('SCAN AT ENTRANCE',99,11,b,blue);
 p.drawLine({start:{x:24,y:83},end:{x:396,y:83},thickness:1,color:pale,dashArray:[4,4]});
 text('BOOKING REFERENCE',28,66,8,b,gray);text(o.id,28,49,12,b);text('TICKET '+(index+1)+' / '+tickets.length,300,49,10,b);
 center('Single redemption. Present on your phone or printed copy.',22,9,f,gray);
 }
 files.push({filename:o.id+'-tickets.pdf',content:await doc.saveAsBase64()});
 }return files;
}
