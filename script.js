const envelope=document.getElementById('envelope');
const hero=document.getElementById('hero');
const content=document.getElementById('content');
const seal=document.getElementById('seal');
const musicBtn=document.getElementById('musicBtn');
const musicText=document.getElementById('musicText');
const modal=document.getElementById('rsvpModal');
const closeModal=document.getElementById('closeModal');
const modalOk=document.getElementById('modalOk');
let opened=false;
let audioCtx=null;
let musicOn=false;

window.addEventListener('load',()=>setTimeout(()=>{const p=document.getElementById('preloader');p.style.opacity='0';setTimeout(()=>p.remove(),850)},700));

function openEnvelope(){
 if(opened)return;
 opened=true;
 envelope.classList.add('open');
 playChime();
 setTimeout(()=>{content.classList.remove('hidden');content.scrollIntoView({behavior:'smooth',block:'start'})},1150);
}
seal.addEventListener('click',openEnvelope);
envelope.addEventListener('click',e=>{if(!e.target.closest('#seal'))openEnvelope()});

hero.addEventListener('pointermove',e=>{
 if(opened)return;
 const r=hero.getBoundingClientRect();
 const x=(e.clientX-r.left)/r.width-.5;
 const y=(e.clientY-r.top)/r.height-.5;
 envelope.style.transform=`rotateY(${x*10}deg) rotateX(${-y*7}deg)`;
});
hero.addEventListener('pointerleave',()=>{if(!opened)envelope.style.transform='rotateY(0) rotateX(0)'});

// Elegant floating gold particles and hearts.
const dust=document.querySelector('.gold-dust');
for(let i=0;i<75;i++){
 const s=document.createElement('i');
 s.style.left=Math.random()*100+'vw';s.style.top=(70+Math.random()*40)+'vh';
 s.style.animationDelay=(-Math.random()*12)+'s';s.style.animationDuration=(6+Math.random()*10)+'s';
 s.style.transform=`scale(${.4+Math.random()*1.4})`;
 dust.appendChild(s);
}
const hearts=document.querySelector('.hearts');
for(let i=0;i<16;i++){
 const h=document.createElement('span');h.textContent='♡';
 h.style.left=Math.random()*100+'vw';h.style.animationDelay=(-Math.random()*14)+'s';h.style.animationDuration=(8+Math.random()*9)+'s';h.style.fontSize=(12+Math.random()*18)+'px';
 hearts.appendChild(h);
}

function playChime(){
 try{
  audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
  const now=audioCtx.currentTime;
  [523.25,659.25,783.99].forEach((f,i)=>{
   const o=audioCtx.createOscillator(),g=audioCtx.createGain();
   o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,now+i*.16);g.gain.exponentialRampToValueAtTime(.06,now+i*.16+.03);g.gain.exponentialRampToValueAtTime(.0001,now+i*.16+1.3);o.connect(g).connect(audioCtx.destination);o.start(now+i*.16);o.stop(now+i*.16+1.35);
  });
 }catch(e){}
}
// Browsers block autoplay. The music button starts a gentle WebAudio ambience after user interaction.
function toggleMusic(){
 try{
  audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
  if(musicOn){musicOn=false;musicText.textContent='Music';musicBtn.textContent='♫';return}
  musicOn=true;musicText.textContent='Music on';musicBtn.textContent='◼';
  const master=audioCtx.createGain();master.gain.value=.035;master.connect(audioCtx.destination);
  const notes=[261.63,329.63,392,523.25,392,329.63];let t=audioCtx.currentTime;
  function loop(){if(!musicOn)return;notes.forEach((f,i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+i*.65);g.gain.exponentialRampToValueAtTime(1,t+i*.65+.08);g.gain.exponentialRampToValueAtTime(.0001,t+i*.65+.58);o.connect(g).connect(master);o.start(t+i*.65);o.stop(t+i*.65+.62)});t+=notes.length*.65;setTimeout(loop,notes.length*650-40)}
  loop();
 }catch(e){musicText.textContent='Tap again'}
}
musicBtn.addEventListener('click',toggleMusic);

const rsvpText={yes:['We can’t wait to celebrate with you!','Your RSVP has been received. ❤️'],no:['We’re sorry you can’t make it.','Thank you for letting us know. ❤️']};
document.querySelectorAll('[data-rsvp]').forEach(btn=>btn.addEventListener('click',()=>{
 const v=btn.dataset.rsvp;document.getElementById('modalTitle').textContent=rsvpText[v][0];document.getElementById('modalText').textContent=rsvpText[v][1];modal.classList.add('show');
}));
closeModal.addEventListener('click',()=>modal.classList.remove('show'));modalOk.addEventListener('click',()=>modal.classList.remove('show'));modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('show')});
