import urllib.request,urllib.parse,json,re,time,html
UA={'User-Agent':'SatnamDhamNews/1.0 (+https://github.com/EditorShashikant/girodpuri-dham)'}
def get(u,n=20):
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=n); return r.status,r.read().decode('utf8','replace')
    except Exception as e: return str(e)[:80],''
W=re.compile('सतनामी|सतनाम|घासीदास|गिरौदपुरी|जैतखाम|satnami|ghasidas|girodpuri|giraudpuri|jaitkham',re.I)
for q in ('(satnami OR ghasidas OR girodpuri OR giraudpuri OR jaitkham)','(सतनामी OR घासीदास OR गिरौदपुरी)'):
    s,b=get('https://api.gdeltproject.org/api/v2/doc/doc?'+urllib.parse.urlencode({'query':q,'mode':'artlist','format':'json','maxrecords':50,'timespan':'2w','sort':'datedesc'}),40); print('GDELT',q,s,len(b),b[:120].replace('\n',' ') if len(b)<400 else '')
    try:
        for a in json.loads(b).get('articles',[])[:25]: print('   ',a['seendate'][:8],a['domain'],a['language'],a['title'][:110])
    except Exception as e: print('  ',e)
    time.sleep(7)
F={'naidunia-cg':'https://www.naidunia.com/rss/chhattisgarh.xml','patrika':'https://www.patrika.com/rss/chhattisgarh-news','bhaskar-cg':'https://www.bhaskar.com/rss-v1--category-2314.xml','jagran':'https://www.jagran.com/rss/chhattisgarh.xml','amarujala':'https://www.amarujala.com/rss/chhattisgarh.xml','livehindustan':'https://api.livehindustan.com/feeds/rss/chhattisgarh/rssfeed.xml','news18':'https://hindi.news18.com/rss/khabar/chhattisgarh/chhattisgarh.xml','haribhoomi':'https://www.haribhoomi.com/feed','cgkhabar':'https://www.cgkhabar.com/feed/','dprcg':'https://dprcg.gov.in/rss','forwardpress':'https://www.forwardpress.in/feed/','ibc24':'https://www.ibc24.in/feed','lalluram':'https://lalluram.com/feed/','janta':'https://jantaserishta.com/feed','etv':'https://www.etvbharat.com/hi/rss/chhattisgarh','lall-search':'https://lalluram.com/?s=%E0%A4%B8%E0%A4%A4%E0%A4%A8%E0%A4%BE%E0%A4%AE%E0%A5%80&feed=rss2','ibc-search':'https://www.ibc24.in/?s=%E0%A4%B8%E0%A4%A4%E0%A4%A8%E0%A4%BE%E0%A4%AE%E0%A5%80&feed=rss2','cgk-search':'https://www.cgkhabar.com/?s=%E0%A4%B8%E0%A4%A4%E0%A4%A8%E0%A4%BE%E0%A4%AE%E0%A5%80&feed=rss2','fp-search':'https://www.forwardpress.in/?s=%E0%A4%B8%E0%A4%A4%E0%A4%A8%E0%A4%BE%E0%A4%AE%E0%A5%80&feed=rss2'}
for k,u in F.items():
    s,b=get(u); it=re.findall(r'<item[ >].*?</item>',b,re.S); T=[(html.unescape(re.sub('<!\\[CDATA\\[|\\]\\]>','',(re.findall(r'<title>(.*?)</title>',i,re.S) or [''])[0])).strip(),(re.findall(r'<pubDate>(.*?)</pubDate>',i) or [''])[0][:16],bool(W.search(i))) for i in it]; h=[t for t in T if t[2]]
    print(k,s,'items',len(it),'match',len(h)); [print('    ',t[1],t[0][:110]) for t in h[:8]]
