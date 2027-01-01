// Tạo sp/<id>/index.html và sp/<id>/anh.jpg để mỗi sản phẩm có ảnh xem trước riêng khi gửi qua Tammi, Zalo, Facebook.
// Ảnh không ghi giá vì ứng dụng chat nhớ ảnh cũ, giá đổi thì ảnh sẽ sai.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const G = fileURLToPath(new URL('.', import.meta.url));
const esc = s => s.replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const anh64 = f => 'data:image/jpeg;base64,' + readFileSync(G + f).toString('base64');

const b = await chromium.launch(), goc = await b.newPage();
await goc.goto('file://' + G + 'index.html');
const { SP, C, NHOM } = await goc.evaluate(() => ({ SP: window.SP.map(s => ({ id: s.id, ten: s.ten, mo: s.mo, y: s.y, nhom: s.nhom[0], svg: document.getElementById('i-' + s.bt).innerHTML })), C: window.CAU_HINH, NHOM: Object.fromEntries(window.NHOM.map(n => [n[0], n[1]])) }));
const so = C.hotline.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3'), mat = anh64(C.anhLon), tich = '<svg viewBox="0 0 24 24"><path d="m4 12 5 5L20 6"/></svg>';

const css = `*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:linear-gradient(115deg,#fff 48%,#ffe3e9);font-family:Roboto,Arial,sans-serif;color:#22262a}.t{position:absolute;left:56px;top:44px;width:610px;height:400px;display:flex;flex-direction:column;justify-content:center}.n{color:#ee0033;font-size:26px;font-weight:700;margin-bottom:10px}h1{font-weight:900;line-height:1.14;letter-spacing:-.5px}ul{list-style:none;padding:0;margin-top:24px;display:grid;gap:12px}li{display:flex;gap:14px;font-size:27px;line-height:1.3}svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}li svg{width:28px;height:28px;flex:none;margin-top:4px;color:#ee0033;stroke-width:3}.c{position:absolute;left:56px;top:470px;display:flex;align-items:center;gap:18px}.c img{width:104px;height:104px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 4px #ee0033}.c b{display:block;font-size:27px;font-weight:900}.c span{font-size:20px;color:#565c62}.c i{font-style:normal;background:#ee0033;color:#fff;border-radius:40px;padding:13px 28px;font-size:32px;font-weight:900;margin-left:10px;white-space:nowrap}.h{position:absolute;right:48px;top:72px;width:430px;height:430px;border-radius:28px;overflow:hidden;box-shadow:0 18px 44px rgba(43,47,51,.22)}.h img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}.h .m{object-fit:cover;filter:blur(22px);transform:scale(1.25)}.h.k{background:linear-gradient(140deg,#fff,#ffd3dc);display:grid;place-items:center}.h.k span{display:grid;place-items:center;width:250px;height:250px;border-radius:62px;background:#ee0033;color:#fff;transform:rotate(-7deg);box-shadow:0 26px 46px rgba(43,47,51,.28),inset 0 -18px 0 rgba(0,0,0,.13)}.h.k svg{width:136px}.b{position:absolute;inset:auto 0 0;height:14px;background:#ee0033}`;
// Giữ các cụm từ không bị ngắt giữa chừng
const lien = t => t.replace(/Nghị định 10|4G, 5G|\(kênh truyền\)|điện tử|một cửa|kết nối|máy chủ|phân phối|kinh doanh/g, x => x.replace(/ /g, '\u00a0'));
const ve = s => `<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap"><style>${css}</style><div class="t"><p class="n">${esc(NHOM[s.nhom])}</p><h1>${esc(lien(s.ten))}</h1><ul>${s.y.map(x => `<li>${tich}<span>${esc(x)}</span></li>`).join('')}</ul></div>${existsSync(`${G}anh-sp/${s.id}.jpg`) ? `<div class="h"><img class="m" src="${anh64(`anh-sp/${s.id}.jpg`)}"><img src="${anh64(`anh-sp/${s.id}.jpg`)}"></div>` : `<div class="h k"><span><svg viewBox="0 0 24 24">${s.svg}</svg></span></div>`}<div class="c"><img src="${mat}"><div><b>${esc(C.ten)}</b><span>${esc(C.donVi)}</span></div><i>${so}</i></div><div class="b"></div>`;

const trang = s => {
  const u = `${C.trang}sp/${s.id}/`, t = esc(`${s.ten} – ${C.donVi}`), m = esc(s.mo);
  return `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title>
<meta name="description" content="${m}">
<link rel="canonical" href="${u}">
<meta property="og:type" content="website">
<meta property="og:url" content="${u}">
<meta property="og:locale" content="vi_VN">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${m}">
<meta property="og:image" content="${u}anh.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${t}">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('../../#/san-pham/${s.id}')</script>
</head><body style="font:18px/1.6 Roboto,Arial,sans-serif;padding:24px"><h1>${esc(s.ten)}</h1><p>${m}</p><p><a href="../../#/san-pham/${s.id}">Xem giá và đăng ký</a></p></body></html>
`;
};

const hang = [...SP], loi = [];
await Promise.all([1, 2, 3, 4].map(async () => {
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (let s; (s = hang.shift());) {
    await p.setContent(ve(s), { waitUntil: 'load' });
    // Thu nhỏ tên cho vừa khung
    const vua = await p.evaluate(async () => {
      await document.fonts.ready; const h = document.querySelector('h1'), t = document.querySelector('.t');
      for (let c = 62; c >= 34; c -= 2) { h.style.fontSize = c + 'px'; if (t.scrollHeight <= t.clientHeight && h.scrollWidth <= h.clientWidth && h.offsetHeight <= c * 1.14 * 2 + 2) return true }
      return false;
    });
    if (!vua) loi.push(s.id);
    mkdirSync(`${G}sp/${s.id}`, { recursive: true });
    await p.screenshot({ path: `${G}sp/${s.id}/anh.jpg`, type: 'jpeg', quality: 86 });
    writeFileSync(`${G}sp/${s.id}/index.html`, trang(s));
  }
}));
await b.close();
console.log(`Đã tạo ${SP.length} link chia sẻ.${loi.length ? ' Chữ bị tràn: ' + loi.join(', ') : ''}`);
