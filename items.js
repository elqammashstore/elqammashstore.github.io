/* معروض المحل.
 كل قماش سطر واحد. املأ الحقول وسيظهر في الموقع تلقائيًا.
 طالما القائمة فاضية، قسم المعروض مش بيظهر في الصفحة.

 لو القماش خلص: زوّد soldOut: true في سطره، وهيبان عليه بادج "خلص" والزرار يتقفل.
 لو عايز تشطب سعر قديم على قماش معين: زوّد oldPrice: 500 في سطره (لازم يبقى أكبر من السعر الحالي).
 لو مش عايز اسم اللون يظهر تحت الصورة: زوّد hideName: true في سطره.
 لو الصورة طويلة بنسبة 4:5 (بوستر) بدل صورة القماش العادية: زوّد photoRatio: "4/5".

 { id: "danitl-beige", name: "دانتيل فرنسي بيج", type: "دانتيل فرنسي", price: 450, unit: "متر", note: "", photo: "img/items/danitl-beige.jpg" },
*/
/* إعدادات العرض: العرض بيتجدد لوحده كل يوم الساعة 7:40 بتوقيت القاهرة، فمش بينتهي.
 عدّل السعر القديم أو ميعاد التجديد من هنا وبس. لو مش عايز عرض خالص، سيب oldPrice: 0. */
window.OFFER = {
 oldPrice: 250, // السعر قبل العرض
 renewsDailyAt: "19:40", // كل يوم الساعة كام بتوقيت القاهرة يبدأ العرض من جديد
 timezone: "Africa/Cairo",
};

