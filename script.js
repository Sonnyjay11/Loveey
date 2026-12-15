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
musicBtn.addEventListener("click",async()=>{
  if(bgMusic.paused){
    try{await bgMusic.play();musicBtn.classList.add("playing");musicLabel.textContent="Playing";}
    catch(e){musicLabel.textContent="Add music file";}
  }else{bgMusic.pause();musicBtn.classList.remove("playing");musicLabel.textContent="Music";}
});
showPage(0);


// Extra interactive pages
const reasons = [
  "The way you make an ordinary day feel special.",
  "Your smile, especially when you don't notice I'm looking.",
  "How you make time for me even when life gets busy.",
  "Your little lambing and the random kwentos.",
  "The comfort I feel whenever I'm beside you.",
  "Simply because you're you, and that's already more than enough."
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
