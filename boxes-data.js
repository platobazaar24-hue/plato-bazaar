const BOXES = [
  { code: "B1", en: "Box 1", ar: "بوكس 1", price: "AED 450", image: "assets/boxes/box1.jpg" },
  { code: "B2", en: "Box 2", ar: "بوكس 2", price: "AED 1000", image: "assets/boxes/box2.jpg" },
  { code: "B3", en: "Box 3", ar: "بوكس 3", price: "AED 350", image: "assets/boxes/box3.jpg" },
  { code: "B4", en: "Box 4", ar: "بوكس 4", price: "AED 500", image: "assets/boxes/box4.jpg" },
  { code: "B5", en: "Box 5", ar: "بوكس 5", price: "AED 550", image: "assets/boxes/box5.jpg" },
  { code: "B6", en: "Box 6", ar: "بوكس 6", price: "AED 360", image: "assets/boxes/box6.jpg" },
  { code: "B7", en: "Box 7", ar: "بوكس 7", price: "AED 1150", image: "assets/boxes/box7.jpg" },
  { code: "B8", en: "Box 8", ar: "بوكس 8", price: "AED 400", image: "assets/boxes/box8.jpg" },
  { code: "B9", en: "Box 9", ar: "بوكس 9", price: "AED 450", image: "assets/boxes/box9.jpg" },
  { code: "B10", en: "Box 10", ar: "بوكس 10", price: "AED 250", image: "assets/boxes/box10.jpg" },
  { code: "B11", en: "Box 11", ar: "بوكس 11", price: "AED 1200", image: "assets/boxes/box 11.jpg" },
];

const grid = document.getElementById("boxGrid");
BOXES.forEach(w => {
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
