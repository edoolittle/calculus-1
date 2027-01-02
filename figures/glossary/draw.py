from pathlib import Path
from math import *
from html import escape
import sys
out=Path(sys.argv[1])
ink='#183633';blue='#1553b7';red='#ac3829';green='#00694f';grey='#819891';mint='#c8e9dd';peach='#ffdbce'
def path(points,c=blue,dash=False,fill='none',w=2.8):
 p=' '.join(f'{x:.1f},{y:.1f}' for x,y in points)
 D.append(f'<polyline points="{p}" stroke="{c}" stroke-width="{w}" fill="{fill}"'+(' stroke-dasharray="6 5"' if dash else '')+'/>')
def line(x,y,X,Y,c=ink,d=False,w=1.6):path([(x,y),(X,Y)],c,d,w=w)
def dot(x,y,open=False,c=blue,r=5):
 D.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{("white" if open else c)}" stroke="{c}" stroke-width="2.5"/>')
def txt(x,y,s,c=ink,size=16,align='middle'):
 D.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{c}" text-anchor="{align}">{escape(s)}</text>')
def start(title):
 global D
 D=[]
 txt(18,24,title,green,16,'start')
def save(name,alt):
 (out/(name+'.svg')).write_text('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="204" viewBox="0 0 420 204" font-family="DejaVu Sans, sans-serif" stroke-linejoin="round"><title>'+escape(alt)+'</title><rect width="420" height="204" rx="12" fill="#f5f8f7"/>\n'+'\n'.join(D)+'</svg>\n')
def axes(x=210,y=112):
 line(22,y,400,y,grey);line(x,37,x,187,grey)
def curve(f,a=30,b=390,c=blue,d=False,n=70):path([(v,f(v)) for v in [a+(b-a)*i/n for i in range(n+1)]],c,d)
start('Distance from zero')
line(46,119,374,119);line(48,80,210,80,blue,False,4);line(210,80,372,80,red,True,4)
for x,s in [(48,'−3'),(210,'0'),(372,'3')]:
 line(x,73,x,130);txt(x,154,s)
txt(128,65,'3 units',blue);txt(292,65,'3 units',red);save('absolute','Both −3 and 3 are three units from zero.')
start('One step or two?')
for x,s in [(55,'0'),(215,'4'),(335,'7')]:line(x,69,x,157,grey,True);txt(x,180,s)
line(55,76,335,76,blue,False,4);line(335,104,215,104,red,True,4);line(55,143,215,143,green,False,4)
txt(195,61,'7 right',blue);txt(275,125,'3 left',red);txt(134,132,'net 4',green)
save('triangle','Going 7 units right and 3 left gives a displacement of 4 units and a distance of 10.')
start('An open interval with its centre removed')
line(30,113,390,113,grey)
for a,b in [(74,210),(210,346)]:line(a,113,b,113,blue,False,6);txt((a+b)/2,86,'δ')
for x,s in [(74,'a − δ'),(210,'a'),(346,'a + δ')]:dot(x,113,True);txt(x,147,s)
save('puncture','Open circles exclude a and both endpoints. Each half has length δ.')
start('Input and output tolerances')
path([(26,69),(392,69),(392,155),(26,155)],fill=mint,w=0)
path([(143,38),(277,38),(277,186),(143,186)],fill='#e1eaff',w=0)
for y,s in [(69,'L + ε'),(112,'L'),(155,'L − ε')]:line(27,y,392,y,green,True);txt(63,y-5,s,green)
for x,s in [(143,'a − δ'),(210,'a'),(277,'a + δ')]:line(x,38,x,183,blue,True);txt(x,199,s,blue)
line(48,177,372,47,ink,False,3);dot(210,112,True)
save('band','Inside the vertical input strip, excluding a, the line stays inside the horizontal output band.')
for jump in [0,1]:
 start('Different one-sided limits' if jump else 'A hole and a reassigned value')
 axes(210,170);line(43,158,210,112,blue,False,3);line(210,62 if jump else 112,377,47,blue,False,3)
 dot(210,112,True);dot(210,62,False,red);txt(210,193,'a')
 txt(122,99,'from left',blue);txt(310,106 if jump else 124,'from right',blue)
 save('jump' if jump else 'hole','At a the two sides approach different heights.' if jump else 'The two sides approach the open circle. The filled point gives a different function value.')
