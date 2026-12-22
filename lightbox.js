// تكبير صورة المنتج مع زرار واتساب
(() => {
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = '<button type="button" aria-label="Close">×</button><img alt=""><h3></h3><p></p><a class="button button-gold" target="_blank" rel="noopener"></a>';
  document.body.appendChild(box);
  const [close, img, title, info, ask] = box.children;
  const hide = () => { box.classList.remove("open"); document.body.style.overflow = ""; };
  document.addEventListener("click", e => {
    const photo = e.target.closest(".product-photo");
    if (!photo || !photo.querySelector("img")) return;
    const card = photo.closest(".product-card");
    img.src = photo.querySelector("img").src;
    img.alt = title.textContent = card.querySelector("h3").textContent;
    const p = card.querySelector("p");
    info.textContent = p ? p.textContent : "";
    const link = card.querySelector("a");
    ask.href = link.href;
    ask.textContent = link.textContent;
    box.classList.add("open");
    document.body.style.overflow = "hidden";
  });
  close.addEventListener("click", hide);
  box.addEventListener("click", e => { if (e.target === box) hide(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") hide(); });
})();