window.ITEMS = [
 /* فرو أرنب — 300 بدل 320 ج.م/متر، عرض القماش 180 سم */
 { id: "far-arnab-01-bunni", name: "بني", type: "فرو أرنب", price: 300, oldPrice: 320, unit: "متر", note: "عرض القماش 180 سم", photo: "img/items/far-arnab-01-bunni.jpg" },
 { id: "far-arnab-02-abyad", name: "أبيض", type: "فرو أرنب", price: 300, oldPrice: 320, unit: "متر", note: "عرض القماش 180 سم", photo: "img/items/far-arnab-02-abyad.jpg" },
 { id: "far-arnab-03-burjundi", name: "برجندي", type: "فرو أرنب", price: 300, oldPrice: 320, unit: "متر", note: "عرض القماش 180 سم", photo: "img/items/far-arnab-03-burjundi.jpg" },
 { id: "far-arnab-04-pink", name: "بينك", type: "فرو أرنب", price: 300, oldPrice: 320, unit: "متر", note: "عرض القماش 180 سم", photo: "img/items/far-arnab-04-pink.jpg" },
 { id: "far-arnab-05-aswad", name: "أسود", type: "فرو أرنب", price: 300, oldPrice: 320, unit: "متر", note: "عرض القماش 180 سم", photo: "img/items/far-arnab-05-aswad.jpg" },
 { id: "far-arnab-06-zeti", name: "زيتي", type: "فرو أرنب", price: 300, oldPrice: 320, unit: "متر", note: "عرض القماش 180 سم", photo: "img/items/far-arnab-06-zeti.jpg" },
 { id: "far-arnab-07-beige", name: "بيج", type: "فرو أرنب", price: 300, oldPrice: 320, unit: "متر", note: "عرض القماش 180 سم", photo: "img/items/far-arnab-07-beige.jpg" },
 /* صوف بوكلت مقلم — 280 بدل 320 ج.م/متر */
 { id: "boucle-muqallam-01-ramadi", name: "رمادي", type: "صوف بوكلت مقلم", price: 280, oldPrice: 320, unit: "متر", note: "", photo: "img/items/boucle-muqallam-01-ramadi.jpg" },
 { id: "boucle-muqallam-02-beige", name: "بيج", type: "صوف بوكلت مقلم", price: 280, oldPrice: 320, unit: "متر", note: "", photo: "img/items/boucle-muqallam-02-beige.jpg" },
 { id: "boucle-muqallam-03-aswad", name: "أسود", type: "صوف بوكلت مقلم", price: 280, oldPrice: 320, unit: "متر", note: "", photo: "img/items/boucle-muqallam-03-aswad.jpg" },
 { id: "boucle-muqallam-04-akhdar-zeti", name: "أخضر زيتي", type: "صوف بوكلت مقلم", price: 280, oldPrice: 320, unit: "متر", note: "", photo: "img/items/boucle-muqallam-04-akhdar-zeti.jpg" },
 /* فرو مقلم — 250 بدل 280 ج.م/متر */
 { id: "far-muqallam-01-burgundy", name: "برغندي", type: "فرو مقلم", price: 250, oldPrice: 280, unit: "متر", note: "", photo: "img/items/far-muqallam-01-burgundy.jpg" },
 { id: "far-muqallam-02-off-white", name: "أوف وايت", type: "فرو مقلم", price: 250, oldPrice: 280, unit: "متر", note: "", photo: "img/items/far-muqallam-02-off-white.jpg" },
 { id: "far-muqallam-03-bunni", name: "بني", type: "فرو مقلم", price: 250, oldPrice: 280, unit: "متر", note: "", photo: "img/items/far-muqallam-03-bunni.jpg" },
 { id: "far-muqallam-04-camel", name: "كاميل", type: "فرو مقلم", price: 250, oldPrice: 280, unit: "متر", note: "", photo: "img/items/far-muqallam-04-camel.jpg" },
 { id: "far-muqallam-05-aswad", name: "أسود", type: "فرو مقلم", price: 250, oldPrice: 280, unit: "متر", note: "", photo: "img/items/far-muqallam-05-aswad.jpg" },
 { id: "far-muqallam-06-ramadi", name: "رمادي", type: "فرو مقلم", price: 250, oldPrice: 280, unit: "متر", note: "", photo: "img/items/far-muqallam-06-ramadi.jpg" },
 { id: "far-muqallam-07-beige", name: "بيج", type: "فرو مقلم", price: 250, oldPrice: 280, unit: "متر", note: "", photo: "img/items/far-muqallam-07-beige.jpg" },
 /* كوريشه صوف — 150 بدل 180 ج.م/متر */
 { id: "koreisha-01-akhdar-fateh", name: "مينت", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/13-koreisha-01-akhdar-fateh.jpg" },
 { id: "koreisha-02-foshia", name: "نبيتي", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/14-koreisha-02-foshia.jpg" },
 { id: "koreisha-03-kohli", name: "كحلي", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/15-koreisha-03-kohli.jpg" },
 { id: "koreisha-04-bortoqali", name: "هافان", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/16-koreisha-04-bortoqali.jpg" },
 { id: "koreisha-05-ramadi-mozaraq", name: "أسود", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/17-koreisha-05-ramadi-mozaraq.jpg" },
 { id: "koreisha-06-abyad", name: "أبيض", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/18-koreisha-06-abyad.jpg" },
 { id: "koreisha-07-turkwaz", name: "بترولي", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/19-koreisha-07-turkwaz.jpg" },
 { id: "koreisha-08-akhdar-bahet", name: "مينت جرين", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/20-koreisha-08-akhdar-bahet.jpg" },
 { id: "koreisha-09-ramadi-fateh", name: "رمادي فاتح", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/21-koreisha-09-ramadi-fateh.jpg" },
 { id: "koreisha-10-beige", name: "بيج", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/22-koreisha-10-beige.jpg" },
 { id: "koreisha-11-off-white", name: "أوف وايت", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/23-koreisha-11-off-white.jpg" },
 { id: "koreisha-12-move", name: "موف", type: "كوريشه صوف", price: 150, oldPrice: 180, unit: "متر", note: "", photo: "img/items/24-koreisha-12-move.jpg" },
 /* سويد شامواه منقوش — 180 ج.م/متر */
 { id: "ribbed-bunni-cream", name: "بني × كريمي", type: "سويد شامواه منقوش", price: 180, unit: "متر", note: "", photo: "img/items/ribbed-01-bunni-cream.jpg", photoRatio: "4/5" },
 { id: "ribbed-azraq-cream", name: "أزرق × كريمي", type: "سويد شامواه منقوش", price: 180, unit: "متر", note: "", photo: "img/items/ribbed-02-azraq-cream.jpg", photoRatio: "4/5" },
 { id: "ribbed-azraq-nebiti", name: "أزرق × نبيتي", type: "سويد شامواه منقوش", price: 180, unit: "متر", note: "", photo: "img/items/ribbed-04-azraq-nebiti.jpg", photoRatio: "4/5" },
 { id: "ribbed-azraq-ramadi", name: "أزرق × رمادي", type: "سويد شامواه منقوش", price: 180, unit: "متر", note: "", photo: "img/items/ribbed-05-azraq-ramadi.jpg", photoRatio: "4/5" },
 { id: "ribbed-bunni-zahabi", name: "بني × ذهبي", type: "سويد شامواه منقوش", price: 180, unit: "متر", note: "", photo: "img/items/ribbed-06-bunni-zahabi.jpg", photoRatio: "4/5" },
 { id: "soof-azraq-cream", name: "أزرق × كريمي", type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-azraq-cream.jpg" },
 { id: "soof-bunni-cream", name: "بني × كريمي", type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-bunni-cream.jpg" },
 { id: "soof-aswad-cream", name: "أسود × كريمي", type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-aswad-cream.jpg" },
 { id: "soof-wirdi-cream", name: "وردي × كريمي", type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-wirdi-cream.jpg" },
 { id: "soof-beige-cream", name: "بيج × كريمي", type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-beige-cream.jpg" },
 { id: "soof-aswad-beige", name: "أسود × بيج", type: "صوف مكتكت كاروه", price: 220, unit: "متر", note: "", photo: "img/items/soof-aswad-beige.jpg" },
 /* جلد مبطن فرو — 450 بدل 500، كل لون منتج لوحده */
 { id: "geled-kremi", name: "كريمي", type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", photo: "img/items/geled-kremi.jpg" },
 { id: "geled-zeti", name: "زيتي", type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", photo: "img/items/geled-zeti.jpg" },
 { id: "geled-nebiti", name: "نبيتي", type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", photo: "img/items/geled-nebiti.jpg" },
 { id: "geled-ramadi", name: "رمادي", type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", photo: "img/items/geled-ramadi.jpg" },
 { id: "geled-bunni-fateh", name: "كامل", type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", hideName: true, photo: "img/promo/jeld-kamel.jpg", photoRatio: "4/5" },
 { id: "geled-rozi", name: "روز", type: "جلد مبطن فرو", price: 450, oldPrice: 500, unit: "متر", note: "", hideName: true, photo: "img/promo/jeld-roz.jpg", photoRatio: "4/5" },
];
