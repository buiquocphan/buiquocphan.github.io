// Lấy giá mới nhất từ shop.viettel.vn và ghi vào gia.js. Chạy: node cap-nhat-gia.mjs (Node 20 trở lên)
// Nếu thiếu gói hoặc giá không hợp lệ, script dừng và giữ nguyên gia.js cũ.
import { writeFileSync } from 'node:fs';

const GOC = 'https://shop.viettel.vn';
const sach = s => (s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\uFEFF/g, '').replace(/\s+/g, ' ').trim();

const trang = await fetch(GOC + '/di-dong/goi-cuoc');
const ma = (await trang.text()).match(/csrf-token" content="([^"]+)/)?.[1];
if (!ma) throw new Error('Không mở được shop.viettel.vn');
const cookie = trang.headers.getSetCookie().map(c => c.split(';')[0]).join('; ');

async function doc(duong, than) {
  const r = await fetch(GOC + duong, {
    method: 'POST', body: JSON.stringify(than),
    headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': ma, 'X-Requested-With': 'XMLHttpRequest', cookie }
  });
  const j = await r.json();
  if (!r.ok || j.errorCode !== 0) throw new Error(`${duong}: ${j.message || r.status}`);
  return j.data.list || j.data;
}
const so = (v, ten) => { const n = Number(v); if (!(n > 0)) throw new Error('Giá không hợp lệ: ' + ten); return n; };

const sme = ma => doc('/api/getProductSme', { limit: 200, type: 'Product.Commerce', productCode: 'InternetPackage.TEMPLATE_' + ma });
const [net, tv, combo, truoc, sau, chuKy, hoaDon, bhxh, hopDong, mcc, camND, vtr, ess, contact, voice] = await Promise.all([
  doc('/api/filter-info-package-v2', { isHot: 'all', typeFilter: 1 }),
  doc('/api/filter-info-package-v2', { isHot: 'all', typeFilter: 2 }),
  doc('/api/filter-info-package-v2', { isHot: 'all', typeFilter: 3 }),
  doc('/api/get/product-pack-data', { type: 1 }),
  doc('/api/get/product-pack-data', { type: 2 }),
  sme('SP_CHUKYSO'),
  sme('SP_GOIMUAHOADON'),
  sme('SP_VBHXH'),
  sme('DVU_VCONTRACT'),
  sme('DVU_MCC'),
  sme('DVU_CAMERA'),
  sme('DVU_VTRACKING'),
  sme('DVU_VESS'),
  sme('DVU_VCONTACT'),
  sme('DVU_VOICE_BRANDNAME')
]);

// Mã gói có hậu tố T (32 tỉnh, ngoại thành) hoặc H (nội thành Hà Nội, TP.HCM). Gộp thành một gói, hai giá.
const gia = {}, phi = new Set();
for (const g of [...net, ...combo]) {
  const m = g.name.match(/^(NETVT01|NETVT2|MESHVT[123]|NETCB4|MESHCB4)_?([TH])(?:_(GIAITRIBOX|GIAITRI|CAM1))?$/);
  if (!m) continue;
  const k = m[1] + (m[3] ? '_' + m[3] : '');
  (gia[k] ??= {})[m[2] === 'T' ? 'tinh' : 'noi'] = so(g.subFee, g.name);
  phi.add(so(g.feeHM, g.name));
}
const le = ten => { const g = [...net, ...combo].find(x => x.name === ten); if (!g) throw new Error('Thiếu gói ' + ten); return so(g.subFee, ten); };
gia.GIGA1 = { tinh: le('GIGA1'), noi: le('GIGA1') };
gia.ANTAM1 = { tinh: le('ANTAM1T') };
for (const k of ['NETVT01', 'NETVT2', 'MESHVT1', 'MESHVT2', 'MESHVT3'])
  if (!gia[k]?.tinh || !gia[k]?.noi) throw new Error('Thiếu giá gói ' + k);
if (phi.size !== 1) throw new Error('Phí hòa mạng không còn đồng nhất: ' + [...phi]);

const di = (ds, loai) => ds.filter(g => g.status === 1).map(g => {
  const m = sach(g.service_message).match(/đồng(?:\/tháng)?\s*:?\s*[Cc]ó (.*?)[.,]?\s*(?:Chu kỳ|Thời gian hưởng|- Chính sách|- Khi hết|2\. Hướng)/);
  return { ma: g.service_name, loai, gia: so(g.price, g.service_name), ky: loai === 'sau' ? 'tháng' : g.bundle_cycle, moTa: m ? m[1] : sach(g.short_description).replace(/^Có /, '').replace(/\.$/, '') };
});

// Giá dịch vụ doanh nghiệp là chuỗi như "1792000đ"
const tien = g => so(String(g.tonggiagoi).replace(/\D/g, ''), g.code);
const maGoi = g => g.title.replace(/^Gói\s+/, '').replace(/_TT78$/, '');
const kySo = chuKy.map(g => ({
  ma: maGoi(g), loai: { CKS_TC: 'USB', CKS_CN: 'USB', MOBILECA: 'MCA', HSM: 'HSM' }[g.type2], doiTuong: g.type3,
  giaHan: /_GH_/.test(g.code), nam: parseInt(g.thoigiansudung) / 12, gia: tien(g)
}));
const soHD = hoaDon.map(g => ({ ma: maGoi(g), so: so(g.soluong.replace(/\D/g, ''), g.code), gia: tien(g) })).sort((a, b) => a.so - b.so);
if ([...chuKy, ...hoaDon].some(g => g.thueVAT !== 'Đã gồm')) throw new Error('Có gói doanh nghiệp chưa gồm VAT, cần sửa câu ghi chú trên trang');
if (kySo.length < 12 || soHD.length < 3 || kySo.some(g => !g.loai || !(g.nam > 0))) throw new Error('Dữ liệu chữ ký số hoặc hóa đơn thay đổi, cần kiểm tra');

// Các dịch vụ doanh nghiệp khác. vBHXH lấy bảng giá _CB (mức đang bán thấp hơn).
const theo = (a, b) => a.gia - b.gia, thang = g => so(parseInt(g.thoigiansudung), g.code);
const dn = {
  vbhxh: bhxh.filter(g => /_CB\d$/.test(g.code)).map(g => ({ ma: g.code, so: /MAX/.test(g.code) ? 0 : so(g.code.match(/^VBHXH(\d+)/)?.[1], g.code), thang: thang(g), giaHan: /_GH_/.test(g.code), gia: tien(g) })).sort(theo),
  vcontract: hopDong.filter(g => /^VCONT_/.test(g.code)).map(g => ({ ma: g.code, so: so(g.code.slice(6).replace('K', '000'), g.code), gia: tien(g) })).sort(theo),
  mcc: mcc.map(g => ({ ma: g.code, ten: sach(g.title).replace(/^V\d+-/, '').replace(/^Gói m/, 'M'), gia: tien(g) })).sort(theo),
  camera: camND.map(g => ({ ma: g.code, ten: sach(g.title), thang: thang(g), gia: tien(g) })).sort(theo),
  vtracking: vtr.map(g => ({ ma: g.code, thang: thang(g), gia: tien(g) })).sort(theo),
  vess: ess.map(g => ({ ma: g.code, thang: thang(g), gia: tien(g) })).sort(theo),
  // Phí triển khai trả một lần, các phí còn lại theo tháng
  vcontact: contact.map(g => ({ ma: g.code.replace('VCONTACT_', ''), gia: so(g.philamdat.replace(/\D/g, ''), g.code), taiKhoan: sach(g.phitaikhoan), mayNhanh: sach(g.phimaynhanh), fanpage: sach(g.phifacebook), liveTalk: sach(g.livetalk), luuTru: sach(g.phidungluong) })).sort((a, b) => (a.ma > b.ma) - (a.ma < b.ma)),
  // Chỉ lấy gói theo sản lượng. Gói "dùng bao nhiêu trả bấy nhiêu" không có giá gói.
  voice: voice.filter(g => Number(g.giagoicuoc) > 0).map(g => ({ ma: g.code, nhom: g.code.replace(/\d+$/, ''), phut: so(g.summery.match(/^[\d.]+/)?.[0].replace(/\D/g, ''), g.code), duyTri: so(g.phiduytri.match(/^[\d.]+/)?.[0].replace(/\D/g, ''), g.code), gia: tien(g) })).sort(theo)
};
if (bhxh.some(g => g.thueVAT !== 'Không chịu VAT') || [...hopDong, ...mcc, ...camND, ...vtr].some(g => g.thueVAT !== 'Đã gồm')) throw new Error('Ghi chú VAT của dịch vụ doanh nghiệp thay đổi, cần kiểm tra');
if ([...contact, ...voice.filter(g => Number(g.giagoicuoc) > 0)].some(g => g.thueVAT !== 'Đã gồm')) throw new Error('Ghi chú VAT của vContact hoặc Voice Brandname thay đổi, cần kiểm tra');
for (const k in dn) if (dn[k].length < (k === 'vcontact' ? 2 : 3)) throw new Error('Thiếu gói ' + k);

const kq = {
  ngay: new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }),
  phiHoaMang: [...phi][0], net: gia,
  tv: Object.fromEntries(tv.map(g => [g.slug, so(g.subFee, g.name)])),
  diDong: [...di(truoc, 'truoc'), ...di(sau, 'sau')],
  kySo, hoaDon: soHD, dn
};
for (const k of ['GIAITRI', 'GIAITRIBOX', 'DANGCAP', 'DANGCAPBOX']) if (!kq.tv[k]) throw new Error('Thiếu gói truyền hình ' + k);
writeFileSync(new URL('gia.js', import.meta.url), '// Tạo tự động bởi cap-nhat-gia.mjs. Nguồn: shop.viettel.vn\nwindow.GIA = ' + JSON.stringify(kq, null, 1) + ';\n');
console.log(`Đã cập nhật ngày ${kq.ngay}: ${Object.keys(gia).length} gói Internet và combo, ${tv.length} gói truyền hình, ${kq.diDong.length} gói di động, ${kySo.length} gói chữ ký số, ${soHD.length} gói hóa đơn, ${Object.values(dn).flat().length} gói dịch vụ doanh nghiệp khác.`);
