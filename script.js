const screens = [...document.querySelectorAll(".screen")];
const progressFill = document.getElementById("progressFill");
const pageNumber = document.getElementById("pageNumber");
let currentPage = 0;

function showPage(index) {
  currentPage = Math.max(0, Math.min(screens.length - 1, index));
  screens.forEach((screen, i) => {
    screen.classList.toggle("active", i === currentPage);
    screen.setAttribute("aria-hidden", i === currentPage ? "false" : "true");
  });
  progressFill.style.width = `${((currentPage + 1) / screens.length) * 100}%`;
  pageNumber.textContent = String(currentPage + 1).padStart(2, "0");
  const totalPages = document.querySelector(".page-count i");
  if (totalPages) totalPages.textContent = `/ ${String(screens.length).padStart(2, "0")}`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.querySelectorAll(".next-btn").forEach(btn => btn.addEventListener("click", () => showPage(currentPage + 1)));
document.querySelectorAll(".prev-btn").forEach(btn => btn.addEventListener("click", () => showPage(currentPage - 1)));
document.getElementById("restartButton").addEventListener("click", () => showPage(0));

const snow = document.getElementById("starfield");
function addSparkle() {
  const s = document.createElement("span");
  s.textContent = Math.random() > .6 ? "✧" : "·";
  s.style.cssText = `position:absolute;left:${Math.random()*100}%;top:-15px;color:${Math.random()>.5?"#f5b5d0":"#f5dca5"};font-size:${8+Math.random()*12}px;opacity:${.25+Math.random()*.6};animation:driftDown ${7+Math.random()*8}s linear forwards;`;
  snow.appendChild(s);
  setTimeout(() => s.remove(), 16000);
}
const style = document.createElement("style");
style.textContent = "@keyframes driftDown{to{transform:translateY(110vh) translateX(35px) rotate(180deg);opacity:0}}";
document.head.appendChild(style);
for (let i=0;i<22;i++) setTimeout(addSparkle, i*180);
setInterval(addSparkle, 500);

const giftButton = document.getElementById("giftButton");
const giftReveal = document.getElementById("giftReveal");
giftButton.addEventListener("click", () => {
  const open = giftButton.classList.toggle("open");
  giftReveal.classList.toggle("show", open);
  giftButton.setAttribute("aria-label", open ? "Close your gift" : "Open your gift");
});

document.getElementById("wishButton").addEventListener("click", () => {
  document.getElementById("wishResult").textContent = "Wish sent to the Christmas stars! ♡";
  for (let i=0;i<24;i++) {
    const h=document.createElement("span");
    h.textContent=Math.random()>.5?"♡":"✦";
    h.style.cssText=`position:fixed;z-index:30;left:${35+Math.random()*30}vw;top:${40+Math.random()*35}vh;color:#f3a8c6;font-size:${14+Math.random()*18}px;pointer-events:none;animation:burst ${1.5+Math.random()*1.5}s ease-out forwards`;
    document.body.appendChild(h);setTimeout(()=>h.remove(),3200);
  }
});
const burstStyle=document.createElement("style");
burstStyle.textContent="@keyframes burst{to{transform:translateY(-180px) translateX(var(--dx,20px)) rotate(50deg);opacity:0}}";
document.head.appendChild(burstStyle);

const musicBtn=document.getElementById("musicBtn");
const musicLabel=document.getElementById("musicLabel");
const bgMusic=document.getElementById("bgMusic");
const musicWidget=document.getElementById("musicWidget");
const visualizerCanvas=document.getElementById("musicVisualizer");
let audioContext=null, analyser=null, sourceNode=null, visualizerFrame=0;

function setMusicState(playing){
  musicWidget?.classList.toggle("is-playing",playing);
  musicBtn?.classList.toggle("playing",playing);
  document.body.classList.toggle("music-playing",playing);
  if(musicLabel) musicLabel.textContent=playing?"Playing":"Music";
  if(musicBtn) musicBtn.setAttribute("aria-label",playing?"Pause Christmas music":"Play Christmas music");
}
function drawMusicFallback(){
  if(!visualizerCanvas) return;
  const ctx=visualizerCanvas.getContext("2d");
  const w=visualizerCanvas.width=visualizerCanvas.clientWidth*2;
  const h=visualizerCanvas.height=visualizerCanvas.clientHeight*2;
  ctx.clearRect(0,0,w,h);
  const bars=12, gap=4, barW=(w-gap*(bars-1))/bars;
  for(let i=0;i<bars;i++){
    const wave=bgMusic && !bgMusic.paused ? (0.22+Math.abs(Math.sin(Date.now()/190+i*.72))*.72) : .12;
    const bh=Math.max(3,h*wave);
    const x=i*(barW+gap);
    const gradient=ctx.createLinearGradient(0,h-bh,0,h);
    gradient.addColorStop(0,"#ffe5f2"); gradient.addColorStop(1,"#e77ca9");
    ctx.fillStyle=gradient; ctx.beginPath();
    if(ctx.roundRect) ctx.roundRect(x,h-bh,barW,bh,barW/2); else ctx.rect(x,h-bh,barW,bh);
    ctx.fill();
  }
  visualizerFrame=requestAnimationFrame(drawMusicFallback);
}
function startVisualizer(){
  if(!visualizerCanvas) return;
  if(!analyser){ drawMusicFallback(); return; }
  cancelAnimationFrame(visualizerFrame);
  const ctx=visualizerCanvas.getContext("2d");
  const data=new Uint8Array(analyser.frequencyBinCount);
  const render=()=>{
    const w=visualizerCanvas.width=visualizerCanvas.clientWidth*2;
    const h=visualizerCanvas.height=visualizerCanvas.clientHeight*2;
    analyser.getByteFrequencyData(data); ctx.clearRect(0,0,w,h);
    const bars=14,gap=3,barW=(w-gap*(bars-1))/bars;
    for(let i=0;i<bars;i++){
      const value=data[Math.floor(i*data.length/bars)]/255;
      const bh=Math.max(3,h*(.12+value*.88)),x=i*(barW+gap);
      const grad=ctx.createLinearGradient(0,h-bh,0,h);
      grad.addColorStop(0,"#fff0f7");grad.addColorStop(1,"#df76a8");
      ctx.fillStyle=grad;ctx.beginPath();
      if(ctx.roundRect)ctx.roundRect(x,h-bh,barW,bh,barW/2);else ctx.rect(x,h-bh,barW,bh);
      ctx.fill();
    }
    visualizerFrame=requestAnimationFrame(render);
  };
  render();
}
async function startMusic(){
  if(!bgMusic) return false;
  try{
    if(!bgMusic.paused){setMusicState(true);return true;}
    // The first-page button click is a user gesture, so browsers allow audio playback here.
    await bgMusic.play();
    setMusicState(true);
    try{
      const AudioCtx=window.AudioContext||window.webkitAudioContext;
      if(AudioCtx){
        if(!audioContext){
          audioContext=new AudioCtx();
          analyser=audioContext.createAnalyser(); analyser.fftSize=128;
          sourceNode=audioContext.createMediaElementSource(bgMusic);
          sourceNode.connect(analyser); analyser.connect(audioContext.destination);
        }
        if(audioContext.state==="suspended") await audioContext.resume();
      }
    }catch(audioApiError){ analyser=null; }
    startVisualizer();
    return true;
  }catch(error){
    setMusicState(false);
    if(musicLabel) musicLabel.textContent="Tap to retry";
    return false;
  }
}
function pauseMusic(){
  bgMusic.pause(); setMusicState(false); cancelAnimationFrame(visualizerFrame);
  if(visualizerCanvas){const ctx=visualizerCanvas.getContext("2d");ctx.clearRect(0,0,visualizerCanvas.width,visualizerCanvas.height);}
}
musicBtn?.addEventListener("click",async()=>{ if(bgMusic.paused) await startMusic(); else pauseMusic(); });
bgMusic?.addEventListener("play",()=>setMusicState(true));
bgMusic?.addEventListener("pause",()=>setMusicState(false));
// Autoplay begins from the welcome-page CTA click before the page transition.
const welcomeOpenButton=document.querySelector('[data-page="0"] .next-btn');
welcomeOpenButton?.addEventListener("click",()=>{ if(bgMusic.paused) startMusic(); },{capture:true});
showPage(0);


// Extra interactive pages
const reasons = [
  "Because even an ordinary chat with you can become the best part of my day. I catch myself smiling at my phone, rereading your messages, and wishing our conversations could last a little longer.",
  "Because I feel comfortable being myself around you. I don't need every moment to be exciting or every conversation to be perfect. Even the quiet, simple moments feel right when they're shared with you.",
  "Because I genuinely want to know you deeper. I want to remember the little things you like, understand what makes you happy, listen when something is bothering you, and support the dreams you're working toward.",
  "Because the little ways you let me into your day mean a lot to me. Your stories, random updates, jokes, and lambing may seem small to you, but they make me feel lucky to be someone you choose to share them with.",
  "Because you remind me that love should come with patience, respect, and effort. I don't want to pressure you or make promises just to sound sweet. I want my consistency and actions to make you feel that I'm sincere.",
  "Because I don't need you to be someone else or have everything figured out. I like getting to know the real you, and even with so much still ahead for us to learn, you're the person I want to keep showing up for and choosing."
];
let reasonCursor = 0;
const reasonButton = document.getElementById("reasonButton");
if (reasonButton) {
  reasonButton.addEventListener("click", () => {
    reasonCursor = (reasonCursor + 1) % reasons.length;
    document.getElementById("reasonText").textContent = reasons[reasonCursor];
    document.getElementById("reasonIndex").textContent = String(reasonCursor + 1).padStart(2, "0");
    const heart = document.getElementById("reasonHeart");
    heart.classList.remove("pop");
    void heart.offsetWidth;
    heart.classList.add("pop");
  });
}
const promiseButton = document.getElementById("promiseButton");
if (promiseButton) {
  promiseButton.addEventListener("click", () => {
    document.getElementById("promiseResult").textContent = "Sealed with a kiss, a hug, and all my love. ♡";
    promiseButton.textContent = "Promise sealed! ♡";
    promiseButton.classList.add("sealed");
  });
}



const foreverButton = document.getElementById("foreverButton");
if (foreverButton) {
  foreverButton.addEventListener("click", () => {
    document.getElementById("foreverResult").textContent = "A promise made with a full heart. Here's to us. ♡";
    foreverButton.textContent = "Promise kept ♡";
    foreverButton.classList.add("sealed");
    heartBurst(18);
  });
}

// ===== Potato & Kuromi companion features =====
const companionBubble = document.getElementById('companionBubble');
const potatoCompanion = document.getElementById('potatoCompanion');
const kuromiCompanion = document.getElementById('kuromiCompanion');
const potatoLines = [
  "Potato is here with you, Loveey. ♡",
  "Your Potato is sending you the biggest hug!",
  "Reminder: someone is very lucky to have you. — Potato",
  "If I could, I'd give you a real hug right now. ♡",
  "Loveey, don't forget to smile. Your Potato loves that smile!",
  "Kuromi and I are on your team. Always."
];
let potatoLine = 0;
function popCompanion(button) {
  button.classList.remove('companion-pop');
  void button.offsetWidth;
  button.classList.add('companion-pop');
}
if (potatoCompanion) potatoCompanion.addEventListener('click', () => {
  potatoLine = (potatoLine + 1) % potatoLines.length;
  companionBubble.textContent = potatoLines[potatoLine];
  companionBubble.classList.add('bubble-show');
  popCompanion(potatoCompanion);
  heartBurst(9);
});
if (kuromiCompanion) kuromiCompanion.addEventListener('click', () => {
  companionBubble.textContent = "Kuromi says: be cute, be brave, and keep loving Potato. ♡";
  companionBubble.classList.add('bubble-show');
  popCompanion(kuromiCompanion);
  heartBurst(14);
});
function heartBurst(count=12) {
  for(let i=0;i<count;i++){
    const el=document.createElement('span');
    el.className='tiny-burst'; el.textContent=Math.random()>.45?'♡':'✦';
    el.style.left=(42+Math.random()*18)+'vw'; el.style.top=(42+Math.random()*18)+'vh';
    el.style.setProperty('--drift',(Math.random()*150-75)+'px');
    document.body.appendChild(el); setTimeout(()=>el.remove(),1500);
  }
}
// Photo lightbox for gallery images (only opens when an actual photo is loaded).
const memoryModal=document.getElementById('memoryModal');
const modalImage=document.getElementById('modalImage');
const modalCaption=document.getElementById('modalCaption');
document.querySelectorAll('.gallery-item img').forEach((img)=>{
  img.tabIndex=0; img.setAttribute('role','button'); img.setAttribute('aria-label','Open '+img.alt);
  const open=()=>{ if(!img.complete || img.naturalWidth===0) return; modalImage.src=img.src; modalCaption.textContent=img.closest('figure')?.querySelector('figcaption span')?.textContent||img.alt; memoryModal.classList.add('show'); };
  img.addEventListener('click',open); img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
});
function closeMemory(){memoryModal.classList.remove('show');modalImage.src='';}
document.getElementById('modalClose')?.addEventListener('click',closeMemory);
memoryModal?.addEventListener('click',e=>{if(e.target===memoryModal)closeMemory();});
// Keyboard and touch navigation for a more app-like, one-screen experience.
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') closeMemory();
  if(memoryModal?.classList.contains('show')) return;
  if(e.key==='ArrowRight') showPage(currentPage+1);
  if(e.key==='ArrowLeft') showPage(currentPage-1);
});
let touchStartX=0, touchStartY=0;
document.querySelector('.stage')?.addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0].screenX;touchStartY=e.changedTouches[0].screenY;},{passive:true});
document.querySelector('.stage')?.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].screenX-touchStartX,dy=e.changedTouches[0].screenY-touchStartY;
  if(Math.abs(dx)>75 && Math.abs(dx)>Math.abs(dy)*1.25){ if(dx<0)showPage(currentPage+1); else showPage(currentPage-1); }
},{passive:true});
// Gentle page-entry sparkle burst.
const originalShowPage=showPage;
showPage=function(index){ originalShowPage(index); if(typeof heartBurst==='function')heartBurst(7); };

