/* معروض المحل.
   كل قماش سطر واحد. املأ الحقول وسيظهر في الموقع تلقائيًا.
   طالما القائمة فاضية، قسم المعروض مش بيظهر في الصفحة.

   لو القماش خلص: زوّد soldOut: true في سطره، وهيبان عليه بادج "خلص" والزرار يتقفل.
   لو عايز تشطب سعر قديم على قماش معين: زوّد oldPrice: 500 في سطره (لازم يبقى أكبر من السعر الحالي).
   لو مش عايز اسم اللون يظهر تحت الصورة: زوّد hideName: true في سطره.
   لو الصورة طويلة بنسبة 4:5 (بوستر) بدل صورة القماش العادية: زوّد photoRatio: "4/5".

   { id: "danitl-beige", name: "دانتيل فرنسي بيج", type: "دانتيل فرنسي", price: 450, unit: "متر", note: "", photo: "img/items/danitl-beige.jpg" },
*/
/* إعدادات العرض المحدود: عدّل السعر القديم أو مدّد الميعاد من هنا وبس.
   لو مش عايز عرض خالص، سيب oldPrice: 0 أو خلي endsAt في الماضي. */
window.OFFER = {
  oldPrice: 250,                       // السعر قبل العرض
  endsAt: "2026-12-09T19:40:00+02:00", // نهاية العرض بتوقيت القاهرة
};

window.ITEMS = [
  { id: "soof-azraq-cream",  name: "أزرق × كريمي",  type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-azraq-cream.jpg" },
  { id: "soof-bunni-cream",  name: "بني × كريمي",   type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-bunni-cream.jpg" },
  { id: "soof-aswad-cream",  name: "أسود × كريمي",  type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-aswad-cream.jpg" },
  { id: "soof-wirdi-cream",  name: "وردي × كريمي",  type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-wirdi-cream.jpg" },
  { id: "soof-beige-cream",  name: "بيج × كريمي",   type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-beige-cream.jpg" },
  { id: "soof-aswad-beige",  name: "أسود × بيج",    type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-aswad-beige.jpg" },
  /* جلد مبطن فرو — 450 بدل 500، كل لون منتج لوحده */
  { id: "geled-kremi",        name: "كريمي",     type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", photo: "img/items/geled-kremi.jpg" },
  { id: "geled-zeti",         name: "زيتي",      type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", photo: "img/items/geled-zeti.jpg" },
  { id: "geled-nebiti",       name: "نبيتي",     type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", photo: "img/items/geled-nebiti.jpg" },
  { id: "geled-ramadi",       name: "رمادي",     type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", photo: "img/items/geled-ramadi.jpg" },
  { id: "geled-bunni-fateh",  name: "كامل",      type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", hideName: true, photo: "img/promo/jeld-kamel.jpg", photoRatio: "4/5" },
  { id: "geled-rozi",         name: "روز",       type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", hideName: true, photo: "img/promo/jeld-roz.jpg", photoRatio: "4/5" },
];
