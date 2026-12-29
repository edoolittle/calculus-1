'use strict';
const $=id=>document.getElementById(id);
const fmt=v=>String(+v.toFixed(4)).replace('-','−');
const volume=h=>3*Math.PI*h**3/100;
const ink='#183633',blue='#1553b7',red='#ac3829';
let board,cup,p,x,y,h,r,frame=null;
function draw(){
 if(!window.JXG){$('plot').textContent='Diagram unavailable. Use the controls and numerical readout.';return}
 if(board)JXG.JSXGraph.freeBoard(board);
 board=JXG.JSXGraph.initBoard('plot',{boundingbox:cup?[-5.6,11.6,5.6,-1]:[-2,11.2,11.5,-1.8],keepaspectratio:true,axis:false,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false}});
 board.suspendUpdate();
 const add=(kind,args,opts)=>board.create(kind,args,{fixed:true,highlight:false,withLabel:false,...opts});
 const line=(a,b,color=ink,width=2,dash=0)=>add('segment',[a,b],{strokeColor:color,strokeWidth:width,dash});
 const label=(a,b,s,color=ink)=>add('text',[a,b,s],{anchorX:'middle',anchorY:'middle',strokeColor:color,fontSize:15});
 if(cup){
  add('polygon',[[0,0],[()=>-r,()=>h],[()=>r,()=>h]],{fillColor:'#aadcf8',fillOpacity:1,vertices:{visible:false,fixed:true},borders:{visible:false}});
  for(const s of [-1,1])line([0,0],[3*s,10],ink,4);
  line([-3,10],[3,10],ink,1,2);
  line([0,0],[0,()=>h],red,2,2);
  line([()=>-r,()=>h],[()=>r,()=>h],blue,3);
  line([0,10.5],[3,10.5]);label(1.5,11,'3 cm');
  line([-3.6,0],[-3.6,10]);label(-4.6,5,'10 cm');
  label(.4,()=>h/2,'h',red);label(()=>r/2,()=>h+.35,'r',blue);
 }else{
  line([0,10],[0,0],ink,4);line([0,0],[10.7,0],ink,4);
  const top=[0,()=>y],foot=[()=>x,0];
  line(top,foot,'#a46727',6);
  label(()=>x/2+.55,()=>y/2+.65,'10 ft');
  for(const [pt,color] of [[top,blue],[foot,red]])add('point',pt,{color,size:4});
  line([-.55,0],[-.55,()=>y],blue);label(-1.05,()=>y/2,'y',blue);
  line([0,-.55],[()=>x,-.55],red);label(()=>x/2,-1.05,'x',red);
 }
 board.unsuspendUpdate();
}
function render(q,rebuild=false){
 p=q;
 const t=cup?p*(volume(10)-volume(1))/2:4*p;
 if(cup){h=Math.cbrt(1+999*p);r=.3*h}
 else{y=9-2*t;x=Math.sqrt(100-y*y)}
 $('time').value=Math.round(p*10000);
 $('clock').textContent=fmt(t)+' s';
 $('time').setAttribute('aria-valuetext',fmt(t)+' seconds');
 $('values').textContent=cup?'h = '+fmt(h)+' cm · r = '+fmt(r)+' cm':'x = '+fmt(x)+' ft · y = '+fmt(y)+' ft';
 $('rate').textContent=cup?'dh/dt ≈ '+fmt(2/(Math.PI*r*r))+' cm/s':'dx/dt ≈ '+fmt(2*y/x)+' ft/s';
 if(rebuild)draw();else if(board)board.update();
}
function pause(){
 if(frame!==null)cancelAnimationFrame(frame);
 frame=null;$('play').textContent='Play';$('reading').setAttribute('aria-live','polite');
}
function seek(q){pause();render(q)}
function reset(){
 pause();cup=$('model').selectedIndex===1;
 $('problem').textContent=cup?'Water flows into a conical cup at 2 cm³/s with no losses. Does the water level rise at a constant rate?':'The top of a 10 ft ladder slides down a wall at 2 ft/s. Does the bottom move away from the wall at a constant rate?';
 $('plot').setAttribute('aria-label',cup?'Cross-section of a cup 10 cm high with rim radius 3 cm. Water depth h and surface radius r appear in the readout.':'Ladder with vertical height y and horizontal distance x from the wall. Both distances appear in the readout.');
 $('caption').textContent=cup?'Starts at h = 1 cm. Playback runs at 5× speed and stops at the rim.':'Starts at y = 9 ft and stops at y = 1 ft. Playback runs at half speed.';
 $('example').textContent=cup?'Jump to h = 5 cm':'Jump to x = 8 ft';
 $('relation').textContent=cup?'V = πr²h/3 · r/h = 3/10':'x² + y² = 100';
 $('given').textContent=cup?'dV/dt = 2 cm³/s':'dy/dt = −2 ft/s';
 $('ask').textContent=cup?'Compare depths of 5 cm and 10 cm. How does the area of the water surface affect the rate of rise?':'Jump to x = 8 ft. Predict the sign and size of dx/dt before revealing it. What happens as the ladder gets flatter?';
 $('cup').hidden=!cup;$('ladder').hidden=cup;
 $('show').checked=false;$('rate').hidden=true;$('why').open=false;
 render(0,true);
}
$('model').onchange=$('reset').onclick=reset;
$('time').oninput=()=>seek(+$('time').value/10000);
$('example').onclick=()=>seek(cup?124/999:3/8);
$('show').onchange=()=>{$('rate').hidden=!$('show').checked};
$('play').onclick=()=>{
 if(frame!==null){pause();return}
 const start=performance.now(),initial=p===1?0:p,duration=cup?(volume(10)-volume(1))*100:8000;
 $('play').textContent='Pause';$('reading').setAttribute('aria-live','off');
 function tick(now){
  render(Math.min(1,initial+Math.max(0,now-start)/duration));
  if(p===1)pause();else frame=requestAnimationFrame(tick);
 }
 frame=requestAnimationFrame(tick);
};
reset();
