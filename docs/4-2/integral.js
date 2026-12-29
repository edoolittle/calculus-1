'use strict';
const $=id=>document.getElementById(id);
const examples=[
 ['(x² − x)',0,2,x=>x*x-x,-.65,2.4,'5/6','1/6','2/3','1','Start with four rectangles. Why does the first contribute −1/8? Double n several times and compare with the exact integral.'],
 ['(3 − 2x)',-1,3,x=>3-2*x,-4.3,6,'25/4','9/4','4','17/2','The line crosses at x = 1.5. Can you find both areas using triangles?'],
 ['(x − 5)',0,10,x=>x-5,-6.5,6.5,'25/2','25/2','0','25','Why does the integral vanish even though the triangles have area? Try the absolute value next.'],
 ['|x − 5|',0,10,x=>Math.abs(x-5),-1.3,6.5,'25','0','25','25','Compare with x − 5. What changed on the left half of the interval?']
];
const fmt=x=>String(+x.toFixed(6));
let board;
function render(){
 const [name,a,b,f,low,high,pos,neg,net,area,ask]=examples[$('example').selectedIndex];
 const n=+$('count').value,w=(b-a)/n,rev=$('reverse').checked;
 const heights=Array.from({length:n},(_,i)=>f(a+(i+1)*w));
 const sum=heights.reduce((s,y)=>s+y,0)*w;
 const covered=heights.reduce((s,y)=>s+Math.abs(y),0)*w;
 $('number').textContent=n;
 $('double').disabled=n>32;
 $('formula').textContent='∫ from '+(rev?b:a)+' to '+(rev?a:b)+' of '+name+' dx';
 $('sum').textContent=(rev?'−':'')+fmt(w)+' × '+(n<=5?'('+heights.map(y=>y<0?'('+fmt(y)+')':fmt(y)).join(' + ')+')':'sum of '+n+' heights');
 $('total').textContent='Integral ≈ '+fmt(rev?-sum:sum);
 $('area').textContent='Total area ≈ '+fmt(covered);
 $('comparison').hidden=!$('exact').checked;
 $('comparison').innerText='Above = '+pos+' · Below = '+neg+'\nIntegral = '+(rev&&net!=='0'?'−':'')+net+' · Total area = '+area;
 $('ask').textContent=ask;
 if(!window.JXG){$('plot').textContent='Graph unavailable. Use the numerical comparison.';return}
 if(board)JXG.JSXGraph.freeBoard(board);
 const dx=b-a,dy=high-low,ink='#183633';
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:[a-.12*dx,high,b+.09*dx,low],showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const add=(type,args,opt)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...opt});
 const line=(p,q,color=ink)=>add('segment',[p,q],{strokeColor:color,strokeWidth:1,layer:6});
 const label=(x,y,t)=>add('text',[x,y,String(t)],{fontSize:12,anchorX:'middle',anchorY:'middle',strokeColor:ink});
 const step=dx===2 ? .5:dx===4?1:2;
 for(let y=Math.ceil(low/step)*step;y<high-.03*dy;y+=step){
  if(!y)continue;
  line([a,y],[b,y],'#dae5e0');label(a-.065*dx,y,y);
 }
 line([a,0],[b+.055*dx,0]);line([0,low],[0,high]);
 for(let x=a;x<=b;x+=step){
  line([x,0],[x,-.015*dy]);label(x,-.052*dy,x);
 }
 label(b+.055*dx,.04*dy,'x');
 heights.forEach((y,i)=>{
  const l=a+i*w,r=l+w,c=y<0?'#ac3829':'#1553b7';
  if(y)add('curve',[[l,l,r,r,l],[0,y,y,0,0]],{strokeColor:c,strokeWidth:1,fillColor:c,fillOpacity:.19,layer:3});
  add('point',[r,y],{size:n>24?1:2,color:c,layer:9});
 });
 add('functiongraph',[f,a,b],{strokeColor:ink,strokeWidth:2.5,layer:7});
 board.unsuspendUpdate();
}
function reset(){
 $('count').value=4;
 $('exact').checked=$('reverse').checked=$('why').open=false;
 render();
}
$('example').onchange=$('reset').onclick=reset;
$('count').oninput=$('exact').onchange=$('reverse').onchange=render;
$('double').onclick=()=>{$('count').value=2*+$('count').value;render()};
reset();
