'use strict';
const $=id=>document.getElementById(id);
const r=Math.sqrt(2),s=Math.sqrt(2/3),t=Math.sqrt(3);
const cases=[
 {box:[-3.6,6,3.6,-5],f:x=>2*x*x/(x*x-1),parts:[[-3.6,-1.02],[-.98,.98],[1.02,3.6]],
 dots:[0],ext:[0],inf:[],lines:[[-1,-5,-1,6],[1,-5,1,6],[-3.6,2,3.6,2]],
 clues:['Even function. Exclude x = ±1. The only intercept is (0, 0).',
 'Vertical asymptotes x = ±1. Horizontal asymptote y = 2. The graph has three branches.',
 'Increasing for x < −1 and −1 < x < 0. Decreasing for 0 < x < 1 and x > 1. Local maximum at (0, 0).',
 'Concave down between the poles and up outside. Neither pole is an inflection point.'],
 check:'The outer branches stay above 2. The middle branch touches the x-axis at zero. The graph never crosses either vertical asymptote.',
 derivatives:['f′(x) = −4x / (x² − 1)²','f″(x) = 4(3x² + 1) / (x² − 1)³']},
 {box:[-2.7,6,2.7,-1.2],f:x=>(x*x-2)**2,parts:[[-2.7,2.7]],
 dots:[-r,0,r],ext:[-r,0,r],inf:[-s,s],lines:[],
 clues:['Even polynomial on all real numbers. Intercepts (±√2, 0) and (0, 4).',
 'No asymptotes. Both ends rise without bound.',
 'From left to right the graph falls, rises, falls and rises. Minima at (±√2, 0) and a local maximum at (0, 4).',
 'Concave down for |x| < √(2/3) and up for |x| > √(2/3). Inflections at (±√(2/3), 16/9).'],
 check:'Each root is a minimum. The curve touches the axis twice and stays nonnegative because f(x) = (x² − 2)².',
 derivatives:['f′(x) = 4x(x² − 2)','f″(x) = 12x² − 8']},
 {box:[-4,4,4,-4],f:x=>x**3/(x*x+1),parts:[[-4,4]],dots:[0],ext:[],inf:[-t,0,t],lines:[[-4,-4,4,4]],
 clues:['Odd function on all real numbers. The only intercept is (0, 0).',
 'The slant asymptote is y = x at both ends because f(x) − x = −x/(x² + 1).',
 'Increasing everywhere. The tangent at zero is horizontal, but there is no extremum.',
 'At −√3, 0 and √3 the concavity changes. From left to right it is up, down, up, down.'],
 check:'The graph crosses its slant asymptote at the origin. The horizontal tangent there belongs to an inflection point.',
 derivatives:['f′(x) = x²(x² + 3) / (x² + 1)²','f″(x) = 2x(3 − x²) / (x² + 1)³']},
 {box:[-6,9,10,-2],f:x=>Math.sqrt(x*x-4*x),parts:[[-6,0],[4,10]],dots:[0,4],ext:[0,4],inf:[],lines:[[-6,8,2,0],[2,0,10,8]],
 clues:['Domain x ≤ 0 or x ≥ 4. Intercepts (0, 0) and (4, 0). Symmetric about x = 2.',
 'Left slant asymptote y = −x + 2. Right slant asymptote y = x − 2. Only the relevant rays are drawn.',
 'Decreasing on the left branch and increasing on the right. Both endpoints attain the absolute minimum 0.',
 'Both branches are concave down. There are no inflection points.'],
 check:'Leave the gap (0, 4) empty. Each branch approaches its own line from below. The endpoints have vertical tangents.',
 derivatives:['For x < 0 or x > 4, f′(x) = (x − 2) / √(x² − 4x).','f″(x) = −4 / (x² − 4x)^(3/2) on those same intervals.']}
];
let board,step=1;
function render(){
 const c=cases[$('example').selectedIndex];
 $('clues').replaceChildren();
 for(const text of c.clues.slice(0,step)){
  const item=document.createElement('li');item.textContent=text;$('clues').append(item);
 }
 $('prompt').textContent=['','Which asymptotes or end behaviour do you expect?','Where does the function rise or fall?','Where does the graph change concavity?','Finish your sketch. Which features must the curve pass through?',c.check][step];
 $('back').disabled=step===1;$('next').disabled=step===5;
 $('next').textContent=step<4?'Next clue':step===4?'Show curve':'Curve shown';
 $('why').hidden=step<5;$('why').open=false;
 [$('first').textContent,$('second').textContent]=c.derivatives;
 if(!window.JXG){$('plot').textContent='Graph unavailable. Use the numbered clues and final description.';return}
 if(board)JXG.JSXGraph.freeBoard(board);
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:c.box,axis:true,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const add=(type,args,style)=>board.create(type,args,{fixed:true,highlight:false,withLabel:false,...style});
 const line=(p,q,color,width)=>add('segment',[p,q],{strokeColor:color,strokeWidth:width,dash:3});
 if(step>=2)for(const [x,y,u,v] of c.lines)line([x,y],[u,v],'#ac3829',2);
 if(step===5)for(const [a,b] of c.parts)add('functiongraph',[c.f,a,b],{strokeWidth:3,strokeColor:'#1553b7'});
 const marks=(xs,face,size,color)=>{
  for(const x of xs){
   if(face!=='o'&&x!==0)line([x,c.box[3]],[x,c.box[1]],'#899c97',1);
   add('point',[x,c.f(x)],{face,size,strokeColor:color,fillColor:color,layer:9});
  }
 };
 if(step>=3)marks(c.ext,'square',5,'#137061');
 if(step>=4)marks(c.inf,'diamond',5,'#824394');
 marks(c.dots,'o',2,'#182b30');
 board.unsuspendUpdate();
}
$('next').onclick=()=>{step=Math.min(5,step+1);render()};
$('back').onclick=()=>{step=Math.max(1,step-1);render()};
$('example').onchange=$('reset').onclick=()=>{step=1;render()};
render();
