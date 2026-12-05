// برتقالة: منتجات جوميا مصر فقط، وكل منتج برابط عمولة من JForce (حقل aff).
const STORES = {jumia:"جوميا مصر"};
const sections = [
 {
  "id": "home",
  "title": "🏠 المنزل والمطبخ",
  "note": "",
  "icon": "🍳",
  "items": [
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/philips-hd9270-essential-airfryer-xl-2000-watts-134993641.html",
    "aff": "https://jmia.io/5EGm0pb",
    "name": "Philips HD9270 Essential Airfryer XL - 2000 Watts"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/lm4358eg-blendforce-blender-800-watts-glass-jar-1.75-liters-2-speeds-and-pulse-grinder-and-grater-ice-crush-powelix-blades-black-moulinex-mpg3966275.html",
    "aff": "https://jmia.io/MacOW4C",
    "name": "Moulinex LM4358EG Blendforce, Blender, 800 Watts, Glass Jar 1.75 Liters, 2 Speeds and Pulse, Grinder and Grater, Ice Crush, Powelix Blades, Black"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/blackdecker-af400-digital-air-fryer-4l-1.2kg-1500w-black-133993366.html",
    "aff": "https://jmia.io/goODjH1",
    "name": "BLACK+DECKER AF400 Digital Air Fryer - 4L - 1.2KG - 1500W - Black"
   }
  ]
 },
 {
  "id": "fashion",
  "title": "👕 الأزياء والموضة",
  "note": "",
  "icon": "👟",
  "items": [
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/adidas-advantage-base-2.0-shoes-ig9184-134066458.html",
    "aff": "https://jmia.io/8TyQyKI",
    "name": "ADIDAS Advantage Base 2.0 Shoes IG9184"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/cat-laptop-backpack-kh303-stylish-durable-comfortable-everyday-backpack-135184657.html",
    "aff": "https://jmia.io/cIAmA4v",
    "name": "CAT Laptop Backpack KH303 Stylish, Durable & Comfortable Everyday Backpack"
   }
  ]
 },
 {
  "id": "makeup",
  "title": "💄 المكياج",
  "note": "",
  "icon": "💄",
  "items": [
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/maybelline-maybelline-mascara-volum-express-colossal-black-134197529.html",
    "aff": "https://jmia.io/bLKEHOr",
    "name": "Maybelline Maybelline Mascara Volum Express Colossal Black"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/maybelline-new-york-sky-high-mascara-lengthening-volumizing-green-altitude-134792487.html",
    "aff": "https://jmia.io/N7ZblhR",
    "name": "Maybelline New York Sky High Mascara Lengthening Volumizing Green Altitude"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/generic-nyx-professional-makeup-lip-lingerie-lipstick-dusk-to-dawn-134791290.html",
    "aff": "https://jmia.io/0G1syt2",
    "name": "NYX PROFESSIONAL MAKEUP Lip Lingerie Lipstick Dusk To Dawn"
   }
  ]
 },
 {
  "id": "skincare",
  "title": "🧴 العناية بالبشرة",
  "note": "",
  "icon": "🧴",
  "items": [
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/garnier-micellar-water-face-cleanser-and-daily-make-up-remover-400-ml-134385507.html",
    "aff": "https://jmia.io/YSjadEr",
    "name": "Garnier Micellar Water Face Cleanser and Daily Make-up Remover 400 ml"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/nivea-moisturising-cream-soft-refreshing-jar-100ml-134045316.html",
    "aff": "https://jmia.io/EEoaeDO",
    "name": "NIVEA Moisturising Cream, Soft Refreshing, Jar 100ml"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/cetaphil-moisturizing-lotion-normal-to-dry-skin-591ml-134576938.html",
    "aff": "https://jmia.io/bqTzuCw",
    "name": "Cetaphil Moisturizing Lotion Normal To Dry Skin 591ml"
   }
  ]
 },
 {
  "id": "personal",
  "title": "💇 العناية الشخصية",
  "note": "",
  "icon": "💇",
  "items": [
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/avon-rare-pearls-eau-de-parfum-for-women-50ml-134792888.html",
    "aff": "https://jmia.io/PUR0LLA",
    "name": "Avon Rare Pearls Eau de Parfum for Women 50ml"
   }
  ]
 },
 {
  "id": "accessories",
  "title": "💍 الإكسسوارات",
  "note": "",
  "icon": "💍",
  "items": [
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/casio-w-215h-7a2vdf-unisex-watch-133589279.html",
    "aff": "https://jmia.io/TNPp04d",
    "name": "Casio W-215H-7A2VDF Unisex Watch"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/casio-analog-womens-watch-lrw-250h-9a1vdf-134101234.html",
    "aff": "https://jmia.io/27LP3ui",
    "name": "Casio Analog Women's Watch LRW-250H-9A1VDF"
   }
  ]
 },
 {
  "id": "electronics",
  "title": "📱 الإلكترونيات",
  "note": "قسم تكميلي",
  "icon": "🎧",
  "items": [
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/anker-soundcore-r50i-nc-a3959h11-wireless-earbuds-adaptive-anc-up-to-42db-10mm-bassup-drivers-4-ai-microphones-up-to-45-hours-playtime-bluetooth-5.4-ip54-2-in-1-charging-case-phone-stand-black-135164034.html",
    "aff": "https://jmia.io/si7C3Pi",
    "name": "Anker Soundcore R50i NC A3959H11 Wireless Earbuds, Adaptive ANC up to 42dB, 10mm BassUp Drivers, 4 AI Microphones, Up to 45 Hours Playtime, Bluetooth 5.4, IP54, 2-in-1 Charging Case & Phone Stand – Black"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/jbl-charge-6-portable-bluetooth-speaker-black-135291140.html",
    "aff": "https://jmia.io/gh0piEr",
    "name": "Jbl Charge 6 Portable Bluetooth Speaker Black"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/oraimo-freepods-3c-oeb-e104dc-black-133683705.html",
    "aff": "https://jmia.io/g90TJAb",
    "name": "Oraimo FreePods 3C (OEB-E104DC) - Black"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/xiaomi-power-bank-10000mah-22.5w-lite-lite-grey-134342072.html",
    "aff": "https://jmia.io/6CDVnNE",
    "name": "XIAOMI Power Bank 10000mAh 22.5W Lite - Lite Grey"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/xiaomi-smart-watch-5-active-bluetooth-5.3-2-inch-silver-135443341.html",
    "aff": "https://jmia.io/k0Wnen9",
    "name": "XIAOMI Smart Watch 5 Active, Bluetooth 5.3, 2 Inch - Silver"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/jbl-go5-bluetooth-speaker-134873853.html",
    "aff": "https://jmia.io/Jm19kEh",
    "name": "JBL Go5 Bluetooth Speaker"
   }
  ]
 }
];
const JIMG = {"133589279":"97/2985331/1.jpg","133683705":"50/7386331/1.jpg","133993366":"66/3399331/1.jpg","134045316":"61/3540431/1.jpg","134066458":"85/4660431/1.jpg","134101234":"43/2101431/1.jpg","134197529":"92/5791431/1.jpg","134342072":"27/0243431/1.jpg","134385507":"70/5583431/1.jpg","134576938":"55/3010031/1.jpg","134792487":"85/049506/1.jpg","134792888":"65/391522/1.jpg","134873853":"35/8378431/1.jpg","134993641":"14/6399431/1.jpg","135164034":"43/0461531/1.jpg","135184657":"75/6481531/1.jpg","135291140":"83/6347431/1.jpg","135443341":"14/3344531/1.jpg","mpg3966275":"00/4439431/1.jpg"};
const imgOf = p => { const m=(p.url||"").match(/-([a-z0-9]+)\.html$/); const k=m&&JIMG[m[1]]; return k ? `<img src="https://eg.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/${k}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:contain;background:#fff;border-radius:8px">` : ""; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const link = p => p.aff || p.url;
function render(q = ""){
  q = q.trim().toLowerCase();
  const html = sections.map(sec => {
    const items = sec.items.filter(p => !q || (p.name + " " + sec.title).toLowerCase().includes(q));
    if(!items.length) return "";
    return `<section id="${sec.id}" class="section">
      <div class="sectionHead"><h2>${sec.title}${sec.note ? ` <small class="note">(${sec.note})</small>` : ""}</h2></div>
      <div class="products">${items.map(p => `
        <article class="product">
          <div class="productImage" aria-hidden="true">${imgOf(p) || sec.icon}</div>
          <h3 dir="auto">${esc(p.name)}</h3>
          <a class="buy buy-${p.store}" href="${link(p)}" rel="sponsored noopener" target="_blank">شاهد على ${STORES[p.store]} ←</a>
        </article>`).join("")}</div>
    </section>`;
  }).join("");
  document.getElementById("sections").innerHTML = html || '<div class="emptySearch">لا توجد منتجات مطابقة لبحثك.</div>';
}
document.getElementById("searchInput").addEventListener("input", e => render(e.target.value));
render();
