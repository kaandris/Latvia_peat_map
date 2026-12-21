"""Reproduce the municipality split with GDAL/OGR Python bindings.
Run: python tools/enrich_municipalities.py overlap-data.geojson /path/to/novadi.gpkg municipality-data.geojson
"""
import sys, json, collections
from osgeo import ogr, osr
ogr.UseExceptions()
src_path, mun_path, out_path = sys.argv[1:4]
def srs(epsg):
    s=osr.SpatialReference(); s.ImportFromEPSG(epsg); s.SetAxisMappingStrategy(osr.OAMS_TRADITIONAL_GIS_ORDER); return s
projected=srs(3059); geographic=srs(4326)
forward=osr.CoordinateTransformation(geographic,projected)
back=osr.CoordinateTransformation(projected,geographic)
def polygons(g):
    if g is None or g.IsEmpty(): return []
    t=ogr.GT_Flatten(g.GetGeometryType())
    if t==ogr.wkbPolygon: return [g.Clone()]
    if t in (ogr.wkbMultiPolygon,ogr.wkbGeometryCollection):
        return [p for child in g for p in polygons(child)]
    return []
def polygonal(g):
    p=polygons(g)
    if not p: return None
    m=ogr.Geometry(ogr.wkbMultiPolygon)
    for x in p: m.AddGeometry(x)
    return m
def repaired(g):
    return polygonal(g if g.IsValid() else g.MakeValid())
def intersects_bbox(a,b):
    return a[0]<=b[1] and a[1]>=b[0] and a[2]<=b[3] and a[3]>=b[2]
mun_ds=ogr.Open(mun_path); mun_layer=mun_ds.GetLayer(0)
assert mun_layer.GetSpatialRef().GetAuthorityCode(None)=='3059'
mun=[]
for f in mun_layer:
    geom=repaired(f.GetGeometryRef().Clone())
    mun.append((f['ATVK'],f['LABEL'],geom,geom.GetEnvelope()))
mun.sort(key=lambda x:x[0])
source=json.load(open(src_path,encoding='utf-8')); items=[]
original=collections.Counter(); result=collections.Counter(); unassigned=collections.Counter(); exported=collections.Counter()
def emit(g,props,code,label,source_id):
    area=g.GetArea()/10000
    if area<=0: return
    category=props['category']; result[category]+=area
    if code is None: unassigned[category]+=area
    g.Transform(back)
    items.append({'type':'Feature','geometry':json.loads(g.ExportToJson()),'properties':{**props,'source_id':source_id,'source_area_ha':props.get('area_ha'),'area_ha':round(area,10),'municipality_id':code,'municipality':label}})
for i,f in enumerate(source['features']):
    g=ogr.CreateGeometryFromJson(json.dumps(f['geometry'])); g.Transform(forward); g=repaired(g)
    if g is None: continue
    props=f['properties']; cat=props['category']; original[cat]+=g.GetArea()/10000
    exported[cat]+=float(props['area_ha'])
    remaining=g
    for code,label,m,b in mun:
        if remaining is None or not intersects_bbox(remaining.GetEnvelope(),b): continue
        if not remaining.Intersects(m): continue
        piece=polygonal(remaining.Intersection(m))
        if piece is not None and piece.GetArea()>0:
            emit(piece,props,code,label,i)
            remaining=polygonal(remaining.Difference(m))
    if remaining is not None and remaining.GetArea()>0:
        emit(remaining,props,None,'Outside supplied municipality boundaries',i)
with open(out_path,'w',encoding='utf-8') as out:
    json.dump({'type':'FeatureCollection','features':items,'municipalities':[{'id':c,'name':n} for c,n,g,b in mun]},out,ensure_ascii=False,separators=(',',':'))
print('Input features:',len(source['features']),'Output features:',len(items),'Municipalities:',len(mun))
print('Original area fields (ha):',dict(exported))
print('Recalculated area (ha):',dict(original))
print('Output area (ha):',dict(result))
print('Outside supplied boundaries (ha):',dict(unassigned))
for c in original:
    assert abs(original[c]-result[c])<0.01,(c,original[c],result[c])
