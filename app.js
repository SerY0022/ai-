// ===== Premium Presentation Embed =====
// DEFAULT PRESENTATION (AUTO LOAD FOR GITHUB)
const DEFAULT_SLIDES = "https://docs.google.com/presentation/d/e/2PACX-1vSHKaZL1S9pDFbbfMXCpHLUZCTwmas6bjVyfxwyihy1i2kUueh_XbD1JdC-wrjrcfVZif8JcTO29V-W/pubembed?start=false&loop=false&delayms=2000";
const embedLink = document.getElementById("embedLink");
const applyEmbed = document.getElementById("applyEmbed");
const embedPreview = document.getElementById("embedPreview");
const pasteEmbed = document.getElementById("pasteEmbed");
const copyEmbed = document.getElementById("copyEmbed");
const openFull = document.getElementById("openFull");

function renderEmbed(url){
  const safe = (url || "").trim();
  if(!safe){
    embedPreview.innerHTML = `<div class="embed-empty">Link kiriting va <b>Load</b> bosing.</div>`;
    return;
  }
  if(!/^https?:\\/\\//i.test(safe)){
    embedPreview.innerHTML = `<div class="embed-empty">Link noto‘g‘ri. https:// bilan boshlansin.</div>`;
    return;
  }

  embedPreview.innerHTML = `
    <div class="embed-glow"></div>
    <iframe class="embed-frame" src="${safe}" allowfullscreen loading="lazy"></iframe>
  `;
  localStorage.setItem("slidesEmbed", safe);
}

applyEmbed?.addEventListener("click", () => renderEmbed(embedLink.value));
embedLink?.addEventListener("keydown", (e) => { if(e.key === "Enter") renderEmbed(embedLink.value); });

// Restore saved
const savedEmbed = localStorage.getItem("slidesEmbed") || DEFAULT_SLIDES;
if(savedEmbed && embedLink){
  embedLink.value = savedEmbed;
  renderEmbed(savedEmbed);
}

pasteEmbed?.addEventListener("click", async () => {
  try{
    const text = await navigator.clipboard.readText();
    if(embedLink) embedLink.value = text.trim();
  }catch{
    alert("Clipboard ruxsat bermadi. Linkni qo‘lda joylang.");
  }
});

copyEmbed?.addEventListener("click", async () => {
  try{
    await navigator.clipboard.writeText((embedLink?.value || "").trim());
    copyEmbed.textContent = "Copied ✓";
    setTimeout(()=> copyEmbed.textContent="Copy", 1200);
  }catch{
    alert("Copy bo‘lmadi. Linkni qo‘lda nusxa oling.");
  }
});

// ===== Fullscreen player =====
let fsEl = null;

function openFullscreen(url){
  if(!url) return alert("Avval embed link kiriting va Load bosing.");

  if(!fsEl){
    fsEl = document.createElement("div");
    fsEl.className = "fullscreen";
    fsEl.innerHTML = `
      <div class="fullscreen-card" role="dialog" aria-modal="true">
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
  const url = localStorage.getItem("slidesEmbed") || (embedLink?.value || "").trim();
  openFullscreen(url);
});
