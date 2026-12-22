const switcher=document.getElementById('langSwitch');
let currentLang='en';
function setLanguage(lang){currentLang=lang;try{localStorage.setItem('lang',lang)}catch(e){}document.documentElement.lang=lang;document.body.dir=lang==='ar'?'rtl':'ltr';document.querySelectorAll('[data-en][data-ar]').forEach(el=>{el.innerHTML=el.dataset[lang]});switcher.textContent=lang==='en'?'العربية':'English';switcher.setAttribute('aria-label',lang==='en'?'Switch to Arabic':'Switch to English');}
switcher.addEventListener('click',()=>setLanguage(currentLang==='en'?'ar':'en'));
document.querySelector('.menu-toggle').addEventListener('click',e=>{const nav=document.getElementById('navLinks');nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',nav.classList.contains('open'))});
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

try{if(localStorage.getItem('lang')==='ar')setLanguage('ar')}catch(e){}
