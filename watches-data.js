// كل سطر = ساعة. price مثال "AED 150" (سيبه فاضي لو مش عاوز سعر). لمسح ساعة امسح سطرها.
const WATCHES = [
  { code: "2001", en: "Cerruti 1881 CRWA183SR02BK", ar: "Cerruti 1881 CRWA183SR02BK", price: "AED 650", image: "assets/watches/2001.jpg" },
  { code: "2002", en: "Cerruti 1881 CRWA188SN04MS", ar: "Cerruti 1881 CRWA188SN04MS", price: "AED 750", image: "assets/watches/2002.jpg" },
  { code: "2003", en: "CIWGC2205304", ar: "CIWGC2205304", price: "AED 700", image: "assets/watches/2003.jpg" },
  { code: "2004", en: "PEWJA0022102", ar: "PEWJA0022102", price: "AED 370", image: "assets/watches/2004.jpg" },
  { code: "2005", en: "PEWJG0018302", ar: "PEWJG0018302", price: "AED 350", image: "assets/watches/2005.jpg" },
  { code: "2006", en: "Police 15036JSUBZ-12", ar: "Police 15036JSUBZ-12", price: "AED 420", image: "assets/watches/2006.jpg" },
  { code: "2007", en: "Police 14836JSU-02", ar: "Police 14836JSU-02", price: "AED 350", image: "assets/watches/2007.jpg" },
  { code: "2008", en: "Police PEWJF0004601", ar: "Police PEWJF0004601", price: "AED 350", image: "assets/watches/2008.jpg" },
  { code: "2009", en: "Police 15923JSTR-04MM", ar: "Police 15923JSTR-04MM", price: "AED 350", image: "assets/watches/2009.jpg" },
  { code: "2010", en: "Police PEWJD0021704", ar: "Police PEWJD0021704", price: "AED 350", image: "assets/watches/2010.jpg" },
  { code: "2011", en: "Police 15727JSK-61", ar: "Police 15727JSK-61", price: "AED 350", image: "assets/watches/2011.jpg" },
  { code: "2012", en: "Police 14698JSR-02A", ar: "Police 14698JSR-02A", price: "AED 300", image: "assets/watches/2012.jpg" },
  { code: "2013", en: "U.S. Polo Assn. USPA1028-01", ar: "U.S. Polo Assn. USPA1028-01", price: "AED 450", image: "assets/watches/2013.jpg" },
  { code: "2014", en: "Swiss Military SMWGB2100301", ar: "Swiss Military SMWGB2100301", price: "AED 430", image: "assets/watches/2014.jpg" },
  { code: "2015", en: "U.S. Polo Assn. USPA1135-05", ar: "U.S. Polo Assn. USPA1135-05", price: "AED 350", image: "assets/watches/2015.jpg" },
  { code: "2016", en: "Watch 2016", ar: "ساعة 2016", price: "", image: "assets/watches/2016.jpg" },
  { code: "2017", en: "U.S. Polo Assn. USPA2059-08", ar: "U.S. Polo Assn. USPA2059-08", price: "AED 400", image: "assets/watches/2017.jpg" },
  { code: "2018", en: "U.S. Polo Assn. USPA1128-03", ar: "U.S. Polo Assn. USPA1128-03", price: "AED 350", image: "assets/watches/2018.jpg" },
  { code: "2019", en: "U.S. Polo Assn. USPA1129-03", ar: "U.S. Polo Assn. USPA1129-03", price: "AED 350", image: "assets/watches/2019.jpg" },
  { code: "2020", en: "E2230051A", ar: "E2230051A", price: "AED 300", image: "assets/watches/2020.jpg" },
  { code: "2021", en: "BCBGMAXAZRIA BBWLG2135301", ar: "BCBGMAXAZRIA BBWLG2135301", price: "AED 300", image: "assets/watches/2021.jpg" },
  { code: "2022", en: "BCBGMAXAZRIA BBWLM2134901", ar: "BCBGMAXAZRIA BBWLM2134901", price: "AED 300", image: "assets/watches/2022.jpg" },
  { code: "2023", en: "BCBGeneration BBWLG2135303", ar: "BCBGeneration BBWLG2135303", price: "AED 300", image: "assets/watches/2023.jpg" },
  { code: "2024", en: "BCBGMAXAZRIA BBWLGENWATCH", ar: "BCBGMAXAZRIA BBWLGENWATCH", price: "AED 350", image: "assets/watches/2024.jpg" },
  { code: "2025", en: "Watch 2025", ar: "ساعة 2025", price: "", image: "assets/watches/2025.jpg" },
  { code: "2026", en: "BCBGMAXAZRIA BBWLG2135501", ar: "BCBGMAXAZRIA BBWLG2135501", price: "AED 300", image: "assets/watches/2026.jpg" },
  { code: "2027", en: "M163S", ar: "M163S", price: "AED 750", image: "assets/watches/2027.jpg" },
  { code: "2028", en: "Sea-Gull 816.37.1050", ar: "Sea-Gull 816.37.1050", price: "AED 850", image: "assets/watches/2028.jpg" },
  { code: "2029", en: "216.339", ar: "216.339", price: "AED 750", image: "assets/watches/2029.jpg" },
  { code: "2030", en: "Sea-Gull 816.582", ar: "Sea-Gull 816.582", price: "AED 900", image: "assets/watches/2030.jpg" },
  { code: "2031", en: "Sea-Gull 217.48", ar: "Sea-Gull 217.48", price: "AED 750", image: "assets/watches/2031.jpg" },
  { code: "2032", en: "Sea-Gull 816.52.6180", ar: "Sea-Gull 816.52.6180", price: "AED 950", image: "assets/watches/2032.jpg" },
  { code: "2033", en: "Sea-Gull 816.19.1090", ar: "Sea-Gull 816.19.1090", price: "AED 850", image: "assets/watches/2033.jpg" },
  { code: "2034", en: "Sea-Gull 816.409", ar: "Sea-Gull 816.409", price: "AED 900", image: "assets/watches/2034.jpg" },
  { code: "2035", en: "849.27.6094HK", ar: "849.27.6094HK", price: "AED 750", image: "assets/watches/2035.jpg" },
  { code: "2036", en: "Swan & Edgar SE59N0116", ar: "Swan & Edgar SE59N0116", price: "AED 1,550", image: "assets/watches/2036.jpg" },
  { code: "2037", en: "Swan & Edgar Complexity Automatic", ar: "Swan & Edgar Complexity Automatic", price: "AED 1,250", image: "assets/watches/2037.jpg" },
  { code: "2038", en: "Watch 2038", ar: "ساعة 2038", price: "", image: "assets/watches/2038.jpg" },
  { code: "2039", en: "Watch 2039", ar: "ساعة 2039", price: "", image: "assets/watches/2039.jpg" },
  { code: "2040", en: "Watch 2040", ar: "ساعة 2040", price: "", image: "assets/watches/2040.jpg" },
  { code: "2041", en: "Watch 2041", ar: "ساعة 2041", price: "", image: "assets/watches/2041.jpg" },
  { code: "2042", en: "Watch 2042", ar: "ساعة 2042", price: "", image: "assets/watches/2042.jpg" },
  { code: "2043", en: "Watch 2043", ar: "ساعة 2043", price: "", image: "assets/watches/2043.jpg" },
  { code: "2044", en: "Watch 2044", ar: "ساعة 2044", price: "", image: "assets/watches/2044.jpg" },
  { code: "2045", en: "Watch 2045", ar: "ساعة 2045", price: "", image: "assets/watches/2045.jpg" },
  { code: "2046", en: "Watch 2046", ar: "ساعة 2046", price: "", image: "assets/watches/2046.jpg" },
  { code: "2047", en: "Watch 2047", ar: "ساعة 2047", price: "", image: "assets/watches/2047.jpg" },
  { code: "2048", en: "Watch 2048", ar: "ساعة 2048", price: "", image: "assets/watches/2048.jpg" },
  { code: "2049", en: "Watch 2049", ar: "ساعة 2049", price: "", image: "assets/watches/2049.jpg" },
  { code: "2050", en: "Watch 2050", ar: "ساعة 2050", price: "", image: "assets/watches/2050.jpg" },
  { code: "2051", en: "Watch 2051", ar: "ساعة 2051", price: "", image: "assets/watches/2051.jpg" },
  { code: "2052", en: "Watch 2052", ar: "ساعة 2052", price: "", image: "assets/watches/2052.jpg" },
  { code: "2053", en: "Watch 2053", ar: "ساعة 2053", price: "", image: "assets/watches/2053.jpg" },
  { code: "2054", en: "Watch 2054", ar: "ساعة 2054", price: "", image: "assets/watches/2054.jpg" },
  { code: "2055", en: "Watch 2055", ar: "ساعة 2055", price: "", image: "assets/watches/2055.jpg" },
  { code: "2056", en: "Watch 2056", ar: "ساعة 2056", price: "", image: "assets/watches/2056.jpg" },
  { code: "2057", en: "Watch 2057", ar: "ساعة 2057", price: "", image: "assets/watches/2057.jpg" },
  { code: "2058", en: "Watch 2058", ar: "ساعة 2058", price: "", image: "assets/watches/2058.jpg" },
  { code: "2059", en: "Farkew", ar: "Farkew", price: "AED 200", image: "assets/watches/2059.jpg" },
  { code: "2060", en: "Lige Elegant", ar: "Lige Elegant", price: "AED 200", image: "assets/watches/2060.jpg" },
  { code: "2061", en: "Ricecgo", ar: "Ricecgo", price: "AED 200", image: "assets/watches/2061.jpg" },
  { code: "2062", en: "Lige Elegant Earth", ar: "Lige Elegant Earth", price: "AED 200", image: "assets/watches/2062.jpg" },
  { code: "2063", en: "Chenxi", ar: "Chenxi", price: "AED 200", image: "assets/watches/2063.jpg" },
  { code: "2063-B", en: "Watch 2063-B", ar: "ساعة 2063-B", price: "", image: "assets/watches/2063-B.jpg" },
  { code: "2064", en: "Classic Vintage Pocket Watch", ar: "Classic Vintage Pocket Watch", price: "AED 200", image: "assets/watches/2064.jpg" },
  { code: "2065", en: "LÈRIN Hybrid Chronograph - Espresso Brown", ar: "LÈRIN Hybrid Chronograph - Espresso Brown", price: "AED 1,450", image: "assets/watches/2065.jpg" },
  { code: "2066", en: "Tommy Hilfiger TH.517.1.27.3821", ar: "Tommy Hilfiger TH.517.1.27.3821", price: "AED 1,150", image: "assets/watches/2066.jpg" },
  { code: "2067", en: "Tommy Hilfiger TH.147.1.29.3761", ar: "Tommy Hilfiger TH.147.1.29.3761", price: "AED 1,750", image: "assets/watches/2067.jpg" },
  { code: "2068", en: "Tommy Hilfiger TH.501.1.44.3650", ar: "Tommy Hilfiger TH.501.1.44.3650", price: "AED 1,100", image: "assets/watches/2068.jpg" },
  { code: "2069", en: "Guess GUGW0260G1", ar: "Guess GUGW0260G1", price: "AED 1,400", image: "assets/watches/2069.jpg" },
  { code: "2070", en: "Guess GUGW0703G1", ar: "Guess GUGW0703G1", price: "AED 1,400", image: "assets/watches/2070.jpg" },
  { code: "2071", en: "Guess GUGW0645G4", ar: "Guess GUGW0645G4", price: "AED 1,200", image: "assets/watches/2071.jpg" },
  { code: "2072", en: "Bewell", ar: "Bewell", price: "AED 450", image: "assets/watches/2072.jpg" },
  { code: "2073", en: "Longlux", ar: "Longlux", price: "AED 250", image: "assets/watches/2073.jpg" },
  { code: "2074", en: "Tai Geer", ar: "Tai Geer", price: "AED 400", image: "assets/watches/2074.jpg" },
  { code: "2076", en: "Henlox", ar: "Henlox", price: "AED 1,750", image: "assets/watches/2076.jpg" },
  { code: "2077", en: "Earnshaw ES-8187-07", ar: "Earnshaw ES-8187-07", price: "AED 850", image: "assets/watches/2077.jpg" },
  { code: "2078", en: "Earnshaw ES-8187-44", ar: "Earnshaw ES-8187-44", price: "AED 900", image: "assets/watches/2078.jpg" },
  { code: "2079", en: "Cadola Chronograph", ar: "Cadola Chronograph", price: "AED 850", image: "assets/watches/2079.jpg" },
  { code: "2080", en: "E2230052A", ar: "E2230052A", price: "AED 350", image: "assets/watches/2080.jpg" },
  { code: "2081", en: "Earnshaw INK Legacy", ar: "Earnshaw INK Legacy", price: "AED 1,050", image: "assets/watches/2081.jpg" },
  { code: "2082", en: "Earnshaw Minted Gold", ar: "Earnshaw Minted Gold", price: "AED 1,050", image: "assets/watches/2082.jpg" },
  { code: "2083", en: "Earnshaw Slate Design", ar: "Earnshaw Slate Design", price: "AED 1,050", image: "assets/watches/2083.jpg" },
  { code: "2084", en: "Earnshaw Vivid Blue", ar: "Earnshaw Vivid Blue", price: "AED 1,050", image: "assets/watches/2084.jpg" },
  { code: "2085", en: "Ciloa", ar: "Ciloa", price: "AED 300", image: "assets/watches/2085.jpg" },
];

const grid = document.getElementById("watchGrid");
WATCHES.forEach(w => {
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
  ask.href = "https://wa.me/971582021915?text=" + encodeURIComponent("Hello, I'm interested in: " + w.en + " (#" + w.code + ")");
  ask.target = "_blank";
  ask.rel = "noopener";
  bilingual(ask, "Ask on WhatsApp", "استفسر عبر واتساب");
});
