'use strict';
const $=id=>document.getElementById(id),fmt=v=>String(+v.toFixed(4));
const cases=[
 {name:'t − 1',limits:'0 to x',a:0,u:x=>x,f:t=>t-1,F:t=>t*t/2-t,primitive:'t²/2 − t',rate:x=>x-1,rule:'x − 1',
 top:[0,3,-1.5,2.5],bottom:[0,3,-1,2],start:1.5,test:1,
 ask:'At x = 1.5 the graph is rising. How far must you go before the positive area cancels the negative area?',
 why:'At x = 1 the height changes from negative to positive, so g has a minimum. At x = 2 the two triangles cancel and g returns to zero.'},
 {name:'cos(√t)',limits:'x to 1',a:1,u:x=>x,reverse:true,f:t=>Math.cos(Math.sqrt(t)),F:t=>2*(Math.sqrt(t)*Math.sin(Math.sqrt(t))+Math.cos(Math.sqrt(t))),primitive:'2(√t sin(√t) + cos(√t))',rate:x=>-Math.cos(Math.sqrt(x)),rule:'−cos(√x)',
 top:[0,4,-.85,1.35],bottom:[0,4,-.85,1.35],start:.5,test:1,
 ask:'When the limits meet, is the tangent horizontal? Move past x = 1 and watch the order of the limits.',
 why:'Increasing the lower limit removes a strip of signed area. The slope is −f(x), even when x exceeds 1. It vanishes at x = π²/4.'},
 {name:'√(1 + t²)',limits:'1 to x²',a:1,u:x=>x*x,f:t=>Math.hypot(1,t),F:t=>(t*Math.hypot(1,t)+Math.asinh(t))/2,primitive:'(t√(1 + t²) + ln(t + √(1 + t²)))/2',rate:x=>2*x*Math.hypot(1,x*x),rule:'2x√(1 + x⁴)',
 top:[0,2.25,-.7,3],bottom:[-1.5,1.5,-1.9,3.2],start:1,test:-1,
 ask:'Compare x = 1 and x = −1. Why do the same limits give opposite slopes?',
 why:'The upper limit x² moves at rate 2x. It moves left for negative x and right for positive x. At zero the tangent is horizontal even though f(0) = 1.'},
 {name:'3 + t√t',limits:'0 to x',a:0,u:x=>x,f:t=>3+t*Math.sqrt(t),F:t=>3*t+.4*t**2.5,primitive:'3t + (2/5)t^(5/2)',rate:x=>3+x*Math.sqrt(x),rule:'3 + x√x',
 top:[0,1,-1,5],bottom:[0,1,-1,4.2],start:.5,test:1,
 ask:'Predict g(1) and its slope before moving to the right endpoint.',
 why:'The height at 1 is 4, giving the left-hand slope there. The accumulated area is F(1) − F(0) = 3 + 2/5 = 17/5.'}
];
let c,x,u,g,m,boards=[];
function draw(id,[l,r,b,t],f,upper){
 const w=r-l,h=t-b,blue='#1553b7',red='#ac3829',ink='#183633';
 const board=JXG.JSXGraph.initBoard(id,{boundingbox:[l-.12*w,t,r+.09*w,b],showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 boards.push(board);board.suspendUpdate();
 const add=(type,args,opts)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...opts});
 const line=(p,q,color=ink,opts)=>add('segment',[p,q],{strokeColor:color,strokeWidth:1,...opts});
 const label=(a,d,s)=>add('text',[a,d,String(s)],{anchorX:'middle',fontSize:12,strokeColor:ink});
 line([l,0],[r+.04*w,0]);line([0,b],[0,t]);
 for(let i=0;i<=4;i++){
  const z=l+w*i/4;
  line([z,0],[z,-.02*h]);label(z,-.068*h,fmt(z));
 }
 label(r+.055*w,.055*h,upper?'t':'x');
 for(let i=Math.ceil(b+.06*h);i<t-.04*h;i++)if(i){
  line([l,i],[r,i],'#dce7e3',{layer:1});label(l-.065*w,i,i);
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
 }else add('functiongraph',[z=>g(x)+m*(z-x),l,r],{strokeColor:red,strokeWidth:2});
 const p=()=>upper?u:x,color=upper?blue:ink;
 add('functiongraph',[f,l,r],{strokeColor:color,strokeWidth:3});
 line([p,b],[p,t],color,{dash:2});
 line([p,0],[p,()=>f(p())],color,{strokeWidth:2});
 add('point',[p,()=>f(p())],{size:3,color:upper?blue:red});
 board.unsuspendUpdate();
}
function update(){
 x=+$('x').value;u=c.u(x);m=c.rate(x);
 const [a,b]=c.reverse?[u,c.a]:[c.a,u];
 $('value').textContent=fmt(x);
 $('height').textContent='Height at moving limit · f('+fmt(u)+') ≈ '+fmt(c.f(u));
 $('total').textContent='g(x) ≈ '+fmt(g(x));
 $('rate').textContent='g′(x) = '+c.rule+' ≈ '+fmt(m);
 $('calc').textContent='g(x) = F('+fmt(b)+') − F('+fmt(a)+') ≈ '+fmt(g(x));
 boards.forEach(q=>q.update());
}
function reset(){
 boards.forEach(q=>JXG.JSXGraph.freeBoard(q));boards=[];
 c=cases[$('example').selectedIndex];
 g=z=>(c.reverse?-1:1)*(c.F(c.u(z))-c.F(c.a));
 $('x').min=c.bottom[0];$('x').max=c.bottom[1];$('x').value=c.start;
 $('fn').textContent='f(t) = '+c.name;
 $('formula').textContent='g(x) = ∫ from '+c.limits+' of ('+c.name+') dt';
 $('try').textContent='Try x = '+c.test;
 $('ask').textContent=c.ask;$('reason').textContent=c.why;
 $('primitive').textContent='F(t) = '+c.primitive+'. Differentiate to check. You can find the slope without finding F.';
 document.querySelectorAll('details').forEach(d=>d.open=false);
 update();
 if(!window.JXG){$('upper').textContent='Graphs unavailable. Use the numerical values.';return}
 draw('upper',c.top,c.f,true);draw('lower',c.bottom,g,false);
}
$('x').oninput=update;
$('try').onclick=()=>{$('x').value=c.test;update()};
$('example').onchange=$('reset').onclick=reset;
reset();
