#!/usr/bin/env python3
"""Refresh public CurseForge statistics. Run server-side; never expose the API key."""
import json, os, datetime, urllib.request
from pathlib import Path
ROOT=Path(__file__).resolve().parent
KEY=os.environ.get('CURSEFORGE_API_KEY')
if not KEY: raise SystemExit('Set CURSEFORGE_API_KEY in your server environment.')
ids=[1807801,1830195,1822568]
req=urllib.request.Request('https://api.curseforge.com/v1/mods',data=json.dumps({'modIds':ids}).encode(),headers={'x-api-key':KEY,'Content-Type':'application/json','Accept':'application/json'},method='POST')
with urllib.request.urlopen(req,timeout=25) as response: data=json.load(response)['data']
mods={}
for mod in data:
    if mod['id'] not in ids: continue
    mods[str(mod['id'])]={'downloads':int(mod['downloadCount']),'updated':mod['dateModified'][:10]}
    logo=(mod.get('logo') or {}).get('url')
    if logo and logo.startswith('https://media.forgecdn.net/') and mod['id']!=1807801: mods[str(mod['id'])]['icon']=logo
if set(mods)!=set(map(str,ids)): raise SystemExit('Incomplete response; existing stats.json kept.')
if any(x['downloads']<0 for x in mods.values()): raise SystemExit('Invalid download count')
for x in mods.values(): datetime.date.fromisoformat(x['updated'])
new={'source':'api','asOf':datetime.datetime.now(datetime.timezone.utc).isoformat(),'mods':mods}
tmp=ROOT/'stats.json.tmp'; tmp.write_text(json.dumps(new,indent=2)+'\n');tmp.replace(ROOT/'stats.json')
print('Updated stats.json')
