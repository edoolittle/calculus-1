'use strict';
const $=id=>document.getElementById(id),fmt=x=>String(+x.toFixed(4));
const side=y=>2*y-y*y;
const cases=[
 {names:['y = −x² + 6x − 3','y = x² − 4x + 5'],box:[-.55,7,5,-1],step:1,a:1,b:4,f:x=>6*x-x*x-3,g:x=>x*x-4*x+5,
 ask:'Where is the slice tallest? Is that where the blue curve reaches its maximum?',
 setup:'∫₁⁴ 2(x − 1)(4 − x) dx = 9',
 why:'Equating the curves gives x = 1 and 4. The difference is largest halfway between them at x = 2.5. The blue curve peaks at x = 3.'},
 {names:['y = x','y = x³'],box:[-1.4,1.45,1.4,-1.45],step:.5,a:-1,b:1,f:x=>x,g:x=>x**3,
 ask:'Move the slice through zero. Why do four right-endpoint rectangles give only two nonzero contributions?',
 setup:'∫ from −1 to 0 of (x³ − x) dx + ∫ from 0 to 1 of (x − x³) dx = ¼ + ¼ = ½',
 why:'The curves meet at −1, 0 and 1. At 0 and 1 the sampled heights vanish. Integrating x − x³ across the full interval gives zero because the signed contributions cancel.'},
 {names:['x = 2y − y²','x = 0'],box:[-.35,2.4,1.5,-.4],step:.5,a:0,b:2,f:side,g:y=>0,horizontal:true,
 ask:'Switch direction. Which description avoids solving a quadratic for y?',
 setup:'∫₀² (2y − y²) dy = 4/3',
 why:'The right boundary is the parabola. The left boundary is the y-axis. They meet at y = 0 and y = 2.'},
 {names:['4x + y² = 12','x = y'],box:[-7.7,4,4.8,-7.7],step:2,a:-6,b:2,f:y=>3-y*y/4,g:y=>y,horizontal:true,
 ask:'Why does a horizontal slice work even below the x-axis? Compare the two x-coordinates at y = −4.',
 setup:'∫ from −6 to 2 of (3 − y²/4 − y) dy = 64/3',
 why:'Set 3 − y²/4 = y. Factoring gives (y + 6)(y − 2) = 0. Between the intersections, subtract the line on the left from the parabola on the right.'},
 {names:['y = 1 + √(1 − x)','y = 1 − √(1 − x)'],box:[-.35,2.4,1.5,-.4],step:.5,a:0,b:1,f:x=>1+Math.sqrt(1-x),g:x=>1-Math.sqrt(1-x),
 ask:'Switch back to horizontal slices. Why does the exact area stay the same even if the estimates differ?',
 setup:'∫₀¹ 2√(1 − x) dx = 4/3',
 why:'Rewrite x = 1 − (y − 1)². The two branches give the upper and lower boundaries. The line x = 0 closes the same region.'}
];
let c,board,z;
const pt=(v,w)=>c.horizontal?[w,v]:[v,w];
const width=v=>Math.abs(c.f(v)-c.g(v));
function move(){
 z=c.a+(c.b-c.a)*Number($('position').value)/100;
 const f=c.f(z),g=c.g(z),h=c.horizontal;
 $('value').textContent=(h?'y':'x')+' = '+fmt(z);
 $('position').setAttribute('aria-valuetext',$('value').textContent);
 $('ends').textContent=(h?'Right':'Top')+' = '+fmt(Math.max(f,g))+' · '+(h?'Left':'Bottom')+' = '+fmt(Math.min(f,g));
 $('total').textContent=(h?'Right − left':'Top − bottom')+' = '+fmt(width(z));
 if(board)board.update();
}
function render(){
 const n=+$('count').value,d=(c.b-c.a)/n,show=$('rect').checked;
 const xs=Array.from({length:n},(_,i)=>c.a+(i+1)*d);
 $('controls').hidden=!show;$('double').disabled=n>32;$('n').textContent=n;
 $('estimate').textContent=(c.horizontal?'Δy':'Δx')+' ≈ '+fmt(d)+' · Area ≈ '+fmt(d*xs.reduce((s,v)=>s+width(v),0))+' square units';
 if(!window.JXG){$('plot').textContent='Graph unavailable. Use the numerical readings.';return}
 if(board)JXG.JSXGraph.freeBoard(board);
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:c.box,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const blue='#1553b7',red='#ac3829',green='#00694f',ink='#183633';
 const add=(type,args,opt)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...opt});
 const line=(a,b,opt)=>add('segment',[a,b],{strokeWidth:1,strokeColor:ink,...opt});
 const curve=(points,opt)=>add('curve',[points.map(p=>p[0]),points.map(p=>p[1])],opt);
 const [l,t,r,b]=c.box,w=r-l,h=t-b;
 const label=(x,y,s)=>add('text',[x,y,String(s)],{anchorX:'middle',fontSize:12,strokeColor:ink});
 line([l,0],[r,0]);line([0,b],[0,t]);
 for(let i=Math.ceil(l/c.step)*c.step;i<r-.08*w;i+=c.step)if(i){line([i,0],[i,-.014*h]);label(i,-.045*h,i)}
 for(let i=Math.ceil(b/c.step)*c.step;i<t-.08*h;i+=c.step)if(i){line([0,i],[-.012*w,i]);label(-.05*w,i,i)}
 label(r-.04*w,.04*h,'x');label(.04*w,t-.04*h,'y');
 function arc(fn,a,b){return Array.from({length:241},(_,i)=>{const v=a+(b-a)*(1-Math.cos(Math.PI*i/240))/2;return pt(v,fn(v))})}
 const cuts=c===cases[1]?[-1,0,1]:[c.a,c.b];
 cuts.slice(1).forEach((v,i)=>curve([...arc(c.f,cuts[i],v),...arc(c.g,v,cuts[i])],{strokeWidth:0,fillColor:'#2f9686',fillOpacity:.18,layer:1}));
 if(show)for(const v of xs){
  const f=c.f(v),g=c.g(v);
  curve([pt(v-d,f),pt(v,f),pt(v,g),pt(v-d,g),pt(v-d,f)],{strokeWidth:1,strokeColor:'#99600e',fillColor:'#ffba42',fillOpacity:.22,layer:3});
 }
 for(const [fn,color] of [[c.f,blue],[c.g,red]])curve(arc(fn,c.a,c.b),{strokeColor:color,strokeWidth:3,layer:6});
 if(c===cases[4])line([0,0],[0,2],{strokeWidth:2});
 const point=fn=>add('point',[()=>pt(z,fn(z))[0],()=>pt(z,fn(z))[1]],{size:3,color:green,layer:9});
 line(point(c.f),point(c.g),{strokeWidth:5,strokeColor:green,layer:8});
 board.unsuspendUpdate();
}
function choose(){
 const i=$('example').selectedIndex;
 $('switch').hidden=i!==2;
 c=cases[i===2&&$('direction').selectedIndex===1?4:i];
 $('first').textContent=c.names[0];$('second').textContent=c.names[1];
 for(const id of ['ask','setup','why'])$(id).textContent=c[id];
 $('solution').open=false;
 $('position').value=i===1?25:50;
 if(board){JXG.JSXGraph.freeBoard(board);board=null}
 move();render();
}
function reset(){
 $('direction').selectedIndex=0;$('count').value=4;$('rect').checked=false;choose();
}
$('example').onchange=$('reset').onclick=reset;
$('direction').onchange=choose;
$('position').oninput=move;
$('rect').onchange=$('count').oninput=render;
$('double').onclick=()=>{$('count').value=2*+$('count').value;render()};
reset();