start('Two kinds of asymptote')
axes(98,147);line(219,35,219,187,red,True,2);line(25,105,393,105,green,True,2)
for a,b in [(30,193),(249,390)]:curve(lambda x:105-1940/(x-219),a,b)
txt(209,51,'x = 1',red,15,'end');txt(340,130,'y = 2',green)
save('asym','The curve approaches x = 1 vertically and approaches y = 2 at both ends.')
start('The bounds meet at zero')
axes()
for s in [-1,1]:curve(lambda x:112+s*(x-210)**2/475,c=red,d=True)
curve(lambda x:112+(x-210)**2/475*cos(58000/((x-210)**2 or 1)),n=360)
dot(210,112,True);txt(294,53,'y = x²',red);txt(290,182,'y = −x²',red)
save('squeeze','The oscillating curve stays between −x² and x². Both bounds tend to zero.')
start('A continuous curve crosses the target')
line(32,110,385,110,green,True);line(63,166,63,110,grey,True);line(357,54,357,110,grey,True)
curve(lambda x:110-56*((x-210)/147)**3-24*sin(pi*(x-210)/147),63,357)
for x,y,s in [(63,166,'a'),(210,110,'c'),(357,54,'b')]:dot(x,y);txt(x,190,s)
line(210,118,210,171,grey,True);txt(70,99,'target',green)
save('ivt','The endpoint values straddle the target. At an interior input c the continuous curve reaches it.')
start('Keep the half with a sign change')
line(40,110,380,110);line(210,65,210,155,grey,True);line(210,110,353,110,green,False,6)
for x,s,y in [(67,'a', '−'),(210,'midpoint','−'),(353,'b','+')]:dot(x,110);txt(x,148,s);txt(x,67,y,blue,24)
txt(284,185,'keep this half',green)
save('bisect','The midpoint has the same sign as the left endpoint. Keep the right half.')
for mode in ['secant','tangent','mvt','rolle','normal']:
 start(dict(secant='Average slope between two points',tangent='A local linear approximation',mvt='Equal slopes at different scales',rolle='Equal endpoint heights',normal='Perpendicular lines at one point')[mode])
 f=lambda x:170-(x-150)**2/310
 if mode!="rolle":curve(f,35,345)
 if mode=='rolle':
  curve(f,25,275);line(35,f(35),265,f(265),red,True,3);line(58,170,242,170,green,False,3);dot(150,170);dot(35,f(35));dot(265,f(265));txt(150,99,'same height',red);txt(325,173,'slope 0',green)
 elif mode in ['secant','mvt']:
  line(70,f(70),330,f(330),red,True,3)
  if mode=='secant':
   line(70,f(70),330,f(70));line(330,f(70),330,f(330));txt(210,175,'Δx');txt(352,115,'Δy')
  else:
   line(95,f(200)+105*100/310,355,f(200)-155*100/310,green,False,3);dot(200,f(200));txt(132,69,'secant',red);txt(301,169,'tangent',green)
  for x in [70,330]:dot(x,f(x))
 else:
  line(219,f(305)+86,358,f(305)-53,red,True,3)
  if mode=='normal':line(250,f(305)-55,390,f(305)+85,green,False,3);txt(201,53,'normal',green)
  else:txt(157,92,'tangent',red);line(200,97,268,129,grey)
  dot(305,f(305))
 save(mode,dict(secant='The dashed secant has slope Δy divided by Δx.',tangent='The dashed tangent matches the curve in height and slope at the marked point.',mvt='The solid tangent at the interior point is parallel to the dashed secant.',rolle='The tangent at the minimum is horizontal, parallel to the chord joining equal endpoint heights.',normal='The solid normal is perpendicular to the dashed tangent.')[mode])
