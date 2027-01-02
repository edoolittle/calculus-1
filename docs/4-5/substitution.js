'use strict';
const $=id=>document.getElementById(id),fmt=z=>String(+z.toFixed(4));
const root=z=>Math.sqrt(Math.max(0,z));
const cases=[
 {B:Math.PI/2,U:1,H:.55,K:1,f:x=>Math.cos(x)*Math.sin(Math.sin(x)),g:Math.sin,h:Math.sin,
 F:b=>1-Math.cos(Math.sin(b)),G:u=>1-Math.cos(u),
 fx:'cos x sin(sin x)',fu:'sin u',rule:'u = sin x,  du = cos x dx',
 ask:'As b approaches π/2, why does the green endpoint slow down?',
 why:'The rate of change of sin b is cos b, which approaches zero. The factor cos x dx becomes du. The limits 0 and b become 0 and sin b.',
 answer:'At b = π/2, integrate sin u from 0 to 1. The antiderivative −cos u gives 1 − cos 1.'},
 {B:2,U:4,H:2.4,K:1.2,f:x=>x*root(4-x*x),g:x=>4-x*x,h:u=>root(u)/2,
 F:b=>(8-root(4-b*b)**3)/3,G:u=>8/3-u**1.5/3,
 fx:'x√(4 − x²)',fu:'½√u',rule:'u = 4 − x²,  du = −2x dx',reverse:true,
 ask:'Here a = 2. Why does the green region grow from right to left?',
 why:'As x goes from 0 to b, u decreases from 4 to 4 − b². The factor x dx becomes −½ du. Swapping the limits absorbs the minus sign, so the lower graph shows ½√u from 4 − b² to 4.',
 answer:'At b = 2, evaluate u^(3/2)/3 from 0 to 4 to get 8/3. In general the result is a³/3 for a > 0.'},
 {B:4,U:9,H:1.6,K:.8,f:x=>x/Math.sqrt(1+2*x),g:x=>1+2*x,h:u=>(u-1)/(4*Math.sqrt(u)),
 F:b=>((b-1)*Math.sqrt(1+2*b)+1)/3,G:u=>u**1.5/6-Math.sqrt(u)/2+1/3,
 fx:'x/√(1 + 2x)',fu:'(u − 1)/(4√u)',rule:'u = 1 + 2x,  du = 2 dx',
 ask:'The lower interval is twice as wide. What happens to the height?',
 why:'Replace both x and dx. Since x = (u − 1)/2 and dx = du/2, the two factors of ½ give ¼. The new interval starts at 1.',
 answer:'At b = 4, evaluate u^(3/2)/6 − √u/2 from 1 to 9 to get 10/3.'},
 {B:1,U:1,H:.8,K:.6,f:x=>x*root(1-x**4),g:x=>x*x,h:u=>root(1-u*u),
 F:b=>(b*b*root(1-b**4)+Math.asin(b*b))/4,G:u=>(u*root(1-u*u)+Math.asin(u))/4,
 fx:'x√(1 − x⁴)',fu:'√(1 − u²)',rule:'u = x²,  du = 2x dx',half:true,
 ask:'Select Full interval. What familiar shape appears below? Why do we need half its area?',
 why:'Since x⁴ = u² and x dx = ½ du, the integral is half the shaded area under the unit quarter-circle. The axes use different scales.',
 answer:'At b = 1, the quarter-circle has area π/4. Multiplying by ½ gives π/8.'}
];
let c,b,u,boards=[];
function draw(original){
 const l=original?0:Math.min(c.g(0),c.g(c.B)),r=original?c.B:c.U;
 const f=original?c.f:c.h,H=original?c.H:c.K,w=r-l;
 const color=original?'#1553b7':'#12664f',p=()=>original?b:u;
 const board=JXG.JSXGraph.initBoard(original?'original':'changed',{boundingbox:[l-.16*w,H,r+.1*w,-.2*H],showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 boards.push(board);board.suspendUpdate();
 const add=(type,args,opt)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...opt});
 const line=(a,d,opt)=>add('segment',[a,d],{strokeWidth:1,strokeColor:'#183633',...opt});
 const label=(x,y,s)=>add('text',[x,y,s],{anchorX:'middle',fontSize:12,strokeColor:'#183633'});
 line([l,0],[r+.04*w,0]);line([l,0],[l,H]);
 for(let i=0;i<=4;i++){
  const z=l+i*w/4;
  line([z,0],[z,-.025*H]);label(z,-.09*H,original&&c===cases[0]?['0','π/8','π/4','3π/8','π/2'][i]:fmt(z));
 }
 label(r+.055*w,.055*H,original?'x':'u');
 for(let i=1;i<=3;i++){
  const y=i*H/4;
  line([l,y],[r,y],{strokeColor:'#dce7e3',layer:1});label(l-.08*w,y,fmt(y));
 }
 const fill=add('curve',[[0],[0]],{strokeWidth:0,fillColor:color,fillOpacity:.24,layer:2});
 fill.updateDataArray=function(){
  const a=original?0:c.g(0),z=p();
  const xs=Array.from({length:241},(_,i)=>a+(z-a)*i/240);
  this.dataX=[a,...xs,z,a];this.dataY=[0,...xs.map(f),0,0];
 };
 add('functiongraph',[f,l,r],{strokeColor:color,strokeWidth:3});
 line([p,0],[p,H],{strokeColor:color,dash:2});
 line([p,0],[p,()=>f(p())],{strokeColor:color,strokeWidth:2});
 add('point',[p,()=>f(p())],{size:3,color});
 board.unsuspendUpdate();
}
function update(){
 const frac=+$('end').value/100;
 b=c.B*frac;u=c.g(b);
 const x=c===cases[0]&&frac===1?'π/2':fmt(b);
 $('value').textContent=x;
 $('end').setAttribute('aria-valuetext',x);
 $('xb').textContent='x from 0 to '+x;
 $('ub').textContent='u from '+fmt(c.g(0))+' to '+fmt(u);
 $('before').textContent='Blue area ≈ '+fmt(c.F(b));
 $('after').textContent=c.reverse?'Swap limits · '+fmt(u)+' to 4':c.half?'Green area ≈ '+fmt(2*c.G(u)):'New limits · '+fmt(c.g(0))+' to '+fmt(u);
 $('total').textContent=(c.half?'½ × green area':'Green area')+' ≈ '+fmt(c.G(u));
 boards.forEach(q=>q.update());
}
function reset(){
 boards.forEach(q=>JXG.JSXGraph.freeBoard(q));boards=[];
 c=cases[$('example').selectedIndex];
 $('end').value=50;
 for(const id of ['fx','fu','rule','ask','why','answer'])$(id).textContent=c[id];
 document.querySelector('details').open=false;
 update();
 if(!window.JXG){$('original').textContent='Graphs unavailable. Use the numerical comparison.';return}
 draw(true);draw(false);
}
$('example').onchange=reset;$('end').oninput=update;
['start','half','full'].forEach((id,i)=>$(id).onclick=()=>{$('end').value=i*50;update()});
reset();
