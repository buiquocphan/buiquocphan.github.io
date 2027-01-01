{
const $ = i => document.getElementById(i), C = window.CAU_HINH, G = window.GIA, M = $('trang');
const vn = n => n.toLocaleString('vi-VN'), d = n => vn(n) + 'đ', hoa = s => s[0].toUpperCase() + s.slice(1);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const so = C.hotline.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3'), tel = 'tel:' + C.hotline;
// Link Tammi chỉ mở được khi máy đã cài ứng dụng, chưa cài thì ra trang lỗi 404. Vì vậy nút Tammi mở khung có QR và link cài đặt.
// Android: link intent tự chuyển sang Google Play khi chưa cài. iPhone không có cách tự chuyển.
// Đuôi ?v=số chỉ để ứng dụng chat tải lại ảnh xem trước, mở trang thì bỏ đi cho gọn
if (/^\?v=\d+$/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
const UA = navigator.userAgent, AND = /Android/i.test(UA), IOS = /iPhone|iPad|iPod/i.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
const moTammi = AND && !/; wv\)/.test(UA) ? C.linkTammi.replace(/^https/, 'intent') + `#Intent;scheme=https;package=com.viettel.appviettel;S.browser_fallback_url=${encodeURIComponent(C.caiAndroid)};end` : C.linkTammi;
const TAM = `data-mo aria-haspopup="dialog" href="${esc(C.linkTammi)}"`, NG = 'target="_blank" rel="noopener"';
const ndTammi = h => `<${h} id="tm-t">Nhắn Tammi cho ${esc(C.ten)}</${h}>${C.qrTammi ? `<img src="${esc(C.qrTammi)}" width="200" height="200" alt="Mã QR Tammi của ${esc(C.ten)}">` : ''}<p>${AND || IOS ? 'Bấm nút dưới hoặc quét mã' : 'Mở Tammi trên điện thoại rồi quét mã'}</p><p class="id">ID ${esc(C.tammi)}</p>${AND || IOS ? `<a class="nut" ${IOS ? NG : ''} href="${esc(moTammi)}">Mở Tammi</a>` : ''}<div class="cai"><b>Chưa có Tammi?</b><p>Nên cài Viettel Tammi, miễn phí. Cài xong, quay lại đây ${AND || IOS ? 'bấm Mở Tammi' : 'quét mã'} để kết nối.</p><div class="hang">${AND ? '' : `<a class="nut vien" ${NG} href="${esc(C.caiIphone)}">Cài trên App Store</a>`}${IOS ? '' : `<a class="nut vien" ${NG} href="${esc(C.caiAndroid)}">Cài trên Google Play</a>`}</div>${IOS ? '<p>Mở Tammi mà hiện trang lỗi là máy chưa cài.</p>' : ''}</div>`;
const BT = { tim: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>', goi: '<path d="M5 3h4l2 5-2.500 1.800a12 12 0 0 0 5.700 5.700L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>', chat: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>', don: '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>', thu: '<path d="M3 5h18v14H3zM3 6l9 7 9-7"/>', wifi: '<path d="M2.500 9a14 14 0 0 1 19 0M6 13a9 9 0 0 1 12 0M9.300 16.500a4 4 0 0 1 5.400 0M12 20h.01"/>', tv: '<path d="M3 5h18v12H3zM8 21h8M8 11h8"/>', phat: '<path d="M3 5h18v14H3zM10 9v6l5-3z"/>', cam: '<path d="M3 8 17 4l2 6-14 4zM8 13v5H3M19 7l2-.5"/>', sim: '<path d="M7 2h10v20H7zM11 18.500h2"/>', nha: '<path d="M3 11 12 3l9 8v10H3zM9 21v-7h6v7"/>', but: '<path d="m4 20 1-5L16 4l4 4L9 19zM13 7l4 4"/>', hd: '<path d="M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2zM9 7h6M9 11h6"/>',
 toa: '<path d="M3 9 12 3l9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 21h18"/>', vi: '<path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>', cap: '<path d="M3 7h18v13H3zM9 7V4h6v3M3 12h18"/>', cho: '<path d="M4 10v11h16V10M3 4h18l1 6H2zM10 21v-6h4v6"/>', may: '<path d="M3 21V9l6 4V9l6 4V3h5v18zM7 17h2M12 17h2"/>', cau: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', hop: '<path d="M6 2h9l4 4v16H6zM14 2v5h5M9 12h7M9 16h4"/>', khien: '<path d="M12 2 4 5v7c0 5 4 8 8 10 4-2 8-5 8-10V5z"/><path d="m8.500 12 2.500 2.500 4.500-5"/>', gio: '<path d="M2 3h3l3 12h11l2-9H6"/><circle cx="9" cy="19.500" r="1.500"/><circle cx="17" cy="19.500" r="1.500"/>', so: '<path d="M4 3h14a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2zM8 3v14M12 8h4M12 12h4"/>', kyxa: '<path d="M6 2h12v20H6zM9 15c2-4 3-4 3-2s1 2 3-1M11 19h2"/>', tong: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H4zM17 13h3v6h-3zM20 19c0 2-3 3-6 3"/>', xe: '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>', loa: '<path d="M3 9v6h4l8 5V4L7 9zM18 9a4 4 0 0 1 0 6"/>', song: '<path d="M12 10v11M8 21h8M8.500 12a5 5 0 1 1 7 0M5.500 15a9 9 0 1 1 13 0"/>', iot: '<circle cx="12" cy="12" r="3"/><circle cx="4" cy="5" r="2"/><circle cx="20" cy="5" r="2"/><circle cx="4" cy="19" r="2"/><circle cx="20" cy="19" r="2"/><path d="m5.500 6.500 4 3.500M18.500 6.500l-4 3.500M5.500 17.500l4-3.500M18.500 17.500l-4-3.500"/>', may2: '<path d="M7 19a5 5 0 0 1 0-10 6 6 0 0 1 11.500 1.500A4.300 4.300 0 0 1 18 19z"/>', dc: '<path d="M4 3h16v5H4zM4 10h16v5H4zM4 17h16v4H4zM8 5.500h.01M8 12.500h.01M8 19h.01"/>', man: '<path d="M2 4h20v13H2zM8 21h8M6 13V9M10 13V7M14 13v-3M18 13V8"/>', truong: '<path d="M1 9 12 4l11 5-11 5zM6 11.500V17c3 3 9 3 12 0v-5.500M23 9v6"/>', ai: '<path d="M6 6h12v12H6zM10 2v4M14 2v4M10 18v4M14 18v4M2 10h4M2 14h4M18 10h4M18 14h4M10 14v-4h4v4"/>', mui: '<path d="M5 12h14M13 6l6 6-6 6"/>', tich: '<path d="m4 12 5 5L20 6"/>' };
$('bt').innerHTML = Object.entries(BT).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round">${v}</symbol>`).join('');
const bt = b => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${b}"/></svg>`;

// Khối phối cảnh dùng cho hình trang trí
const P = (x, y, z) => [(x - y) * .866, (x + y) * .5 - z].map(v => v.toFixed(1)).join(',');
const khoi = (x, y, w, h, c, m, z = 0) => { const g = (ps, f) => `<polygon points="${ps.map(a => P(...a)).join(' ')}" fill="${f}"/>`; return g([[x, y, z + c], [x + w, y, z + c], [x + w, y + h, z + c], [x, y + h, z + c]], m[0]) + g([[x, y + h, z + c], [x + w, y + h, z + c], [x + w, y + h, z], [x, y + h, z]], m[1]) + g([[x + w, y, z + c], [x + w, y + h, z + c], [x + w, y + h, z], [x + w, y, z]], m[2]) };
const TR = ['#fff', '#eceded', '#d9dbdc'], DO = ['#ff2a55', '#ee0033', '#b80028'], TH = ['#6b7278', '#4a5055', '#2b2f33'];
// Biểu tượng công nghệ 3D hai bên ảnh chân dung
const de = khoi(-46, -46, 92, 92, 9, ['#ffdfe6', DO[1], DO[2]], -9);
const lap = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const B3 = {
 hd: `${khoi(-34, -14, 60, 7, 74, TR, 0)}${(() => { const f = (ps, c) => `<polygon points="${ps.map(([x, z]) => P(x, -7, z)).join(' ')}" fill="${c}"/>`, v = (x, y, z, c, w) => `<path d="M${P(x, -7, z)} L${P(y, -7, z)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; return f([[-34, 74], [26, 74], [26, 56], [-34, 56]], DO[1]) + v(-27, 4, 65, '#fff', 4) + [46, 37, 28].map(z => v(-27, -2, z, '#8f959a', 3.5) + v(9, 19, z, '#8f959a', 3.5)).join('') + v(-27, -10, 15, '#22262a', 4.5) + v(4, 19, 15, DO[1], 5) })()}${lap(4, i => { const [x, y] = P(24, 22, i * 6).split(','); return `<path d="M${x - 17} ${y}v-5h34v5a17 9 0 0 1-34 0z" fill="${DO[2]}"/><ellipse cx="${x}" cy="${y - 5}" rx="17" ry="9" fill="${i % 2 ? DO[0] : DO[1]}"/>` })}<text x="${P(24, 22, 0).split(',')[0]}" y="${+P(24, 22, 18).split(',')[1] - 1}" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">đ</text>`,
 g5: `${khoi(-20, -20, 40, 40, 9, TH)}<g stroke="#4a5055" stroke-width="3" stroke-linecap="round" fill="none"><path d="M-15-8 0-68 15-8M0-68V0M-12-20 9-32M12-20-9-32M-8-37 6-46M8-37-6-46"/></g><circle cy="-70" r="6" fill="${DO[1]}"/><g fill="none" stroke="${DO[1]}" stroke-width="4" stroke-linecap="round"><path d="M-12-80a16 16 0 0 0 0 20M12-80a16 16 0 0 1 0 20M-22-87a28 28 0 0 0 0 34M22-87a28 28 0 0 1 0 34"/></g>`,
 tv: `${khoi(-20, -12, 40, 24, 5, TH)}${khoi(-5, -4, 10, 8, 10, TH, 5)}${khoi(-42, -5, 84, 10, 56, TH, 14)}<polygon points="${[[-38, 18], [38, 18], [38, 66], [-38, 66]].map(([x, z]) => P(x, 5, z)).join(' ')}" fill="${DO[1]}"/><polygon points="${[[-38, 66], [-38, 18], [4, 66]].map(([x, z]) => P(x, 5, z)).join(' ')}" fill="${DO[0]}"/><polygon points="${[[-9, 30], [-9, 54], [13, 42]].map(([x, z]) => P(x, 5, z)).join(' ')}" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`,
 wifi: `${[[-30, -18], [26, -18]].map(([x, y]) => `<path d="M${P(x, y, 12)} V${(+P(x, y, 62).split(',')[1])}" stroke="#2b2f33" stroke-width="6" stroke-linecap="round"/>`).join('')}${khoi(-36, -24, 72, 48, 15, TH)}${khoi(-36, 24, 72, 1, 4, DO, 1)}${[-22, -10, 2].map(x => `<circle cx="${P(x, 25, 10).split(',')[0]}" cy="${P(x, 25, 10).split(',')[1]}" r="2.500" fill="#fff"/>`).join('')}<g fill="none" stroke="${DO[1]}" stroke-width="6" stroke-linecap="round"><path d="M-11-47a16 16 0 0 1 22 0M-22-59a32 32 0 0 1 44 0M-33-71a48 48 0 0 1 66 0"/></g><circle cy="-35" r="5" fill="${DO[1]}"/>`,
 ky: `${khoi(-32, -40, 64, 80, 6, TR)}<g fill="none" stroke-linecap="round" stroke="#8f959a" stroke-width="4"><path d="M${P(-22, -28, 6)} L${P(8, -28, 6)}M${P(-22, -16, 6)} L${P(22, -16, 6)}M${P(-22, -4, 6)} L${P(22, -4, 6)}"/></g><path transform="matrix(.866 .5 -.866 .5 0 -6)" d="M-22 27c5-17 12-17 9-4-2 9 5 5 8-2s6-5 5 1 4 5 9 0" fill="none" stroke="${DO[1]}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(${P(14, 24, 6)}) rotate(28)"><path d="M0 0-7-15H7z" fill="#ffd9a8"/><path d="M0 0-2.500-5.500h5z" fill="#22262a"/><path d="M-7-15H0V-66h-7z" fill="${DO[0]}"/><path d="M0-15H7V-66H0z" fill="${DO[2]}"/><path d="M-7-58H7V-66a7 5 0 0 0-14 0z" fill="#2b2f33"/></g>`,
 cam: `${khoi(-12, -12, 24, 24, 6, TH)}<path d="M0-4V-34" stroke="#4a5055" stroke-width="7"/>${khoi(-34, -15, 66, 30, 26, TR, 32)}${khoi(-36, -18, 74, 36, 5, DO, 58)}<g transform="translate(${P(32, 0, 45)})"><ellipse rx="9" ry="12" fill="#22262a" transform="rotate(-12)"/><ellipse rx="4.500" ry="6.500" fill="${DO[1]}" transform="rotate(-12)"/></g>`
};
const o3d = (k, ten, h) => `<li><a href="#/san-pham/${h}"><svg viewBox="-82 -98 164 156" aria-hidden="true">${de}${B3[k]}</svg><b>${ten}</b></a></li>`;
const canh = `<div class="hinh"><svg class="day" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M20 16H34L50 50L66 16H80M20 50H80M20 84H34L50 50L66 84H80"/></svg><ul class="t">${o3d('hd', 'Hóa đơn điện\u00a0tử', 'sinvoice')}${o3d('g5', 'Mạng 5G', '5g-fwa')}${o3d('tv', 'Truyền hình TV360', 'tv360')}</ul><img src="${esc(C.anhLon || C.anh)}" width="230" height="230" alt="Ảnh ${esc(C.ten)}"><ul class="p">${o3d('ky', 'Chữ ký số', 'viettel-ca')}${o3d('wifi', 'Lắp WiFi', 'internet')}${o3d('cam', 'Camera', 'camera-gia-dinh')}</ul><p class="bien"><b>${esc(C.ten)}</b>${esc(C.donVi)}</p></div>`;
const hopNho = `<svg viewBox="-130 -96 260 190" aria-hidden="true">${khoi(-70, -70, 145, 145, 8, ['#fff', '#e3e5e6', '#cfd2d4'], -8)}${khoi(-48, -48, 46, 46, 50, DO)}${khoi(14, -36, 36, 36, 32, TH)}${khoi(-30, 22, 34, 34, 14, TR)}</svg>`;

const nhom = id => NHOM.find(n => n[0] === id), cua = id => SP.filter(s => s.nhom.includes(id)), sp = id => SP.find(s => s.id === id);
// Giá hiện trên thẻ: gói đầu tiên trong bảng giá
const giaThe = s => s.bao ? `<p class="g-n">Giá</p><p class="gia lh0">Liên hệ báo giá</p><p class="g-c">${esc(s.ghi || 'Báo giá theo nhu cầu')}</p>` : `<p class="g-n">${esc(s.nhan || 'Gói ' + (s.goi[0].ky === 'gói' ? 'theo số lượng' : s.goi[0].ky))} · ${s.vat}</p><p class="gia">${d(s.goi[0].gia)}</p><p class="g-c">${esc(s.goi[0].ten)}${s.goi.length > 1 ? ` · ${s.goi.length} gói` : ''}</p>`;
// Ảnh chính thức từ shop.viettel.vn, sản phẩm chưa có ảnh thì dùng biểu tượng
const COANH = 'viettel-ca camera-nghi-dinh-10 mcc sinvoice vcontract vbhxh iot vtracking vess mysign vcontact'.split(' ');
const anhSP = s => COANH.includes(s.id) ? `<div class="anh that"><img class="mo2" src="anh-sp/${s.id}.jpg" alt="" loading="lazy"><img src="anh-sp/${s.id}.jpg" alt="Ảnh ${esc(s.ten)}" loading="lazy"></div>` : anh(s.bt, SP.indexOf(s));
const anh = (b, i) => `<div class="anh a${i % 4}"><span>${bt(b)}</span></div>`;
const the = s => `<li class="the"><a class="pa" href="#/san-pham/${s.id}" tabindex="-1" aria-hidden="true">${anhSP(s)}</a><div class="tt"><h3><a href="#/san-pham/${s.id}">${esc(s.ten)}</a></h3><ul class="y">${s.y.map(x => `<li>${bt('tich')}${esc(x)}</li>`).join('')}</ul><div class="gg">${giaThe(s)}</div><div class="hang"><a class="nut vien" href="#/san-pham/${s.id}">Xem chi tiết</a><a class="nut" href="#/dang-ky/${s.id}">Đăng ký</a></div></div></li>`;
const luoi = ds => `<ul class="luoi">${ds.map(the).join('')}</ul>`;
const dau = (t, mo, duong = []) => `<section class="dt"><div class="w"><div><p class="bc"><a href="#/">Trang chủ</a>${duong.map(([h, x]) => ` / <a href="#/${h}">${x}</a>`).join('')} / ${esc(t)}</p><h1>${esc(t)}</h1><p>${esc(mo)}</p></div>${hopNho}</div></section>`;
const muc = (t, than, xem, xam) => `<section class="${xam ? 'xam' : ''}"><div class="w"><div class="md"><h2>${t}</h2>${xem ? `<a class="xem" href="#/${xem[0]}">${xem[1]}${bt('mui')}</a>` : ''}</div>${than}</div></section>`;
const oNhom = `<ul class="nhom">${NHOM.map((n, i) => `<li><a href="#/giai-phap/${n[0]}"><i>0${i + 1}</i><span class="o3 k${i % 3}">${bt(n[2])}</span><b>${n[1]}</b><small>${cua(n[0]).length} sản phẩm</small></a></li>`).join('')}</ul>`;
const theBai = (b, i) => `<li class="the bai"><a class="pa" href="#/bai-viet/${b.id}" tabindex="-1" aria-hidden="true"><div class="anh b"><strong>${esc(b.ten)}</strong><span>${bt(b.bt)}</span></div></a><div class="tt"><p class="nhan">${b.loai}</p><h3><a href="#/bai-viet/${b.id}">${esc(b.ten)}</a></h3><p>${esc(b.tom)}</p><a class="xem" href="#/bai-viet/${b.id}">Đọc bài${bt('mui')}</a></div></li>`;
const theCN = c => `<li>${bt(c[0])}<h3>${c[1]}</h3><p>${c[2]}</p>${c[3].map(x => `<a href="#/san-pham/${x}">${esc(sp(x).ten)}</a>`).join('')}</li>`;
const khungTam = `<div class="tam">${ndTammi('h3').replace(' id="tm-t"', '')}<button class="nut vien" data-chep="${esc(C.tammi)}">Sao chép ID</button><div class="em"><p>Email</p><p><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></p><button class="nut vien" data-chep="${esc(C.email)}">Sao chép email</button></div></div>`;
const lienHe = `<section><div class="w"><div class="kh"><div><h2>Cần tư vấn gói phù hợp?</h2><p>Anh chị gọi điện hoặc nhắn Tammi cho ${esc(C.ten)}, ${esc(C.donVi)}.</p><div class="ng"><img src="${esc(C.anh)}" width="76" height="76" alt="Ảnh ${esc(C.ten)}"><div><b>${esc(C.ten)}</b><span>${esc(C.donVi)}</span></div></div><div class="o2"><a href="${tel}">${bt('goi')}<span>Hotline tư vấn<b>${so}</b></span></a><a ${TAM}>${bt('chat')}<span>Viettel Tammi<b>ID ${esc(C.tammi)}</b></span></a><a class="ca" href="mailto:${esc(C.email)}">${bt('thu')}<span>Email<b>${esc(C.email)}</b></span></a></div><div class="hang"><a class="nut" href="#/dang-ky">Đăng ký tư vấn</a><a class="nut vien" href="#/gioi-thieu">Xem giới thiệu</a></div></div>${khungTam}</div></div></section>`;

const gioiThieu = `<div class="w gt"><div class="anhl"><img src="${esc(C.anhLon || C.anh)}" width="230" height="230" alt="Ảnh ${esc(C.ten)}"><b>${esc(C.ten)}</b><span>${esc(C.donVi)}</span></div><div>${C.gioiThieu.map(x => `<p>${esc(x)}</p>`).join('')}<dl><div><dt>Địa bàn</dt><dd>${esc(C.diaBan)}</dd></div><div><dt>Tư vấn</dt><dd>Internet, camera, truyền hình, dịch vụ số</dd></div><div><dt>Liên hệ</dt><dd>${so}, Tammi</dd></div><div><dt>Email</dt><dd><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></dd></div></dl><div class="hang"><a class="nut" ${TAM}>Nhắn Tammi</a><a class="nut vien" href="#/dang-ky">Đăng ký tư vấn</a></div></div></div>`;

const TRANG = {
 '': () => `<section class="mo"><div class="w"><div><p class="ai">${esc(C.ten)} · ${esc(C.donVi)}</p><h1><em>Giải pháp số Viettel</em> cho gia đình, hộ kinh doanh và doanh nghiệp tại Hà Tĩnh</h1><p class="phu">Internet, camera, chữ ký số, hóa đơn điện tử, có giá từng gói.</p><div class="hang"><a class="nut" href="#/san-pham">Xem sản phẩm và giá</a><a class="nut vien" href="#/dang-ky">Đăng ký tư vấn</a></div><ul class="so"><li>${bt('cho')}<span><b>${SP.length}</b> sản phẩm Viettel</span></li><li>${bt('cau')}<span><b>${NHOM.length}</b> nhóm giải pháp</span></li><li>${bt('chat')}<span>Tư vấn qua <b>Tammi</b></span></li></ul></div>
  ${canh}</div></section>`
  + muc('Anh chị đang cần việc nào?', `<ul class="viec">${[['Hộ kinh doanh chuyển sang kê khai', 0], ['Chữ ký số sắp hết hạn', 1], ['Nhà nhiều tầng, WiFi yếu', 3]].map(([t, i]) => `<li><p>${t}</p><h3><a href="#/bai-viet/${BAI[i].id}">${esc(BAI[i].ten)}</a></h3><p class="mt">${esc(BAI[i].tom)}</p><span class="xem">Xem cần làm gì${bt('mui')}</span></li>`).join('')}</ul>`)
  + muc('7 nhóm giải pháp', oNhom + `<ul class="nh" aria-label="Truy cập nhanh">${[['tra-truoc', 'sim', 'Di động, 5G'], ['internet', 'wifi', 'Internet, WiFi'], ['camera-gia-dinh', 'cam', 'Camera'], ['tv360', 'phat', 'TV360'], ['tendoo', 'gio', 'Tendoo'], ['sinvoice', 'hd', 'Hóa đơn điện tử'], ['viettel-ca', 'but', 'Chữ ký số'], ['vbhxh', 'khien', 'vBHXH'], ['cloud', 'may2', 'Cloud']].map(([h, b, t]) => `<li><a href="#/san-pham/${h}">${bt(b)}${t}</a></li>`).join('')}</ul>`, ['giai-phap', 'Xem tất cả'])
  + muc('Sản phẩm cho gia đình', luoi(['internet', 'combo-truyen-hinh', 'camera-gia-dinh', 'tra-truoc'].map(sp)), ['giai-phap/gia-dinh', 'Tất cả'], 1)
  + muc('Sản phẩm nổi bật', luoi(SP.filter(s => s.noiBat)), ['san-pham', 'Tất cả'], 1)
  + muc('Công nghệ mới', `<ul class="cn">${CN.map(theCN).join('')}</ul>`, ['cong-nghe', 'Xem thêm'])
  + muc('Video sản phẩm', video(), ['video', 'Tất cả'], 1)
  + muc('Bài viết', `<ul class="luoi ba">${BAI.slice(0, 3).map(theBai).join('')}</ul>`, ['bai-viet', 'Xem tất cả']) + lienHe,
 'san-pham': id => id ? chiTiet(id) : dau('Sản phẩm, dịch vụ', `Danh mục sản phẩm Viettel kèm tính năng và giá. Giá gói lấy từ shop.viettel.vn ngày ${ngay}, giá từ trang khác có ghi nguồn riêng.`) + `<section><div class="w"><label class="locT">${bt('tim')}<input id="loc" type="search" placeholder="Tìm theo tên: hóa đơn, camera, hợp đồng" aria-label="Lọc sản phẩm"></label><div class="tab" id="loc-n" role="group" aria-label="Đối tượng"><button aria-pressed="true" data-n="">Tất cả</button>${NHOM.map(n => `<button aria-pressed="false" data-n="${n[0]}">${n[1]}</button>`).join('')}</div><p class="dem" id="dem" role="status"></p><div id="ds"></div></div></section>` + lienHe,
 'giai-phap': id => { const n = id && nhom(id); if (id && !n) return null; return n ? dau(n[1], n[3], [['giai-phap', 'Giải pháp']]) + `<section><div class="w"><p class="dem"><b>${cua(id).length}</b> sản phẩm</p>${luoi(cua(id))}</div></section>` + lienHe : dau('Giải pháp chuyển đổi số', 'Chọn nhóm của anh chị để xem đúng sản phẩm cần dùng. Một sản phẩm có thể thuộc nhiều nhóm.') + `<section><div class="w"><ul class="luoi">${NHOM.map((n, i) => `<li class="the"><a class="pa" href="#/giai-phap/${n[0]}" tabindex="-1" aria-hidden="true">${anh(n[2], i)}</a><div class="tt"><p class="nhan">Nhóm 0${i + 1}</p><h3><a href="#/giai-phap/${n[0]}">${n[1]}</a></h3><p>${n[3]}</p><a class="xem" href="#/giai-phap/${n[0]}">Xem ${cua(n[0]).length} sản phẩm${bt('mui')}</a></div></li>`).join('')}<li class="the hoi1"><div class="tt"><span class="o3 k0">${bt('chat')}</span><h3>Chưa rõ nhóm nào phù hợp?</h3><p>Để lại nhu cầu, tôi tư vấn đúng nhóm và sản phẩm.</p><a class="xem" href="#/dang-ky">Đăng ký tư vấn${bt('mui')}</a></div></li></ul></div></section>` + lienHe },
 'cong-nghe': () => dau('Công nghệ mới', 'Các công nghệ đang có trong sản phẩm Viettel và sản phẩm dùng công nghệ đó.') + `<section><div class="w"><ul class="cn rong">${CN.map(theCN).join('')}</ul></div></section>` + lienHe,
 'bai-viet': id => { const b = id && BAI.find(x => x.id === id); if (id && !b) return null; return b ? dau(b.ten, b.tom, [['bai-viet', 'Bài viết']]) + `<section><div class="w doc"><article>${b.than.map(([k, t]) => k === 'h' ? `<h2>${esc(t)}</h2>` : `<p>${esc(t)}</p>`).join('')}</article></div></section>` + muc('Sản phẩm liên quan', luoi(b.sp.map(sp)), null, 1) + lienHe : dau('Bài viết chia sẻ', 'Kinh nghiệm chọn gói và dùng dịch vụ số, viết ngắn cho hộ kinh doanh và gia đình.') + `<section><div class="w"><ul class="luoi">${BAI.map(theBai).join('')}</ul></div></section>` + lienHe },
 'video': () => dau('Video hướng dẫn', 'Video giới thiệu, hướng dẫn sử dụng sản phẩm Viettel trên YouTube.') + `<section><div class="w">${video()}</div></section>` + lienHe,
 'gioi-thieu': () => dau('Giới thiệu', `${C.ten}, ${C.donVi}.`) + `<section>${gioiThieu}</section>` + muc('Cách làm việc', `<ol class="buoc">${[['Nghe nhu cầu', 'Anh chị cho biết cần làm gì, lắp ở đâu, ngân sách khoảng bao nhiêu.'], ['Chọn gói', 'Tôi gợi ý gói vừa đủ dùng và báo giá theo bảng giá Viettel.'], ['Ký và lắp đặt', 'Ký hợp đồng, thanh toán qua kênh chính thức của Viettel.'], ['Hỗ trợ khi dùng', 'Cần hỏi thêm, anh chị gọi hoặc nhắn Tammi cho tôi.']].map(([t, x]) => `<li><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol>`, null, 1) + lienHe,
 'lien-he': () => dau('Liên hệ', `Gọi điện, nhắn Tammi hoặc để lại nhu cầu cho ${C.ten}.`) + `<section><div class="w"><div class="lh"><div>${form()}</div>${khungTam}</div></div></section>`,
 'chinh-sach': () => dau('Chính sách sản phẩm', 'Mục nội bộ, cần mật khẩu để xem.') + `<section><div class="w" id="cs">${veNB()}</div></section>`,
 'khach-hang': () => dau('Tìm kiếm khách hàng', 'Mục nội bộ, cần mật khẩu để xem.') + `<section><div class="w" id="cs">${veNB()}</div></section>`,
 'dang-ky': id => dau('Đăng ký tư vấn', 'Điền nhu cầu, trang soạn sẵn tin nhắn để anh chị gửi qua Tammi.') + `<section><div class="w"><div class="lh"><div>${form(id)}</div>${khungTam}</div></div></section>`
};
const ngay = G.ngay.split('-').reverse().join('/');

function video() { return `<div class="vd"><div class="vl"><p>${VIDEO[0][2]}</p><h3>${VIDEO[0][1]}</h3><a class="man" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${VIDEO[0][0]}" aria-label="Xem video ${VIDEO[0][1]} trên YouTube"><span>${bt(sp(VIDEO[0][3]).bt)}</span><i></i></a><div class="hang"><a class="nut" href="#/san-pham/${VIDEO[0][3]}">Xem chi tiết sản phẩm</a><a class="nut vien" href="#/dang-ky/${VIDEO[0][3]}">Nhận tư vấn</a></div></div><ul>${VIDEO.slice(1).map(v => `<li><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${v[0]}"><span class="o3 k0">${bt(sp(v[3]).bt)}</span><span><b>${v[1]}</b><small>${v[2]} · mở trên YouTube</small></span>${bt('phat')}</a></li>`).join('')}</ul></div>` }

function chiTiet(id) {
 const s = sp(id); if (!s) return null;
 const tab = s.bao ? [] : [...new Set(s.goi.map(g => g.tab))];
 const lq = SP.filter(x => x !== s && x.nhom.includes(s.nhom[0])).slice(0, 4);
 return `<section class="ctd"><div class="w"><p class="bc"><a href="#/">Trang chủ</a> / <a href="#/san-pham">Sản phẩm</a> / ${esc(s.ten)}</p><div class="ct2">${anhSP(s)}<div><p class="ai">${nhom(s.nhom[0])[1]}</p><h1>${esc(s.ten)}</h1><p>${esc(s.mo)}</p><div class="hg">${giaThe(s)}</div><div class="hang"><a class="nut" href="#/dang-ky/${id}">Đăng ký</a>${s.bao ? `<a class="nut vien" ${TAM}>Nhắn Tammi</a>` : '<button class="nut vien" data-toi="bang-gia">Xem bảng giá</button>'}<button class="nut vien" data-chep="${esc(C.trang)}sp/${id}/">Chép link chia sẻ</button></div></div></div></div></section>`
 + (s.bao ? '' : `<section id="bang-gia"><div class="w"><h2 class="giua">Bảng giá ${esc(s.ten)}</h2><p class="giua mt">${s.nguon ? `Giá niêm yết trên ${s.nguon}, đọc ngày 17/12/2026, ${s.vat}. Xác nhận lại khi báo giá.` : `Giá ${s.vat}, lấy từ shop.viettel.vn ngày ${ngay}.`}${s.can ? ' ' + esc(s.can) : ''}</p>${tab.length > 1 ? `<div class="tab gi" role="group" aria-label="Nhóm gói" id="tab-g">${tab.map((t, i) => `<button aria-pressed="${!i}" data-i="${i}">${esc(t)}</button>`).join('')}</div>` : ''}<ul class="goi4" id="goi4"></ul></div></section>`)
 + `<section class="xam"><div class="w tl"><div><h2>Tính năng</h2><ul class="y">${s.tn.map(x => `<li>${bt('tich')}${esc(x)}</li>`).join('')}</ul></div><div><h2>Lợi ích</h2><p class="gq"><b>Giải quyết:</b> ${esc(s.gq)}</p><ul class="y">${s.li.map(x => `<li>${bt('tich')}${esc(x)}</li>`).join('')}</ul></div><div><h2>Phù hợp với</h2><ul class="hop">${s.hop.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div></section>`
 + muc('Sản phẩm cùng nhóm', luoi(lq)) + lienHe;
}
const veGoi = (s, tab) => $('goi4').innerHTML = s.goi.map((g, i) => g.tab === tab ? `<li><h3>${esc(g.ten)}</h3><p class="g-n">Mã gói ${esc(g.ma)}</p><p class="gia">${d(g.gia)} <small>/ ${esc(g.ky)}</small></p><ul class="y">${g.ct.map(x => `<li>${bt('tich')}${esc(x)}</li>`).join('')}</ul><a class="nut" href="#/dang-ky/${s.id}/${i}" aria-label="Chọn gói ${esc(g.ma)}">Chọn gói</a></li>` : '').join('');

const nhap = { tinh: 'Hà Tĩnh' };
const ops = (ds, chon) => ds.map(x => `<option ${x === chon ? 'selected' : ''}>${esc(x)}</option>`).join('');
const TINH = Object.keys(DIA_BAN).sort((a, b) => (b === 'Hà Tĩnh') - (a === 'Hà Tĩnh') || a.localeCompare(b, 'vi'));
const CAN_LOC = ['Can Lộc', 'Đồng Lộc', 'Gia Hanh', 'Trường Lưu', 'Tùng Lộc', 'Xuân Lộc'].map(x => 'Xã ' + x);
// Danh sách phường, xã của một tỉnh. Hà Tĩnh đưa các xã thuộc huyện Can Lộc cũ lên đầu.
function dsXa(tinh, chon) {
 const nh = [['P', 'Phường'], ['X', 'Xã'], ['Đ', 'Đặc khu']].map(([k, t]) => [t, (DIA_BAN[tinh]?.[k] || '').split('|').filter(Boolean).map(x => `${t} ${x}`).sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }))]);
 if (tinh === 'Hà Tĩnh') { nh[1] = ['Xã khác', nh[1][1].filter(x => !CAN_LOC.includes(x))]; nh.unshift(['Khu vực Can Lộc', CAN_LOC]) }
 return '<option value="">Chọn phường, xã</option>' + nh.filter(x => x[1].length).map(([t, ds]) => `<optgroup label="${t}">${ops(ds, chon)}</optgroup>`).join('');
}
// Gói của sản phẩm đang chọn
function dsGoi(s, i) {
 if (!s) return '<option value="">Chọn sản phẩm trước</option>';
 if (s.bao) return '<option value="">Nhận báo giá theo nhu cầu</option>';
 const o = (g, k) => `<option value="${esc(`${g.ma} (${g.ten}), ${d(g.gia)}/${g.ky}`)}" ${k === i ? 'selected' : ''}>${esc(`${g.ten}, ${d(g.gia)} (${g.ma})`)}</option>`, tab = [...new Set(s.goi.map(g => g.tab))];
 return '<option value="">Chưa chọn, cần tư vấn gói</option>' + tab.map(t => { const x = s.goi.map((g, k) => g.tab === t ? o(g, k) : '').join(''); return t ? `<optgroup label="${esc(t)}">${x}</optgroup>` : x }).join('');
}
function form(id) {
 const [ma, k] = (id || '').split('/'), s = sp(ma);
 return `<form id="yc" novalidate>
 <label>Họ tên<input id="yc-ten" autocomplete="name" value="${esc(nhap.ten || '')}"></label><label>Số điện thoại<input id="yc-sdt" type="tel" inputmode="tel" autocomplete="tel" value="${esc(nhap.sdt || '')}"></label>
 <label>Tỉnh, thành phố<select id="yc-tinh">${ops(TINH, nhap.tinh)}</select></label><label>Phường, xã<select id="yc-xa">${dsXa(nhap.tinh, nhap.xa)}</select></label>
 <label class="ca">Thôn xóm, số nhà (không bắt buộc)<input id="yc-dc" autocomplete="address-line1" value="${esc(nhap.dc || '')}"></label>
 <label>Anh chị là<select id="yc-la">${ops(['Cá nhân, hộ gia đình', 'Hộ kinh doanh', 'Doanh nghiệp', 'Cơ quan, trường học, trạm y tế'], nhap.la)}</select></label><label>Nhu cầu<select id="yc-viec">${ops(['Đăng ký mới', 'Gia hạn', 'Đổi hoặc nâng cấp gói', 'Nhận báo giá', 'Hỗ trợ dịch vụ đang dùng'], nhap.viec)}</select></label>
 <label>Sản phẩm quan tâm<select id="yc-nc"><option value="">Chưa rõ, cần tư vấn</option>${NHOM.map(n => { const ds = SP.filter(x => x.nhom[0] === n[0]); return ds.length ? `<optgroup label="${n[1]}">${ds.map(x => `<option value="${x.id}" ${x === s ? 'selected' : ''}>${esc(x.ten)}</option>`).join('')}</optgroup>` : '' }).join('')}</select></label><label>Gói cước<select id="yc-goi">${dsGoi(s, k ? +k : -1)}</select></label>
 <label>Gọi lại lúc<select id="yc-gio">${ops(['Lúc nào cũng được', 'Buổi sáng', 'Buổi chiều', 'Buổi tối'], nhap.gio)}</select></label>${C.linkGui ? `<label>Email (không bắt buộc)<input id="yc-email" type="email" inputmode="email" autocomplete="email" value="${esc(nhap.email || '')}"></label>` : ''}<label class="${C.linkGui ? 'ca' : ''}">Ghi chú (không bắt buộc)<input id="yc-gc"></label>
 ${C.linkGui ? `<input id="yc-web" class="an" tabindex="-1" autocomplete="off" aria-hidden="true"><label class="ca dy"><input id="yc-dy" type="checkbox"><span>Tôi đồng ý cho ${esc(C.ten)} dùng thông tin này để liên hệ tư vấn.</span></label><button class="nut">Gửi đăng ký</button><p class="nho">Thông tin được gửi tới mail của ${esc(C.ten)}. Cần gấp, anh chị gọi <a href="${tel}">${so}</a>.</p>` : `<button class="nut">Soạn và sao chép tin nhắn</button><p class="nho">Trang không lưu và không tự gửi thông tin. Anh chị dán tin nhắn vào Tammi để gửi, hoặc gọi <a href="${tel}">${so}</a>.</p>`}<div id="yc-kq" role="status" hidden></div></form>`;
}
const saoChep = async t => { try { await navigator.clipboard.writeText(t); return true } catch { return false } };

const bo = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const khop = (k, q) => bo(q).split(/\s+/).every(w => k.includes(w));
// Tên khớp từng từ, còn mô tả phải chứa đúng cụm từ
const coChu = (ten, mo, q) => khop(ten, q) || mo.includes(bo(q));
function loc() { const q = $('loc').value.trim(), n = $('loc-n').querySelector('[aria-pressed=true]').dataset.n, ds = SP.filter(s => (!n || s.nhom.includes(n)) && coChu(bo(s.ten), bo([s.mo, ...s.tn, ...s.li, ...s.hop].join(' ')), q)).sort((a, b) => khop(bo(b.ten), q) - khop(bo(a.ten), q)); $('dem').innerHTML = `<b>${ds.length}</b> sản phẩm`; $('ds').innerHTML = ds.length ? luoi(ds) : '<p>Không có sản phẩm khớp. Thử từ khác hoặc chọn “Tất cả”.</p>' }

function ve(cuon) {
 const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')), [t, ...r] = h.split('/');
 M.innerHTML = TRANG[t]?.(r.join('/')) ?? dau('Không tìm thấy trang', 'Đường dẫn này không còn. Anh chị xem danh mục sản phẩm hoặc gọi để được hỗ trợ.') + lienHe;
 const s = t === 'san-pham' && r[0] && sp(r[0]); if (s && !s.bao) veGoi(s, s.goi[0].tab);
 if ($('loc')) loc();
 document.querySelectorAll('header nav a[data-t]').forEach(a => a.dataset.t === (t === 'dang-ky' ? 'lien-he' : t) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 const nv = document.querySelector('header nav'), cur = nv.querySelector('[aria-current]'); if (cur) nv.scrollLeft = cur.offsetLeft - 60;
 if (cuon) { scrollTo({ top: 0, behavior: 'instant' }); M.focus({ preventScroll: true }) }
}
addEventListener('hashchange', () => { $('tim-kq').hidden = true; document.activeElement?.blur(); ve(1) });

M.addEventListener('click', async e => {
 const b = e.target.closest('button'); if (!b) return;
 const chon = () => b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
 if (b.parentElement.id === 'loc-n') { chon(); loc() }
 else if (b.parentElement.id === 'tab-g') { chon(); const s = sp(location.hash.split('/')[2]); veGoi(s, [...new Set(s.goi.map(g => g.tab))][b.dataset.i]) }
 else if (b.id === 'cs-khoa') { moCS = null; $('cs').innerHTML = veNB() }
 else if (b.dataset.toi) $(b.dataset.toi).scrollIntoView();
 else if (b.dataset.chep) b.textContent = await saoChep(b.dataset.chep) ? 'Đã sao chép' : b.dataset.chep;
});
M.addEventListener('input', e => { if (e.target.id === 'cs-loc') $('cs-ds').innerHTML = dsCS(e.target.value); if (e.target.id === 'loc') loc(); const k = e.target.id?.match(/^yc-(ten|sdt|email|dc|tinh|xa|la|viec|gio)$/)?.[1]; if (k) nhap[k] = e.target.value;
 if (k === 'tinh') { nhap.xa = ''; $('yc-xa').innerHTML = dsXa(nhap.tinh) }
 if (e.target.id === 'yc-nc') $('yc-goi').innerHTML = dsGoi(sp(e.target.value), -1);
});
// Có linkGui: gửi về mail qua Google Apps Script. Không có: soạn tin để khách dán vào Tammi.
let maGui = { nd: '', ma: '' };
const b64 = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_');
// Chính sách sản phẩm: nội dung mã hóa trong chinh-sach.js, mật khẩu đúng mới giải mã được. Tải lại trang là khóa lại.
let moCS = null;
// Mỗi sản phẩm nằm ở nhóm chính của nó, không lặp lại
const dsCS = q => NHOM.map(n => { const ds = SP.filter(s => s.nhom[0] === n[0] && bo(s.ten).includes(bo(q.trim())));
 return ds.length ? `<h2 class="csn">${esc(n[1])}</h2>${ds.map(s => { const nd = moCS.sp[s.id] || []; return `<details class="csm"><summary><span>${esc(s.ten)}</span>${nd.length ? '' : '<small>Chưa có nội dung</small>'}</summary>${nd.map(x => Array.isArray(x) ? `<h3>${esc(x[0])}</h3><p>${esc(x[1])}</p>` : `<p>${esc(x)}</p>`).join('') || '<p>Chính sách của sản phẩm này chưa được cập nhật.</p>'}<p><a href="#/san-pham/${s.id}">Xem giá và thông tin sản phẩm</a></p></details>` }).join('')}` : '' }).join('') || '<p>Không có sản phẩm nào khớp.</p>';
const veCS = () => `<div class="csd"><p>Cập nhật ${esc(moCS.ngay)}</p><button class="nut vien" id="cs-khoa">Khóa lại</button></div><label class="csl">Tìm sản phẩm<input id="cs-loc" type="search" autocomplete="off" placeholder="Ví dụ: hóa đơn, camera"></label><div id="cs-ds">${dsCS('')}</div>`;
const veNB = () => !moCS ? `<form id="cs-f" class="csf"><label>Mật khẩu<input id="cs-mk" type="password" autocomplete="current-password" required></label><button class="nut">Mở</button><p id="cs-kq" role="alert"></p></form>` : /^#\/khach-hang/.test(location.hash) ? veKH() : veCS();
// Tìm kiếm khách hàng: nút tìm bài đăng công khai, và sổ khách lưu ngay trên máy đang dùng (không gửi đi đâu)
const KHO = 'so-khach-v1', TT = ['Mới', 'Đã liên hệ', 'Hẹn lắp', 'Đã lắp', 'Không có nhu cầu'], NGUON = ['Facebook', 'Zalo', 'Tammi', 'TikTok', 'Website', 'Người quen giới thiệu', 'Khác'];
const TIM = ['lắp wifi', 'lắp mạng', 'lắp mạng Viettel', 'cần lắp internet', 'wifi yếu', 'lắp camera'];
const docKH = () => { try { const d = JSON.parse(localStorage.getItem(KHO)); return Array.isArray(d) ? d : [] } catch { return [] } };
const ghiKH = d => { try { localStorage.setItem(KHO, JSON.stringify(d)); return true } catch { return false } };
const timKH = { tu: TIM[0], kv: 'Hà Tĩnh' };
const nutTim = () => { const q = encodeURIComponent(`${timKH.tu} ${timKH.kv}`.trim()), g = encodeURIComponent(`"${timKH.tu}" ${timKH.kv}`.trim());
 return [['Bài viết Facebook', 'https://www.facebook.com/search/posts/?q=' + q], ['Nhóm Facebook', 'https://www.facebook.com/search/groups/?q=' + encodeURIComponent(timKH.kv)], ['Google, tuần này', `https://www.google.com/search?q=${g}&tbs=qdr:w`], ['TikTok', 'https://www.tiktok.com/search?q=' + q]].map(([t, h], i) => `<a class="nut${i ? ' vien' : ''}" ${NG} href="${esc(h)}">${t}</a>`).join('') };
const mauTin = () => `Chào anh chị, em là ${C.ten}, ${C.donVi}. Em thấy anh chị đang hỏi lắp mạng. Gói WiFi tại Hà Tĩnh từ ${d(sp('internet').goi[0].gia)}/tháng, bảng giá ở ${C.trang}sp/internet/. Anh chị cần tư vấn thì nhắn em hoặc gọi ${so} nhé.`;
const dsKH = () => { const q = bo(($('kh-loc')?.value || '').trim()), t = $('kh-tt')?.value || '', d = docKH(), l = d.filter(k => (!t || k.tt === t) && bo([k.ten, k.sdt, k.kv, k.nc, k.ng, k.gc].join(' ')).includes(q));
 return !d.length ? '<p>Chưa có khách nào. Tìm thấy người có nhu cầu thì bấm “Thêm khách” để lưu lại.</p>' : `<p class="nho">${l.length} trên ${d.length} khách</p>` + l.map(k => `<article class="khs" data-id="${esc(k.id)}"><div><b>${esc(k.ten)}</b><small>${esc([k.ng, k.kv, k.ngay].filter(Boolean).join(' · '))}</small></div>${k.nc ? `<p>${esc(k.nc)}</p>` : ''}${k.gc ? `<p class="nho">${esc(k.gc)}</p>` : ''}<div class="hang">${k.sdt ? `<a class="nut" href="tel:${esc(k.sdt)}">Gọi ${esc(k.sdt)}</a>` : ''}${/^https?:\/\//.test(k.link || '') ? `<a class="nut vien" ${NG} href="${esc(k.link)}">Mở bài viết</a>` : ''}<select aria-label="Trạng thái của ${esc(k.ten)}">${TT.map(x => `<option${x === k.tt ? ' selected' : ''}>${x}</option>`).join('')}</select><button class="nut vien" data-xoa>Xóa</button></div></article>`).join('') };
const ch = (ds, x) => ds.map(o => `<option${o === x ? ' selected' : ''}>${o}</option>`).join('');
const veKH = () => `<div class="csd"><h2>Tìm người cần lắp mạng</h2><button class="nut vien" id="cs-khoa">Khóa lại</button></div>
<div class="khk"><div class="khl"><label>Từ khóa<select id="kh-tu">${ch(TIM, timKH.tu)}</select></label><label>Khu vực<input id="kh-kv" value="${esc(timKH.kv)}" autocomplete="off" placeholder="Ví dụ: Can Lộc"></label></div><div class="hang" id="kh-nut">${nutTim()}</div><p class="nho">Kết quả mở trong tài khoản của anh, chỉ gồm bài anh được phép xem. Zalo không có tìm kiếm bài đăng công khai, nên với nhóm Zalo anh xem trong ứng dụng rồi lưu khách vào sổ dưới đây.</p><div class="hang"><button class="nut vien" id="kh-mau">Chép tin nhắn mẫu</button></div></div>
<h2 class="csn">Sổ khách hàng</h2>
<details class="csm" id="kh-them"><summary><span>Thêm khách</span></summary><form id="kh-f" novalidate><label>Tên khách<input id="kh-ten" autocomplete="off"></label><label>Số điện thoại<input id="kh-sdt" type="tel" autocomplete="off"></label><label>Nguồn<select id="kh-ng">${ch(NGUON)}</select></label><label>Khu vực<input id="kh-o" autocomplete="off"></label><label class="ca">Link bài viết hoặc trang cá nhân<input id="kh-link" type="url" autocomplete="off"></label><label class="ca">Nhu cầu<input id="kh-nc" autocomplete="off" placeholder="Ví dụ: nhà 2 tầng, cần WiFi mạnh"></label><label class="ca">Ghi chú<input id="kh-gc" autocomplete="off"></label><button class="nut">Lưu khách</button><p id="kh-kq" role="alert"></p></form></details>
<div class="khl"><label>Tìm trong sổ<input id="kh-loc" type="search" autocomplete="off" placeholder="Tên, số điện thoại, khu vực"></label><label>Trạng thái<select id="kh-tt"><option value="">Tất cả</option>${ch(TT)}</select></label></div>
<div id="kh-ds">${dsKH()}</div>
<div class="khk"><b>Sao lưu</b><p class="nho">Sổ chỉ nằm trên máy này. Xóa dữ liệu trình duyệt, hoặc lâu không mở trang trên iPhone, có thể mất sổ. Anh nên sao lưu mỗi tuần.</p><div class="hang"><button class="nut vien" id="kh-sl">Tải bản sao lưu</button><label class="nut vien">Khôi phục<input id="kh-kp" type="file" accept=".json,application/json"></label></div><p id="kh-tb" role="status"></p></div>`;
M.addEventListener('input', e => { const i = e.target.id; if (i === 'kh-tu' || i === 'kh-kv') { timKH[i.slice(3)] = e.target.value; $('kh-nut').innerHTML = nutTim() } else if (i === 'kh-loc' || i === 'kh-tt') $('kh-ds').innerHTML = dsKH() });
M.addEventListener('change', async e => { const o = e.target, id = o.closest('.khs')?.dataset.id;
 if (id) { ghiKH(docKH().map(k => k.id === id ? { ...k, tt: o.value } : k)); if ($('kh-tt').value) $('kh-ds').innerHTML = dsKH() }
 if (o.id !== 'kh-kp' || !o.files[0]) return;
 try { const v = JSON.parse(await o.files[0].text()); if (!Array.isArray(v)) throw 0; const d = docKH(), co = new Set(d.map(k => k.id)), chu = x => typeof x === 'string' ? x.slice(0, 500) : '';
  const moi = v.filter(k => k && typeof k.id === 'string' && !co.has(k.id) && chu(k.ten)).map(k => ({ ...Object.fromEntries(['id', 'ten', 'sdt', 'ng', 'kv', 'link', 'nc', 'gc', 'ngay'].map(x => [x, chu(k[x])])), tt: TT.includes(k.tt) ? k.tt : TT[0] }));
  $('kh-tb').textContent = ghiKH([...moi, ...d]) ? `Đã thêm lại ${moi.length} khách.` : 'Máy không cho lưu dữ liệu.'; $('kh-ds').innerHTML = dsKH() } catch { $('kh-tb').textContent = 'Tệp này không phải bản sao lưu của sổ khách.' } o.value = '' });
M.addEventListener('click', async e => { const b = e.target.closest('button'); if (!b) return;
 if (b.id === 'kh-mau') b.textContent = await saoChep(mauTin()) ? 'Đã chép, dán vào tin nhắn' : 'Máy chưa cho sao chép';
 if (b.id === 'kh-sl') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(docKH(), null, 1)], { type: 'application/json' })); a.download = `so-khach-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000) }
 if ('xoa' in b.dataset) { if (b.textContent === 'Xóa') return b.textContent = 'Bấm lần nữa để xóa'; const id = b.closest('.khs').dataset.id; ghiKH(docKH().filter(k => k.id !== id)); $('kh-ds').innerHTML = dsKH() } });
M.addEventListener('submit', e => { if (e.target.id !== 'kh-f') return; e.preventDefault(); const v = i => $('kh-' + i).value.trim(), kq = $('kh-kq'), sdt = v('sdt').replace(/[ .-]/g, '');
 if (!v('ten')) return kq.textContent = 'Điền tên khách.'; if (!sdt && !v('link')) return kq.textContent = 'Điền số điện thoại hoặc link bài viết để liên hệ lại.';
 if (sdt && !/^(0|\+84)\d{9}$/.test(sdt)) return kq.textContent = 'Số điện thoại cần đủ 10 chữ số.'; if (v('link') && !/^https?:\/\//.test(v('link'))) return kq.textContent = 'Link cần bắt đầu bằng https://';
 const d = docKH(), cu = sdt && d.find(k => k.sdt === sdt); if (cu) return kq.textContent = `Số này đã có trong sổ: ${cu.ten}.`;
 if (!ghiKH([{ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ten: v('ten'), sdt, ng: v('ng'), kv: v('o'), link: v('link'), nc: v('nc'), gc: v('gc'), tt: TT[0], ngay: new Date().toLocaleDateString('vi-VN') }, ...d])) return kq.textContent = 'Máy không cho lưu. Tắt chế độ duyệt riêng tư rồi thử lại.';
 e.target.reset(); kq.textContent = ''; $('kh-them').open = false; $('kh-loc').value = ''; $('kh-tt').value = ''; $('kh-ds').innerHTML = dsKH() });
const giaiMa = async mk => { const K = window.CHINH_SACH, tu = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), S = crypto.subtle;
 const k = await S.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: tu(K.salt), iterations: K.n }, await S.importKey('raw', new TextEncoder().encode(mk), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
 return S.decrypt({ name: 'AES-GCM', iv: tu(K.iv) }, k, tu(K.du)).then(r => JSON.parse(new TextDecoder().decode(r)), () => null) };
M.addEventListener('submit', async e => {
 if (e.target.id !== 'cs-f') return; e.preventDefault();
 const o = $('cs-mk'), kq = $('cs-kq'), nut = e.target.querySelector('button'); nut.disabled = true; kq.textContent = 'Đang mở...';
 let r, loi = 'Mật khẩu chưa đúng, anh chị nhập lại.'; try { r = await giaiMa(o.value.trim()) } catch { loi = 'Trình duyệt này không mở được. Anh chị dùng Safari hoặc Chrome bản mới.' }
 if (!kq.isConnected) return; nut.disabled = false;
 if (r) { moCS = r; $('cs').innerHTML = veNB(); M.focus({ preventScroll: true }) } else { kq.textContent = loi; o.select() }
});
M.addEventListener('submit', async e => {
 if (e.target.id !== 'yc') return; e.preventDefault(); const v = i => $('yc-' + i)?.value.trim() || '', kq = $('yc-kq'), nut = e.target.querySelector('button'); kq.hidden = false;
 const loi = (i, m) => { kq.textContent = m; $('yc-' + i).focus() };
 if (!v('ten')) return loi('ten', 'Anh chị điền họ tên.');
 if (!/^(0|\+84)\d{9}$/.test(v('sdt').replace(/[ .]/g, ''))) return loi('sdt', 'Số điện thoại cần đủ 10 chữ số, ví dụ 09xx xxx xxx.');
 if (!v('xa')) return loi('xa', 'Anh chị chọn phường, xã để tôi biết khu vực lắp đặt.');
 if (v('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) return loi('email', 'Email chưa đúng, anh chị sửa lại hoặc để trống.');
 if (C.linkGui && !$('yc-dy').checked) return loi('dy', 'Anh chị đánh dấu đồng ý để tôi được liên hệ lại.');
 const muc = [['Sản phẩm', sp(v('nc'))?.ten || 'Chưa rõ, cần tư vấn'], ['Gói', v('goi')], ['Nhu cầu', v('viec')], ['Khách hàng', v('la')], ['Địa chỉ', [v('dc'), v('xa'), v('tinh')].filter(Boolean).join(', ')], ['Gọi lại', v('gio')], ['Ghi chú', v('gc')]].filter(x => x[1]);
 const t = ['Đăng ký tư vấn', ...[['Họ tên', v('ten')], ['Điện thoại', v('sdt')], ...muc].map(x => x.join(': '))].join('\n');
 const quaTammi = async dau => { const ok = await saoChep(t); kq.innerHTML = `<b>${dau}${ok ? 'Đã sao chép tin nhắn.' : 'Máy chưa cho sao chép, anh chị chọn và chép đoạn dưới.'} Bấm Mở Tammi rồi dán để gửi.</b><pre>${esc(t)}</pre><a class="nut" ${TAM}>Mở Tammi</a>` };
 if (!C.linkGui) return quaTammi('');
 // Cùng nội dung thì giữ nguyên mã, máy chủ bỏ qua lần gửi trùng
 if (maGui.nd !== t) maGui = { nd: t, ma: Date.now().toString(36) + Math.random().toString(36).slice(2, 10) };
 const o = { ma: maGui.ma, ten: v('ten'), sdt: v('sdt'), email: v('email'), web: v('web'), muc };
 nut.disabled = true; kq.textContent = 'Đang gửi...';
 let r, chan; addEventListener('securitypolicyviolation', () => chan = 1, { once: true });
 try { r = await (await fetch(C.linkGui, { method: 'POST', body: JSON.stringify(o) })).json() } catch { await new Promise(x => setTimeout(x, 50)) }
 if (!kq.isConnected) return; nut.disabled = false;
 if (r?.ok) { e.target.innerHTML = `<div class="ca xong" role="status" tabindex="-1" id="yc-xong"><h2>Đã gửi đăng ký</h2><p>Cảm ơn ${esc(v('ten'))}. Tôi sẽ liên hệ qua số ${esc(v('sdt'))}. Cần gấp, anh chị gọi <a href="${tel}">${so}</a>.</p></div>`; $('yc-xong').focus() }
 else if (chan) kq.innerHTML = `<b>Còn một bước: mở trang xác nhận rồi bấm Gửi đăng ký.</b><p><a class="nut" target="_blank" rel="noopener" href="${esc(C.linkGui)}#${b64(o)}">Mở trang xác nhận</a></p>`;
 else await quaTammi(`${esc(r?.loi || 'Chưa gửi được qua mail.')} Anh chị gửi qua Tammi giúp tôi. `);
});

// Tìm kiếm trên đầu trang: sản phẩm trước, rồi tới từng gói
const kho = [...SP.map(s => ({ h: 'san-pham/' + s.id, t: s.ten, m: s.bao ? 'Liên hệ báo giá' : `${s.goi.length} gói`, g: s.bao ? '' : 'từ ' + d(Math.min(...s.goi.map(g => g.gia))), k: bo(s.ten), x: bo([s.mo, ...s.tn, ...s.li, ...s.hop].join(' ')) })),
 ...SP.flatMap(s => (s.goi || []).map((g, i) => ({ h: `dang-ky/${s.id}/${i}`, t: g.ma, m: `${s.ten}: ${g.ten}`, g: d(g.gia), k: bo([g.ma, s.ten, g.ten, g.tab, ...g.ct].join(' ')) })))];
$('tim').oninput = () => { const q = $('tim').value.trim(), u = $('tim-kq'); if (!q) { u.hidden = true; return } const ds = kho.filter(x => coChu(x.k, x.x || '', q)).sort((a, b) => (bo(b.t) === bo(q)) - (bo(a.t) === bo(q)) || khop(bo(b.t), q) - khop(bo(a.t), q)).slice(0, 12); u.innerHTML = ds.length ? ds.map(x => `<li><a href="#/${x.h}"><b>${esc(x.t)}</b><span>${x.g}</span><small>${esc(x.m)}</small></a></li>`).join('') : '<li><p>Không có kết quả. Thử “camera”, “trả sau” hoặc “chữ ký số”.</p></li>'; u.hidden = false };
$('tim').onfocus = $('tim').oninput;
$('tim-kq').onclick = e => { if (e.target.closest('a')) { $('tim-kq').hidden = true; $('tim').value = '' } };
document.addEventListener('click', e => { if (!e.target.closest('.tim')) $('tim-kq').hidden = true });
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('tim-kq').hidden = true });

$('sub').innerHTML = NHOM.map((n, i) => `<a href="#/giai-phap/${n[0]}"><i>0${i + 1}</i>${n[1]}</a>`).join('');
$('f-nhom').innerHTML = NHOM.map((n, i) => `<li><a href="#/giai-phap/${n[0]}">0${i + 1} · ${n[1]}</a></li>`).join('');
const chu = (k, v) => document.querySelectorAll(`[data-${k}]`).forEach(e => e.textContent = v);
chu('ten', C.ten); chu('donvi', C.donVi); chu('tammi', C.tammi); chu('so', so); chu('email', C.email); document.querySelectorAll('[data-thu]').forEach(e => e.href = 'mailto:' + C.email); chu('ngay', ngay);
document.querySelectorAll('[data-tel]').forEach(e => e.href = tel); document.querySelectorAll('[data-mo]').forEach(e => e.href = C.linkTammi);
const tm = $('tm'); tm.querySelector('.tam').innerHTML = ndTammi('h2');
document.addEventListener('click', e => {
 if (e.target.closest('[data-mo]')) { e.preventDefault(); if (!tm.open) tm.showModal(); tm.scrollTop = 0 }
 else if (e.target === tm || e.target.closest('.dong')) tm.close();
});
document.querySelectorAll('[data-anh]').forEach(e => e.src = C.anh);
ve();
}
