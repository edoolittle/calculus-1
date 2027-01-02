'use strict';
const $=id=>document.getElementById(id);
const gaps=[0,.001,.005,.01,.025,.05,.1,.125,.2,.25,.3,.4,.5];
const height=t=>t*(40-16*t);
const fmt=x=>String(+x.toFixed(6)).replace('-','−');
let sign=1, board;
function draw(a,h,v,show){
 if(!window.JXG){$('plot').textContent='Graph unavailable. Use the coordinates and slopes in the readout.';return;}
 if(board)JXG.JSXGraph.freeBoard(board);
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:[-.35,31,2.85,-5],axis:true,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const ink='#183633',blue='#1553b7',red='#ac3829';
 const add=(kind,args,style)=>board.create(kind,args,{fixed:true,highlight:false,withLabel:false,...style});
 const p=[a,height(a)],q=[a+h,height(a+h)];
 add('functiongraph',[height,0,2.5],{strokeColor:ink,strokeWidth:3});
 const guide=pt=>{if(pt[1]>0)add('segment',[[pt[0],0],pt],{strokeColor:'#687d76',dash:2,strokeWidth:1.5})};
 guide(p);
 if(show)add('line',[p,[a+1,p[1]+v]],{strokeColor:red,strokeWidth:3});
 if(h){
  guide(q);
  add('line',[p,q],{strokeColor:blue,dash:3,strokeWidth:2.5});
  add('point',q,{size:5,fillColor:'white',strokeColor:blue});
 }
 add('point',p,{size:3,color:ink});
 board.unsuspendUpdate();
}
function render(){
 const a=+$('time').value,edge=a===0||a===2.5;
 if(edge)sign=a===0?1:-1;
 const h=sign*gaps[+$('gap').value],t=a+h,v=40-32*a,show=$('show').checked;
 $('value').textContent=fmt(h)+' s';
 $('gap').setAttribute('aria-valuetext',fmt(h)+' seconds');
 $('near').disabled=!h;$('flip').disabled=edge||!h;
 $('points').textContent='P = ('+fmt(a)+', '+fmt(height(a))+') · Q = ('+fmt(t)+', '+fmt(height(t))+')';
 $('fraction').textContent=h?'Δs / Δt = ('+fmt(height(t)-height(a))+' ft) / ('+fmt(h)+' s)':'P and Q coincide. The quotient is 0/0.';
 $('rate').textContent=h?'Average velocity '+fmt(v-16*h)+' ft/s':'Average velocity undefined';
 $('instant').hidden=$('key').hidden=!show;
 $('instant').textContent='Velocity '+fmt(v)+' ft/s · Speed '+fmt(Math.abs(v))+' ft/s';
 $('ask').textContent=edge?(a===0?'Only later times are in the flight. Approach launch from the right.':'Only earlier times are in the flight. Approach landing from the left.') :
 a===1.25?'Switch sides. Why do opposite signs for the two secant slopes still allow a derivative?':
 'Compare 1 s and 1.5 s. How can the average velocity over that interval be zero while the ball moves?';
 draw(a,h,v,show);
}
$('near').onclick=()=>{$('gap').value=Math.max(0,+$('gap').value-2);render()};
$('flip').onclick=()=>{sign*=-1;render()};
$('time').onchange=()=>{sign=+$('time').value>=1.5?-1:1;render()};
$('gap').oninput=$('show').onchange=render;
$('reset').onclick=()=>{$('time').value='1';$('gap').value=12;$('show').checked=false;sign=1;render()};
render();
