
(()=>{'use strict';
const menuButton=document.querySelector('.menu-btn');
const nav=document.querySelector('#site-links');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.addEventListener('click',event=>{if(event.target.closest('a')){nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}});
const cards=[...document.querySelectorAll('.game-card')];
const search=document.querySelector('#game-search');
const filters=[...document.querySelectorAll('.filter-btn')];
const count=document.querySelector('#result-count');
const empty=document.querySelector('#empty-state');
let activeFilter='all';
function filterGames(){const query=search.value.trim().toLowerCase();let visible=0;cards.forEach(card=>{const categoryMatch=activeFilter==='all'||card.dataset.categories.split(' ').includes(activeFilter);const textMatch=(card.dataset.search+' '+card.textContent).toLowerCase().includes(query);const show=categoryMatch&&textMatch;card.hidden=!show;if(show)visible++});count.textContent=visible+' '+(visible===1?'game':'games');empty.style.display=visible?'none':'block'}
filters.forEach(button=>button.addEventListener('click',()=>{activeFilter=button.dataset.filter;filters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));filterGames()}));search.addEventListener('input',filterGames);
const target=document.querySelector('#target'),startButton=document.querySelector('#start-game'),scoreNode=document.querySelector('#score'),bestNode=document.querySelector('#best'),timeNode=document.querySelector('#time'),message=document.querySelector('#game-message');
let score=0,deadline=0,timerId=0,playing=false,best=null;
try{const saved=Number(localStorage.getItem('zenith-reflex-best'));if(Number.isFinite(saved)&&saved>0){best=saved;bestNode.textContent=String(saved)}}catch(_){bestNode.textContent='—'}
function finish(){playing=false;clearInterval(timerId);timerId=0;target.disabled=true;target.classList.remove('ready');target.textContent='Round complete';startButton.textContent='Play again';timeNode.textContent='0';message.textContent='Time. Final score: '+score+'. Tap play again for another round.';if(best===null||score>best){best=score;bestNode.textContent=String(best);try{localStorage.setItem('zenith-reflex-best',String(best))}catch(_){message.textContent+=' Best score could not be saved on this device.'}}}
function updateTimer(){const remaining=Math.max(0,deadline-Date.now());timeNode.textContent=String(Math.ceil(remaining/1000));if(remaining<=0)finish()}
startButton.addEventListener('click',()=>{clearInterval(timerId);score=0;scoreNode.textContent='0';deadline=Date.now()+20000;playing=true;target.disabled=false;target.classList.add('ready');target.classList.remove('hit');target.textContent='TAP!';startButton.textContent='Restart challenge';message.textContent='Go! Tap the target until time runs out.';updateTimer();timerId=window.setInterval(updateTimer,100)});
target.addEventListener('click',()=>{if(!playing)return;score++;scoreNode.textContent=String(score);target.classList.add('hit');window.setTimeout(()=>target.classList.remove('hit'),85)});
})();
