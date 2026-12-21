import json,re,subprocess,glob,os,sys,urllib.request,urllib.parse
env=dict(l.strip().split('=',1) for l in open('src-repo/.env') if '=' in l)
U=env['VITE_PUBLIC_SUPABASE_URL'].strip('"\'').rstrip('/');K=env['VITE_PUBLIC_SUPABASE_ANON_KEY'].strip('"\'')
def q(t,p):
    r=urllib.request.Request(f'{U}/rest/v1/{t}?'+urllib.parse.urlencode(p),headers={'apikey':K,'User-Agent':'curl/8'})
    return json.load(urllib.request.urlopen(r,timeout=60))
# サイトの画面が読み込むのと同じ項目だけを取得する(予約の情報は読まない)
d={'classes':q('classes',{'select':'id,slug,tag,title,sub,body,category,level,intensity,duration,price,image,sort_order','status':'eq.active','order':'sort_order.asc'}),
 'sessions':q('class_sessions',{'select':'id,class_id,day,date_label,time_label,duration,coach,capacity,spots_left,sort_order','order':'sort_order.asc'}),
 'coaches':q('coaches',{'select':'id,slug,name,handle,role,spec,bio,hometown,years,signature_class,certifications,philosophy,image,sort_order','status':'eq.active','order':'sort_order.asc'})}
print({k:len(v) for k,v in d.items()})
os.makedirs('boxing/public/images',exist_ok=True)
urls={x['image'] for x in d['classes']+d['coaches'] if x['image'].startswith('http')}
for f in glob.glob('src-repo/src/**/*.tsx',recursive=True):
    urls|=set(re.findall(r'["\'](https://readdy\.ai/api/search-image\?[^"\']*)["\']',open(f).read()))
names={};bad=0
for x in sorted(urls):
    m=re.search(r'[?&]seq=([^&]+)',x);n=re.sub(r'[^A-Za-z0-9_-]','-',m[1] if m else re.sub(r'\.\w+$','',x.split('?')[0].split('/')[-1])) or 'img'
    b=n;i=2
    while n in names.values():n=f'{b}-{i}';i+=1
    names[x]=n
    if subprocess.run(['curl','-fsSL','--retry','3','--max-time','60','-o',f'boxing/public/images/{n}.jpg',x]).returncode:print('NG',n);bad=1
json.dump({'data':d,'names':names},open('boxing/import.json','w'),ensure_ascii=False,indent=1)
sys.exit(bad)
