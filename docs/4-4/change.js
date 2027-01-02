'use strict';
const $=id=>document.getElementById(id),fmt=v=>String(+v.toFixed(3));
const examples=[
 {a:2,b:4,k:-2,C:-3,top:[-4,6,2],bottom:[-2.5,5,1],
 ask:'At the turn, compare the two readings. Then move to the end. Why is the displacement so small?',
 calc:'From 2 to 3 seconds the displacement is −5/3 m. From 3 to 4 it is 7/3 m. Adding gives 2/3 m of displacement. Adding the magnitudes gives 4 m of travel.'},
 {a:1,b:6,k:-2,C:-8,top:[-13,19,5],bottom:[-23,36,10],
 ask:'After the turn, is there enough time to get back to the starting point?',
 calc:'Factor v(t) = (t + 2)(t − 4). Split the integral at 4 s. The particle travels 18 m to the left and 44/3 m to the right, ending 10/3 m left of the start.'},
 {a:0,b:3,k:3,C:-4,top:[-9,21,5],bottom:[-6,26,5],
 ask:'Compare C = −4 with C = 0. Does the particle always reverse direction? Use Reset to restore the problem values.',
 calc:'Integrating a(t) = 2t + 3 gives v(t) = t² + 3t + C. The given v(0) = −4 sets C = −4. Then v(t) = (t + 4)(t − 1), so split the distance integral at 1 s.'},
 {a:0,b:50,tank:true,top:[-55,240,50],bottom:[-6500,6500,2000],
 ask:'At 10 minutes, compare the volume that has flowed out with the change in volume inside. What can you say about the volume remaining?',
 calc:'The outflow is 200t − 2t² litres. At 10 minutes, 1800 L have left, so V(10) − V(0) = −1800 L. Finding V(10) requires the initial volume.'}
];
let c,C,u,boards=[];
function rate(t){return c.tank?200-4*t:t*t+c.k*t+C}
function F(t){return c.tank?200*t-2*t*t:t**3/3+c.k*t*t/2+C*t}
function net(t){return (c.tank?-1:1)*(F(t)-F(c.a))}
function turn(){return (-c.k+Math.sqrt(c.k*c.k-4*C))/2}
function amount(t){return c.tank?F(t):net(t)-2*net(Math.min(t,turn()))}
function draw(id,[b,t,step],f,upper){
 const l=c.a,r=c.b;
 const w=r-l,h=t-b,blue='#1553b7',red='#ac3829',ink='#183633';
 const board=JXG.JSXGraph.initBoard(id,{boundingbox:[l-.16*w,t,r+.09*w,b],showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 boards.push(board);board.suspendUpdate();
 const add=(type,args,opts)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...opts});
 const line=(p,q,color=ink,opts)=>add('segment',[p,q],{strokeColor:color,strokeWidth:1,...opts});
 const label=(a,d,s)=>add('text',[a,d,String(s)],{anchorX:'middle',fontSize:12,strokeColor:ink});
 line([l,0],[r+.04*w,0]);line([l,b],[l,t]);
 for(let i=0;i<=4;i++){
  const z=l+w*i/4;
  line([z,0],[z,-.02*h]);label(z,-.068*h,fmt(z));
 }
 label(r+.055*w,.055*h,'t');
 for(let i=Math.ceil((b+.04*h)/step)*step;i<t-.04*h;i+=step)if(i){
  line([l,i],[r,i],'#dce7e3',{layer:1});label(l-.062*w,i,i);
 }
 if(upper){
  for(const side of [-1,1]){
   const fill=add('curve',[[0],[0]],{strokeWidth:0,fillColor:side<0?red:blue,fillOpacity:.21,layer:2});
   fill.updateDataArray=function(){
    const a=Math.min(c.a,u),d=Math.max(c.a,u);
    const xs=Array.from({length:101},(_,i)=>a+(d-a)*i/100);
    this.dataX=[a,...xs,d,a];this.dataY=[0,...xs.map(z=>side*Math.max(0,side*f(z))),0,0];
   };
  }
  line([c.a,0],[c.a,f(c.a)],ink,{dash:2});
 }else{
  add('functiongraph',[amount,l,r],{strokeColor:red,dash:2,strokeWidth:3,layer:7});
  add('point',[()=>u,()=>amount(u)],{size:5,face:'o',strokeColor:red,fillColor:'white',layer:8});
 }
 const p=()=>u,color=upper?blue:ink;
 add('functiongraph',[f,l,r],{strokeColor:color,strokeWidth:3});
 line([p,b],[p,t],color,{dash:2});
 line([p,0],[p,()=>f(p())],color,{strokeWidth:2});
 add('point',[p,()=>f(p())],{size:2.5,color});
 board.unsuspendUpdate();
}
function update(){
 u=+$('time').value;
 $('value').textContent=fmt(u)+(c.tank?' min':' s');
 $('height').textContent=(c.tank?'Outflow rate = ':'Velocity = ')+fmt(rate(u))+(c.tank?' L/min':' m/s');
 $('total').textContent=(c.tank?'Volume change = ':'Displacement = ')+fmt(net(u))+(c.tank?' L':' m');
 $('sum').textContent=(c.tank?'Water out = ':'Distance = ')+fmt(amount(u))+(c.tank?' L':' m');
 boards.forEach(board=>board.update());
}
function build(){
 boards.forEach(board=>JXG.JSXGraph.freeBoard(board));boards=[];
 C=c===examples[2]?+$('constant').value:c.C;
 $('C').textContent=C;
 $('formula').textContent=c.tank?'r(t) = 200 − 4t':'v(t) = t² '+(c.k===3?'+ 3t':'− 2t')+(C?' − '+Math.abs(C):'');
 $('turn').textContent=c.tank?'10 minutes':C===0?'Start at rest':(Number.isInteger(turn())?'At the turn':'Near the turn');
 update();
 if(!window.JXG){$('upper').textContent='Graphs unavailable. Use the readings below.';return}
 draw('upper',c.top,rate,true);draw('lower',c.bottom,net,false);
}
function reset(){
 c=examples[$('example').selectedIndex];
 $('initial').hidden=c!==examples[2];$('constant').value=-4;
 $('time').min=c.a;$('time').max=c.b;$('time').value=c.tank?10:c.b;
 $('intro').textContent=c.tank?'Water flows out of a tank. Why is the rate of change of the volume inside negative?':(c===examples[2]?'Acceleration stays fixed at a(t) = 2t + 3 m/s². ':'')+'Move through time. When can displacement decrease while distance increases?';
 $('rate').textContent=c.tank?'Outflow rate (L/min)':'Velocity (m/s)';
 $('units').textContent=c.tank?'Time (min)':'Time (s)';
 $('net').textContent=c.tank?'Volume change (L)':'Displacement (m)';
 $('amount').textContent=c.tank?'Dashed · water out (L)':'Dashed · distance (m)';
 $('why').textContent=c.tank?'The upper graph shows the positive outflow rate r. The tank loses water at that rate, so V′(t) = −r(t). The lower curves are reflections across the time axis.':'Displacement integrates velocity from the start. Distance integrates speed, |v|. A region below the axis subtracts from displacement and adds to distance. Where the two curves coincide, the dashed line lies on the solid one.';
 $('ask').textContent=c.ask;$('calc').textContent=c.calc;
 document.querySelector('details').open=false;build();
}
$('example').onchange=$('reset').onclick=reset;
$('constant').oninput=build;
$('time').oninput=update;
$('turn').onclick=()=>{$('time').value=c.tank?10:Math.round(turn()*100)/100;update()};
$('end').onclick=()=>{$('time').value=c.b;update()};
reset();
