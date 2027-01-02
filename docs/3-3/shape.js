'use strict';
const $=id=>document.getElementById(id);
const r=1/Math.sqrt(3);
const cases=[
 [[x=>x**4-2*x*x-3,x=>4*x*(x*x-1),x=>12*x*x-4],1.8,[[-5,2],[-20,20],[-10,40]],[-1,-r,0,r,1],
 'Compare x = 0 and x = 1/√3. Which derivative changes sign at each point?',
 'f′(x) = 4x(x − 1)(x + 1). Its sign changes at −1, 0 and 1. The two minima have height −4 and the local maximum has height −3. The sign of f″(x) = 12x² − 4 changes at ±1/√3, giving two inflection points at height −32/9.'],
 [[x=>x**3,x=>3*x*x,x=>6*x],1.5,[[-4,4],[-2,8],[-11,11]],[0],
 'Does a horizontal tangent at zero give an extremum?',
 'f′(x) = 3x² is positive on both sides of zero. The function keeps increasing. Since f″(x) = 6x changes sign, the origin is a stationary inflection point.'],
 [[x=>x**4,x=>4*x**3,x=>12*x*x],1.5,[[-1.5,6.5],[-16,16],[-7,32]],[0],
 'Compare the origin with that of x³. Both derivatives vanish. What changes across zero?',
 'f′(x) = 4x³ changes from negative to positive, giving a minimum. The second derivative test is inconclusive at zero. Since f″(x) = 12x² is positive on both sides, there is no inflection point.'],
 [[x=>x*x/(x*x+3),x=>6*x/(x*x+3)**2,x=>18*(1-x*x)/(x*x+3)**3],3,[[-.25,1],[-.5,.5],[-.25,.85]],[-1,0,1],
 'Where does the curve rise while its slope decreases?',
 'f′(x) = 6x/(x² + 3)² and f″(x) = 18(1 − x²)/(x² + 3)³. For x > 1 the slope is positive but decreasing. The curve changes concavity at −1 and 1.']
];
let x,fn,span,boxes,zeros,stops,boards=[];
const zero=v=>Math.abs(v)<1e-10;
const fmt=v=>String(+v.toFixed(5)).replace('-','−');
const label=v=>Math.abs(v)===r?(v<0?'−':'')+'1/√3':fmt(v);
const colours=['#183633','#1553b7','#ac3829'];
function draw(){
 boards.forEach(b=>JXG.JSXGraph.freeBoard(b));boards=[];
 boxes.forEach(([low,high],k)=>{
  if(!window.JXG){$('p'+k).textContent='Graph unavailable. Use the values and sign descriptions.';return}
  const b=JXG.JSXGraph.initBoard('p'+k,{boundingbox:[-span*1.12,high,span*1.12,low],axis:false,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
  boards.push(b);b.suspendUpdate();
  const add=(type,args,style)=>b.create(type,args,{fixed:true,highlight:false,withLabel:false,...style});
  const line=(p,q,opts)=>add('segment',[p,q],{strokeWidth:1,strokeColor:'#83948f',...opts});
  line([-span,0],[span,0]);line([0,low],[0,high]);
  for(const t of [-span,0,span])add('text',[t,low+.09*(high-low),fmt(t)],{fontSize:11,anchorX:'middle',strokeColor:'#364f4a'});
  for(const z of zeros){
   const colour=zero(fn[1](z))?colours[1]:colours[2];
   line([z,low],[z,high],{dash:2,strokeColor:colour,visible:()=>$('guides').checked});
   if(k&&zero(fn[k](z)))add('point',[z,0],{size:3,color:colours[k],visible:()=>$('guides').checked});
  }
  add('functiongraph',[fn[k],-span,span],{strokeColor:colours[k],strokeWidth:3});
  line([()=>x,low],[()=>x,high],{strokeColor:'#80531c',strokeWidth:2});
  if(k<2)add('line',[[()=>x,()=>fn[k](x)],[()=>x+1,()=>fn[k](x)+fn[k+1](x)]],{strokeColor:colours[k+1],strokeWidth:2,dash:3});
  add('point',[()=>x,()=>fn[k](x)],{size:4,color:colours[k]});
  b.unsuspendUpdate();
 });
}
function update(rebuild=false){
 x=stops[+$('position').value];
 $('value').textContent=label(x);$('position').setAttribute('aria-valuetext',label(x));
 fn.forEach((f,k)=>$('n'+k).textContent=['f','f′','f″'][k]+'(x) ≈ '+fmt(f(x)));
 const m=fn[1](x),q=fn[2](x);
 const change=k=>fn[k](x-.001)*fn[k](x+.001)<0;
 $('slopeText').textContent=zero(m)?'f′ = 0 · horizontal tangent':m>0?'f′ > 0 · increasing':'f′ < 0 · decreasing';
 $('bend').textContent=zero(q)?'f″ = 0 · check both sides':q>0?'f″ > 0 · concave up':'f″ < 0 · concave down';
 $('special').textContent=[
  zero(m)?(change(1)?(fn[1](x+.001)>0?'Local minimum':'Local maximum'):'No local extremum'):'',
  zero(q)?(change(2)?'Inflection point':'No change of concavity'):''
 ].filter(Boolean).join(' · ');
 if(rebuild)draw();else boards.forEach(b=>b.update());
}
function reset(){
 const row=cases[$('example').selectedIndex];
 [fn,span,boxes,zeros]=row;
 stops=Array.from({length:span*200+1},(_,j)=>(j-span*100)/100);
 for(const z of zeros)if(!stops.includes(z))stops.push(z);
 stops.sort((a,b)=>a-b);
 $('position').max=stops.length-1;$('position').value=stops.indexOf(-.5);
 $('ask').textContent=row[4];$('reason').textContent=row[5];$('why').open=false;$('guides').checked=false;
 $('jumps').replaceChildren();
 for(const z of zeros.length===1?[-1,0,1]:zeros){
  const btn=document.createElement('button');btn.textContent=label(z);
  btn.onclick=()=>{$('position').value=stops.indexOf(z);update()};
  $('jumps').append(btn);
 }
 update(true);
}
$('position').oninput=$('guides').onchange=()=>update();
$('example').onchange=$('reset').onclick=reset;
reset();
