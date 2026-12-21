function setupInput(state){
 const held={left:new Set(),right:new Set(),brake:new Set(),drift:new Set(),boost:new Set()},keys=new Set();
 const keyMap={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowDown:'brake',s:'brake', ' ':'drift',Shift:'boost',ArrowUp:'boost',w:'boost'};
 const sync=k=>state[k]=keys.has(k)||held[k].size>0;
 const map={left:'left',right:'right',brake:'brake',drift:'drift',boost:'boost'};
 for(const [id,k] of Object.entries(map)){const b=document.getElementById(id);if(!b)continue;
  b.addEventListener('pointerdown',e=>{e.preventDefault();held[k].add(e.pointerId);sync(k);try{b.setPointerCapture(e.pointerId);}catch(_){}});
  const release=e=>{held[k].delete(e.pointerId);sync(k);};b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);b.addEventListener('lostpointercapture',release);b.addEventListener('contextmenu',e=>e.preventDefault());}
 window.addEventListener('keydown',e=>{const k=keyMap[e.key];if(!k)return;e.preventDefault();keys.add(k);sync(k);});
 window.addEventListener('keyup',e=>{const k=keyMap[e.key];if(!k)return;keys.delete(k);sync(k);});
 const clear=()=>{keys.clear();for(const k of Object.keys(held))held[k].clear();for(const k of Object.keys(map))sync(k);};
 window.addEventListener('blur',clear);document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});
}