// Open the single photobooth picture and the letter photos in the same viewer.
document.querySelectorAll('.photobooth-strip img, .photo-composition .photo-card img').forEach((img)=>{
  img.tabIndex=0;
  img.style.cursor='zoom-in';
  const openFrame=()=>{
    if(!img.complete || img.naturalWidth===0) return;
    const modal=document.getElementById('memoryModal');
    const modalImg=document.getElementById('modalImage');
    const caption=document.getElementById('modalCaption');
    if(!modal || !modalImg) return;
    modalImg.src=img.src;
    caption.textContent=img.alt || 'A little memory ♡';
    modal.classList.add('show');
  };
  img.addEventListener('click',openFrame);
  img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openFrame();}});
});


// ===== Date reservation: make a sweet plan for our next outing =====
(() => {
  const form = document.getElementById('dateBookingForm');
  if (!form) return;
  const dateInput = document.getElementById('dateChoice');
  const confirmation = document.getElementById('bookingConfirmation');
  const summary = document.getElementById('bookingSummary');
  const copyButton = document.getElementById('copyDatePlan');
  const calendarButton = document.getElementById('calendarDatePlan');
  let savedPlan = null;

  // Dates in the past cannot be selected.
  const localToday = new Date();
  const yyyy = localToday.getFullYear();
  const mm = String(localToday.getMonth() + 1).padStart(2, '0');
  const dd = String(localToday.getDate()).padStart(2, '0');
  dateInput.min = `${yyyy}-${mm}-${dd}`;

  const prettyDate = value => new Date(`${value}T12:00:00`).toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  const planText = plan => [
    '♡ OUR NEXT LITTLE DATE ♡',
    `Date: ${prettyDate(plan.date)}`,
    `Time: ${plan.time}`,
    `Date idea: ${plan.mood}`,
    `Place: ${plan.place || 'A surprise location'}`,
    `Note: ${plan.note || 'Just happy to spend time together.'}`,
    '',
    "Can't wait to make another memory with you. ♡"
  ].join('\n');

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    savedPlan = {
      date: data.get('date'), time: data.get('time'), mood: data.get('mood'),
      place: String(data.get('place') || '').trim(), note: String(data.get('note') || '').trim()
    };
    summary.textContent = `${prettyDate(savedPlan.date)} · ${savedPlan.time}. ${savedPlan.mood}. ${savedPlan.place ? 'Meet us at ' + savedPlan.place + '.' : "We'll choose our place together."} ${savedPlan.note ? 'A little note: ' + savedPlan.note : ''}`;
    confirmation.hidden = false;
    confirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    try { localStorage.setItem('loveeyNextDatePlan', JSON.stringify(savedPlan)); } catch (_) {}
    if (typeof heartBurst === 'function') heartBurst(22);
    confirmation.querySelector('h3').textContent = 'Our next memory is waiting.';
  });

  copyButton?.addEventListener('click', async () => {
    if (!savedPlan) return;
    const text = planText(savedPlan);
    try {
      await navigator.clipboard.writeText(text);
      copyButton.textContent = 'Copied with love! ♡';
    } catch (_) {
      const helper = document.createElement('textarea');
      helper.value = text; document.body.appendChild(helper); helper.select();
      try { document.execCommand('copy'); copyButton.textContent = 'Copied with love! ♡'; }
      catch (_) { copyButton.textContent = 'Please copy the plan manually'; }
      helper.remove();
    }
  });

  calendarButton?.addEventListener('click', () => {
    if (!savedPlan) return;
    const [year, month, day] = savedPlan.date.split('-').map(Number);
    const start = new Date(year, month - 1, day, 12, 0);
    const dateStamp = d => `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}T${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}00`;
    const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
    const escapeICS = s => String(s).replace(/\\/g,'\\\\').replace(/,/g,'\\,').replace(/;/g,'\\;').replace(/\n/g,'\\n');
    const details = `${savedPlan.mood}\\nPlace: ${savedPlan.place || 'To be decided'}\\n${savedPlan.note || ''}\\nLet's make another memory.`;
    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Loveey//Our Little Date//EN','BEGIN:VEVENT',`UID:loveey-${Date.now()}@loveey.local`,`DTSTAMP:${dateStamp(new Date())}`,`DTSTART:${dateStamp(start)}`,`DTEND:${dateStamp(end)}`,'SUMMARY:Our little date ♡',`DESCRIPTION:${escapeICS(details)}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = 'our-little-date.ics';
    document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
    calendarButton.textContent = 'Calendar invite ready! ♡';
  });
})();


