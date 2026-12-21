import subprocess,re,sys,json
D='assets/dist/css/dashboard'
P={
 'lignes':None,
 'box-shadow':r'box-shadow\s*:',
 'ombre floue (flou>0)':r'box-shadow\s*:[^;]*?(?:^|[\s:])-?\d*\.?\d+(?:px)?\s+-?\d*\.?\d+(?:px)?\s+[1-9]\d*(?:\.\d+)?px',
 'teinte primaire rgba(--primary-rgb, a)':r'rgba\(\s*var\(--wsd?-primary(?:-ink|-border)?-rgb\)',
 'couleur du Club var(--ws(d)-primary*)':r'var\(--wsd?-primary',
 'dégradé':r'(linear|radial|conic)-gradient',
 'transform au survol':r':hover[^{]*\{[^}]*transform',
 'animation/keyframes':r'@keyframes|animation\s*:',
 'transition':r'transition\s*:',
 'border-radius':r'border-radius\s*:',
 'rayon ≥ 12px':r'border-radius\s*:\s*(1[2-9]|[2-9]\d)px',
 'pilule (999/50%)':r'border-radius\s*:\s*(999|9999|50%|100px)',
 'backdrop-filter':r'backdrop-filter',
 'font-size < 13px':r'font-size\s*:\s*(0?\.[0-7]\d*rem|1[0-2](\.\d+)?px|[0-9](\.\d+)?px)',
 'couleur en dur (#hex)':r'#[0-9a-fA-F]{3,8}\b',
 'tabler (ti-)':r'\.ti-|ti ti-',
}
def files(rev):
    out=subprocess.run(['git','ls-tree','-r','--name-only',rev,D],capture_output=True,text=True).stdout.split()
    return [f for f in out if f.endswith('.css') and 'tabler-icons' not in f]
def metr(rev):
    txt=''.join(subprocess.run(['git','show',f'{rev}:{f}'],capture_output=True,text=True).stdout for f in files(rev))
    r={'fichiers':len(files(rev))}
    for k,p in P.items():
        r[k]=txt.count('\n') if p is None else len(re.findall(p,txt,re.S if 'hover' in k else 0))
    return r
revs=sys.argv[1:]
res={rv:metr(rv) for rv in revs}
keys=list(next(iter(res.values())).keys())
print('| Mesure | '+' | '.join(revs)+' |'); print('|'+'---|'*(len(revs)+1))
for k in keys: print(f'| {k} | '+' | '.join(str(res[rv][k]) for rv in revs)+' |')