for name,title,fn,alt in [
 ('corner','A corner at the origin',lambda t:abs(t),'The graph of |x| has slopes −1 and 1 on opposite sides of zero.'),
 ('cusp','A cusp at the origin',lambda t:abs(t)**(2/3),'For y = |x|^(2/3), slopes tend to negative infinity from the left and positive infinity from the right.'),
 ('vertical','A vertical tangent',lambda t:copysign(abs(t)**(1/3),t),'The cube root curve has a vertical tangent at zero. Slopes become large and positive on both sides.'),
 ('cubic','A stationary inflection point',lambda t:t**3,'The graph of x³ changes concavity at zero but keeps increasing. Its tangent there is horizontal.'),
 ('up','Concave up',lambda t:t*t,'Along the parabola the tangent slopes increase from negative through zero to positive.'),
 ('down','Concave down',lambda t:1-t*t,'The tangent slopes decrease from positive through zero to negative.')]:
 start(title);y=112 if name in ['vertical','cubic'] else 173
 axes(210,y);scale=68 if y==112 else 120
 def point(t):return 210+150*t,y-scale*fn(t)
 if name=='vertical':path([point((i/70)**3) for i in range(-70,71)]);line(210,44,210,180,red,True,3)
 else:path([point(i/70) for i in range(-70,71)])
 if name in ['up','down','cubic']:
  for t in ([-.65,0,.65] if name!='cubic' else [0]):
   x,p=point(t);m=(1 if name=='down' else -1)*2*t*scale/150
   line(x-39,p-39*m,x+39,p+39*m,red,True,2.5)
 dot(*point(0));save(name,alt)
start('The derivative records slope')
axes(210,124);curve(lambda x:168-(x-210)**2/260,40,380);line(40,182,380,66,red,True,3)
txt(114,63,'f(x) = x²',blue);txt(268,78,'f′(x) = 2x',red);dot(210,124,False,red)
save('derivative','The derivative of x² is negative to the left of zero and positive to the right.')
start('A product as the area of a rectangle')
for a,b,c,d,col in [(52,72,268,170,mint),(268,72,331,170,peach),(52,42,268,72,peach),(268,42,331,72,'#fff0bc')]:
 path([(a,b),(c,b),(c,d),(a,d),(a,b)],ink,False,col,1.3)
txt(160,129,'f g');txt(300,129,'g Δf');txt(160,63,'f Δg');txt(301,63,'Δf Δg',ink,13);txt(160,191,'f');txt(300,191,'Δf');txt(353,127,'g');txt(353,63,'Δg')
save('product','Two strips contribute f Δg and g Δf. The small corner has area Δf Δg.')
start('One radian on a unit circle')
dot(163,115,True,grey,73)
line(163,115,236,115);line(163,115,163+73*cos(1),115-73*sin(1))
path([(163+73*cos(i/50),115-73*sin(i/50)) for i in range(51)],red,w=5)
txt(194,130,'1');txt(191,104,'θ',ink,14);txt(312,76,'arc length 1',red);txt(312,119,'θ = 1 rad')
save('radian','An arc as long as the radius subtends one radian at the centre.')
start('Follow the input through two functions')
for x,s in [(52,'x'),(196,'g(x)'),(355,'f(g(x))')]:
 dot(x,107,True,green,37);txt(x,113,s)
for x,X,s in [(92,156,'g'),(236,315,'f')]:
 line(x,107,X,107);path([(X-9,101),(X,107),(X-9,113)],ink);txt((x+X)/2,91,s)
txt(210,184,'Multiply the two local rates',green)
save('chain','Apply g first, then f. The derivative is the product of the outer rate at g(x) and the inner rate at x.')
start('One circle, two branches')
axes(174,114)
for k,c in [(1,blue),(-1,red)]:path([(174+72*cos(i*pi/80),114-k*72*sin(i*pi/80)) for i in range(81)],c)
line(210,42,210,187,ink,True)
for k,c,s in [(1,blue,'upper branch'),(-1,red,'lower branch')]:
 y=114-36*sqrt(3)*k;dot(210,y,False,c);txt(320,y+5,s,c)
save('branches','A vertical line through the interior of the circle meets two branches at the same input.')
start('A ladder of fixed length')
line(69,41,69,164);line(69,164,380,164);line(69,48,314,164,blue,False,5)
line(69,87,69+sqrt(245**2+116**2-77**2),164,green,True,3);txt(220,82,'fixed length',blue);txt(40,118,'y');txt(192,186,'x');txt(334,122,'x² + y²',ink,15);txt(334,143,'= L²',ink,15)
save('ladder','As the foot slides away from the wall, the top moves down. The squared distances sum to the fixed length squared.')
start('Similar triangles in a conical cup')
path([(80,45),(193,183),(306,45)],ink);line(80,45,306,45,grey)
path([(136.5,114),(193,183),(249.5,114),(136.5,114)],blue,False,'#cfe4ff',2)
line(193,45,193,183,ink,True);txt(249,63,'R');txt(222,107,'r');txt(178,143,'h');txt(340,119,'r/h = R/H');line(62,45,62,183);txt(43,120,'H')
save('cone','The water and cup have the same radius-to-height ratio. At half the height, the radius is halved.')
start('A stable equilibrium')
line(32,100,388,100,grey)
for x,X in [(51,178),(369,242)]:
 line(x,100,X,100,blue,False,4);k=copysign(1,X-x);path([(X-k*13,92),(X,100),(X-k*13,108)])
