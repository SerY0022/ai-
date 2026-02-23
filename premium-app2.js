
// DEFAULT PRESENTATION (AUTO LOAD FOR GITHUB)
const DEFAULT_SLIDES = "https://docs.google.com/presentation/d/e/2PACX-1vSHKaZL1S9pDFbbfMXCpHLUZCTwmas6bjVyfxwyihy1i2kUueh_XbD1JdC-wrjrcfVZif8JcTO29V-W/pubembed?start=false&loop=false&delayms=2000";

// ===== Year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Progress demo =====
const bar = document.getElementById("bar");
const pct = document.getElementById("pct");

let p = 0;
const timer = setInterval(() => {
  p += Math.floor(Math.random() * 9) + 3;
  if (p >= 100) { p = 100; clearInterval(timer); }
  if(bar) bar.style.width = p + "%";
  if(pct) pct.textContent = p + "%";
}, 350);

// ===== Premium Presentation Embed =====
const embedLink = document.getElementById("embedLink");
const applyEmbed = document.getElementById("applyEmbed");
const embedPreview = document.getElementById("embedPreview");
const pasteEmbed = document.getElementById("pasteEmbed");
const copyEmbed = document.getElementById("copyEmbed");
const openFull = document.getElementById("openFull");

function renderEmbed(url){
  const safe = (url || "").trim();
  if(!safe || !embedPreview) return;

  embedPreview.innerHTML = `
    <div class="embed-glow"></div>
    <iframe class="embed-frame" src="${safe}" allowfullscreen loading="lazy"></iframe>
  `;
  localStorage.setItem("slidesEmbed", safe);
}

applyEmbed?.addEventListener("click", () => renderEmbed(embedLink.value));
embedLink?.addEventListener("keydown", (e) => { if(e.key === "Enter") renderEmbed(embedLink.value); });

// AUTO LOAD (GITHUB READY)
const savedEmbed = localStorage.getItem("slidesEmbed") || DEFAULT_SLIDES;
if(savedEmbed && embedLink){
  embedLink.value = savedEmbed;
  renderEmbed(savedEmbed);
}

// Paste button
pasteEmbed?.addEventListener("click", async () => {
  try{
    const text = await navigator.clipboard.readText();
    if(embedLink) embedLink.value = text.trim();
  }catch{
    alert("Clipboard ruxsat bermadi.");
  }
});

// Copy button
copyEmbed?.addEventListener("click", async () => {
  try{
    await navigator.clipboard.writeText((embedLink?.value || "").trim());
    copyEmbed.textContent = "Copied ✓";
    setTimeout(()=> copyEmbed.textContent="Copy", 1200);
  }catch{
    alert("Copy bo‘lmadi.");
  }
});

// ===== Fullscreen player =====
let fsEl = null;

function openFullscreen(url){
  if(!url) return;

  if(!fsEl){
    fsEl = document.createElement("div");
    fsEl.className = "fullscreen";
    fsEl.innerHTML = `
      <div class="fullscreen-card">
        <div class="fullscreen-top">
          <div class="t">Prezentatsiya (Fullscreen)</div>
          <button class="chip-btn" id="closeFull">✕</button>
        </div>
        <div class="fullscreen-body">
          <iframe src="${url}" allowfullscreen loading="lazy"></iframe>
        </div>
      </div>
    `;
    document.body.appendChild(fsEl);

    fsEl.addEventListener("click", (e) => { if(e.target === fsEl) closeFullscreen(); });
    fsEl.querySelector("#closeFull")?.addEventListener("click", closeFullscreen);
    document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeFullscreen(); });
  }else{
    fsEl.querySelector("iframe").src = url;
  }

  fsEl.classList.add("show");
}

function closeFullscreen(){
  fsEl?.classList.remove("show");
}

openFull?.addEventListener("click", () => {
  const url = localStorage.getItem("slidesEmbed") || DEFAULT_SLIDES;
  openFullscreen(url);
});
