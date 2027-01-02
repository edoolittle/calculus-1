'use strict';
const $=id=>document.getElementById(id);
const square=x=>x*x;
const examples=[
 [0,square,x=>2*x,1,[-.6,5,2.6,-1.2],
 'Compare the instantaneous rate with the average rate.',
 'The polynomial satisfies both hypotheses. Solving 2c = 2 gives c = 1.'],
 [0,x=>x**3+x-1,x=>3*x*x+1,2/Math.sqrt(3),[-.65,10.7,2.65,-4],
 'Is the matching point always halfway between the endpoints?',
 'The polynomial satisfies both hypotheses. Solving 3c² + 1 = 5 gives c = ±2/√3. Only the positive solution is in (0, 2).'],
 [-1,square,x=>2*x,0,[-1.42,1.55,1.42,-.56],
 'The endpoints have equal heights. What slope does Rolle’s theorem predict?',
 'The polynomial satisfies both hypotheses. Solving 2c = 0 gives c = 0.'],
 [-1,Math.abs,x=>x===0?null:Math.sign(x),null,[-1.42,1.55,1.42,-.56],
 'The endpoints still have equal heights. Compare the two sides of zero.',
 'There is no match. The slopes are −1 and 1 on the two sides. At zero the derivative does not exist, so Rolle’s theorem does not apply.'],
 [0,x=>x===2?4:x,x=>1,null,[-.6,4.9,2.6,-.95],
 'Here f(x) = x for x < 2, but f(2) = 4. Which hypothesis fails?',
 'There is no match. The left limit at 2 is 2, but f(2) = 4. Continuity fails at the endpoint. Every interior slope is 1, while the secant slope is 2.']
];
const fmt=n=>String(+n.toFixed(5)).replace('-','−');
let board,i,a,b,f,d,solution,box,c,m,stops;
function draw(){
 if(!window.JXG){$('plot').textContent='Graph unavailable. Use the numerical slope comparison.';return}
 if(board)JXG.JSXGraph.freeBoard(board);
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:box,axis:true,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const ink='#183633',blue='#1553b7',red='#ac3829';
 const add=(type,args,opts)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...opts});
 add('functiongraph',[i===4?x=>x:f,a,b],{strokeColor:ink,strokeWidth:3});
 add('segment',[[a,f(a)],[b,f(b)]],{strokeColor:blue,strokeWidth:3,dash:3});
 add('segment',[[()=>c,box[3]],[()=>c,box[1]]],{strokeColor:'#70827f',dash:2});
 add('line',[[()=>c,()=>f(c)],[()=>c+1,()=>f(c)+(d(c)??0)]],{strokeColor:red,strokeWidth:2.5,visible:()=>d(c)!==null});
 for(const x of [a,b])add('point',[x,f(x)],{color:blue,size:4});
 if(i===4)add('point',[2,2],{strokeColor:ink,fillColor:'white',size:4});
 add('point',[()=>c,()=>f(c)],{color:red,size:4});
 board.unsuspendUpdate();
}
function update(show=false,rebuild=false){
 c=stops[+$('position').value];
 const slope=d(c),match=solution!==null&&Math.abs(slope-m)<1e-10;
 const label=i===1&&match?'2/√3 ≈ '+fmt(c):fmt(c);
 $('value').textContent=label;$('position').setAttribute('aria-valuetext',label);
 $('secant').textContent='Secant slope = ('+fmt(f(b))+' − ('+fmt(f(a))+')) / 2 = '+fmt(m);
 $('tangent').textContent=slope===null?'f′(0) is undefined':'Tangent slope f′(c) = '+fmt(slope);
 $('key').textContent=slope===null?'No tangent at c':'━ Tangent';
 $('status').textContent=slope===null?'Corner at zero':match?'Parallel · the slopes agree':slope<m?'Tangent slope < secant slope':'Tangent slope > secant slope';
 $('answer').textContent=show?examples[i][6]:'';
 if(rebuild)draw();else if(board)board.update();
}
function reset(){
 i=$('example').selectedIndex;
 [a,f,d,solution,box]=examples[i];b=a+2;m=(f(b)-f(a))/2;
 stops=Array.from({length:199},(_,k)=>(100*a+k+1)/100);
 if(i===1){stops.push(solution);stops.sort((x,y)=>x-y)}
 $('position').min=0;$('position').max=stops.length-1;$('position').value=49;
 $('ask').textContent=examples[i][5];
 $('solve').textContent='Show conclusion';
 update(false,true);
}
$('example').onchange=$('reset').onclick=reset;
$('position').oninput=()=>update();
$('solve').onclick=()=>{
 if(solution!==null)$('position').value=stops.indexOf(solution);
 if(i===3)$('position').value=stops.indexOf(0);
 update(true);
};
reset();
