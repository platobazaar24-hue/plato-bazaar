const PERFUMES = [
  { code: "3001", en: "Librre Intense", price: "AED 70", image: "assets/perfumes/3001.jpeg" },
  { code: "3002", en: "Prada Paradoxe", price: "AED 70", image: "assets/perfumes/3002.jpeg" },
  { code: "3003", en: "Burberry Her", price: "AED 70", image: "assets/perfumes/3003.jpeg" },
  { code: "3004", en: "Flora By Gucci", price: "AED 70", image: "assets/perfumes/3004.jpeg" },
  { code: "3005", en: "Imperial Valley", price: "AED 70", image: "assets/perfumes/3005.jpg" },
  { code: "3006", en: "Arabian Tonka", price: "AED 70", image: "assets/perfumes/3006.jpg" },
  { code: "3007", en: "Kurkdjian 724", price: "AED 70", image: "assets/perfumes/3007.jpeg" },
  { code: "3008", en: "Milesime Imperial", price: "AED 70", image: "assets/perfumes/3008.jpeg" },
  { code: "3009", en: "Baccarat Rouge", price: "AED 70", image: "assets/perfumes/3009.jpeg" },
  { code: "3010", en: "Velvet Aroma", price: "AED 70", image: "assets/perfumes/3010.jpg" },
];

const grid = document.getElementById("perfumeGrid");
PERFUMES.forEach(w => {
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
