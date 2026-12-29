import re,os,json,glob
P='/root/pub/'
h=open(P+'index.html').read()
def rep(a,b):
    global h
    assert h.count(a)==1,a; h=h.replace(a,b)
# the last line added under the title is Vercel Web Analytics, which counts visits
h,n=re.subn(r'<meta name="claude:search"[^>]*>\n','',h);assert n==1
D="Run, leap and fly with young Hanuman through six adventures. Free to play in your phone's browser."
rep('<title>The Hanuman game</title>','<title>The Hanuman game</title>\n<meta name="description" content="%s"><meta name="theme-color" content="#14183c">\n<link rel="icon" type="image/webp" href="img/map-stand.webp">'%D+'\n<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}</script><script defer src="/_vercel/insights/script.js"></script>')
rep('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&display=swap">','<style>'+''.join("@font-face{font-family:'Baloo 2';font-weight:%d;font-display:swap;src:url(lib/baloo-2-latin-%d-normal.woff2) format('woff2')}"%(w,w) for w in(600,800))+'</style>')
rep('https://cdn.jsdelivr.net/npm/phaser@3.90.0/dist/phaser.min.js','lib/phaser-3.90.0.min.js')
open(P+'index.html','w').write(h)
# whole-line comments only: they are notes to ourselves
for f in ['game.js','stages.js','sound.js','listen.js']+['missions/'+x for x in os.listdir(P+'missions')]:
    s=open(P+f).read()
    s2='\n'.join(l for l in s.split('\n') if not re.match(r'\s*//',l))
    open(P+f,'w').write(s2);print(f,len(s),len(s2))
hd=lambda src,v:{"source":src,"headers":[{"key":"Cache-Control","value":v}]}
json.dump({"headers":[hd("/(img|sound)/(.*)","public, max-age=86400, stale-while-revalidate=604800"),hd("/lib/(.*)","public, max-age=31536000, immutable"),{"source":"/(.*)","headers":[{"key":"X-Content-Type-Options","value":"nosniff"}]}]},open(P+'vercel.json','w'),indent=1)
