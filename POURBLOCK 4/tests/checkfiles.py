"""Run from the root of the extracted bundle. Uses the Python standard library."""
from pathlib import Path
import hashlib, json, re, xml.etree.ElementTree as XML
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, unquote

root=Path('site').resolve()
links=0
refs=set()
def check(path):
    global links
    file=root/unquote(path.lstrip('/'))
    if file.is_dir():
        file=file/'index.html'
    assert file.is_file() and file.stat().st_size, file
    refs.add(file.resolve())
    links+=1

class Parser(HTMLParser):
    def __init__(self,page):
        super().__init__()
        self.base='https://pourblock.com/'+page.relative_to(root).as_posix()
        self.feed(page.read_text(encoding='utf8'))
        self.close()
    def handle_starttag(self,tag,attributes):
        for k,v in attributes:
            if k not in ('src','href','poster','content') or not v:
                continue
            if k=='content' and dict(attributes).get('property')!='og:image':
                continue
            if tag=='base':
                self.base=urljoin(self.base,v)
                continue
            target=urlsplit(urljoin(self.base,v))
            if target.hostname=='pourblock.com':
                check(target.path)

pages=list(root.rglob('*.html'))
for page in pages:
    Parser(page)

NS={'sm':'http://www.sitemaps.org/schemas/sitemap/0.9'}
sm_index=XML.parse(root/'sitemap.xml').getroot()
child_sitemaps=[el.text for el in sm_index.findall('.//sm:sitemap/sm:loc',NS)]
assert child_sitemaps==['https://pourblock.com/sitemap-en.xml','https://pourblock.com/sitemap-tr.xml'],child_sitemaps
en_urls=[el.text for el in XML.parse(root/'sitemap-en.xml').findall('.//sm:url/sm:loc',NS)]
tr_urls=[el.text for el in XML.parse(root/'sitemap-tr.xml').findall('.//sm:url/sm:loc',NS)]
assert len(en_urls)==58 and len(tr_urls)==58
urls=en_urls+tr_urls
assert len(set(urls))==len(urls)==116
for url in urls:
    check(urlsplit(url).path)

for file in list(root.glob('*.html')) + list((root/'tr').glob('*.html')):
    for txt in re.findall(r'<script type="application/ld\+json">(.*?)</script>', file.read_text(encoding='utf8')):
        data=json.loads(txt)
        nodes=data.get('@graph',[data]) if isinstance(data,dict) else [data]
        for node in nodes:
            t=node.get('@type')
            if t=='Organization':
                assert node['logo']=='https://pourblock.com/media/logo.png'
                check(urlsplit(node['logo']).path)
            elif t=='Service':
                assert node['url'].endswith(file.name)
                check(urlsplit(node['image']).path)

manifest=json.loads(Path('source/manifest.json').read_text(encoding='utf8'))
assert len(manifest['STUDIO'])==432
for file in manifest['ASSETS'].values():
    check(file)
products=json.loads(Path('source/data.json').read_text(encoding='utf8'))['PRODUCTS']
svg=0
for i,p in enumerate(products):
    for s,w in enumerate(p['sizes']):
        for f in range(4):
            file=manifest['STUDIO'][f'{i}-{f}-{s}'][0]
            assert file==f"media/studio/{p['sku']}-FIN-0{f+1}-{'SML'[s]}.webp", file
            check(file)
        for view,x,y in [('Front',w,p['h']),('Plan',w,p['d']),('Side',p['d'],p['h'])]:
            path=root/'technical/svg'/f"{p['sku']}-{w}cm-{view}.svg"
            xml=XML.parse(path).getroot()
            assert xml.attrib['aria-label']==f"{p['sku']} · {view} · {10*x} × {10*y} mm",path
            svg+=1
for name in ['nova','monolith']:
    check('media/film/'+name+'.mp4')
    check('media/film/'+name+'.webp')
    check('media/film/'+name+'-960.webp')
    check('media/film/'+name+'-1280.webp')
for f in sorted((root/'fonts').glob('*.woff2')):
    check('fonts/'+f.name)
for sub in ['media/rooms/sm','media/rooms/md','media/finishes/sm','media/finishes/md','media/studio/md']:
    for f in sorted((root/sub).glob('*.webp')):
        check(f'{sub}/{f.name}')
for css_f in ['fonts','style','editorial','motion','stage','story','responsive','concierge','sectors','bundle.min']:
    check(f'css/{css_f}.css')
for ck in ['rio','milano','cairo','addis','ny','kyoto','cph','paris','urla']:
    check(f'media/concepts/{ck}-thumb.webp')
    for v in range(3):
        check(f'media/concepts/{ck}-{v}.webp')
for kv in range(4):
    check(f'media/kiosk/PB-KS-03-{kv}.webp')
    check(f'media/kiosk/PB-KS-03-thumb-{kv}.webp')
indexnow_key = hashlib.sha256(b'pourblock.com:indexnow:v1').hexdigest()[:32]
for file in ['media/logo.svg','js/print-assets.js','js/sectors-data.js','js/concierge-kb.js','js/concierge.js','js/concierge-qa-tr.js','js/concierge-qa-en.js','robots.txt','sitemap.css','sitemap.xml','sitemap-en.xml','sitemap-tr.xml','llms.txt','llms-en.txt','llms-tr.txt','technical/index.html',f'{indexnow_key}.txt']:
    check(file)
missing=[f for f in root.rglob('*') if f.is_file() and f not in refs]
assert not missing,missing
assert len(pages)==981 and svg==324
print('Static audit:',len(pages),'HTML documents,',len(urls),'sitemap entries (58 EN + 58 TR),',svg,'SVG sizes,',links,'references,',len(refs),'distinct files. No missing files.')
