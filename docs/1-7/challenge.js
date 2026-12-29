'use strict';
const $=id=>document.getElementById(id);
const fmt=x=>String(+x.toFixed(10)).replace('-','−');
const error=h=>4*h+h*h;
const largest=e=>e/(Math.sqrt(4+e)+2);
let e=.5,d=.125,boards=[];
function graph(close,fail,h){
 const a=close?0:2,L=close?0:4;
 const w=Math.max(1.4*d,e/3.5),v=Math.max(1.3*e,1.22*error(d));
 const box=close?[-w,v,w,-v]:[-3.3,10,3.3,-1.2];
 const b=JXG.JSXGraph.initBoard(close?'zoom':'wide',{boundingbox:box,axis:true,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 boards.push(b);b.suspendUpdate();
 const add=(type,args,opts)=>b.create(type,args,{fixed:true,highlight:false,withLabel:false,...opts});
 const line=(p,q,color,dash=0)=>add('segment',[p,q],{strokeWidth:2,strokeColor:color,dash});
 const dot=(x,y,color,open,size)=>add('point',[x,y],{size,strokeWidth:2,strokeColor:color,fillColor:open?'white':color,layer:9});
 const green='#126246',purple='#693e9e',blue='#1553b7';
 for(const s of [-1,1]){
  line([a+s*d,box[3]],[a+s*d,box[1]],purple);
  line([box[0],L+s*e],[box[2],L+s*e],green);
 }
 if(close){
  line([-w,-4*w],[w,4*w],'#98601b',3);
  add('functiongraph',[error,-w,w],{strokeColor:blue,strokeWidth:3});
  for(const s of [-1,1])dot(s*d,error(s*d),blue,true,4);
  dot(0,0,blue,true,3);
  if(fail)dot(h,error(h),'#b0271a',false,2);
 }else{
  add('functiongraph',[x=>x*x,-3.2,3.2],{strokeColor:blue,strokeWidth:3});
  dot(a,L,blue,false,3);
  add('text',[.55,5.4,'(2, 4)'],{strokeColor:blue,fontSize:14});
 }
 b.unsuspendUpdate();
}
// Compare decimal inputs as integers so equality is preserved at the open boundary.
function scaled(x){
 const [a,b='']=String(x).split('.');
 return BigInt(a+b.padEnd(20,'0'));
}
let exactE=null;
function render(choice='Manual'){
 const limit=largest(e),edge=error(d),near=Math.abs(edge-e)<1e-9,h=(limit+d)/2;
 if(choice==='√(4 + ε) − 2')exactE=e;
 else if(choice!=='Manual')exactE=null;
 const unit=10n**20n,D=scaled(d);
 const diff=exactE===null?D*(4n*unit+D)-scaled(e)*unit:scaled(exactE)-scaled(e);
 const fail=diff>0n,equal=diff===0n;
 $('eps').value=e;$('es').value=e;$('ds').value=d;$('delta').value=+d.toFixed(12);
 $('choice').textContent=choice+' · δ ≈ '+fmt(d);
 $('status').textContent=fail?'Too large':equal?'Works · largest possible δ':'Works for every allowed input';
 $('status').className=fail?'red':'green';
 $('edge').textContent='At the excluded right edge, 4δ + δ² ≈ '+fmt(edge)+(fail?' > ':equal?' = ':' < ')+fmt(e)+'.';
 $('key').hidden=!fail;
 $('witness').textContent=fail?'Try x ≈ '+fmt(2+h)+'. Then |x − 2| ≈ '+fmt(h)+' < δ but |x² − 4| ≈ '+fmt(error(h))+' > ε.':'';
 if(near&&!equal){
  $('edge').textContent='The boundary values agree to display precision. Use the exact formula to compare.';
  $('witness').textContent=fail?'At x = 2 + (δ + √(4 + ε) − 2)/2 the error exceeds ε.':'';
 }
 if(!window.JXG){$('wide').textContent='Graph unavailable. Use the numerical comparison.';return}
 boards.forEach(b=>JXG.JSXGraph.freeBoard(b));boards=[];
 graph(false,fail,h);graph(true,fail,h);
}
function manual(id){
 const field=$(id);
 if(!field.value||!field.checkValidity()){field.value=id==='eps'?e:d;return}
 if(id==='eps'||id==='es')e=+field.value;else {d=+field.value;exactE=null;}
 render();
}
for(const id of ['eps','delta'])$(id).onchange=()=>manual(id);
for(const id of ['es','ds'])$(id).oninput=()=>manual(id);
$('guess').onclick=()=>{d=e/4;render('Tangent')};
$('factor').onclick=()=>{d=e/5;render('Factoring')};
$('mvt').onclick=()=>{d=e/6;render('Mean Value Theorem')};
$('exact').onclick=()=>{d=largest(e);render('√(4 + ε) − 2')};
$('reset').onclick=()=>{e=.5;$('guess').onclick()};
$('reset').onclick();
