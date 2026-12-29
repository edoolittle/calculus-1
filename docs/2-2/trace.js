'use strict';
const $=id=>document.getElementById(id);
const cases=[
 [x=>x**3/3-x+1,x=>x*x-1,'x² − 1',2,[-.4,2.4],[-1.6,3.6],
 'Try −1, 0 and 1. Where is the tangent horizontal? Where does it slope down?',
 'The tangent is horizontal at −1 and 1. Between those inputs the slope is negative, so the derivative graph lies below the axis. Outside them the slope is positive.'],
 [x=>x**3,x=>3*x*x,'3x²',1.5,[-4,4],[-1,8],
 'Does a horizontal tangent always mean the function turns around?',
 'The slope is zero at the origin and positive on both sides. The function keeps increasing through its horizontal tangent.'],
 [Math.abs,x=>x===0?null:Math.sign(x),'−1 for x < 0, 1 for x > 0',2,[-.5,2.5],[-1.8,1.8],
 'Stop at zero. Is the corner a point with slope zero?',
 'The function is continuous at zero. The left slope is −1 and the right slope is 1, so there is no derivative there. Neither open circle belongs to the derivative graph.'],
 [Math.cos,x=>-Math.sin(x),'−sin x',Math.PI,[-1.5,1.5],[-1.5,1.5],
 'Angles are in radians. Where does cosine decrease most steeply?',
 'On this interval the most negative slope is −1 at π/2. The graph of cosine has horizontal tangents at −π, 0 and π.']
];
const fmt=x=>String(+x.toFixed(4)).replace('-','−');
const ink='#183633',blue='#1553b7',red='#ac3829';
let i,f,d,span,x,lo,hi,upper,lower;
function build(){
 if(!window.JXG){$('upper').textContent='Graphs unavailable. Use the numerical readout.';return;}
 if(upper){JXG.JSXGraph.freeBoard(upper);JXG.JSXGraph.freeBoard(lower)}
 const init=(id,[bottom,top])=>JXG.JSXGraph.initBoard(id,{boundingbox:[-span*1.13,top,span*1.13,bottom],axis:true,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 upper=init('upper',cases[i][4]);lower=init('lower',cases[i][5]);
 const add=(b,k,args,style)=>b.create(k,args,{fixed:true,highlight:false,withLabel:false,...style});
 for(const b of [upper,lower]){
  b.suspendUpdate();
  add(b,'line',[[()=>x,0],[()=>x,1]],{strokeColor:'#748880',dash:2,strokeWidth:1.5});
 }
 add(upper,'functiongraph',[f,-span,span],{strokeColor:ink,strokeWidth:3});
 const exists=()=>d(x)!==null;
 add(upper,'line',[[()=>x,()=>f(x)],[()=>x+1,()=>f(x)+(d(x)??0)]],{strokeColor:red,strokeWidth:2,dash:3,visible:exists});
 add(upper,'point',[()=>x,()=>f(x)],{color:ink,size:4});
 const start=()=>$('reveal').checked?-span:lo,end=()=>$('reveal').checked?span:hi;
 const curve=(fn,l,r)=>add(lower,'functiongraph',[fn,l,()=>r()>l()?r():l()+.000001],{visible:()=>r()>l(),strokeColor:blue,strokeWidth:3});
 if(i===2){
  curve(()=>-1,()=>Math.min(start(),0),()=>Math.min(end(),0));
  curve(()=>1,()=>Math.max(start(),0),()=>Math.max(end(),0));
  for(const s of [-1,1])add(lower,'point',[0,s],{size:4,strokeColor:blue,fillColor:'white',visible:()=>start()<=0&&end()>=0});
 }else curve(d,start,end);
 add(lower,'point',[()=>x,()=>d(x)??0],{color:blue,size:4,visible:exists});
 upper.unsuspendUpdate();lower.unsuspendUpdate();
}
function update(clear=false,rebuild=false){
 const tick=+$('position').value;
 x=i===3?tick*Math.PI/200:tick/100;
 lo=clear?x:Math.min(lo,x);hi=clear?x:Math.max(hi,x);
 const label=i===3?({[-200]:'−π',[-100]:'−π/2',0:'0',100:'π/2',200:'π'}[tick]||fmt(x)):fmt(x);
 const m=d(x);
 $('value').textContent=label;$('position').setAttribute('aria-valuetext',label);
 $('topLabel').textContent=m===null?'No tangent':'Slope '+fmt(m);
 $('bottomLabel').textContent=m===null?'Undefined':'Height '+fmt(m);
 $('point').textContent='Point on f   ('+label+', '+fmt(f(x))+')';
 $('slope').textContent=m===null?'f′(0) is undefined':'f′('+label+') = '+fmt(m);
 $('formula').textContent=$('reveal').checked?'f′(x) = '+cases[i][2]:'';
 if(rebuild)build();else if(upper){upper.update();lower.update()}
}
function reset(){
 i=$('example').selectedIndex;
 [f,d,,span]=cases[i];
 const max=i===1?150:200;
 $('position').min=-max;$('position').max=max;$('position').value=i===0?-150:-100;
 ['left','zero','right'].forEach((id,j)=>$(id).textContent=(i===3?['−π/2','0','π/2']:['−1','0','1'])[j]);
 $('reveal').checked=false;$('why').open=false;
 $('ask').textContent=cases[i][6];$('reason').textContent=cases[i][7]+' Values are rounded to four decimal places when needed.';
 update(true,true);
}
$('example').onchange=$('reset').onclick=reset;
$('position').oninput=$('reveal').onchange=()=>update();
$('clear').onclick=()=>{$('reveal').checked=false;update(true)};
['left','zero','right'].forEach((id,j)=>$(id).onclick=()=>{$('position').value=100*(j-1);update()});
reset();
