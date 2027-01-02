'use strict';
const $=id=>document.getElementById(id);
const fmt=v=>String(+v.toFixed(6));
const examples=[
 {f:x=>x*x,b:1,exact:'1/3'},
 {f:x=>x**3,b:1,exact:'1/4'},
 {f:x=>1+x*x,b:2,exact:'14/3'},
 {values:[5,7,9,11,12,11,10],dx:5},
 {values:[1,3,4,3,2],dx:2},
 {values:[3,4,6,5,2],dx:5,survey:true}
];
let board;
function render(){
 const {f,b,exact,values,dx,survey}=examples[$('example').selectedIndex];
 const n=f?+$('count').value:values.length-1,w=f?b/n:dx,end=n*w;
 const j=$('rule').selectedIndex;
 const heights=k=>Array.from({length:n},(_,i)=>f?f((i+k/2)*w):values[i+k/2]);
 const sum=arr=>w*arr.reduce((a,b)=>a+b,0);
 const selected=heights(j),unit=f?'':survey?' m²':' m';
 const top=f?f(b):Math.max(...values);
 $('controls').hidden=$('double').hidden=!f;
 $('double').disabled=n>32;
 $('number').textContent=n;
 $('vertical').textContent=f?'Height f(x)':survey?'Width (m)':'Speed (m/s)';
 $('horizontal').textContent=f?'Input x →':survey?'Station (m) →':'Time (s) →';
 $('data').textContent=f?'':'Hypothetical readings: '+values.join(', ')+(survey?' m.':' m/s.')+' Midpoints were not recorded.';
 $('width').textContent=n+' intervals · '+(f?'Δx':survey?'Station spacing':'Δt')+' = '+fmt(w)+(f?'':survey?' m':' s');
 $('sum').textContent=n<=8?fmt(w)+' × ('+selected.map(fmt).join(' + ')+')':fmt(w)+' × sum of '+n+' heights';
 $('total').textContent=(f||survey?'Area':'Distance')+' ≈ '+fmt(sum(selected))+unit;
 $('comparison').hidden=!$('show').checked;
 $('comparison').textContent=[0,1,2].filter(k=>f||k!==1).map(k=>['Left','Midpoint','Right'][k]+' '+fmt(sum(heights(k)))+unit).join(' · ')+(f?' · Exact area '+exact:'');
 $('ask').textContent=f?'Switch sample points, then double n. Which estimates approach the area from below?':'Do the readings guarantee that the true '+(survey?'area':'distance')+' lies between the two estimates?';
 $('reason').textContent=f?'Each function here is increasing. The left rectangles give a lower bound and the right rectangles give an upper bound. Their difference is Δx times the change in height across the whole interval. It tends to zero as n grows. The midpoint rule also underestimates here because these curves are concave up.':'The measurements do not tell us what happens between stations or times. The quantity could rise above or dip below both endpoint readings, so the estimates need not bound the true value. '+(survey?'Width times station spacing gives square metres.':'Speed times elapsed time gives metres. Signed velocity would estimate displacement instead.');
 if(!window.JXG){$('plot').textContent='Graph unavailable. Use the numerical comparison.';return}
 if(board)JXG.JSXGraph.freeBoard(board);
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:[-.14*end,1.16*top,1.09*end,-.17*top],axis:false,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const ink='#183633',blue='#1553b7';
 const add=(type,args,opts)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...opts});
 const label=(x,y,v)=>add('text',[x,y,fmt(v)],{anchorX:'middle',anchorY:'middle',fontSize:12,strokeColor:ink});
 const line=(p,q,color)=>add('segment',[p,q],{strokeColor:color,strokeWidth:1});
 for(let i=1;i<=4;i++){
  const y=i*top/4;
  line([0,y],[end,y],'#dae5e0');label(-.07*end,y,y);
 }
 const ticks=f?4:n;
 for(let i=0;i<=ticks;i++)label(end*i/ticks,-.08*top,end*i/ticks);
 selected.forEach((y,i)=>{
  const a=i*w,z=(i+1)*w;
  if(y>0)add('curve',[[a,a,z,z,a],[0,y,y,0,0]],{strokeColor:'#347e83',strokeWidth:1,fillColor:i%2?'#b1ded5':'#d6efe9',fillOpacity:.95});
 });
 line([0,0],[end,0],ink);line([0,0],[0,top*1.08],ink);
 if(f)add('functiongraph',[f,0,b],{strokeColor:ink,strokeWidth:3});
 else{
  const i=j===0?n:0;
  add('point',[i*w,values[i]],{size:3,strokeColor:ink,fillColor:'#fff'});
 }
 selected.forEach((y,i)=>add('point',[(i+j/2)*w,y],{size:n>24?1:3,color:blue,layer:9}));
 board.unsuspendUpdate();
}
function reset(){
 $('count').value=4;$('rule').selectedIndex=0;
 $('rule').options[1].disabled=!!examples[$('example').selectedIndex].values;
 $('show').checked=$('why').open=false;render();
}
$('reset').onclick=$('example').onchange=reset;
$('double').onclick=()=>{$('count').value=2*Number($('count').value);render()};
$('count').oninput=$('rule').onchange=$('show').onchange=render;
reset();
