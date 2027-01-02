'use strict';
const $=id=>document.getElementById(id);
const gaps=[0,.001,.01,.05,.1,.25,.5,1];
const cases=[
 [3,2,1,h=>1,'Which strip contributes more per unit h? Compare the original side lengths.',
  'The quotient is 2 + 3 + h. At x = 1 the derivative is 5, whereas multiplying the derivatives gives only 1.'],
 [1,1,1,h=>2+h,'The product is x³. Can you recover the slope of x³ at 1 from the two strips?',
  'Here Δg = 2h + h². The two strip rates approach 1 and 2, so the derivative of x³ at 1 is 3.'],
 [1,1,0,h=>1,'The width stays fixed. Which piece accounts for the entire change?',
  'The product is x and its derivative is 1. Multiplying the derivatives would give 0 × 1 = 0.']
];
const fmt=n=>String(+n.toFixed(9));
let board;
function draw(f,g,u,v,i){
 if(!window.JXG){$('plot').textContent='Diagram unavailable. Follow the dimensions and table.';return;}
 if(board)JXG.JSXGraph.freeBoard(board);
 const W=i===0?4:i===1?2:1,H=[3,4,2][i];
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:[-.3*W,1.1*H,1.12*W,-.18*H],keepaspectratio:true,axis:false,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const ink='#183633';
 function rect(x,y,w,h,color){
  if(!w||!h)return;
  board.create('polygon',[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],{fixed:true,highlight:false,fillColor:color,fillOpacity:1,vertices:{visible:false,fixed:true},borders:{strokeColor:ink,strokeWidth:1.3,fixed:true,highlight:false}});
 }
 rect(0,0,f,g,'#d7eafb');rect(f,0,u,g,'#ffc675');rect(0,g,f,v,'#86d6ae');rect(f,g,u,v,'#b8afce');
 const label=(x,y,s)=>board.create('text',[x,y,s],{fixed:true,highlight:false,anchorX:'middle',anchorY:'middle',fontSize:15,strokeColor:ink});
 label(f/2,g/2,'fg = '+fmt(f*g));label(f/2,-.09*H,'f = '+f);label(-.15*W,g/2,'g = '+g);
 if(u>.13*W)label(f+u/2,g/2,'Δf');
 if(v>.13*H)label(f/2,g+v/2,'Δg');
 board.unsuspendUpdate();
}
function render(){
 const i=$('example').selectedIndex,h=gaps[+$('gap').value];
 const [f,g,p,q,ask,worked]=cases[i],u=h*p,v=h*q(h);
 const rates=[g*p,f*q(h),p*v],sum=rates.reduce((a,b)=>a+b);
 $('value').textContent=h?'= '+fmt(h):'→ 0';
 $('gap').setAttribute('aria-valuetext',h?fmt(h):'Limit as h approaches zero');
 $('shrink').disabled=$('limit').disabled=!h;
 $('dims').textContent='Width '+f+' → '+fmt(f+u)+'   ·   Height '+g+' → '+fmt(g+v)+(h?'   ·   Δf = '+fmt(u)+', Δg = '+fmt(v):'   ·   Limiting dimensions');
 $('rate').textContent=h?'Area / h':'Limit of rate';
 rates.forEach((r,k)=>{$('a'+k).textContent=fmt(h*r);$('r'+k).textContent=fmt(r)});
 $('area').textContent=fmt(h*sum);$('total').textContent=fmt(sum);
 $('result').textContent=h?'Average rate of change of area = '+fmt(h*sum)+' / '+fmt(h)+' = '+fmt(sum):
 'As h → 0, (fg)′(1) = '+rates.join(' + ')+' = '+sum+'. The last column shows limits. Division by zero is undefined.';
 $('ask').textContent=ask;$('worked').textContent=worked;
 draw(f,g,u,v,i);
}
$('gap').oninput=render;
$('shrink').onclick=()=>{$('gap').value--;render()};
$('limit').onclick=()=>{$('gap').value=0;render()};
$('example').onchange=$('reset').onclick=()=>{$('gap').value=7;$('why').open=false;render()};
render();
