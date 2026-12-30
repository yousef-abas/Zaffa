# Draws every ornament of the design as original SVG files
import math, random
random.seed(7)
def save(name, w, h, body, defs=''):
    open('assets/%s.svg'%name,'w').write(f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {w} {h}' width='{w}' height='{h}'><defs>{defs}</defs>{body}</svg>")
def grad(i, a, b, c):
    return f"<radialGradient id='{i}' cx='50%' cy='90%' r='95%'><stop offset='0' stop-color='{a}'/><stop offset='.6' stop-color='{b}'/><stop offset='1' stop-color='{c}'/></radialGradient>"
DEFS = (grad('r1','#3d0716','#8e1f3b','#c9566f') + grad('r2','#b4566a','#e9a9ae','#fbe3df') + grad('r3','#c9a98e','#f3e2d0','#fffaf2')
  + "<linearGradient id='lf' x1='0' x2='1' y1='0' y2='1'><stop offset='0' stop-color='#8a9a72'/><stop offset='1' stop-color='#2f4434'/></linearGradient>"
  + "<linearGradient id='g' x1='0' x2='1' y1='0' y2='1'><stop offset='0' stop-color='#8c6a2f'/><stop offset='.35' stop-color='#f6e2ae'/><stop offset='.65' stop-color='#b08d4a'/><stop offset='1' stop-color='#ecd491'/></linearGradient>")
def petal(r, wid):
    return f"M0 0C{-wid} {-r*.25} {-wid*1.15} {-r*.95} {-wid*.35} {-r}Q0 {-r*.86} {wid*.35} {-r}C{wid*1.15} {-r*.95} {wid} {-r*.25} 0 0Z"
def rose(x, y, R, g):
    s = f"<g transform='translate({x} {y})'>"
    for ring,(k,n) in enumerate([(1,7),(.82,6),(.64,5),(.48,5),(.34,4),(.22,3)]):
        off = random.uniform(0,360)
        for i in range(n):
            a = off + i*360/n + random.uniform(-8,8)
            s += f"<path transform='rotate({a:.0f})' d='{petal(R*k, R*k*.62)}' fill='url(#{g})' stroke='#5c1a2b' stroke-opacity='.22' stroke-width='.8'/>"
    s += f"<path d='M{-R*.08} 0q{R*.02} {-R*.12} {R*.12} {-R*.05}q{R*.05} {R*.1} {-R*.07} {R*.11}' fill='none' stroke='#5c1a2b' stroke-opacity='.6' stroke-width='1.2'/></g>"
    return s
def leaf(x, y, L, a):
    return (f"<g transform='translate({x} {y}) rotate({a})'><path d='M0 0C{L*.25} {-L*.34} {L*.7} {-L*.3} {L} 0C{L*.7} {L*.3} {L*.25} {L*.34} 0 0Z' fill='url(#lf)'/>"
            f"<path d='M0 0Q{L*.5} {-L*.04} {L*.95} 0' stroke='#d9d4ae' stroke-opacity='.55' fill='none'/></g>")
def sprig(x, y, L, a):
    s = f"<g transform='translate({x} {y}) rotate({a})'><path d='M0 0Q{L*.5} {-L*.18} {L} 0' stroke='url(#g)' stroke-width='1.6' fill='none'/>"
    for i in range(1,8):
        t=i/8; px=L*t; py=-L*.36*t*(1-t)
        for d in (-1,1): s += f"<ellipse cx='{px}' cy='{py+d*7}' rx='7' ry='3' transform='rotate({d*38} {px} {py+d*7})' fill='url(#g)'/>"
    return s+"</g>"
def bud(x,y,r): return ''.join(f"<circle cx='{x+random.uniform(-r,r)*3:.0f}' cy='{y+random.uniform(-r,r)*3:.0f}' r='{random.uniform(2,4.5):.1f}' fill='#fff4ea'/>" for _ in range(14))
# corner bouquet (top-left)
b = sprig(60,60,230,8)+sprig(50,70,240,78)+sprig(40,40,190,42)
for x,y,L,a in [(80,60,120,-12),(120,70,100,28),(60,90,125,100),(70,130,95,65),(100,100,110,45),(30,100,90,130),(130,30,80,-35)]: b+=leaf(x,y,L,a)
b += bud(190,75,9)+bud(75,200,9)+rose(72,68,66,'r1')+rose(158,50,38,'r2')+rose(48,158,40,'r3')+rose(130,128,27,'r1')
save('bouquet',320,320,b,DEFS)
# wax seal
pts=' '.join(f"{100+(92+random.uniform(-6,5))*math.cos(t/36*6.283):.1f},{100+(92+random.uniform(-6,5))*math.sin(t/36*6.283):.1f}" for t in range(36))
s=f"<polygon points='{pts}' fill='url(#g)' stroke='url(#g)' stroke-width='9' stroke-linejoin='round'/><circle cx='100' cy='100' r='70' fill='#a8843f' stroke='#f9e8ba' stroke-width='3'/>"
for i in range(30):
    a=i/30*6.283; s+=f"<ellipse cx='{100+61*math.cos(a):.1f}' cy='{100+61*math.sin(a):.1f}' rx='7' ry='3' transform='rotate({i*12+55} {100+61*math.cos(a):.1f} {100+61*math.sin(a):.1f})' fill='#f6e2ae'/>"
save('seal',200,200,s,DEFS)
# lace tile
def doily(cx,cy,r,o):
    s=f"<g transform='translate({cx} {cy})' fill='none' stroke='#fbe9df' stroke-opacity='{o}'>"
    for i in range(12):
        s+=f"<path transform='rotate({i*30})' d='M0 {-r*.28}C{-r*.22} {-r*.5} {-r*.16} {-r*.8} 0 {-r*.8}C{r*.16} {-r*.8} {r*.22} {-r*.5} 0 {-r*.28}M{-r*.25} {-r*.9}Q0 {-r*1.12} {r*.25} {-r*.9}'/><circle transform='rotate({i*30+15})' cy='{-r*.66}' r='{r*.05}'/>"
    return s+f"<circle r='{r*.28}'/><circle r='{r*.14}' stroke-dasharray='2 3'/><circle r='{r*.87}' stroke-dasharray='1 5' stroke-width='3'/></g>"
net="<path d='"+''.join(f"M{i} 0L{i+160} 160M{i+160} 0L{i} 160" for i in range(-160,161,16))+"' stroke='#fbe9df' stroke-opacity='.09' fill='none'/>"
save('lace',160,160,net+doily(80,80,56,.42)+''.join(doily(x,y,34,.32) for x in (0,160) for y in (0,160)))
# hanging lace edge
def edge(name,c):
    s=f"<path d='M0 0H80V14Q76 48 40 48T0 14Z' fill='{c}'/><g fill='none' stroke='#b08d4a' stroke-width='1'><path d='M4 14Q8 40 40 41T76 14' stroke-dasharray='2 3'/><circle cx='40' cy='25' r='8'/>"
    s+=''.join(f"<ellipse cx='40' cy='13' rx='2.6' ry='6' transform='rotate({a} 40 25)'/>" for a in range(0,360,45))+"<circle cx='14' cy='12' r='3'/><circle cx='66' cy='12' r='3'/></g>"
    save(name,80,50,s)
edge('edge','#fbf4ee')
# divider
d="<g fill='none' stroke='url(#g)' stroke-width='1.6'>"+''.join(f"<path transform='{t}' d='M150 20C128 20 122 4 104 8C90 12 96 30 108 26C116 22 110 14 105 18M104 8C70 4 60 32 4 20M128 17C112 40 80 36 66 24'/>" for t in ('','matrix(-1 0 0 1 300 0)'))+"</g><path d='M150 8l8 12l-8 12l-8-12z' fill='url(#g)'/>"
save('divider',300,40,d,DEFS)
