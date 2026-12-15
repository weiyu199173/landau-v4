"""Rebuild v4 source inventory with Python 3. No network or JS execution."""
import argparse
import csv
import io
import json
import re
from collections import Counter
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs' / 'INVENTORY.csv'
parser = argparse.ArgumentParser()
parser.add_argument('--check', action='store_true')
parser.add_argument('--metadata', type=Path, help='Directory of extracted formula headers by lesson id')
args = parser.parse_args()
catalog = (ROOT / 'v4/catalog.js').read_text(encoding='utf8')
items = json.loads(catalog[catalog.index('['):].strip()[:-1])
ids = {item[0] for item in items}
if len(ids) != len(items) or len(ids) != 178:
    raise ValueError('unexpected lesson list')
term_ids = set()
buf = io.StringIO()
writer = csv.writer(buf, lineterminator='\n')
writer.writerow(['id','source','prerequisite_text','explicit_ids','headings','figures','term_blocks','pending','partial','formula_file','cards'])
totals = Counter()
for key, vol, title, tags, src in items:
    page = (ROOT / src).read_text(encoding='utf8')
    def matches(pattern):
        return re.findall(pattern, page)
    pre = matches(r'前置[：:]([^<\n]+)')
    if len(pre) != 1:
        raise ValueError((key,'prerequisites',pre))
    refs = matches(r'<script[^>]+src="\.\./(data/formulas/[^"]+\.js)"')
    count = 0
    if refs:
        if refs != [f'data/formulas/vol{vol+1:02}/{key}.js']:
            raise ValueError((key,refs))
        path = (args.metadata / (key+'.js')) if args.metadata else ROOT / refs[0]
        with path.open(encoding='utf8') as file:
            header = file.readline()+file.readline()
        meta = json.loads(re.search(r'LANDAU_FORMULA_META\s*=\s*(\{.*\});',header).group(1))
        if meta['lesson'] != key or meta['volume'] != vol+1:
            raise ValueError((key,meta))
        count = meta['count']
    elif key != 'L4-23':
        raise ValueError((key,'no formula bundle'))
    headings = matches(r'<h2 id="(s-[^"]+)"')
    figures = matches(r'<figure\b[^>]*id="([^"]+)"')
    blocks = matches(r'<details class="gloss-item"[^>]*data-term="([^"]+)"')
    status = Counter(matches(r'<details class="gloss-item"[^>]*data-status="([^"]+)"'))
    if len(headings+figures)!=len(set(headings+figures)) or len(blocks)!=sum(status.values()):
        raise ValueError((key,'anchors or glossary'))
    term_ids.update(blocks)
    explicit = re.findall(r'L[0-7]-\d{2}',pre[0])
    if set(explicit)-ids:
        raise ValueError((key,explicit))
    writer.writerow([key,src,unescape(pre[0]),' '.join(explicit),' '.join(headings),' '.join(figures),
                     len(blocks),status['pending'],status['partial'],refs[0] if refs else '',count])
    totals.update(lessons=1,sections=len(headings),figures=len(figures),terms=len(blocks),
                  pending=status['pending'],partial=status['partial'],bundles=len(refs),cards=count)
if args.check:
    if OUT.read_text(encoding='utf8')!=buf.getvalue():
        raise ValueError('Inventory stale. Run python3 v4/inventory.py')
else:
    OUT.write_text(buf.getvalue(),encoding='utf8')
print(dict(totals), 'unique term IDs',len(term_ids))
