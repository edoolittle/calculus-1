'use strict';
const el = id => document.getElementById(id);
const lecture = [-50, -25, 25, 50, 75, 90];
const fmt = n => String(+n.toFixed(4)).replace('-', '−');
const input = el('q');
let board, Q, line, tangent;
function update(raw) {
    input.value = raw;
    const q = Number(input.value) / 100;
    const same = q === 1;
    const reveal = el('show').checked;
    el('value').textContent = 'q = ' + fmt(q);
    input.setAttribute('aria-valuetext', String(q));
    el('coords').textContent = 'Q = (' + fmt(q) + ', ' + fmt(q*q) + ')';
    el('slope').textContent = same ? 'Secant undefined' : 'Secant slope = ' + fmt(q+1);
    el('eq').textContent = same ? 'Δy / Δx = 0 / 0. Two distinct points are needed.' :
        'Δy / Δx = ' + fmt(q*q-1) + ' / ' + fmt(q-1);
    el('legend').hidden = !reveal;
    if (!board) return;
    Q.setPosition(JXG.COORDS_BY_USER,[q,q*q]);
    Q.setAttribute({visible:!same});
    line.setAttribute({visible:!same});
    tangent.setAttribute({visible:reveal});
    board.update();
}
input.oninput = el('show').onchange = () => update(input.value);
el('next').onclick = () => update(lecture[(lecture.indexOf(+input.value)+1)%lecture.length]);
el('reset').onclick = () => {el('show').checked=false; document.querySelector('details').open=false;update(-50);};
el('same').onclick = () => update(100);
function approach(sign) {
    const d = sign*(Number(input.value)-100);
    update(100+sign*(d<=0 ? 50 : Math.max(1,Math.floor(d/2))));
}
el('left').onclick = () => approach(-1);
el('right').onclick = () => approach(1);
update(-50);
if (window.JXG) {
    board = JXG.JSXGraph.initBoard('plot',{
        boundingbox:[-1.45,4.55,2.5,-1.05],axis:true,showNavigation:false,
        showCopyright:false,pan:{enabled:false},zoom:{enabled:false},
        defaultAxes:{x:{name:'x',withLabel:true,label:{position:'rt',offset:[-10,15]}},
                     y:{name:'y',withLabel:true,label:{position:'rt',offset:[10,-12]}}}
    });
    const fixed = {fixed:true,highlight:false};
    board.create('functiongraph',[x=>x*x],{...fixed,strokeColor:'#183633',strokeWidth:3});
    tangent=board.create('line',[[0,-1],[1,1]],{...fixed,visible:false,strokeColor:'#bd3928',strokeWidth:3});
    // Use the simplified slope only for drawing. Hide the line at coincidence.
    line=board.create('line',[()=>Number(input.value)/100 ,()=>-1-Number(input.value)/100,1],
        {...fixed,dash:2,strokeWidth:3,strokeColor:'#1553b7'});
    board.create('point',[1,1],{...fixed,name:'P',color:'#183633',size:4,label:{offset:[-21,16]}});
    Q=board.create('point',[-.5,.25],{...fixed,name:'Q',face:'square',size:4,color:'#1553b7',label:{offset:[12,-14]}});
    update(-50);
} else {
    el('plot').textContent='The graph library could not load. Use the controls to investigate the coordinates and slope below.';
}
