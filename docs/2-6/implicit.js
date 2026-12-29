'use strict';
const $=id=>document.getElementById(id);
const examples=[
 [1,1,'2y y′ = −2x','Compare the two points with the same x. Why are their slopes opposite?',
 'Differentiating y² gives 2y y′ by the chain rule. The slope −x/y takes opposite signs on the two branches when x is nonzero.'],
 [3,2,'18y y′ = −8x','Visit both axes. How many horizontal and vertical tangents can you find?',
 'The slope is −4x/(9y) for y ≠ 0. The horizontal tangents are y = ±2. The vertical tangents are x = ±3.'],
 [0,0,'(3y² − 6x)y′ = 6y − 3x²','Compare (3, 3) with the origin. Follow the slider through each visit to (0, 0). Which direction does each branch take?',
 'The product rule gives 6y + 6xy′ on the right. At the origin both N and D vanish. To see the two directions, write y = tx for a nonzero point. Then x = 6t/(1 + t³). As t approaches zero the secants from the origin become horizontal. As |t| grows without bound they become vertical.']
];
const clean=v=>Math.abs(v)<1e-10?0:v;
const fmt=v=>String(+v.toFixed(4)).replace('-','−');
let i,board,x,y,N,D;
function coords(t){
 const c=Math.cos(t),s=Math.sin(t);
 if(i!==2)return [examples[i][0]*c,examples[i][1]*s];
 const r=6*c*s/(c**3+s**3);
 return [r*c,r*s];
}
function draw(){
 if(!window.JXG){$('plot').textContent='Graph unavailable. Use the coordinates and tangent readout.';return}
 if(board)JXG.JSXGraph.freeBoard(board);
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:[[-1.42,1.42,1.42,-1.42],[-3.7,2.8,3.7,-2.8],[-3,4.2,4.2,-3]][i],keepaspectratio:true,axis:true,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 const add=(type,args,opts)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...opts});
 const xs=[],ys=[];
 for(let k=i===2?-180:0;k<=(i===2?630:1800);k++){
  const p=coords(k*Math.PI/900);xs.push(p[0]);ys.push(p[1]);
 }
 add('curve',[xs,ys],{strokeWidth:3,strokeColor:'#1553b7'});
 const style={strokeColor:'#ac3829',strokeWidth:3,dash:3};
 const len=()=>Math.hypot(D,N)||1;
 add('line',[[()=>x,()=>y],[()=>x+(D===0&&N===0?1:D)/len(),()=>y+N/len()]],style);
 add('line',[[0,0],[0,1]],{...style,visible:()=>D===0&&N===0});
 add('point',[()=>x,()=>y],{size:4,color:'#183633'});
}
function update(rebuild=false){
 [x,y]=coords(+$('position').value*Math.PI/180).map(clean);
 N=clean([-2*x,-8*x,6*y-3*x*x][i]);
 D=clean([2*y,18*y,3*y*y-6*x][i]);
 const both=!D&&!N;
 $('key').textContent=both?'┄ Two branch tangents':'┄ Tangent';
 $('position').setAttribute('aria-valuetext','Point ('+fmt(x)+', '+fmt(y)+')');
 $('point').textContent='P = ('+fmt(x)+', '+fmt(y)+')';
 $('numbers').textContent='N = '+fmt(N)+'   ·   D = '+fmt(D);
 $('result').textContent=both?'0/0 is inconclusive. The branches have tangents y = 0 and x = 0.':!D?'Vertical tangent x = '+fmt(x)+' · slope undefined':!N?'Horizontal tangent y = '+fmt(y)+' · slope 0':'Slope N/D ≈ '+fmt(N/D);
 if(rebuild)draw();else if(board)board.update();
}
function move(t){$('position').value=t;update()}
function reset(){
 i=$('curve').selectedIndex;
 const fol=i===2;
 const slider=$('position');
 slider.min=fol?-23:0;slider.max=fol?113:360;slider.value=45;
 $('equation').textContent=examples[i][2];
 $('ask').textContent=examples[i][3];$('reason').textContent=examples[i][4];$('why').open=false;
 const actions=fol?[['Origin · first visit',0],['(3, 3)',45],['Origin · second visit',90]]:
 [['Top',90],['Rightmost',0],['Reflect across x-axis',null]];
 ['one','two','three'].forEach((id,k)=>{
  const [label,t]=actions[k];$(id).textContent=label;
  $(id).onclick=()=>move(t??(360-Number(slider.value)));
 });
 update(true);
}
$('curve').onchange=$('reset').onclick=reset;
$('position').oninput=()=>update();
reset();
