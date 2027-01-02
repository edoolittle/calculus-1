'use strict';
const $=id=>document.getElementById(id);
const pi=Math.PI;
const examples=[
 ['3x',x=>3*x,x=>3,'Compare 0, π/6 and π/3. Does a factor of 3 inside sine always triple the slope of sin x at the same x?',
 'The derivative is 3 cos(3x). At zero the slopes are 1 and 3. At π/6 the red tangent is horizontal. At π/3 the red slope is −3 while the blue slope is 1/2.'],
 ['−3x',x=>-3*x,x=>-3,'Compare the two slopes at zero. Which factor makes the red curve fall?',
 'The derivative is −3 cos(−3x). At zero the outer rate is 1 and the inner rate is −3.'],
 ['2x + π',x=>2*x+pi,x=>2,'The inner rate is positive. Why is the red slope negative at zero?',
 'The derivative is 2 cos(2x + π). At zero, evaluate cosine at π, where it equals −1.'],
 ['x² + 1',x=>x*x+1,x=>2*x,'Compare −π/6 with π/6. Which rate changes sign? At zero, which factor vanishes?',
 'The derivative is 2x cos(x² + 1). Opposite inputs give the same outer rate but opposite inner rates. At zero it is the inner rate that vanishes.']
];
const fmt=v=>String(+v.toFixed(4)).replace('-','−');
const labels={'-180':'−π/2','-120':'−π/3','-90':'−π/4','-60':'−π/6',0:'0',60:'π/6',90:'π/4',120:'π/3',180:'π/2'};
let board,x,g,dg,name;
const outer=t=>Math.cos(g(t)),y=t=>Math.sin(g(t)),slope=t=>outer(t)*dg(t);
const reveal=()=>$('show').checked;
function draw(){
 if(!window.JXG){$('plot').textContent='Graph unavailable. Use the input and numerical readout to compare slopes.';return;}
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:[-1.98,1.55,1.98,-1.55],axis:false,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const ink='#183633',blue='#1553b7',red='#ac3829';
 const add=(type,args,style)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...style});
 const segment=(a,b,style)=>add('segment',[a,b],{strokeWidth:1,strokeColor:ink,...style});
 const label=(a,b,str)=>add('text',[a,b,str],{anchorX:'middle',anchorY:'middle',fontSize:13,strokeColor:ink});
 segment([-1.75,0],[1.75,0]);segment([0,-1.27],[0,1.3]);
 for(const s of [-1,1]){
  segment([-pi/2,s],[pi/2,s],{dash:2,strokeColor:'#9aa9a6'});
  label(-1.78,s,fmt(s));
 }
 for(const t of [-180,-120,-60,0,60,120,180]){
  const a=t*pi/360;
  segment([a,-.04],[a,.04]);label(a,-1.39,labels[t]);
 }
 segment([()=>x,-1.25],[()=>x,1.25],{dash:2,strokeColor:'#5b706c',strokeWidth:2});
 function plot(fn,rate,color,dash,size){
  add('functiongraph',[fn,-pi/2,pi/2],{strokeWidth:3,strokeColor:color,dash});
  const end=s=>[()=>x+s*.39/Math.hypot(1,rate(x)),()=>fn(x)+s*.39*rate(x)/Math.hypot(1,rate(x))];
  segment(end(-1),end(1),{strokeColor:color,strokeWidth:5,visible:reveal});
  add('point',[()=>x,()=>fn(x)],{size,strokeColor:color,fillColor:size===6?'white':color,layer:9});
 }
 plot(Math.sin,Math.cos,blue,0,6);plot(y,slope,red,3,2);
 board.unsuspendUpdate();
}
function update(){
 const t=+$('input').value;x=t*pi/360;
 $('value').textContent=labels[t]??fmt(x);
 $('input').setAttribute('aria-valuetext',$('value').textContent+' radians');
 $('base').textContent='sin x = '+fmt(Math.sin(x))+(reveal()?' · slope '+fmt(Math.cos(x)):'');
 $('composite').textContent='u = '+fmt(g(x))+' · sin u = '+fmt(y(x));
 $('rates').hidden=!reveal();
 $('outside').textContent='Outer rate   dy/du = cos u = '+fmt(outer(x));
 $('inside').textContent='Inner rate   du/dx = '+fmt(dg(x));
 $('product').textContent='dy/dx = ('+fmt(outer(x))+') × ('+fmt(dg(x))+') ≈ '+fmt(slope(x));
 if(board)board.update();else draw();
}
function choose(){
 const row=examples[$('inner').selectedIndex];
 [name,g,dg]=row;
 $('legend').textContent='┄ sin('+name+')';
 $('ask').textContent=row[3];$('answer').textContent=row[4];
 $('input').value=0;$('why').open=false;
 update();
}
$('inner').onchange=choose;
$('show').onchange=$('input').oninput=update;
for(const [id,t] of Object.entries({left:-60,origin:0,right:60,third:120})){
 $(id).onclick=()=>{$('input').value=t;update()};
}
$('reset').onclick=()=>{$('show').checked=false;$('inner').selectedIndex=0;choose()};
choose();
