'use strict';
const $ = id => document.getElementById(id);
const steps = [1, .5, .25, .1, .05, .01, .005, .001, .0001, .00001];
const format = v => v === null ? 'Undefined' :
    Number(v.toFixed(5)).toLocaleString('en-US',{maximumFractionDigits:5}).replace('-', '−');
const cases = [
  ['f(x) = x + 1 for x ≠ 1',1,x=>x+1,[-.65,3.7,2.65,-.45],
   'Try all three values of f(1). Which rows change? Does the limit change?',
   'Both sides approach 2. Only the middle row changes. For x ≠ 1, the distance from f(x) to 2 is exactly the distance from x to 1. The limit is 2 in all three cases.'],
  ['H(x) = 0 for x < 0, 1 for x ≥ 0',0,x=>x<0?0:1,[-1.5,1.65,1.5,-.65],
   'Does knowing H(0) tell you the two-sided limit?',
   'From the left H(x) stays at 0. From the right it stays at 1. The one-sided limits disagree, so the two-sided limit does not exist, even though H(0) = 1.'],
  ['f(x) = 1/x² for x ≠ 0',0,x=>1/(x*x),[-1.5,7,1.5,-1],
   'Why do both outputs grow when the distance shrinks?',
   'Squaring makes both denominators positive. As x approaches 0, the outputs grow beyond any positive bound. The limit is +∞ in the infinite-limit sense. There is no finite limit.'],
  ['f(x) = 1/x for x ≠ 0',0,x=>1/x,[-1.5,5,1.5,-5],
   'Compare the signs. Does the graph approach the same infinity on both sides?',
   'The left-hand limit is −∞ and the right-hand limit is +∞. There is no two-sided limit. The line x = 0 is still a vertical asymptote.']
];
const ink='#183633',blue='#1553b7',red='#ac3829';
const fixed={fixed:true,highlight:false,withLabel:false};
let board, samples, centre;
function draw(i) {
    if (!window.JXG) {
        $('plot').textContent='Graph unavailable. Use the table below to compare both sides.';
        return;
    }
    if(board) JXG.JSXGraph.freeBoard(board);
    const [,a,f,box]=cases[i];
    board=JXG.JSXGraph.initBoard('plot',{boundingbox:box,axis:true,showNavigation:false,
        showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
    const add=(kind,args,style)=>board.create(kind,args,{...fixed,...style});
    const curve=(lo,hi)=>add('functiongraph',[f,lo,hi],{strokeWidth:3,strokeColor:ink});
    const dot=(x,y,open)=>add('point',[x,y],{size:5,strokeWidth:2,strokeColor:ink,fillColor:open?'white':ink,layer:8});
    add('segment',[[a,box[3]],[a,box[1]]],{dash:2,strokeColor:'#73634c',strokeWidth:2});
    if(i===0) {
        curve(box[0],box[2]);
        add('segment',[[0,2],[1,2]],{dash:2,strokeColor:'#73634c'});
        centre=[dot(1,2,true),dot(1,2,false),dot(1,1,false)];
    } else if(i===1) {
        for(const y of [0,1]) {
            add('segment',[[y?0:box[0],y],[y?box[2]:0,y]],{strokeColor:ink,strokeWidth:4});
            dot(0,y,!y);
        }
    } else {
        // Stop each branch beyond the viewport so no segment crosses x = 0.
        const edge=i === 2 ? .35 : .19;
        curve(box[0],-edge);curve(edge,box[2]);
    }
    samples=[blue,red].map((color,k)=>({
        mark:add('point',[0,0],{face:k?'square':'o',size:4,color,layer:9}),
        vertical:add('segment',[[0,0],[0,1]],{strokeColor:color,dash:2,strokeWidth:1.5})
    }));
}
function update(rebuild=false) {
    const i=$('example').selectedIndex, j=$('centre').selectedIndex;
    const [formula,a,f,box,ask,why]=cases[i];
    const n=Number($('step').value), h=steps[n];
    if(rebuild) draw(i);
    $('formula').textContent=formula;
    $('change').hidden=i!==0;
    $('h').textContent='h = '+format(h);
    $('step').setAttribute('aria-valuetext',format(h));
    $('closer').disabled=n===steps.length-1;
    $('back').disabled=n===0;
    $('fn').textContent=i===1?'H(x)':'f(x)';
    $('ask').textContent=ask;
    $('why').textContent=why;
    const middle=i===0?[null,2,1][j]:i===1?1:null;
    const xs=[a-h,a+h],ys=xs.map(f);
    const row=(name,x,y,cls)=>'<tr class="'+cls+'"><th scope="row">'+name+'</th><td>'+format(x)+'</td><td>'+format(y)+'</td></tr>';
    $('values').innerHTML=row('Left',xs[0],ys[0],'blue')+row('At a',a,middle,'')+row('Right',xs[1],ys[1],'red');
    const outside=ys.some(y=>y>box[1]||y<box[3]);
    $('note').textContent=outside?'Both sample points are beyond the vertical scale. Follow their values in the table.':
        h<=.05?'The markers may overlap at this scale. Both inputs are still distinct from a.':'';
    if(!board)return;
    board.suspendUpdate();
    if(i===0)centre.forEach((p,k)=>p.setAttribute({visible:k===2?j===2:k===1?j===1:j!==1}));
    samples.forEach(({mark,vertical},k)=>{
        const x=xs[k],y=ys[k];
        mark.setAttribute({visible:!outside});
        vertical.setAttribute({visible:!outside && y!==0});
        if(!outside) {
            mark.setPosition(JXG.COORDS_BY_USER,[x,y]);
            vertical.point1.setPosition(JXG.COORDS_BY_USER,[x,0]);
            vertical.point2.setPosition(JXG.COORDS_BY_USER,[x,y]);
        }
    });
    board.unsuspendUpdate();
}
function restart() {
    $('step').value=1;
    $('centre').selectedIndex=0;
    $('result').open=false;
    update(true);
}
$('example').onchange=restart;
$('centre').onchange=()=>update();
$('step').oninput=()=>update();
$('closer').onclick=()=>{$('step').stepUp();update();};
$('back').onclick=()=>{$('step').stepDown();update();};
$('reset').onclick=()=>{$('example').selectedIndex=0;restart();};
restart();
