'use strict';
const el=id=>document.getElementById(id);
let n=1,side=1,board;
const fmt=x=>Number(x.toFixed(6)).toString().replace('-','−');
function render(){
 const sine=el('example').selectedIndex===1, product=el('multiply').checked;
 const name=sine?'sin(1/x)':'cos(1/x²)';
 const x=side*(sine?1/((n-.5)*Math.PI):1/Math.sqrt(n*Math.PI));
 const trig=t=>sine?Math.sin(1/t):Math.cos(1/(t*t));
 const scale=t=>product?(sine?t:t*t):1;
 const f=t=>scale(t)*trig(t), b=t=>Math.abs(scale(t));
 el('formula').textContent='y = '+(product?(sine?'x ':'x² '):'')+name;
 el('input').textContent='Sample '+n+' of 12 · x ≈ '+fmt(x);
 el('factor').textContent=name+' = '+fmt(trig(x));
 el('bounds').textContent=fmt(-b(x))+' ≤ y ≤ '+fmt(b(x))+'   (y = '+fmt(f(x))+')'+(product?'  (rounded)':'');
 el('proof').textContent='The factor alternates between 1 and −1 along the positive samples as the pattern continues indefinitely, so the product law cannot be applied directly. '+(sine?'Since |sin(1/x)| ≤ 1, we have −|x| ≤ x sin(1/x) ≤ |x|. The absolute values account for negative x.':'Since −1 ≤ cos(1/x²) ≤ 1 and x² is nonnegative, −x² ≤ x² cos(1/x²) ≤ x².')+' Both bounds tend to zero, so the product tends to zero from either side.';
 el('next').textContent=n===12?'Return to first sample':'Next extremum of factor';
 if(!window.JXG){el('plot').textContent='Graph unavailable. Compare the bounds in the readout.';return;}
 if(board) JXG.JSXGraph.freeBoard(board);
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:[-1.12,1.25,1.12,-1.25],axis:true,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const add=(kind,args,opts)=>board.create(kind,args,{fixed:true,highlight:false,withLabel:false,...opts});
 for(const sign of [-1,1]){
  add('functiongraph',[t=>sign*b(t),-1.1,1.1],{strokeColor:'#183633',dash:2,strokeWidth:2});
  const xs=[],ys=[];
  for(let j=0;j<=2400;j++){
   const t=sign*(1.1-(1.1-(sine ? .026 : .155))*j/2400);
   xs.push(t);ys.push(f(t));
  }
  add('curve',[xs,ys],{strokeColor:'#1553b7',strokeWidth:2});
 }
 if(product)add('point',[0,0],{size:3,fillColor:'white',strokeColor:'#1553b7'});
 add('segment',[[x,0],[x,f(x)]],{dash:2,strokeColor:'#ac3829'});
 add('point',[x,f(x)],{size:4,color:'#ac3829',layer:9});
 board.unsuspendUpdate();
}
el('next').onclick=()=>{n=n%12+1;render()};
el('side').onclick=()=>{side*=-1;render()};
el('reset').onclick=()=>{n=1;side=1;el('multiply').checked=false;render()};
el('example').onchange=el('reset').onclick;
el('multiply').onchange=render;
render();
