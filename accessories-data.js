const ACCESSORIES = [
  { code: "4001", en: "Bracelet", ar: "إسورة", price: "AED 30", image: "assets/accessories/4001.jpg" },
  { code: "4002", en: "Bracelet", ar: "إسورة", price: "AED 30", image: "assets/accessories/4002.jpg" },
  { code: "4003", en: "Bracelet", ar: "إسورة", price: "AED 30", image: "assets/accessories/4003.jpg" },
  { code: "4004", en: "Bracelet", ar: "إسورة", price: "AED 40", image: "assets/accessories/4004.jpg" },
  { code: "4005", en: "Bracelet", ar: "إسورة", price: "AED 40", image: "assets/accessories/4005.jpg" },
  { code: "4006", en: "Bracelet", ar: "إسورة", price: "AED 30", image: "assets/accessories/4006.jpg" },
  { code: "4007", en: "Bracelet", ar: "إسورة", price: "AED 60", image: "assets/accessories/4007.jpg" },
  { code: "4008", en: "Bracelet", ar: "إسورة", price: "AED 35", image: "assets/accessories/4008.jpg" },
  { code: "4009", en: "Bracelet", ar: "إسورة", price: "AED 40", image: "assets/accessories/4009.jpg" },
  { code: "4010", en: "Anklet", ar: "خلخال", price: "AED 25", image: "assets/accessories/4010.jpg" },
  { code: "4011", en: "Necklace", ar: "عقد", price: "AED 55", image: "assets/accessories/4011.jpg" },
  { code: "4012", en: "Necklace", ar: "عقد", price: "AED 40", image: "assets/accessories/4012.jpg" },
  { code: "4013", en: "Necklace", ar: "عقد", price: "AED 65", image: "assets/accessories/4013.jpg" },
  { code: "4014", en: "Necklace", ar: "عقد", price: "AED 45", image: "assets/accessories/4014.jpg" },
  { code: "4015", en: "Necklace", ar: "عقد", price: "AED 55", image: "assets/accessories/4015.jpg" },
  { code: "4016", en: "Necklace", ar: "عقد", price: "AED 50", image: "assets/accessories/4016.jpg" },
  { code: "4017", en: "Bracelet", ar: "إسورة", price: "AED 55", image: "assets/accessories/4017.jpg" },
  { code: "4018", en: "Bracelet", ar: "إسورة", price: "AED 35", image: "assets/accessories/4018.jpg" },
  { code: "4019", en: "Bracelet", ar: "إسورة", price: "AED 45", image: "assets/accessories/4019.jpg" },
  { code: "4020", en: "Bracelet", ar: "إسورة", price: "AED 35", image: "assets/accessories/4020.jpg" },
  { code: "4021", en: "Bracelet", ar: "إسورة", price: "AED 30", image: "assets/accessories/4021.jpg" },
  { code: "4022", en: "Bracelet", ar: "إسورة", price: "AED 50", image: "assets/accessories/4022.jpg" },
  { code: "4023", en: "Bracelet", ar: "إسورة", price: "AED 55", image: "assets/accessories/4023.jpg" },
  { code: "4024", en: "Bracelet", ar: "إسورة", price: "AED 40", image: "assets/accessories/4024.jpg" },
  { code: "4025", en: "Necklace", ar: "عقد", price: "AED 40", image: "assets/accessories/4025.jpg" },
  { code: "4026", en: "Necklace", ar: "عقد", price: "AED 45", image: "assets/accessories/4026.jpg" },
  { code: "4027", en: "Necklace", ar: "عقد", price: "AED 40", image: "assets/accessories/4027.jpg" },
  { code: "4028", en: "Earrings", ar: "حلق", price: "AED 50", image: "assets/accessories/4028.jpg" },
  { code: "4029", en: "Earrings", ar: "حلق", price: "AED 40", image: "assets/accessories/4029.jpg" },
  { code: "4030", en: "Earrings", ar: "حلق", price: "AED 30", image: "assets/accessories/4030.jpg" },
  { code: "4031", en: "Earrings", ar: "حلق", price: "AED 20", image: "assets/accessories/4031.jpg" },
  { code: "4032", en: "Earrings", ar: "حلق", price: "AED 20", image: "assets/accessories/4032.jpg" },
  { code: "4033", en: "Earrings", ar: "حلق", price: "AED 25", image: "assets/accessories/4033.jpg" },
  { code: "4034", en: "Ring", ar: "خاتم", price: "AED 30", image: "assets/accessories/4034.jpg" },
  { code: "4035", en: "Ring", ar: "خاتم", price: "AED 30", image: "assets/accessories/4035.jpg" },
  { code: "4036", en: "Ring", ar: "خاتم", price: "AED 30", image: "assets/accessories/4036.jpg" },
  { code: "4037", en: "Ring", ar: "خاتم", price: "AED 35", image: "assets/accessories/4037.jpg" },
  { code: "4038", en: "Ring", ar: "خاتم", price: "AED 30", image: "assets/accessories/4038.jpg" },
  { code: "4039", en: "Ring", ar: "خاتم", price: "AED 35", image: "assets/accessories/4039.jpg" },
  { code: "4040", en: "Ring", ar: "خاتم", price: "AED 35", image: "assets/accessories/4040.jpg" },
  { code: "4041", en: "Half Set", ar: "نصف طقم", price: "AED 60", image: "assets/accessories/4041.jpg" },
  { code: "4042", en: "Half Set", ar: "نصف طقم", price: "AED 40", image: "assets/accessories/4042.jpg" },
  { code: "4043", en: "Half Set", ar: "نصف طقم", price: "AED 50", image: "assets/accessories/4043.jpg" },
  { code: "4044", en: "Earrings", ar: "حلق", price: "AED 25", image: "assets/accessories/4044.jpg" },
  { code: "4045", en: "Earrings", ar: "حلق", price: "AED 20", image: "assets/accessories/4045.jpg" },
  { code: "4046", en: "Earrings", ar: "حلق", price: "AED 30", image: "assets/accessories/4046.jpg" },
  { code: "4047", en: "Half Set", ar: "نصف طقم", price: "AED 50", image: "assets/accessories/4047.jpg" },
  { code: "4048", en: "Earrings", ar: "حلق", price: "AED 35", image: "assets/accessories/4048.jpg" },
  { code: "4049", en: "Bracelet", ar: "إسورة", price: "AED 55", image: "assets/accessories/4049.jpg" },
  { code: "4050", en: "Earrings", ar: "حلق", price: "AED 40", image: "assets/accessories/4050.jpg" },
  { code: "4051", en: "Bracelet", ar: "إسورة", price: "AED 65", image: "assets/accessories/4051.jpg" },
  { code: "4052", en: "Bracelet", ar: "إسورة", price: "AED 65", image: "assets/accessories/4052.jpg" },
  { code: "4053", en: "Necklace", ar: "عقد", price: "AED 85", image: "assets/accessories/4053.jpg" },
  { code: "4054", en: "Earrings", ar: "حلق", price: "AED 20", image: "assets/accessories/4054.jpg" },
  { code: "4055", en: "Bracelet", ar: "إسورة", price: "AED 60", image: "assets/accessories/4055.jpg" },
  { code: "4056", en: "Bracelet", ar: "إسورة", price: "AED 55", image: "assets/accessories/4056.jpg" },
  { code: "4057", en: "Bracelet", ar: "إسورة", price: "AED 65", image: "assets/accessories/4057.jpg" },
  { code: "4058", en: "Half Set", ar: "نصف طقم", price: "AED 60", image: "assets/accessories/4058.jpg" },
  { code: "4059", en: "Necklace", ar: "عقد", price: "AED 85", image: "assets/accessories/4059.jpg" },
  { code: "4060", en: "Anklet", ar: "خلخال", price: "AED 30", image: "assets/accessories/4060.jpg" },
  { code: "4061", en: "Necklace", ar: "عقد", price: "AED 35", image: "assets/accessories/4061.jpg" },
  { code: "4062", en: "Necklace", ar: "عقد", price: "AED 30", image: "assets/accessories/4062.jpg" },
  { code: "4063", en: "Earrings", ar: "حلق", price: "AED 35", image: "assets/accessories/4063.jpg" },
  { code: "4064", en: "Earrings", ar: "حلق", price: "AED 20", image: "assets/accessories/4064.jpg" },
  { code: "4065", en: "Necklace", ar: "عقد", price: "AED 35", image: "assets/accessories/4065.jpg" },
  { code: "4066", en: "Earrings", ar: "حلق", price: "AED 35", image: "assets/accessories/4066.jpg" },
  { code: "4067", en: "Bracelet", ar: "إسورة", price: "AED 50", image: "assets/accessories/4067.jpg" },
  { code: "4068", en: "Anklet", ar: "خلخال", price: "AED 30", image: "assets/accessories/4068.jpg" },
  { code: "4069", en: "Bracelet", ar: "إسورة", price: "AED 40", image: "assets/accessories/4069.jpg" },
  { code: "4070", en: "Earrings", ar: "حلق", price: "AED 40", image: "assets/accessories/4070.jpg" },
  { code: "4071", en: "Bracelet", ar: "إسورة", price: "AED 40", image: "assets/accessories/4071.jpg" },
  { code: "4072", en: "Necklace", ar: "عقد", price: "AED 35", image: "assets/accessories/4072.jpg" },
  { code: "4073", en: "Bracelet", ar: "إسورة", price: "AED 30", image: "assets/accessories/4073.jpg" },
  { code: "4074", en: "Anklet", ar: "خلخال", price: "AED 25", image: "assets/accessories/4074.jpg" },
  { code: "4075", en: "Ring", ar: "خاتم", price: "AED 30", image: "assets/accessories/4075.jpg" },
  { code: "4076", en: "Ring", ar: "خاتم", price: "AED 30", image: "assets/accessories/4076.jpg" },
  { code: "4077", en: "Ring", ar: "خاتم", price: "AED 25", image: "assets/accessories/4077.jpg" },
  { code: "4078", en: "Ring", ar: "خاتم", price: "AED 40", image: "assets/accessories/4078.jpg" },
  { code: "4079", en: "Bracelet", ar: "إسورة", price: "AED 55", image: "assets/accessories/4079.jpg" },
  { code: "4080", en: "Earrings", ar: "حلق", price: "AED 40", image: "assets/accessories/4080.jpg" },
];

const grid = document.getElementById("accGrid");
ACCESSORIES.forEach(w => {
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
