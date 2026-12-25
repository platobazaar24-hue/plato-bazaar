const PRINTS = [
  { code: "7001", en: "White Mug", ar: "مج أبيض", price: "AED 40", image: "assets/printables/7001.jpg" },
  { code: "7002", en: "Magic Mug", ar: "مج سحري", price: "AED 50", image: "assets/printables/7002.jpg" },
  { code: "7003", en: "Key Chain", ar: "ميدالية", price: "AED 30", image: "assets/printables/7003.jpg" },
  { code: "7004", en: "Necklace", ar: "سلسلة", price: "AED 30", image: "assets/printables/7004.jpg" },
  { code: "7005", en: "Photo Frame", ar: "برواز صور", price: "AED 80", image: "assets/printables/7005.jpg" },
  { code: "7006", en: "Wooden Box Small", ar: "درع خشب صغير", price: "AED 70", image: "assets/printables/7006.jpg" },
  { code: "7007", en: "Wooden Box Medium", ar: "درع خشب وسط", price: "AED 90", image: "assets/printables/7007.jpg" },
  { code: "7008", en: "Wooden Box Large", ar: "درع خشب كبير", price: "AED 110", image: "assets/printables/7008.jpg" },
  { code: "7009", en: "Glass Frame", ar: "برواز زجاج", price: "AED 65", image: "assets/printables/7009.jpg" },
  { code: "7010", en: "Stone Frame Square Small", ar: "حجر مربع صغير", price: "AED 60", image: "assets/printables/7010.jpg" },
  { code: "7011", en: "Stone Frame Rectangular", ar: "حجر مستطيل", price: "AED 80", image: "assets/printables/7011.jpg" },
  { code: "7012", en: "Stone Frame Square Large", ar: "حجر مربع كبير", price: "AED 100", image: "assets/printables/7012.jpg" },
  { code: "7013", en: "Wood Frame", ar: "برواز خشب", price: "AED 50", image: "assets/printables/7013.jpg" },
  { code: "7014", en: "Sublimation Cover iPhone 13 Pro", ar: "جراب طباعة iPhone 13 Pro", price: "AED 40", image: "assets/printables/7014.jpg" },
  { code: "7015", en: "Sublimation Cover iPhone 13 Pro Max", ar: "جراب طباعة iPhone 13 Pro Max", price: "AED 40", image: "assets/printables/7015.jpg" },
  { code: "7016", en: "Sublimation Cover iPhone 14 Pro", ar: "جراب طباعة iPhone 14 Pro", price: "AED 40", image: "assets/printables/7016.jpg" },
  { code: "7017", en: "Sublimation Cover iPhone 14 Pro Max", ar: "جراب طباعة iPhone 14 Pro Max", price: "AED 40", image: "assets/printables/7017.jpg" },
  { code: "7018", en: "Sublimation Cover iPhone 15 Pro", ar: "جراب طباعة iPhone 15 Pro", price: "AED 40", image: "assets/printables/7018.jpg" },
  { code: "7019", en: "Sublimation Cover iPhone 15 Pro Max", ar: "جراب طباعة iPhone 15 Pro Max", price: "AED 40", image: "assets/printables/7019.jpg" },
  { code: "7020", en: "Sublimation Cover iPhone 16 Pro", ar: "جراب طباعة iPhone 16 Pro", price: "AED 40", image: "assets/printables/7020.jpg" },
  { code: "7021", en: "Sublimation Cover iPhone 16 Pro Max", ar: "جراب طباعة iPhone 16 Pro Max", price: "AED 40", image: "assets/printables/7021.jpg" },
  { code: "7022", en: "Sublimation Cover iPhone 17 Pro", ar: "جراب طباعة iPhone 17 Pro", price: "AED 50", image: "assets/printables/7022.jpg" },
  { code: "7023", en: "Sublimation Cover iPhone 17 Air", ar: "جراب طباعة iPhone 17 Air", price: "AED 50", image: "assets/printables/7023.jpg" },
];

const grid = document.getElementById("printGrid");
PRINTS.forEach(w => {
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
  bilingual(make("h3", "", card), w.en, w.ar);
  make("p", "", card).textContent = (w.price ? w.price + " · " : "") + "#" + w.code;
  const ask = make("a", "button button-gold", card);
  ask.href = "https://wa.me/971565663338?text=" + encodeURIComponent("Hello, I'm interested in: " + w.en + " (#" + w.code + ")");
  ask.target = "_blank";
  ask.rel = "noopener";
  bilingual(ask, "Ask on WhatsApp", "استفسر عبر واتساب");
});
