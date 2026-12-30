"""Run only against disposable local preview (node preview.mjs). Creates test accounts/bookings."""
import os, httpx, datetime, concurrent.futures, secrets, base64, pathlib
from playwright.sync_api import sync_playwright
BASE='http://localhost:8788'
def sess():
 return httpx.Client(trust_env=False)
def call(s,path,b=None,status=200):
 r=s.get(BASE+'/api/'+path) if b is None else s.post(BASE+'/api/'+path,json=b)
 assert r.status_code==status,(path,r.status_code,r.text[:300]);return r.json()
owner=sess();staff=sess();staff2=sess();public=sess()
call(owner,'login',{'password':'snow-preview-2026'})
prefix='qa'+secrets.token_hex(3);pw='QA-safe-password-2026'
for i in (1,2):call(owner,'admin/staff',{'action':'create','name':'QA Staff '+str(i),'username':prefix+str(i),'password':pw})
call(staff,'staff/login',{'username':prefix+'1','password':pw});call(staff2,'staff/login',{'username':prefix+'2','password':pw})
call(staff,'admin/data',status=401);call(public,'staff/scan',{'code':'a'*32,'redeem':True},401)
day=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).date()
booking=call(public,'checkout',{'name':'QA Customer','email':'qa@example.invalid','phone':'0123456789','items':[{'id':'skate-five','qty':1,'date':str(day)},{'id':'snow-my-adult','qty':2,'date':str(day)},{'id':'mini-game','qty':1,'date':str(day+datetime.timedelta(days=1))}]})
r=public.post(BASE+'/api/local-pay',data={'id':booking['id'],'token':booking['token']},follow_redirects=False);assert r.status_code==303
o=call(public,'order',{'id':booking['id'],'token':booking['token']});assert o['status']=='paid' and o['total']==22800 and len(o['tickets'])==4,o
t=o['tickets'][0];code=t['code'];url=BASE+'/verify/#'+code
p=call(public,'verify-ticket',{'code':code,'redeem':True});assert p['status']=='valid' and 'holder' not in p and 'order_id' not in p
assert call(staff,'staff/scan',{'code':url})['guests']==5
assert call(staff,'staff/scan',{'code':o['tickets'][-1]['code']})['status']=='future'
assert len(call(staff,'staff/search',{'reference':booking['id']})['tickets'])==4
files=call(owner,'admin/order',{'id':booking['id'],'action':'documents'})['files'];assert len(files)==2 and all(base64.b64decode(f['content']).startswith(b'%PDF') for f in files)
# PDF actual scan and browser test using image of the genuine QR.
import fitz
pdf=fitz.open(stream=base64.b64decode(next(f['content'] for f in files if f['filename'].endswith('-tickets.pdf'))),filetype='pdf')
assert len(pdf)==4
pix=pdf[0].get_pixmap(matrix=fitz.Matrix(2,2));png=pathlib.Path('/tmp/snov-qa-ticket.png');pix.save(str(png))
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote','--single-process'])
 ctx=browser.new_context(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 page=ctx.new_page();page.goto(BASE+'/staff/');page.locator('[name=username]').fill(prefix+'1');page.locator('[name=password]').fill(pw);page.get_by_role('button',name='Sign in').click()
 page.get_by_text('Ready to scan').wait_for();assert page.evaluate('typeof window.jsQR')=='function'
 page.locator('#image').set_input_files(str(png));page.get_by_role('heading',name='Valid ticket').wait_for(timeout=15000);assert page.get_by_text('QA Customer').is_visible();page.screenshot(path='/tmp/snov-staff-result.png')
 page.get_by_role('button',name='Confirm admission').click();page.get_by_role('heading',name='Admission confirmed').wait_for();page.get_by_role('button',name='Scan next ticket').click();page.get_by_text('Ready to scan').wait_for()
 page.goto(url);page.get_by_role('heading',name='Already redeemed').wait_for();assert page.get_by_text('QA Customer').count()==0
 # owner screen renders actual staff list on desktop
 admin=browser.new_page(viewport={'width':1280,'height':900});admin.goto(BASE+'/admin/');admin.locator('[name=password]').fill('snow-preview-2026');admin.get_by_role('button',name='Sign in').click();admin.get_by_role('button',name='Staff Management').click();admin.get_by_text(prefix+'1',exact=True).wait_for();admin.get_by_role('button',name='Admission History').click();admin.locator('#admission-list table').wait_for()
 browser.close()
assert call(public,'verify-ticket',{'code':code})['status']=='redeemed'
code2=o['tickets'][1]['code']
with concurrent.futures.ThreadPoolExecutor(2) as pool:
 results=list(pool.map(lambda s:call(s,'staff/scan',{'code':code2,'redeem':True}),[staff,staff2]))
assert sum(bool(x.get('confirmed')) for x in results)==1,results
assert len([x for x in call(owner,'admin/admission-history?day='+str(day))['records'] if x['order_id']==booking['id']])==2
a=next(x for x in call(owner,'admin/staff')['staff'] if x['username']==prefix+'1')
call(owner,'admin/staff',{'action':'revoke','id':a['id']});call(staff,'staff/me',status=401)
call(owner,'admin/staff',{'action':'active','id':a['id'],'active':False});call(staff,'staff/login',{'username':prefix+'1','password':pw},401)
assert call(owner,'admin/data')['orders']
print('PASS: QR PDF decoded in mobile Chromium, login, confirmation, public read-only, owner views, simultaneous duplicate protection, future date, revoke/disable, historical files and price')
