const WALLETS = [
  { code: "1001", en: "Terroni Mini Long", price: "AED 40", image: "assets/wallets/1001.jpg" },
  { code: "1002", en: "BOERST & Fashion Premium", price: "AED 35", image: "assets/wallets/1002.jpg" },
  { code: "1003", en: "Ladies Premium", price: "AED 35", image: "assets/wallets/1003.jpg" },
  { code: "1004", en: "Terroni Premium", price: "AED 35", image: "assets/wallets/1004.jpg" },
  { code: "1005", en: "Men's Premium", price: "AED 35", image: "assets/wallets/1005.jpg" },
  { code: "1006", en: "Mini Long", price: "AED 25", image: "assets/wallets/1006.jpg" },
  { code: "1007", en: "Wallet (BS-03)", price: "AED 15", image: "assets/wallets/1007.jpg" },
  { code: "1008", en: "Wallet (BS-01)", price: "AED 35", image: "assets/wallets/1008.jpg" },
];

const grid = document.getElementById("walletGrid");
WALLETS.forEach(w => {
  const make = (tag, cls, parent) => {
    const el = document.createElement(tag);
    el.className = cls;
    parent.appendChild(el);
    return el;
  };
  const bilingual = (el, en, ar) => { el.dataset.en = en; el.dataset.ar = ar; el.textContent = en; };
  const card = make("article", "product-card", grid);
  const photo = make("div", "product-photo", card);
  if (w.image) {
    const img = make("img", "", photo);
    img.src = w.image;
    img.alt = w.en;
    img.loading = "lazy";
  } else {
    photo.textContent = "◷";
  }
  bilingual(make("h3", "", card), w.en, w.en);
  make("p", "", card).textContent = (w.price ? w.price + " · " : "") + "#" + w.code;
  const ask = make("a", "button button-gold", card);
  ask.href = "https://wa.me/971565663338?text=" + encodeURIComponent("Hello, I'm interested in: " + w.en + " (#" + w.code + ")");
  ask.target = "_blank";
  ask.rel = "noopener";
  bilingual(ask, "Ask on WhatsApp", "استفسر عبر واتساب");
});
