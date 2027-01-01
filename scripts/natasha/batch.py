# Make rbatches.json (≤1950 characters each) from rest.json, the lines not recorded yet.
import json, re
R = json.load(open('rest.json'))
norm = lambda s: s if re.search(r'[.!?]["”’)]*$', s) else s + '.'
B, cur, n = [], [], 0
for s in R:
    t = norm(s)
    if n + len(t) + 1 > 1950 and cur: B.append(cur); cur, n = [], 0
    cur.append(s); n += len(t) + 1
if cur: B.append(cur)
json.dump(B, open('rbatches.json', 'w'), ensure_ascii=False, indent=0)
json.dump({'done': [], 'rejected': []}, open('rstatus.json', 'w'))
print(len(B), 'batches')
