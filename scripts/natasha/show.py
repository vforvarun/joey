import json,re,sys
B=json.load(open('rbatches.json'))
norm=lambda s: s if re.search(r'[.!?]["”’)]*$',s) else s+'.'
for k in map(int,sys.argv[1:]): print(f'=== {k}'); print('\n'.join(norm(s) for s in B[k]))
