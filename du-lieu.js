// Danh mục sản phẩm, nhóm giải pháp, công nghệ, video và bài viết. Giá lấy từ gia.js (shop.viettel.vn).
{
const G = window.GIA, vn = n => n.toLocaleString('vi-VN'), d = n => vn(n) + 'đ';
const TINH = '32 tỉnh và ngoại thành', NOI = 'Nội thành Hà Nội, TP.HCM', CAO = '500 Mbps đến 1 Gbps', HM = 'Phí hòa mạng ' + d(G.phiHoaMang);
const NET = [
 ['NETVT01', '300 Mbps', 'Modem WiFi 6', '10–15 thiết bị'], ['MESHVT1', '300 Mbps', 'Modem WiFi 6 và 1 bộ Mesh', '20–25 thiết bị'],
 ['NETVT2', CAO, 'Modem WiFi 6', '10–15 thiết bị'], ['MESHVT2', CAO, 'Modem WiFi 6 và 2 bộ Mesh', '25–30 thiết bị'],
 ['GIGA1', '1 Gbps', 'Modem WiFi 7', '15–20 thiết bị'], ['MESHVT3', CAO, 'Modem WiFi 6 và 3 bộ Mesh', '30–40 thiết bị']];
const VUNG = [['tinh', 'T', TINH], ['noi', 'H', NOI]];
// Mã trên shop: T là 32 tỉnh và ngoại thành, H là nội thành
const mang = duoi => VUNG.flatMap(([v, t, tab]) => NET.flatMap(([ma, toc, tb, may]) => duoi.flatMap(([h, them]) => {
  const g = G.net[ma + h]?.[v];
  return g ? [{ tab, ma: h ? ma + t + h : ma, ten: toc + (them ? ', ' + them : ''), ct: [tb, 'Hợp ' + may + ' cùng lúc', ...(ma === 'GIGA1' ? ['Cần nơi có hạ tầng XGSPON'] : []), ...(h === '_CAM1' && /^MESH/.test(ma) ? ['Đóng cước theo chu kỳ 6 hoặc 13 tháng'] : []), HM], gia: g, ky: 'tháng' }] : [];
})));
const diDong = (loai, tab) => G.diDong.filter(g => g.loai === loai).map(g => ({ tab: tab ? 'Gói ' + g.ky : '', ma: g.ma, ten: g.moTa.split(', ')[0], ct: g.moTa.split(', ').slice(1), gia: g.gia, ky: g.ky })).sort((a, b) => parseInt(a.tab.slice(4)) - parseInt(b.tab.slice(4)) || a.gia - b.gia);
const KY = { USB: 'USB Token', MCA: 'Mobile CA', HSM: 'HSM' }, DT = { TC: 'Tổ chức', CN: 'Cá nhân' };
const kySo = ['TC', 'CN'].flatMap(t => ['USB', 'MCA', 'HSM'].flatMap(l => G.kySo.filter(k => k.loai === l && k.doiTuong === t).sort((a, b) => a.giaHan - b.giaHan || a.nam - b.nam)
  .map(k => ({ tab: `${KY[l]}, ${DT[t].toLowerCase()}`, ma: k.ma, ten: `${k.giaHan ? 'Gia hạn' : 'Cấp mới'} ${k.nam} năm`, ct: [`${KY[l]} cho ${DT[t].toLowerCase()}`, ...(l === 'USB' && t === 'TC' && !k.giaHan ? ['Kèm USB Token'] : [])], gia: k.gia, ky: k.nam + ' năm' }))));
const VAT = 'đã gồm VAT';

window.NHOM = [
 ['chinh-quyen', 'Chính quyền số', 'toa', 'Điều hành, văn bản và dịch vụ công trên một nền tảng, gồm cả giáo dục và y tế.'],
 ['phuong-xa', 'Phường, xã', 'vi', 'Công cụ cho chính quyền hai cấp: gần dân, xử lý hồ sơ nhanh, thông tin tới từng hộ.'],
 ['doanh-nghiep', 'Doanh nghiệp', 'cap', 'Chữ ký số, hóa đơn, hợp đồng, bảo hiểm xã hội và tổng đài cho công ty.'],
 ['ho-kinh-doanh', 'Hộ kinh doanh', 'cho', 'Bán hàng, xuất hóa đơn, ghi sổ và ký số ngay trên điện thoại.'],
 ['khu-cong-nghiep', 'Khu công nghiệp', 'may', 'Kênh truyền, 5G riêng, IoT và camera cho nhà xưởng.'],
 ['ha-tang', 'Hạ tầng số và công nghệ mới', 'cau', 'Cloud, trung tâm dữ liệu, IoT, AI và an toàn thông tin.'],
 ['gia-dinh', 'Cá nhân, gia đình', 'nha', 'Internet, truyền hình, camera và di động cho cả nhà.']];

// bao: trang nguồn không niêm yết giá, khách nhận báo giá. nguon: giá lấy từ trang khác shop.viettel.vn.
// Mô tả, tính năng, lợi ích nằm ở mo-ta.js.
window.SP = [
 { id: 'internet', ten: 'Internet cáp quang, WiFi 6', bt: 'wifi', nhom: ['gia-dinh', 'ho-kinh-doanh'], vat: VAT,
   goi: mang([['', '']]) },
 { id: 'giga1', ten: 'Internet GIGA1, XGSPON và WiFi 7', bt: 'wifi', nhom: ['gia-dinh', 'ha-tang', 'doanh-nghiep'], vat: VAT,
   goi: mang([['', '']]).filter(g => g.ma === 'GIGA1').slice(0, 1).map(g => ({ ...g, tab: '' })) },
 { id: 'combo-truyen-hinh', ten: 'Combo Internet và TV360', bt: 'tv', nhom: ['gia-dinh'], vat: VAT,
   goi: mang([['_GIAITRI', 'TV360 trên Smart TV'], ['_GIAITRIBOX', 'TV360 kèm đầu thu']]) },
 { id: 'camera-gia-dinh', ten: 'Home Camera Viettel, combo Internet', bt: 'cam', nhom: ['gia-dinh', 'ho-kinh-doanh'], vat: VAT,
   goi: mang([['_CAM1', '1 camera']]) },
 { id: 'tv360', ten: 'Truyền hình TV360', bt: 'phat', nhom: ['gia-dinh'], vat: VAT,
   goi: [['GIAITRI', 'Giải trí', ['Hơn 100 kênh trong nước', 'Phim bộ và phim lẻ']], ['DANGCAP', 'Đẳng cấp', ['Hơn 130 kênh trong nước, quốc tế', 'C1, Serie A, Bundesliga, F1', 'Kho phim 4K']]].flatMap(([k, t, ct]) => [['', 'trên Smart TV'], ['BOX', 'kèm đầu thu']].map(([h, x]) => ({ tab: '', ma: t.toUpperCase() + (h ? ' BOX' : ''), ten: `TV360 ${t} ${x}`, ct, gia: G.tv[k + h], ky: 'tháng' }))) },
 { id: 'tra-truoc', ten: 'Di động trả trước 4G, 5G', bt: 'sim', nhom: ['gia-dinh'], vat: VAT,
   goi: diDong('truoc', 1) },
 { id: 'tra-sau', ten: 'Di động trả sau', bt: 'goi', nhom: ['gia-dinh', 'doanh-nghiep'], vat: VAT,
   goi: diDong('sau') },
 { id: '5g-fwa', ten: 'Mạng di động 5G, Internet 5G không dây', bt: 'song', nhom: ['ha-tang', 'gia-dinh', 'ho-kinh-doanh'], bao: 1 },
 { id: 'sinvoice', ten: 'Hóa đơn điện tử SInvoice', bt: 'hd', nhom: ['ho-kinh-doanh', 'doanh-nghiep'], noiBat: 1, can: 'Cần có chữ ký số để phát hành hóa đơn.', vat: VAT,
   goi: G.hoaDon.map(h => ({ tab: '', ma: h.ma, ten: vn(h.so) + ' hóa đơn điện tử', ct: [`Khoảng ${d(Math.round(h.gia / h.so))} mỗi hóa đơn`], gia: h.gia, ky: 'gói' })) },
 { id: 'viettel-ca', ten: 'Chữ ký số Viettel-CA', bt: 'but', nhom: ['doanh-nghiep', 'ho-kinh-doanh', 'chinh-quyen'], noiBat: 1, vat: VAT,
   goi: kySo },
 { id: 'vcontract', ten: 'Hợp đồng điện tử vContract', bt: 'hop', nhom: ['doanh-nghiep', 'ho-kinh-doanh'], noiBat: 1, vat: VAT,
   goi: G.dn.vcontract.map(h => ({ tab: '', ma: h.ma, ten: vn(h.so) + ' hợp đồng', ct: [`Khoảng ${d(Math.round(h.gia / h.so))} mỗi hợp đồng`], gia: h.gia, ky: 'gói' })) },
 { id: 'vbhxh', ten: 'Kê khai BHXH điện tử vBHXH', bt: 'khien', nhom: ['doanh-nghiep', 'ho-kinh-doanh'], noiBat: 1, can: 'Cần có chữ ký số để nộp hồ sơ.', vat: 'không chịu VAT',
   goi: G.dn.vbhxh.map(h => ({ tab: h.giaHan ? 'Gia hạn' : 'Đăng ký mới', ma: h.ma, ten: h.so ? vn(h.so) + ' người lao động' : 'Không giới hạn người lao động', ct: [`Thời hạn ${h.thang} tháng`], gia: h.gia, ky: h.thang + ' tháng' })) },
 { id: 'tendoo', ten: 'Quản lý bán hàng Tendoo', bt: 'gio', nhom: ['ho-kinh-doanh', 'doanh-nghiep'], noiBat: 1, nguon: 'tendoo.vn', vat: 'chưa VAT',
   goi: [[1, 1800000], [2, 3420000], [3, 4860000]].map(([n, gia]) => ({ tab: '', ma: `TENDOO ${n} NĂM`, ten: `Gói ${n} năm`, ct: ['Chưa gồm 8% VAT', 'Bán hàng đa kênh, tồn kho, báo cáo', 'Trợ lý ảo AI, hỗ trợ xuất hóa đơn điện tử'], gia, ky: n * 12 + ' tháng' })) },
 { id: 'vess', ten: 'Kế toán hộ kinh doanh vESS', bt: 'so', nhom: ['ho-kinh-doanh'], noiBat: 1, vat: VAT,
   goi: G.dn.vess.map(h => ({ tab: '', ma: h.ma, ten: `Cấp mới ${h.thang} tháng`, ct: ['1 tài khoản và 1 tên miền riêng', 'Không phí hòa mạng', `Khoảng ${d(Math.round(h.gia / h.thang))} mỗi tháng`], gia: h.gia, ky: h.thang + ' tháng' })) },
 { id: 'mysign', ten: 'Chữ ký số từ xa MySign', bt: 'kyxa', nhom: ['doanh-nghiep', 'ho-kinh-doanh'], noiBat: 1, can: 'Gói cho doanh nghiệp: anh chị đăng ký để nhận báo giá.', vat: VAT,
   goi: [{ tab: '', ma: 'MYSIGN_CN_APP', ten: 'Gói cá nhân', ct: ['Ký trên Dịch vụ công', 'Không giới hạn lượt ký'], gia: 0, ky: '12 tháng' }] },
 { id: 'mcc', ten: 'Tổng đài di động mCC', bt: 'tong', nhom: ['doanh-nghiep', 'ho-kinh-doanh'], noiBat: 1, vat: VAT,
   goi: G.dn.mcc.map(h => ({ tab: '', ma: h.ma, ten: h.ten, ct: ['Phí duy trì 150.000đ mỗi chủ nhóm, 30.000đ mỗi thành viên một tháng'], gia: h.gia, ky: 'tháng' })) },
 { id: 'vcontact', ten: 'Tổng đài đa kênh vContact', bt: 'tong', nhom: ['doanh-nghiep', 'ho-kinh-doanh'], can: 'Phí triển khai trả một lần, các phí khác tính theo tháng. Gói ADV có thêm phí nối kênh nhắn tin khác, 220.000đ/tháng.', nhan: 'Phí triển khai', vat: VAT,
   goi: G.dn.vcontact.map(h => ({ tab: '', ma: h.ma, ten: 'Gói ' + h.ma, ct: [`Tài khoản: ${h.taiKhoan}`, `Máy nhánh: ${h.mayNhanh}`, `Fanpage Facebook: ${h.fanpage}`, `Live talk: ${h.liveTalk}`, `Lưu trữ: ${h.luuTru}`].map(x => x.replace(/ đ/g, 'đ').replace(/\/ /g, '/')), gia: h.gia, ky: 'triển khai' })) },
 { id: 'cx-cloud', ten: 'Tổng đài đa kênh Viettel CX Cloud', bt: 'tong', nhom: ['doanh-nghiep'], bao: 1 },
 { id: 'cyberbot', ten: 'Trợ lý ảo Viettel Cyberbot', bt: 'ai', nhom: ['doanh-nghiep', 'chinh-quyen', 'ha-tang'], bao: 1 },
 { id: 'voice-brand', ten: 'Cuộc gọi thương hiệu Voice Brandname', bt: 'loa', nhom: ['doanh-nghiep'], can: 'Phí hòa mạng: 100.000đ mỗi số chủ nhóm, 60.000đ mỗi số thành viên. Cần có tổng đài IP.', vat: VAT,
   goi: ['LM', 'LMF', 'BN', 'BNF'].flatMap(n => G.dn.voice.filter(h => h.nhom === n).map(h => ({ tab: 'Nhóm ' + n, ma: h.ma, ten: vn(h.phut) + ' phút nội mạng', ct: [`Khoảng ${d(Math.round(h.gia / h.phut))} mỗi phút`, `Phí duy trì ${d(h.duyTri)} mỗi thuê bao một tháng`], gia: h.gia, ky: 'tháng' }))) },
 { id: 'sms-brandname', ten: 'Tin nhắn thương hiệu SMS Brandname', bt: 'chat', nhom: ['doanh-nghiep', 'ho-kinh-doanh', 'phuong-xa', 'chinh-quyen'], bao: 1 },
 { id: 'dms', ten: 'Quản lý kênh phân phối Viettel DMS', bt: 'gio', nhom: ['doanh-nghiep'], bao: 1 },
 { id: 'vmark', ten: 'Truy xuất nguồn gốc vMark', bt: 'tim', nhom: ['doanh-nghiep', 'ho-kinh-doanh', 'phuong-xa'], bao: 1 },
 { id: 'camera-nghi-dinh-10', ten: 'Camera xe Nghị định 10', bt: 'xe', nhom: ['doanh-nghiep', 'ho-kinh-doanh'], vat: VAT,
   goi: [...G.dn.camera].sort((a, b) => /gia hạn/.test(a.ten) - /gia hạn/.test(b.ten) || a.gia - b.gia).map(h => ({ tab: '', ma: h.ma, ten: h.ten, ct: [`Thời hạn ${h.thang} tháng`], gia: h.gia, ky: h.thang + ' tháng' })) },
 { id: 'vtracking', ten: 'Giám sát hành trình V-Tracking', bt: 'vi', nhom: ['doanh-nghiep', 'ho-kinh-doanh', 'khu-cong-nghiep'], vat: VAT,
   goi: G.dn.vtracking.map(h => ({ tab: '', ma: h.ma, ten: `${h.thang} tháng kèm thiết bị`, ct: [`Khoảng ${d(Math.round(h.gia / h.thang))} mỗi tháng`], gia: h.gia, ky: h.thang + ' tháng' })) },
 { id: 'internet-doanh-nghiep', ten: 'Internet cáp quang FTTH doanh nghiệp', bt: 'cau', nhom: ['ha-tang', 'doanh-nghiep', 'khu-cong-nghiep', 'chinh-quyen'], bao: 1, ghi: 'Từ 350.000đ, tùy tốc độ' },
 { id: 'leased-line', ten: 'Internet Leased Line', bt: 'cau', nhom: ['ha-tang', 'doanh-nghiep', 'khu-cong-nghiep'], bao: 1 },
 { id: 'kenh-thue-rieng', ten: 'Kênh thuê riêng (kênh truyền)', bt: 'cau', nhom: ['ha-tang', 'doanh-nghiep', 'khu-cong-nghiep'], bao: 1 },
 { id: 'metrowan', ten: 'Mạng riêng ảo MetroWan', bt: 'iot', nhom: ['ha-tang', 'doanh-nghiep'], bao: 1 },
 { id: 'officewan', ten: 'Mạng riêng ảo OfficeWan', bt: 'iot', nhom: ['ha-tang', 'doanh-nghiep'], bao: 1 },
 { id: '5g-pmn', ten: 'Mạng 5G dùng riêng 5G PMN', bt: 'song', nhom: ['khu-cong-nghiep', 'ha-tang'], bao: 1 },
 { id: 'iot', ten: 'SIM M2M, quản lý kết nối Viettel IoT', bt: 'iot', nhom: ['ha-tang', 'khu-cong-nghiep', 'doanh-nghiep'], bao: 1 },
 { id: 'cloud', ten: 'Điện toán đám mây Viettel Cloud', bt: 'may2', nhom: ['ha-tang', 'doanh-nghiep', 'chinh-quyen'], bao: 1 },
 { id: 'colocation', ten: 'Thuê chỗ đặt máy chủ Viettel IDC', bt: 'dc', nhom: ['ha-tang', 'doanh-nghiep'], bao: 1 },
 { id: 'an-toan-thong-tin', ten: 'Giám sát an toàn thông tin Viettel SOC', bt: 'khien', nhom: ['doanh-nghiep', 'ha-tang', 'chinh-quyen'], bao: 1 },
 { id: 'edr', ten: 'Bảo vệ điểm cuối VCS-aJiant', bt: 'khien', nhom: ['doanh-nghiep', 'ha-tang'], bao: 1 },
 { id: 'threat-intelligence', ten: 'Tri thức an ninh mạng VCS-Threat Intelligence', bt: 'khien', nhom: ['doanh-nghiep', 'ha-tang'], bao: 1 },
 { id: 'vms', ten: 'Quản lý video camera Viettel VMS', bt: 'cam', nhom: ['chinh-quyen', 'phuong-xa', 'khu-cong-nghiep'], bao: 1 },
 { id: 'ioc', ten: 'Trung tâm điều hành thông minh IOC', bt: 'man', nhom: ['chinh-quyen', 'phuong-xa'], bao: 1 },
 { id: 'mot-cua', ten: 'Dịch vụ công và một cửa điện tử', bt: 'toa', nhom: ['chinh-quyen', 'phuong-xa'], can: 'Tổng giá gồm bản quyền cơ sở, cộng 10.000.000đ cho mỗi dịch vụ công triển khai.', nguon: 'solutions.viettel.vn', nhan: 'Bản quyền cơ sở', vat: 'chưa VAT',
   goi: [['BẢN QUYỀN', 'Bản quyền cơ sở (bắt buộc)', ['Phần mềm với chức năng định sẵn', 'Chưa gồm VAT'], 550000000, 'khách hàng'], ['TRIỂN KHAI', 'Triển khai 1 dịch vụ công', ['Thuộc danh mục 400 dịch vụ công', 'Chưa gồm VAT'], 10000000, 'dịch vụ']].map(([ma, ten, ct, gia, ky]) => ({ tab: '', ma, ten, ct, gia, ky })) },
 { id: 'office', ten: 'Quản lý văn bản Viettel Office', bt: 'hop', nhom: ['chinh-quyen', 'phuong-xa', 'doanh-nghiep'], bao: 1 },
 { id: 'smas', ten: 'Quản lý nhà trường SMAS', bt: 'truong', nhom: ['chinh-quyen', 'phuong-xa'], bao: 1 },
 { id: 'k12online', ten: 'Học và thi trực tuyến K12Online', bt: 'truong', nhom: ['chinh-quyen', 'phuong-xa'], can: 'Trang gốc không ghi đơn vị tính và VAT, tôi xác nhận lại khi báo giá.', nguon: 'k12online.vn', nhan: 'Giá theo bảng', vat: 'chưa rõ VAT',
   goi: [['K12-100ck', 100000, ['2.000 người truy cập cùng lúc', 'Số lớp học ảo: tổng số học sinh / 50']], ['K12-140ck', 140000, ['Không giới hạn người truy cập cùng lúc', 'Số lớp học ảo: tổng số học sinh / 50']], ['K12-Full 30', 30000000, ['Tối đa 1.000 người dùng', '10 lớp học ảo cùng lúc']], ['K12-Full 40', 40000000, ['Tối đa 1.500 người dùng', '15 lớp học ảo cùng lúc']], ['K12-Full 50', 50000000, ['Tối đa 2.000 người dùng', '20 lớp học ảo cùng lúc']]].map(([ma, gia, ct]) => ({ tab: '', ma, ten: 'Gói ' + ma, ct: [...ct, 'Mua thêm lớp học ảo: 2 triệu/lớp'], gia, ky: 'gói' })) },
 { id: 'his', ten: 'Quản lý bệnh viện Viettel HIS', bt: 'toa', nhom: ['chinh-quyen'], bao: 1 },
 { id: 'v20', ten: 'Quản lý y tế cơ sở V20', bt: 'khien', nhom: ['chinh-quyen', 'phuong-xa'], bao: 1 },
 { id: 'ehr', ten: 'Hồ sơ sức khỏe điện tử vEHR', bt: 'don', nhom: ['chinh-quyen', 'phuong-xa'], bao: 1 }
].map(s => ({ ...s, ...window.MT[s.id], y: window.MT[s.id].li.slice(0, 3) }));

window.CN = [
 ['song', 'Mạng di động 5G', 'Tốc độ cao, độ trễ thấp. Cần máy hỗ trợ 5G và nơi có sóng.', ['5g-fwa', 'tra-truoc']],
 ['may', '5G dùng riêng cho nhà máy', 'Mạng riêng trong khuôn viên, kết nối máy móc và xe tự hành.', ['5g-pmn']],
 ['may2', 'Điện toán đám mây', 'Thuê máy chủ, lưu trữ theo nhu cầu thay vì mua thiết bị.', ['cloud']],
 ['dc', 'Trung tâm dữ liệu', 'Nơi đặt máy chủ có nguồn điện, làm mát và kết nối dự phòng.', ['colocation']],
 ['iot', 'IoT, kết nối vạn vật', 'Cảm biến, máy móc và xe gửi dữ liệu về qua mạng di động.', ['iot', 'vtracking']],
 ['ai', 'AI phân tích hình ảnh, trợ lý ảo', 'Hỗ trợ tra cứu, trả lời tự động và đọc hình ảnh camera.', ['cyberbot', 'vms']],
 ['khien', 'An toàn thông tin', 'Giám sát và bảo vệ hệ thống trước tấn công mạng.', ['an-toan-thong-tin', 'edr']],
 ['wifi', 'XGSPON và WiFi 7', 'Cáp quang thế hệ mới, có trong gói GIGA1 tốc độ 1 Gbps.', ['giga1']]];

window.VIDEO = [
 ['CXnZLTpXrwQ', 'Tendoo, nền tảng quản lý bán hàng', 'Hộ kinh doanh', 'tendoo', 'tendoo.vn'],
 ['y-NY5A9iPVM', 'Hướng dẫn sử dụng hóa đơn SInvoice', 'Doanh nghiệp', 'sinvoice', 'shop.viettel.vn'],
 ['mx4Hh5BxcPw', 'Viettel Office, quản lý văn bản', 'Chính quyền số', 'office', 'solutions.viettel.vn'],
 ['2pxi6bSjLIo', 'Viettel IoT, quản lý kết nối', 'Hạ tầng số', 'iot', 'iot.viettel.vn']];

const hd = n => G.hoaDon.find(h => h.so === n), ks = (l, t, gh, n) => G.kySo.find(k => k.loai === l && k.doiTuong === t && k.giaHan === gh && k.nam === n).gia;
window.BAI = [
 { id: 'bo-thue-khoan', loai: 'Hộ kinh doanh', bt: 'cho', ten: 'Hộ kinh doanh bỏ thuế khoán: cần chuẩn bị gì', tom: 'Từ 01/01/2026 hộ kinh doanh chuyển sang kê khai theo doanh thu thực tế. Bốn việc nên làm để không bị động.', sp: ['tendoo', 'sinvoice', 'viettel-ca', 'vess'],
   than: [['p', 'Từ ngày 01/01/2026, hộ kinh doanh không còn nộp thuế khoán mà kê khai theo doanh thu thực tế. Điều thay đổi lớn nhất là phải có số liệu bán hàng để kê khai.'], ['h', 'Ghi lại doanh thu hằng ngày'], ['p', 'Có thể dùng sổ hoặc phần mềm bán hàng. Phần mềm tiện hơn khi có nhiều mặt hàng, vì cuối kỳ không phải cộng lại bằng tay.'], ['h', 'Kiểm tra mình có phải dùng hóa đơn điện tử'], ['p', 'Việc này phụ thuộc mức doanh thu và ngành hàng. Anh chị hỏi cơ quan thuế quản lý để biết chính xác trường hợp của mình.'], ['h', 'Chuẩn bị chữ ký số'], ['p', 'Chữ ký số dùng để ký tờ khai và hóa đơn. Anh chị hay di chuyển có thể chọn loại ký trên điện thoại.'], ['h', 'Tách tiền bán hàng với tiền sinh hoạt'], ['p', 'Dùng một tài khoản riêng cho cửa hàng giúp đối chiếu doanh thu dễ hơn khi kê khai.']] },
 { id: 'gia-han-chu-ky-so', loai: 'Chữ ký số', bt: 'but', ten: 'Chữ ký số sắp hết hạn: gia hạn thế nào', tom: 'Chữ ký số hết hạn thì không ký được hóa đơn, tờ khai. Cách kiểm tra ngày hết hạn và chi phí gia hạn.', sp: ['viettel-ca', 'mysign'],
   than: [['p', 'Chữ ký số cấp theo kỳ 1, 2 hoặc 3 năm. Khi hết hạn, anh chị không ký được hóa đơn, tờ khai thuế hay hồ sơ bảo hiểm.'], ['h', 'Kiểm tra ngày hết hạn'], ['p', 'Cắm USB Token vào máy tính, mở phần mềm đi kèm và xem thông tin chứng thư số. Nên làm trước ngày hết hạn ít nhất một tháng.'], ['h', 'Gia hạn rẻ hơn cấp mới'], ['p', `Với USB Token cho tổ chức, kỳ 1 năm: gia hạn ${d(ks('USB', 'TC', true, 1))}, cấp mới ${d(ks('USB', 'TC', false, 1))}. Cấp mới đắt hơn vì kèm thiết bị USB.`], ['h', 'Kỳ dài có lợi hơn'], ['p', `Gia hạn 3 năm giá ${d(ks('USB', 'TC', true, 3))}, tức khoảng ${d(Math.round(ks('USB', 'TC', true, 3) / 3000) * 1000)} mỗi năm.`]] },
 { id: 'chon-goi-hoa-don', loai: 'Hóa đơn điện tử', bt: 'hd', ten: 'Chọn gói hóa đơn điện tử bao nhiêu là vừa', tom: 'Tính theo số hóa đơn mỗi tháng để không mua thừa, cũng không hết giữa chừng.', sp: ['sinvoice', 'viettel-ca'],
   than: [['p', 'Gói hóa đơn tính theo số lượng. Mua gói lớn thì mỗi hóa đơn rẻ hơn, nhưng chỉ có lợi khi anh chị dùng hết.'], ['h', 'Lấy số hóa đơn một tháng nhân 12'], ['p', `Cửa hàng xuất khoảng 25 hóa đơn mỗi tháng cần 300 hóa đơn một năm, gói này giá ${d(hd(300).gia)}. Xuất khoảng 80 hóa đơn mỗi tháng thì cần gần 1.000, giá ${d(hd(1000).gia)}.`], ['h', 'So giá trên mỗi hóa đơn'], ['p', `Gói 300 khoảng ${d(Math.round(hd(300).gia / 300))} mỗi hóa đơn, gói 2.000 còn khoảng ${d(Math.round(hd(2000).gia / 2000))}.`], ['h', 'Nhớ tính cả chữ ký số'], ['p', 'Lần đầu dùng hóa đơn điện tử, anh chị cần thêm chữ ký số. Nếu đã có chữ ký số còn hạn thì dùng tiếp được.']] },
 { id: 'wifi-theo-so-tang', loai: 'Gia đình', bt: 'nha', ten: 'Nhà mấy tầng thì cần mấy bộ phát WiFi', tom: 'Nhà ống nhiều tầng thường mất sóng ở tầng trên. Cách chọn gói có bộ Mesh vừa đủ.', sp: ['internet', 'combo-truyen-hinh', 'camera-gia-dinh'],
   than: [['p', 'Một modem thường phủ tốt một tầng. Sàn bê tông làm yếu sóng, nên nhà nhiều tầng cần thêm bộ phát Mesh.'], ['h', 'Nhà 1 tầng'], ['p', `Gói NETVT01 tốc độ 300 Mbps, một modem, giá ${d(G.net.NETVT01.tinh)} một tháng ở 32 tỉnh và ngoại thành.`], ['h', 'Nhà 2 tầng'], ['p', `Gói MESHVT1 có modem và 1 bộ Mesh, giá ${d(G.net.MESHVT1.tinh)} một tháng.`], ['h', 'Nhà 3 tầng trở lên'], ['p', `Gói MESHVT2 có 2 bộ Mesh, giá ${d(G.net.MESHVT2.tinh)}. Nhà 4 tầng hoặc rất rộng dùng MESHVT3 với 3 bộ Mesh, giá ${d(G.net.MESHVT3.tinh)}.`], ['h', 'Vị trí đặt cũng quan trọng'], ['p', 'Đặt modem ở giữa nhà, chỗ thoáng, tránh để trong tủ hoặc sát tivi.']] }];
}
