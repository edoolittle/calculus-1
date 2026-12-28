'use strict';
const el=id=>document.getElementById(id);
const cubic=x=>x*x*x-3*x+1;
const fmt=x=>String(+x.toFixed(8)).replace('-','−');
const target=()=>Number(el('level').value)/10;
let board,a=1,b=2,step=0,log='';
function restart(){
 a=1;b=2;step=0;log='';render();
}
function bisect(){
 const m=(a+b)/2,v=cubic(m),N=target();
 log='Step '+(++step)+' · f('+fmt(m)+') ≈ '+fmt(v)+' '+(v<N?' < ':v>N?' > ':' = ')+fmt(N)+'. ';
 if(v<N)a=m;
 else if(v>N)b=m;
 else a=b=m;
 render();
}
function render(){
 const mode=el('mode').selectedIndex,N=target(),edge=Math.abs(N)===1;
 const jump=mode===1,poly=mode===2,hole=mode===0&&!el('fill').checked;
 const active=poly&&!edge;
 el('number').textContent=fmt(N);
 el('level').setAttribute('aria-valuetext',fmt(N));
 el('repair').hidden=mode!==0;
 el('bisect').hidden=!active;
 el('bisect').disabled=step>=12||a===b;
 el('formula').textContent=poly?'f(x) = x³ − 3x + 1':jump?'f(x) = −1 for x < 1.5, 1 for x ≥ 1.5':'f(x) = 2x − 3'+(hole?' for x ≠ 1.5':'');
 el('test').textContent=poly?'A polynomial is continuous on [1, 2].':jump?'At 1.5 the left limit is −1 and the right limit is 1. Changing one point cannot repair this jump.':hole?'Both sides approach 0 at 1.5, but f(1.5) is undefined.':'At 1.5 both sides approach 0 and f(1.5) = 0. The line is continuous on [1, 2].';
 el('result').textContent=edge?'The target equals f('+(N<0?1:2)+'). The strict IVT condition fails. '+(jump?'A whole stretch of the graph also has this height.':'Only the endpoint has this height.'):
 jump?'The IVT does not apply. This height is skipped.':
 hole?(N===0?'The IVT does not apply. The missing point is the only possible crossing.':'The IVT does not apply on [1, 2], yet the line reaches this height at c = '+fmt((N+3)/2)+'.'):
 'Since −1 < '+fmt(N)+' < 1, the IVT guarantees a solution '+(poly?'in (1, 2).':'at some interior point. Solving gives c = '+fmt((N+3)/2)+'.');
 el('steps').textContent=active?log+(a===b?'Exact solution c = '+fmt(a):'Current bracket ['+fmt(a)+', '+fmt(b)+']'+(step===12?' · width < 0.00025.':'')):'';
 el('prompt').textContent=poly?'Set N to zero. Before each bisection, predict which half contains a root. When do both ends round to the same hundredth?':jump?'Move the target. Which heights does the jump skip?':'Compare N = 0 and N = 0.5 before and after filling the hole. Which solutions actually change?';
 if(!window.JXG){el('plot').textContent='Graph unavailable. Use the controls and readout to compare cases.';return;}
 if(board)JXG.JSXGraph.freeBoard(board);
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:[-.18,1.38,2.24,-1.38],axis:true,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const blue='#1553b7',red='#ac3829',ink='#183633';
 const add=(k,args,s)=>board.create(k,args,{fixed:true,highlight:false,withLabel:false,...s});
 const line=(p,q,color=blue,dash=0)=>add('segment',[p,q],{strokeColor:color,dash,strokeWidth:dash?2:3});
 const dot=(x,y,open=false,color=blue)=>add('point',[x,y],{size:4,strokeWidth:2,fillColor:open?'white':color,strokeColor:color,layer:9});
 const guide=x=>line([x,-1.17],[x,1.17],ink,2);
 if(active){guide(a);guide(b);}
 else if(!poly)guide(1.5);
 if(poly)add('functiongraph',[cubic,1,2],{strokeColor:blue,strokeWidth:3});
 else if(jump){
  line([1,-1],[1.5,-1]);line([1.5,1],[2,1]);dot(1.5,-1,true);dot(1.5,1);
 }else{line([1,-1],[2,1]);dot(1.5,0,hole);}
 line([0,N],[2.17,N],red,2);
 dot(1,-1);dot(2,1);
 if(!edge&&!poly&&!jump&&(!hole||N!==0))dot((N+3)/2,N,false,red);
 if(active&&step){dot(a,cubic(a),false,ink);dot(b,cubic(b),false,ink);}
 board.unsuspendUpdate();
}
el('bisect').onclick=bisect;
el('fill').onchange=render;
el('level').oninput=restart;
el('mode').onchange=el('reset').onclick=()=>{
 el('level').value=0;el('fill').checked=false;restart();
};
restart();
