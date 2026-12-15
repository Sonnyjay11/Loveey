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
