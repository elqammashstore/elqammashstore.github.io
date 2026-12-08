#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يبني صفحة HTML لكل قماش في items.js (صفحة عليها وسوم Open Graph عشان واتساب يعرض الصورة)."""
import re, pathlib
from urllib.parse import quote

SITE = "https://elqammashstore.github.io"
WA = "201098743122"

TEMPLATE = '''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${title} | القمّاش</title>
<meta name="description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="القمّاش للأقمشة والسواريهات">
<meta property="og:locale" content="ar_EG">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${ogtitle}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${img}">
<meta property="og:image:secure_url" content="${img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="${imgw}">
<meta property="og:image:height" content="${imgh}">
<meta property="og:image:alt" content="${ogtitle}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${img}">
<meta name="theme-color" content="#faf6f0">
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#faf6f0;color:#1d1a17;font-family:system-ui,"Segoe UI",Tahoma,Arial,sans-serif;line-height:1.6}
  .wrap{max-width:560px;margin:0 auto;padding:18px 16px 40px}
  .brand{display:flex;align-items:center;gap:10px;padding:6px 0 14px}
  .brand img{width:40px;height:40px}
  .brand b{font-size:20px;color:#8a1216}
  .card{background:#fff;border:1px solid #ece2d4;border-radius:16px;overflow:hidden}
  .card img{width:100%;display:block;aspect-ratio:4/5;object-fit:cover}
  .body{padding:16px 16px 20px}
  h1{font-size:22px;font-weight:800}
  .type{color:#6b5f52;font-size:15px;margin-top:2px}
  .price{margin-top:10px;font-size:24px;font-weight:800;color:#1d1a17}
  .price span{font-size:15px;font-weight:700;color:#6b5f52}
  .price s{font-size:15px;font-weight:600;color:#9a8b7c;margin-inline-start:8px}
  .btn{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:16px;background:#1faa53;color:#fff;
        text-decoration:none;font-weight:800;font-size:17px;padding:14px 18px;border-radius:999px}
  .meta{margin-top:16px;font-size:14px;color:#6b5f52}
  .back{display:inline-block;margin-top:18px;color:#8a1216;font-weight:700;text-decoration:none}
</style>
</head>
<body>
<div class="wrap">
  <div class="brand"><img src="../img/logo-mark.png" alt=""><b>القمّاش</b></div>
  <div class="card">
    <img src="../${photo}" alt="${ogtitle}">
    <div class="body">
      <h1>${name}</h1>
      ${typeline}
      <div class="price">${pricehtml}</div>
      <a class="btn" href="https://wa.me/${wa}?text=${watext}" target="_blank" rel="noopener">اسأل عنه على واتساب</a>
      <div class="meta">صيدناوي، أعلى فرع اتصالات — العاشر من رمضان، الشرقية</div>
      <a class="back" href="../">شوف باقي الأقمشة</a>
    </div>
  </div>
</div>
</body>
</html>
'''


def money(v):
    f = float(v)
    if f == int(f):
        return str(int(f))
    return ("%.2f" % f).rstrip("0").rstrip(".")


def parse_items():
    src = pathlib.Path("items.js").read_text(encoding="utf-8")
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)  # شيل التعليقات
    items = []
    for line in src.splitlines():
        s = line.strip()
        if not s.startswith("{ id:"):
            continue
        d = dict(re.findall(r'(\w+):\s*"([^"]*)"', s))
        for k in ("price", "oldPrice"):
            m = re.search(r'\b' + k + r':\s*(\d+(?:\.\d+)?)', s)
            if m:
                d[k] = m.group(1)
        if re.search(r'\bhideName:\s*true', s):
            d["hideName"] = "true"
        items.append(d)
    return items


def main():
    out = pathlib.Path("item")
    out.mkdir(exist_ok=True)
    for it in parse_items():
        unit = it.get("unit") or "متر"
        price = money(it["price"])
        url = "%s/item/%s.html" % (SITE, it["id"])
        photo = it.get("photo") or ("img/items/%s.jpg" % it["id"])
        img = "%s/%s" % (SITE, photo)
        try:
            from PIL import Image as _Im
            imgw, imgh = _Im.open(photo).size
        except Exception:
            imgw, imgh = 900, 1200
        type_ = it.get("type", "")
        hidden = it.get("hideName") == "true"
        if hidden:
            # من غير اسم لون: العنوان هو نوع القماش
            ogtitle = type_ or it["name"]
            heading = ogtitle
            typeline = ""
        else:
            ogtitle = it["name"] + (" — " + type_ if type_ else "")
            heading = it["name"]
            typeline = type_
        desc = "%s — %s ج.م/%s من القمّاش للأقمشة والسواريهات، العاشر من رمضان." % (ogtitle, price, unit)
        pricehtml = "%s ج.م <span>/ %s</span>" % (price, unit)
        old = it.get("oldPrice")
        if old and float(old) > float(it["price"]):
            pricehtml += ' <s>%s ج.م <span>/ %s</span></s>' % (money(old), unit)
        watext = quote(
            "السلام عليكم، عايز أستفسر عن %s — %s ج.م/%s. %s" % (ogtitle, price, unit, url),
            safe="/",
        )
        html = (TEMPLATE
                .replace("${title}", ogtitle)
                .replace("${ogtitle}", ogtitle)
                .replace("${desc}", desc)
                .replace("${url}", url)
                .replace("${img}", img)
                .replace("${photo}", photo)
                .replace("${imgw}", str(imgw))
                .replace("${imgh}", str(imgh))
                .replace("${id}", it["id"])
                .replace("${name}", heading)
                .replace("${typeline}", ('<div class="type">%s</div>' % typeline) if typeline else "")
                .replace("${pricehtml}", pricehtml)
                .replace("${wa}", WA)
                .replace("${watext}", watext))
        (out / (it["id"] + ".html")).write_text(html, encoding="utf-8")
        print("wrote item/%s.html" % it["id"])


if __name__ == "__main__":
    main()
