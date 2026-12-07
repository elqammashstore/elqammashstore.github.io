/* معروض المحل.
   كل قماش سطر واحد. املأ الحقول وسيظهر في الموقع تلقائيًا.
   طالما القائمة فاضية، قسم المعروض مش بيظهر في الصفحة.

   لو القماش خلص: زوّد soldOut: true في سطره، وهيبان عليه بادج "خلص" والزرار يتقفل.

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
];
