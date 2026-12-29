// Edit these with the salon's real details
const WHATSAPP = "917985414583";
const INSTAGRAM = "";     // full profile link
// Put photos with these names in the images folder
const PHOTOS = Object.fromEntries("hero intro1 intro2 hair colour treat bridal skin g1 g2 g3 g4 g5 t1 t2 t3".split(" ").map(k => [k, `images/${k}.jpg`]));
const S = [
 ["Haircuts and styling","A cut shaped to your face and routine, finished with a blow-dry.",499,"hair","#80604f"],
 ["Hair colouring","Root touch-ups, global colour and soft, dimensional highlights.",1499,"colour","#a47a4f"],
 ["Hair treatments","Spa, keratin and repair care for dry or damaged hair.",899,"treat","#73756a"],
 ["Bridal styling","Makeup, hair and draping for your wedding functions.",9999,"bridal","#80403b"],
 ["Skin and beauty","Facials, clean-ups, waxing and threading.",199,"skin","#b08a78"]];
const $ = s => document.querySelector(s);
S.forEach(([n,d,p,k,c]) => {
  $("#list").insertAdjacentHTML("beforeend", `<article class="svc rv"><div class="ph" data-photo="${k}" style="--c:${c}" aria-hidden="true"></div><div><h3>${n}</h3><p>${d}</p></div><div class="price">From ₹${p.toLocaleString("en-IN")}<br><a class="link" href="#contact" data-s="${n}">Book this service</a></div></article>`);
  $("#sel").add(new Option(n));
});
document.querySelectorAll("[data-s]").forEach(a => a.onclick = () => $("#sel").value = a.dataset.s);
document.querySelectorAll("[data-photo]").forEach(el => {
  const layer = document.createElement("i");
  layer.className = "img";
  el.prepend(layer);
  const src = PHOTOS[el.dataset.photo];
  if (!src) return;
  const img = new Image();
  img.onload = () => { layer.style.backgroundImage = `url("${src}")`; el.classList.add("has"); };
  img.src = src;
});
if (INSTAGRAM) $("#social").innerHTML = `<a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a>`;
const nav = $("#nav"), menu = $("#menu");
const toggle = o => { nav.classList.toggle("open", o); menu.setAttribute("aria-expanded", o); menu.textContent = o ? "Close" : "Menu"; };
menu.onclick = () => toggle(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.tagName === "A") toggle(false); };
addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });
const Q = [["We listen first, then suggest what suits you.","Consultation"],["Your price is agreed before we begin.","Clarity"],["Your hair and skin health come before any trend.","Care"]];
let i = 0;
const show = () => { $("#q").textContent = `“${Q[i][0]}”`; $("#who").textContent = Q[i][1]; };
document.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { i = (i + +b.dataset.d + Q.length) % Q.length; show(); });
show();
$("#form").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `Hello Diva Glow Salon, I am ${f.get("n")}. I would like to book ${f.get("s")} on ${f.get("d")}.`;
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  $("#status").innerHTML = `<a class="link" target="_blank" rel="noopener" href="${url}">Open WhatsApp to send your enquiry</a>`;
};
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), {threshold:.05});
  document.querySelectorAll(".rv").forEach(el => io.observe(el));
}

// Headings rise from behind a line
document.querySelectorAll("h2").forEach(h => h.innerHTML = `<span class="ln"><i>${h.innerHTML}</i></span>`);
if ("IntersectionObserver" in window) {
  // Watch the parent: a fully clipped element may never count as visible
  const seen = new IntersectionObserver(es => es.forEach(x => {
    if (!x.isIntersecting) return;
    x.target.querySelectorAll(":scope > .ph").forEach((p, n) => setTimeout(() => p.classList.add("open"), n * 180));
    x.target.querySelectorAll(":scope > h2").forEach(h => h.classList.add("up"));
    seen.unobserve(x.target);
  }), {threshold: .15});
  document.querySelectorAll(".ph, h2").forEach(el => seen.observe(el.parentElement));
} else document.querySelectorAll(".ph").forEach(p => p.classList.add("open"));
// Scroll line, hero zoom and footer reveal
const bar = $(".progress"), hero = $(".hero .ph"), foot = $("footer");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max ? scrollY / max : 0})`;
  if (!still) hero.style.transform = `scale(${1 + Math.min(scrollY / innerHeight, 1) * .08})`;
};
const fit = () => foot.classList.toggle("reveal", foot.offsetHeight < innerHeight * .85);
addEventListener("scroll", onScroll, {passive: true});
addEventListener("resize", () => { fit(); onScroll(); });
fit(); onScroll();

// Parallax: photos drift more slowly than the page
if (!still) {
  const drift = () => document.querySelectorAll(".ph").forEach(p => {
    const r = p.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const k = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
    p.querySelector(".img").style.translate = `0 ${k * r.height * -.07}px`;
  });
  addEventListener("scroll", () => requestAnimationFrame(drift), {passive: true});
  drift();
}
