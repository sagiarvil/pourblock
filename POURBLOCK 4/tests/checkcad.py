from pathlib import Path
import json,ezdxf
D=json.load(open('source/data.json'))
for p in D['PRODUCTS']:
 for s,ww in enumerate(p['sizes']):
  w,h,d=ww*10,p['h']*10,p['d']*10
  doc=ezdxf.readfile('site/technical/dxf/%s-%scm.dxf'%(p['sku'],ww))
  assert doc.units==4
  a=doc.audit()
  assert not a.errors and not a.fixes,[(z.message) for z in a.fixes+a.errors]
  ents=list(doc.modelspace())
  texts=[x.dxf.text for x in ents if x.dxftype()=='TEXT']
  assert all(str(i) in texts for i in [w,h,d])
  lines=[x for x in ents if x.dxftype()=='LINE' and x.dxf.layer not in ['GUIDE','DIM']]
  for o,j,W,H in [(0,0,w,h),(w+620,0,d,h),(0,-620-d,w,d)]:
   pts=[pt for x in lines for pt in [x.dxf.start,x.dxf.end] if o<=pt.x<=o+W and j<=pt.y<=j+H]
   assert (max(v.x for v in pts)-min(v.x for v in pts),max(v.y for v in pts)-min(v.y for v in pts))==(W,H),(p['sku'],W,H)
print("42 DXFs open, mm, 126 orthographic views with verified extents, no audit errors or fixes")
