// Nhận đăng ký từ trang web và gửi vào Gmail của chủ tài khoản. Dán toàn bộ tệp này vào script.google.com.
// Để trống thì mail gửi về chính Gmail đang triển khai. Muốn nhận ở mail khác thì điền vào giữa hai dấu nháy.
const NGUOI_NHAN = '';
const TOI_DA_MOI_NGAY = 80; // Gmail thường cho gửi khoảng 100 mail mỗi ngày

const gon = (s, n) => String(s == null ? '' : s).replace(/[\x00-\x1f\x7f]+/g, ' ').trim().slice(0, n);
const maHoa = s => s.replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

// Trang web gọi trực tiếp
function doPost(e) {
  let kq;
  try { kq = nhan(JSON.parse(e.postData.contents)); } catch (loi) { console.error(loi); kq = { ok: false, loi: 'Hệ thống chưa gửi được.' }; }
  return ContentService.createTextOutput(JSON.stringify(kq)).setMimeType(ContentService.MimeType.JSON);
}

function nhan(d) {
  const ten = gon(d.ten, 80), sdt = gon(d.sdt, 20).replace(/[ .]/g, ''), email = gon(d.email, 120), ma = gon(d.ma, 60);
  if (d.web) return { ok: true }; // ô ẩn chỉ máy gửi rác mới điền
  if (!ten || !/^(0|\+84)\d{9}$/.test(sdt)) return { ok: false, loi: 'Thiếu họ tên hoặc số điện thoại chưa đúng.' };
  const muc = (Array.isArray(d.muc) ? d.muc : []).slice(0, 15).map(x => [gon(x && x[0], 40), gon(x && x[1], 300)]).filter(x => x[0] && x[1]);
  const mailKhach = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email) ? email : '';

  const khoa = LockService.getScriptLock(); khoa.waitLock(15000);
  try {
    const nho = CacheService.getScriptCache(), luu = PropertiesService.getScriptProperties();
    if (ma && nho.get('ma_' + ma)) return { ok: true }; // bấm gửi hai lần chỉ nhận một mail
    const ngay = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
    const [n, dem] = (luu.getProperty('dem') || '|0').split('|'), so = n === ngay ? Number(dem) : 0;
    if (so >= TOI_DA_MOI_NGAY) return { ok: false, loi: 'Hôm nay đã nhận quá nhiều đăng ký.' };

    const dong = [['Họ tên', ten], ['Điện thoại', sdt], ...(mailKhach ? [['Email', mailKhach]] : []), ...muc, ['Gửi lúc', Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'HH:mm dd/MM/yyyy')]];
    const sp = (muc.find(x => x[0] === 'Sản phẩm') || [])[1] || 'cần tư vấn';
    const thu = {
      to: NGUOI_NHAN || Session.getEffectiveUser().getEmail(),
      subject: gon(`Khách đăng ký: ${sp} - ${ten} - ${sdt}`, 200),
      name: 'Website Viettel',
      body: dong.map(x => x.join(': ')).join('\n'),
      htmlBody: `<div style="font:16px Arial,sans-serif;max-width:560px"><h2 style="color:#ee0033;margin:0 0 12px">Khách hàng đăng ký dịch vụ</h2><table style="border-collapse:collapse;width:100%">${dong.map(x => `<tr><td style="padding:8px;border-bottom:1px solid #ddd;color:#555;width:130px">${maHoa(x[0])}</td><td style="padding:8px;border-bottom:1px solid #ddd"><b>${maHoa(x[1])}</b></td></tr>`).join('')}</table><p><a href="tel:${maHoa(sdt)}" style="display:inline-block;background:#ee0033;color:#fff;padding:12px 24px;border-radius:24px;text-decoration:none">Gọi ${maHoa(sdt)}</a></p></div>`
    };
    if (mailKhach) thu.replyTo = mailKhach;
    MailApp.sendEmail(thu);
    luu.setProperty('dem', ngay + '|' + (so + 1));
    if (ma) nho.put('ma_' + ma, '1', 21600);
    return { ok: true };
  } finally { khoa.releaseLock(); }
}

// Trang xác nhận, dùng khi trang web không được phép gửi trực tiếp (ví dụ trên claude.ai).
// Thông tin nằm sau dấu # nên không ghi vào nhật ký máy chủ.
function doGet() {
  return HtmlService.createHtmlOutput(`<style>body{font:17px/1.5 Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;color:#22262a}h1{font-size:24px;color:#ee0033}td{padding:7px 10px 7px 0;border-bottom:1px solid #ddd;vertical-align:top}td:first-child{color:#565c62;white-space:nowrap}button{font:bold 17px Arial;background:#ee0033;color:#fff;border:0;border-radius:26px;padding:14px 30px;margin-top:20px}button:disabled{opacity:.5}</style>
<h1 id="t">Xác nhận đăng ký</h1><table id="b"></table><button id="g" hidden>Gửi đăng ký</button><p id="k" role="status"></p>
<script>
const $ = i => document.getElementById(i);
google.script.url.getLocation(l => {
  let d; try { d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(l.hash.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))) } catch (e) { $('k').textContent = 'Không có thông tin đăng ký. Anh chị mở lại từ trang web.'; return }
  [['Họ tên', d.ten], ['Điện thoại', d.sdt], ['Email', d.email], ...d.muc].filter(x => x[1]).forEach(x => { const r = $('b').insertRow(); x.forEach(v => r.insertCell().textContent = v) });
  $('g').hidden = false;
  $('g').onclick = () => { $('g').disabled = true; $('k').textContent = 'Đang gửi...';
    const hong = m => { $('g').disabled = false; $('k').textContent = m + ' Anh chị thử lại hoặc gọi số trên trang web.' };
    google.script.run.withSuccessHandler(r => { if (!r.ok) return hong(r.loi); $('t').textContent = 'Đã gửi đăng ký'; $('g').hidden = true; $('k').textContent = 'Cảm ơn anh chị. Tôi sẽ liên hệ lại sớm.' }).withFailureHandler(() => hong('Chưa gửi được.')).nhan(d) };
});
</script>`).setTitle('Xác nhận đăng ký').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Chạy hàm này một lần để cấp quyền và nhận mail thử
function guiThu() {
  const r = nhan({ ten: 'Khách thử', sdt: '0900000000', ma: 'thu' + Date.now(), muc: [['Sản phẩm', 'Mail thử từ website'], ['Địa chỉ', 'Xã Can Lộc, Hà Tĩnh']] });
  if (!r.ok) throw new Error(r.loi);
}
