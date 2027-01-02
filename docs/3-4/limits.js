'use strict';
const $=id=>document.getElementById(id);
const far=[10,20,50,100,200,500,1000],near=[.5,.25,.1,.05,.01,.005,.001];
const fmt=x=>String(+x.toFixed(8)).replace('-','−');
const cases=[
 [x=>(3*x*x-8*x+2)/(x*x+6*x-5),
 'Both ends approach 3. Vertical asymptotes occur at x = −3 ± √14.',
 'Which end approaches its limit from above? Does crossing a horizontal asymptote rule it out?',
 'Divide by x². The ratio (3 − 8/x + 2/x²)/(1 + 6/x − 5/x²) tends to 3 at both ends. The graph crosses y = 3 at x = 17/26. The denominator vanishes at −3 ± √14 with no cancellation.'],
 [x=>x/Math.sqrt(9*x*x+1),
 'Left limit at −∞: −1/3. Right limit at +∞: 1/3.',
 'Why do the two limits have opposite signs?',
 'Since √(x²) = |x|, divide by |x| to get (x/|x|)/√(9 + 1/x²). The numerator is −1 on the left and 1 on the right.'],
 [x=>x===2?NaN:1+4/(x-1),
 'Both ends approach 1. There is a vertical asymptote at x = 1 and a hole at (2, 5).',
 'Both 1 and 2 make the denominator zero. Use the two close-up views to investigate each one.',
 'Cancel the common factor x − 2 to obtain 1 + 4/(x − 1), valid only for x ≠ 1, 2. The fraction tends to zero at either end. At 1 it grows without bound in magnitude. At 2 the simplified expression gives the limiting height 5, but the original function remains undefined.']
];
let board;
function render(){
 const i=$('example').selectedIndex,k=+$('step').value,v=i===2?$('view').selectedIndex:0;
 const [f,answer,ask,reason]=cases[i],d=(v?near:far)[k],L=v-d,R=v+d,show=$('show').checked;
 const w=v?1.3*d:1.2*d;
 const top=v===1?1.22*(4/d+1):v===2?5+10*d:i===1?.52:12;
 const bottom=v===1?-top:v===2?5-10*d:i===1?-.52:-6;
 $('local').hidden=i!==2;$('key').hidden=$('answer').hidden=!show;
 $('hole').hidden=i!==2||v===1;
 $('next').disabled=k===6;$('next').textContent=v?'Move closer':'Move farther out';
 $('distance').textContent=(v?'Distance from '+v:'Magnitude of x')+' = '+fmt(d);
 $('step').setAttribute('aria-valuetext',$('distance').textContent);
 $('xl').textContent=fmt(L);$('xr').textContent=fmt(R);
 $('yl').textContent=fmt(f(L));$('yr').textContent=fmt(f(R));
 $('note').textContent=(v?'The scale changes. Neither sample is at x = '+v+'.': 'The horizontal scale changes. Features near zero may merge.')+' Values are rounded.';
 $('answer').textContent=v===1?'As x → 1⁻, f(x) → −∞. As x → 1⁺, f(x) → +∞.':v===2?'Both sides approach 5. The open circle is a hole, not a vertical asymptote.':answer;
 $('ask').textContent=v?'Compare the signs and sizes of the two outputs as the distance shrinks.':ask;$('reason').textContent=reason;
 if(!window.JXG){$('plot').textContent='Diagram unavailable. Use the sample table.';return}
 if(board)JXG.JSXGraph.freeBoard(board);
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:[v-w,top,v+w,bottom],axis:true,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const add=(type,args,style)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...style});
 const line=(p,q,color='#798783')=>add('segment',[p,q],{strokeColor:color,dash:2,strokeWidth:1.6});
 const red='#ac3829',blue='#1553b7',ink='#183633';
 if(show){
  for(const y of i===1?[-1/3,1/3]:[i===0?3:1])line([v-w,y],[v+w,y],red);
  for(const x of i===0?[-3-Math.sqrt(14),-3+Math.sqrt(14)]:i===2?[1]:[])if(Math.abs(x-v)<w)line([x,bottom],[x,top],red);
 }
 const curve=(a,b)=>{if(b>a)add('functiongraph',[i===2?x=>1+4/(x-1):f,a,b],{strokeWidth:3,strokeColor:blue})};
 if(i===0){
  const a=-3-Math.sqrt(14),b=-3+Math.sqrt(14);
  curve(-w,a-.001);curve(a+.001,b-.001);curve(b+.001,w);
 }else if(i===2&&v!==2){curve(v-w,1-.0001);curve(1+.0001,v+w)}
 else curve(v-w,v+w);
 for(const x of [L,R]){
  line([x,Math.max(bottom,0)],[x,f(x)]);
  add('point',[x,f(x)],{size:3,color:ink});
 }
 if(i===2&&v!==1)add('point',[2,5],{size:4,strokeColor:blue,fillColor:'white',layer:9});
 board.unsuspendUpdate();
}
function reset(){ $('step').value=0;$('why').open=false;$('show').checked=false;render() }
$('next').onclick=()=>{$('step').value++;render()};
$('step').oninput=$('show').onchange=render;
$('view').onchange=$('reset').onclick=reset;
$('example').onchange=()=>{$('view').selectedIndex=0;reset()};
reset();
