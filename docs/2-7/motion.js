'use strict';
const $=id=>document.getElementById(id);
const position=t=>t*(t-6)**2,velocity=t=>3*(t-2)*(t-6),acceleration=t=>6*(t-4);
const fmt=n=>String(+n.toFixed(3)).replace('-','−');
const boards=[];
let t=3,frame=null;
function graph(id,f,color,top,bottom){
 if(!window.JXG){$(id).textContent='Graph unavailable. Use the numerical readout.';return}
 const b=JXG.JSXGraph.initBoard(id,{boundingbox:[-.98,top,8.4,bottom],axis:false,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 boards.push(b);b.suspendUpdate();
 const add=(type,args,style)=>b.create(type,args,{fixed:true,highlight:false,withLabel:false,...style});
 const segment=(p,q,opts)=>add('segment',[p,q],{strokeColor:'#93aaa4',strokeWidth:1,...opts});
 const label=(x,y,s)=>add('text',[x,y,s],{strokeColor:'#183633',fontSize:12,anchorX:'middle',anchorY:'middle'});
 const step=(top-bottom)/10;
 for(const n of (id==='velocity'?[-12,0,12,24,36]:[-24,-12,0,12,24])){
  segment([0,n],[8,n],{strokeColor:n?'#dce5e2':'#183633'});label(-.47,n,fmt(n));
 }
 for(const n of [0,2,4,6,8]){
  segment([n,bottom+step*1.25],[n,top-step*.5],{dash:2});label(n,bottom+step*.58,String(n));
 }
 add('functiongraph',[f,0,8],{strokeColor:color,strokeWidth:3});
 const overlay=()=>$('speed').checked;
 if(id==='velocity'){
  add('functiongraph',[x=>Math.abs(f(x)),0,8],{strokeColor:'#135e50',strokeWidth:3,dash:3,visible:overlay});
  add('point',[()=>t,()=>Math.abs(f(t))],{size:5,fillColor:'white',strokeColor:'#135e50',visible:overlay});
 }
 segment([()=>t,bottom+step*1.25],[()=>t,top-step*.4],{strokeColor:'#183633',strokeWidth:2});
 add('point',[()=>t,()=>f(t)],{color,size:3});
 b.unsuspendUpdate();
}
function state(x){
 if(x===2)return 'At rest · turning from right to left';
 if(x===6)return 'At rest · turning from left to right';
 if(x===4)return 'Moving left · speed reaches a local maximum';
 return (velocity(x)>0?'Moving right':'Moving left')+(velocity(x)*acceleration(x)>0?' · speeding up':' · slowing down');
}
function render(){
 t=Number($('time').value);
 $('clock').textContent=t.toFixed(2)+' s';
 $('position').textContent=fmt(position(t))+' m';
 $('ball').style.left=position(t)*100/32+'%';
 $('v').textContent='Velocity  '+fmt(velocity(t))+' m/s';
 $('a').textContent='Acceleration  '+fmt(acceleration(t))+' m/s²';
 $('magnitude').textContent='Speed  '+fmt(Math.abs(velocity(t)))+' m/s';
 $('state').textContent=state(t);
 for(const b of boards)b.update();
}
function pause(){
 if(frame!==null)cancelAnimationFrame(frame);
 frame=null;$('play').textContent='Play';$('reading').setAttribute('aria-live','polite');
}
function seek(x){pause();$('time').value=x;render()}
$('play').onclick=()=>{
 if(frame!==null){pause();return}
 const start=performance.now(),initial=t===8?0:t;
 $('play').textContent='Pause';$('reading').setAttribute('aria-live','off');
 function tick(now){
  $('time').value=Math.min(8,initial+Math.max(0,now-start)/1000);
  render();
  if(t>=8)pause();else frame=requestAnimationFrame(tick);
 }
 frame=requestAnimationFrame(tick);
};
$('time').oninput=()=>seek($('time').value);
$('speed').onchange=render;
$('reset').onclick=()=>{$('speed').checked=false;seek(0)};
for(const button of $('times').children)button.onclick=()=>seek(parseInt(button.textContent,10));
graph('velocity',velocity,'#1553b7',42,-24);
graph('acceleration',acceleration,'#ac3829',30,-38);
render();
