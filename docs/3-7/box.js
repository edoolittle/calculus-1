'use strict';
const $=id=>document.getElementById(id);
const blue='#1553b7',red='#ac3829',ink='#183633';
const fmt=v=>String(+v.toFixed(2)).replace('-','−');
let min,x,h,opt,box,graph;
const height=z=>min?32000/(z*z):(1200-z*z)/(4*z);
const objective=z=>min?z*z+128000/z:z*(1200-z*z)/4;
const slope=z=>min?2*z-128000/(z*z):(1200-3*z*z)/4;
function draw(){
 if(!window.JXG){$('box').textContent='Diagram unavailable. Use the numerical readout.';return}
 if(box){JXG.JSXGraph.freeBoard(box);JXG.JSXGraph.freeBoard(graph)}
 const init=(id,boundingbox,keepaspectratio)=>JXG.JSXGraph.initBoard(id,{boundingbox,keepaspectratio,axis:false,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 const add=(b,k,args,style)=>b.create(k,args,{fixed:true,highlight:false,withLabel:false,...style});
 const scale=min?100:44;
 box=init('box',[-.86*scale,.95*scale,.86*scale,-.12*scale],true);
 box.suspendUpdate();
 const corner=(a,b,c)=>[()=>x*(a-.5+.35*(b-.5)),()=>h*c+.28*x*b];
 const face=(points,fillColor)=>add(box,'polygon',points,{fillColor,fillOpacity:1,vertices:{fixed:true,visible:false},borders:{strokeColor:ink,strokeWidth:1.5,highlight:false}});
 const A=corner(0,0,0),B=corner(1,0,0),C=corner(1,1,0),D=corner(0,1,0);
 const E=corner(0,0,1),F=corner(1,0,1),G=corner(1,1,1),H=corner(0,1,1);
 face([A,B,C,D],'#e4f3ef');face([D,C,G,H],'#95baca');face([A,D,H,E],'#b5d6dc');
 face([B,C,G,F],'#729fae');face([A,B,F,E],'#c5e1ed');
 const label=(b,a,y,text)=>add(b,'text',[a,y,text],{fontSize:13,strokeColor:ink,anchorX:'middle',anchorY:'middle'});
 label(box,()=>-.175*x,-.06*scale,'x');label(box,()=>.675*x+.05*scale,()=>.28*x+h/2,'h');
 box.unsuspendUpdate();
 const xmax=min?80:35,ymax=min?8200:4500;
 graph=init('graph',[-.18*xmax,1.1*ymax,1.08*xmax,-.2*ymax],false);
 graph.suspendUpdate();
 const line=(a,b,opts)=>add(graph,'segment',[a,b],{strokeColor:'#657e77',strokeWidth:1,...opts});
 line([0,0],[xmax,0]);line([0,0],[0,ymax]);
 for(let k=0;k<=xmax;k+=min?20:10)label(graph,k,-.095*ymax,String(k));
 for(let k=1000;k<ymax;k+=min?2000:1000){
  line([0,k],[xmax,k],{strokeColor:'#d9e3df'});label(graph,-.09*xmax,k,String(k));
 }
 add(graph,'functiongraph',[objective,min?14:0,min?80:Math.sqrt(1200)],{strokeColor:blue,strokeWidth:3});
 if(!min)for(const z of [0,Math.sqrt(1200)])add(graph,'point',[z,0],{strokeColor:blue,fillColor:'white',size:3});
 line([()=>x,0],[()=>x,()=>objective(x)],{strokeColor:ink,dash:2,strokeWidth:2});
 add(graph,'line',[[()=>x,()=>objective(x)],[()=>x+1,()=>objective(x)+slope(x)]],{strokeColor:red,dash:3,strokeWidth:2,visible:()=>$('show').checked});
 add(graph,'point',[()=>x,()=>objective(x)],{size:4,color:ink});
 graph.unsuspendUpdate();
}
function update(rebuild=false){
 x=+$('side').value;h=height(x);
 $('value').textContent=fmt(x)+' cm';
 $('dims').textContent='x = '+fmt(x)+' cm · h ≈ '+fmt(h)+' cm';
 $('area').textContent='Material ≈ '+fmt(x*x+4*x*h)+' cm²';
 $('volume').textContent='Volume ≈ '+fmt(x*x*h)+' cm³';
 $('rate').textContent=$('show').checked?(min?'A′(x) ≈ ':'V′(x) ≈ ')+fmt(slope(x))+(min?' cm²/cm':' cm³/cm'):'';
 $('result').textContent=x===opt?(min?'Minimum material':'Maximum volume')+' · x = 2h':($('show').checked?(slope(x)>0?'The graph is rising.':'The graph is falling.'):'');
 if(rebuild)draw();else if(box){box.update();graph.update()}
}
function reset(){
 min=$('model').selectedIndex===1;opt=min?40:20;
 const side=$('side');side.min=min?20:8;side.max=min?80:34;side.value=min?30:14;
 $('title').textContent=min?'Area A (cm²)':'Volume V (cm³)';
 $('task').textContent=min?'Hold volume at 32,000 cm³. How little material can you use?':'Use 1,200 cm² of material. How much can the box hold?';
 $('formula').textContent=min?'From x²h = 32,000, substitute h = 32,000/x² into A = x² + 4xh. Thus A(x) = x² + 128,000/x for x > 0.':'From x² + 4xh = 1,200, substitute h = (1,200 − x²)/(4x) into V = x²h. Thus V(x) = x(1,200 − x²)/4 for 0 < x < √1200.';
 $('proof').textContent=min?'A′(x) = 2x − 128,000/x² changes from negative to positive at x = 40 cm. The minimum area is 4,800 cm² at h = 20 cm.':'V′(x) = (1,200 − 3x²)/4 changes from positive to negative at x = 20 cm. The maximum volume is 4,000 cm³ at h = 10 cm.';
 $('show').checked=false;$('why').open=false;update(true);
}
$('model').onchange=$('reset').onclick=reset;
$('side').oninput=$('show').onchange=()=>update();
$('best').onclick=()=>{$('side').value=opt;$('show').checked=true;update()};
reset();