dot(210,100,False,green);txt(210,77,'K');txt(106,143,'growth');txt(315,143,'decline');txt(210,180,'population',green)
save('stable','For positive populations in the logistic model, growth below K and decline above K move the population toward K.')
start('Local and absolute extrema')
p=[(42,145),(133,81),(239,160),(374,48)]
path(p)
for (x,y),s in zip(p,['start','local max','lowest','highest']):
 dot(x,y);txt(x-52 if s=='highest' else x,y+(25 if s in ['start','lowest'] else 6 if s=='highest' else -15),s,ink,14)
save('extrema','An interior peak is a local maximum. The right endpoint is higher. The interior valley is the absolute minimum.')
start('Slope signs on either side of a peak')
curve(lambda x:58+(x-210)**2/270)
dot(210,58);txt(210,87,'f′ = 0');txt(78,71,'f′ > 0',green);txt(345,71,'f′ < 0',red);txt(210,175,'increasing   →   decreasing')
save('peak','A change in the derivative from positive to negative gives a local maximum.')
start('Approaching a sloping line')
line(31,165,391,55,red,True,3)
for x,y in [(30,170),(250,390)]:curve(lambda t:165-(t-31)*110/360-1720/(t-210),x,y)
save('slant','The vertical gap between the graph and the dashed sloping line tends to zero at each end.')
start('Cut and fold an open box')
for a,b in [(74,45),(74,141),(290,45),(290,141)]:
 path([(a,b),(a+40,b),(a+40,b+40),(a,b+40),(a,b)],red,False,peach,1.4);txt(a+20,b+25,'x',red)
path([(114,45),(290,45),(290,85),(330,85),(330,141),(290,141),(290,181),(114,181),(114,141),(74,141),(74,85),(114,85),(114,45)],green)
path([(114,85),(290,85),(290,141),(114,141),(114,85)],ink,True,mint,1.5);txt(202,119,'base')
save('box','Removing four squares of side x gives height x and reduces each base dimension by 2x.')
start('Revenue, cost and profit')
axes(50,178);line(50,178,367,45,blue,False,3);line(50,133,367,98,red,True,3);line(320,65,320,103,green,False,5)
txt(220,70,'revenue',blue);txt(249,143,'cost',red);txt(357,91,'profit',green);txt(327,197,'quantity')
save('profit','Where revenue exceeds cost, the vertical gap is positive profit. At the intersection profit is zero.')
for k,title,name in [(0,'Left endpoints','left'),(.5,'Midpoints','mid'),(1,'Right endpoints','right')]:
 start(title+' on four equal subintervals')
 axes(56,168)
 f=lambda x:168-120*((x-56)/304)**2
 for i in range(4):
  a=56+76*i;x=a+76*k;y=f(x)
  path([(a,168),(a,y),(a+76,y),(a+76,168),(a,168)],green,False,mint,1.7)
  dot(x,y,False,red,4)
 curve(f,56,360)
 for i in range(5):txt(56+76*i,190,['0','¼','½','¾','1'][i])
 save(name,title+' determine the sampled heights for four rectangles approximating area under the graph of x².')
for absolute in [False,True]:
 start('Add both magnitudes' if absolute else 'Opposite signs cancel')
 axes()
 for k in [-1,1]:
  y=45 if absolute or k==1 else 179;x=210+152*k
  path([(210,112),(x,y),(x,112),(210,112)],ink,False,mint if y==45 else peach,1.4)
  txt(210+k*113,98 if y==45 else 141,'+' if y==45 else '−',ink,22)
 save('total' if absolute else 'signed','Reflect the negative part above the axis. The two equal triangles now add.' if absolute else 'The two congruent triangles have opposite signs, giving zero signed area.')
start('Accumulation up to a moving endpoint')
axes(50,165);f=lambda x:150-(x-51)**2/1050
path([(79,165)]+[(x,f(x)) for x in range(79,286)]+[(285,165)],fill=mint,w=0)
curve(f,51,377);line(79,165,79,f(79));line(285,165,285,f(285),red,False,3);dot(285,f(285))
txt(79,188,'a');txt(285,188,'x');txt(181,145,'g(x)');txt(284,62,'f(x)',blue)
save('acc','The area from a to x is g(x). Moving the right edge changes this area at rate f(x).')
start('A family of antiderivatives')
for k,c in enumerate([blue,green,red]):
 curve(lambda x:175-37*k-(x-173)**2/390,43,314,c,k==1)
 txt(350,130-37*k,['F − 1','F','F + 1'][k],c)
