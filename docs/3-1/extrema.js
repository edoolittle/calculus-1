'use strict';
const $=id=>document.getElementById(id);
const cases=[
 [x=>x*(x-3)**2+2,[-1,1,3,4],['Local maximum','Local minimum'],[-1.8,9,4.8,-17],
 'Exclude 4, then exclude −1. Why does only one of these changes remove an extreme value?',
 'The derivative is 3(x − 1)(x − 3). The local maximum at x = 1 has the same height as the right endpoint. The local minimum at x = 3 is higher than values near the left endpoint.'],
 [x=>Math.abs(x-1),[-1,1,3],['Corner · local minimum'],[-1.7,2.55,3.7,-.55],
 'Does the corner count as a candidate? How many endpoints must you remove to lose the maximum?',
 'At x = 1 the one-sided slopes are −1 and 1. The derivative does not exist, yet the corner gives the absolute minimum. Both endpoints reach the same height.'],
 [x=>x,[0,1],[],[-.28,1.25,1.28,-.28],
 'Try all four intervals. Can a continuous function on a bounded interval have neither extreme value?',
 'The line is strictly increasing. On (0, 1) it gets arbitrarily close to both endpoint heights without reaching either.'],
 [x=>x*(x-1)**3,[0,.25,1,2],['Local minimum','Neither · slope 0'],[-.38,2.4,2.38,-.48],
 'Both interior critical numbers have horizontal tangents. Does the graph turn at both?',
 'The derivative is (x − 1)²(4x − 1). Its sign changes at x = 1/4 but stays positive on either side of 1. The value at 1/4 is −27/256.']
];
const fmt=n=>String(n).replace('-','−');
const height=n=>n===-27/256?'−27/256':fmt(n);
let board;
function update(){
 const [f,xs,types,box,ask,reason]=cases[$('example').selectedIndex];
 const a=xs[0],b=xs.at(-1),left=$('left').checked,right=$('right').checked,show=$('show').checked;
 const included=x=>x===a?left:x===b?right:true;
 const extreme=[Math.max(...xs.map(f)),Math.min(...xs.map(f))];
 $('interval').textContent='Interval '+(left?'[':'(')+fmt(a)+', '+fmt(b)+(right?']':')');
 $('ask').textContent=ask;$('reason').textContent=reason;
 $('answers').hidden=$('legend').hidden=!show;
 $('rows').replaceChildren();
 xs.forEach((x,k)=>{
  const tr=document.createElement('tr');
  const kind=x===a||x===b?(included(x)?'Included endpoint':'Excluded · limit only'):types[k-1];
  for(const s of [fmt(x),height(f(x)),kind]){
   const td=document.createElement('td');td.textContent=s;tr.append(td);
  }
  $('rows').append(tr);
 });
 const winners=extreme.map(y=>xs.filter(x=>included(x)&&f(x)===y));
 winners.forEach((points,k)=>{
  const y=height(extreme[k]);
  $(k?'min':'max').textContent=(k?'Minimum':'Maximum')+(points.length?' '+y+' at x = '+points.map(fmt).join(' and x = '):' does not exist. '+y+' is approached but never reached.');
 });
 $('evt').textContent=left&&right?'The function is continuous on a closed, bounded interval. The Extreme Value Theorem guarantees both extrema.':'The interval is not closed. The Extreme Value Theorem gives no guarantee here.';
 if(!window.JXG){$('plot').textContent='Graph unavailable. Select Compare values to use the table.';return}
 if(board)JXG.JSXGraph.freeBoard(board);
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:box,axis:true,showNavigation:false,showCopyright:false,zoom:{enabled:false},pan:{enabled:false}});
 board.suspendUpdate();
 const add=(type,args,style)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...style});
 const blue='#1553b7',ink='#183633',red='#ac3829';
 if(show)extreme.forEach((y,k)=>{
  if(winners[k].length)add('segment',[[box[0],y],[box[2],y]],{strokeColor:red,dash:3,strokeWidth:2});
 });
 add('functiongraph',[f,a,b],{strokeColor:blue,strokeWidth:3});
 xs.forEach(x=>{
  if(!show&&x!==a&&x!==b)return;
  const y=f(x),color=show&&winners.flat().includes(x)?red:ink;
  if(show&&x!==0&&y!==0)add('segment',[[x,0],[x,y]],{strokeColor:'#617871',dash:2,strokeWidth:1.5});
  add('point',[x,y],{size:4,strokeWidth:2,strokeColor:color,fillColor:included(x)?color:'white',layer:9});
 });
 board.unsuspendUpdate();
}
function reset(){
 $('left').checked=$('right').checked=true;
 $('show').checked=$('why').open=false;
 update();
}
$('example').onchange=$('reset').onclick=reset;
$('left').onchange=$('right').onchange=$('show').onchange=update;
reset();