// ===== Tiny romantic details throughout the whole keepsake =====
(() => {
  const chapterWhispers = [
    "If I could wrap up a feeling, it would be the happiness I feel whenever you're around. ♡",
    "I hope you can hear my smile in every word of this letter.",
    "One day, we'll look at these pictures and say, 'Remember this?' I want many more of those moments.",
    "A little gift for my favorite girl — but honestly, you're the sweetest gift in this story.",
    "I hope life is gentle with you, and I hope I get to be one of the reasons you smile.",
    "From a simple ticket to a story I never expected — I'm really glad it was you.",
    "It's not one big thing. It's a thousand little things that make me adore you.",
    "Even an ordinary night feels warmer when I get to talk to you.",
    "I'll keep learning how to love you in the ways that make you feel loved.",
    "The smallest moments with you have a way of becoming my favorite memories.",
    "A date doesn't need to be perfect. It just needs to be ours.",
    "On the days you forget how wonderful you are, I hope you can borrow a little of my belief in you.",
    "No need to rush. I want to enjoy every page we get to write together.",
    "If this made you smile even a little, then it already means the world to me."
  ];
  document.querySelectorAll('.screen').forEach((screen, index) => {
    if (screen.querySelector('.chapter-whisper')) return;
    const nav = screen.querySelector('.screen-nav');
    const note = document.createElement('p');
    note.className = 'chapter-whisper';
    note.textContent = chapterWhispers[index] || chapterWhispers[chapterWhispers.length - 1];
    if (nav) screen.insertBefore(note, nav);
    else screen.appendChild(note);
  });

  const notes = [
    "I hope you know that you don't have to do anything special to be special to me. You already are. ♡",
    "If I could choose my favorite notification, it would still be your name lighting up my screen.",
    "I want to know all your stories — even the random ones you think are too small to tell.",
    "You make me want to turn ordinary days into little adventures.",
    "Please remember to eat, rest, and be kind to yourself. Someone is cheering for you, always. ♡",
    "I may not have the perfect words every time, but my intention is always to make you feel appreciated.",
    "If I had to pick a place to be, I'd pick wherever I get to laugh with you.",
    "One day, let's collect so many memories that we'll need a whole album just for them.",
    "You are my favorite plot twist from a concert ticket. HAHAHA. ♡",
    "No pressure to be anything other than yourself. That's the girl I'm happy to know."
  ];
  const trigger = document.getElementById('loveNoteTrigger');
  const toast = document.getElementById('loveNoteToast');
  const text = document.getElementById('loveNoteText');
  const close = document.getElementById('loveNoteClose');
  let last = -1;
  const hide = () => toast?.classList.remove('show');
  trigger?.addEventListener('click', () => {
    let next = Math.floor(Math.random() * notes.length);
    if (notes.length > 1 && next === last) next = (next + 1) % notes.length;
    last = next;
    if (text) text.textContent = notes[next];
    toast?.classList.add('show');
    if (typeof heartBurst === 'function') heartBurst(8);
  });
  close?.addEventListener('click', hide);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
})();
