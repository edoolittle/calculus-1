'use strict';
const $=id=>document.getElementById(id);
const angles=[0,.001,.005,.01,.05,.1,.2,.4,.6,.8,1];
const fmt=x=>String(+x.toFixed(9)).replace('-','−');
let sign=1,board;
function draw(u){
 if(!window.JXG){$('plot').textContent='Diagram unavailable. Compare the areas and quotients in the table.';return;}
 if(board)JXG.JSXGraph.freeBoard(board);
 const s=sign;
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:s>0?[-.25,1.86,1.48,-.24]:[-.25,.24,1.48,-1.86],keepaspectratio:true,axis:false,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const ink='#183633',blue='#1553b7',red='#ac3829';
 const O=[0,0],A=[1,0],P=[Math.cos(u),s*Math.sin(u)],T=[1,s*Math.tan(u)];
 const add=(type,args,style)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...style});
 const path=(pts,color,fill='none',width=2)=>add('curve',[pts.map(p=>p[0]),pts.map(p=>p[1])],{strokeColor:color,strokeWidth:width,fillColor:fill,fillOpacity:1});
 const arc=t=>Array.from({length:121},(_,k)=>[Math.cos(t*k/120),s*Math.sin(t*k/120)]);
 path([[1,-s*.1],[1,s*1.7]],red,'none',1);
 if(u){
  path([O,A,T,O],red,'#ffddd0');
  path([O,...arc(u),O],ink,'#a2e2c2');
  path([O,A,P,O],blue,'#cee4ff');
 }
 path(arc(Math.PI/2),ink);
 path([O,A],ink);
 const point=(p,name,dx,dy,color)=>{add('point',p,{color,size:2});add('text',[p[0]+dx,p[1]+s*dy,name],{fontSize:15,strokeColor:color,anchorX:'middle'})};
 point(O,'O',-.08,-.06,ink);
 point(A,u?'A':'A = P = T',0,-.13,ink);
 if(u){point(P,'P',-.1,.055,blue);point(T,'T',.1,.045,red)}
 board.unsuspendUpdate();
}
function render(){
 const u=angles[+$('angle').value],h=sign*u,d=h*180/Math.PI;
 $('value').textContent=fmt(h)+' rad';
 $('angle').setAttribute('aria-valuetext',fmt(u)+' radians');
 $('less').disabled=$('side').disabled=!u;
 $('inner').textContent=String(+(Math.sin(u)/2).toFixed(12));
 $('sector').textContent=String(+(u/2).toFixed(12));
 $('outer').textContent=String(+(Math.tan(u)/2).toFixed(12));
 $('rule').textContent=u?'cos h ≤ sin h / h ≤ 1':'At h = 0 both quotients are undefined.';
 $('bounds').textContent=u?fmt(Math.cos(h))+' ≤ '+fmt(Math.sin(h)/h)+' ≤ 1':'As h → 0, sin h / h → 1.';
 $('cosine').textContent=u?'(cos h − 1) / h ≈ '+fmt(-2*Math.sin(h/2)**2/h):'As h → 0, (cos h − 1) / h → 0.';
 $('note').textContent=!u?'The three areas vanish. Move the slider to try again.':(u<.1?'The regions nearly coincide. Use the table to compare them. ':'')+'Switch sides. Which quotient changes sign? Areas use |h|. Values are rounded.';
 $('degrees').textContent=u?'The same angle is '+fmt(d)+'°. Dividing its sine by '+fmt(d)+' gives '+fmt(Math.sin(h)/d)+'.':'At zero the difference quotient is undefined in either unit.';
 draw(u);
}
$('angle').oninput=render;
$('less').onclick=()=>{$('angle').value--;render()};
$('side').onclick=()=>{sign*=-1;render()};
$('reset').onclick=()=>{sign=1;$('angle').value=9;render()};
render();