save('family','Adding a constant shifts the curve vertically while leaving its slope unchanged at every input.')
start('Decreasing substitution  u = 4 − x²')
for x,s in [(66,'0'),(210,'1'),(354,'2')]:txt(x,59,s);dot(x,77)
for x,s in [(66,'0'),(282,'3'),(354,'4')]:txt(x,189,s);dot(x,160,False,green)
txt(27,81,'x');txt(27,165,'u')
for x,y in [(66,354),(210,282),(354,66)]:
 line(x,77,y,160,ink,False,1.6)
save('sub','The x endpoints 0 and 2 map to 4 and 0 respectively. The order of the limits reverses.')
for kind in ['vertical','horizontal']:
 start('Top minus bottom' if kind=='vertical' else 'Right minus left')
 axes(77,177)
 p=[(77+258*(1-(i/70)**2),110+i*.95) for i in range(-70,71)]
 path(p,blue,False,'#dfedff');line(77,43.5,77,176.5,blue,False,3)
 if kind=='vertical':
  x=77+258*.75
  line(x,76.75,x,143.25,green,False,5);txt(x,62,'top');txt(x,163,'bottom')
 else:
  line(77,110,335,110,green,False,5);txt(46,115,'left');txt(369,115,'right')
 save(kind+'-slice','A vertical slice joins the lower and upper branches of the parabola.' if kind=='vertical' else 'A horizontal slice runs from the vertical axis to the right boundary of the same region.')
start('The upper curve changes at zero')
axes()
for k in [-1,1]:
 pts=[(210+k*163*i/80,112-k*66*(i/80)**3) for i in range(81)]
 path(pts+[pts[0]],green,False,mint,1.2);path(pts)
line(47,178,373,46,red,True,3)
for x,y in [(47,178),(210,112),(373,46)]:dot(x,y,False,ink,3)
txt(114,77,'x³ above',blue);txt(306,149,'x above',red)
save('cross','Between −1 and 0 the cubic lies above the line. Between 0 and 1 the line lies above the cubic.')
start('Position and direction of motion')
axes(52,166);curve(lambda x:166-113*(1-((x-210)/158)**2),52,368)
line(163,53,257,53,red,True,3);dot(210,53)
txt(105,67,'v > 0');txt(315,67,'v < 0');txt(210,92,'v = 0',red);txt(338,190,'time')
save('motion','Height rises, reaches a maximum and falls. Velocity changes from positive through zero to negative.')
start('Three cycles in the time of one')
axes(43,114)
for k,col in [(1,blue),(3,red)]:curve(lambda x:114-47*sin(k*(x-43)*pi/170),43,383,col,k==3,170)
txt(100,190,'sin x',blue);txt(272,190,'sin(3x) dashed',red)
save('cycles','From zero to 2π, sine completes one cycle and sin(3x) completes three.')
start('One fixed ratio of reaction rates')
txt(210,67,'2 H₂   +   O₂   →   2 H₂O',ink,21)
for x,n,s in [(85,2,'H₂ used'),(210,1,'O₂ used'),(335,2,'H₂O made')]:
 for i in range(n):dot(x+30*(i-(n-1)/2),108,False,green if x==335 else blue,10)
 txt(x,146,s)
txt(210,183,'Each dot represents one mole.',green)
save('reaction','Two moles of hydrogen react with one mole of oxygen to produce two moles of water.')
start('Two points determine a slope')
line(68,164,358,164,grey,True);line(358,164,358,48,grey,True)
line(44,173.6,382,38.4,blue,False,3)
dot(68,164);dot(358,48)
txt(75,138,'(1, 2)');txt(299,54,'(4, 4)');txt(210,187,'run = 3');txt(310,126,'rise = 2')
save('slope','A run of 3 and a rise of 2 give slope 2/3.')
start('A constant multiple changes the slope')
axes(80,166)
line(80,166,363,113,blue,False,3);line(80,166,363,60,red,True,3)
txt(279,69,'2f',red);txt(295,152,'f',blue)
save('multiple','Doubling each output doubles the slope of this line.')
