// Mục "Chính sách sản phẩm": nội dung được mã hóa bằng mật khẩu, chỉ bản mã hóa (chinh-sach.js) nằm trong kho này.
// KHÔNG đưa bản gốc hoặc mật khẩu vào kho, vì kho công khai.
//   Mã hóa:  MAT_KHAU=... node ma-hoa-chinh-sach.mjs ../chinh-sach-goc/chinh-sach.json
//   Lấy lại: MAT_KHAU=... node ma-hoa-chinh-sach.mjs --giai > ../chinh-sach-goc/chinh-sach.json
// Bản gốc: {"ngay": "01/01/2027", "sp": {"sinvoice": ["đoạn", ["tiêu đề", "nội dung"]], ...}}, khóa là id sản phẩm trong du-lieu.js
import { readFileSync, writeFileSync } from 'node:fs';
const F = new URL('chinh-sach.js', import.meta.url), mk = process.env.MAT_KHAU, N = 1_000_000, b64 = b => Buffer.from(b).toString('base64'), tu = s => Buffer.from(s, 'base64');
if (!mk) throw Error('Thiếu biến MAT_KHAU');
const khoa = async (salt, n, v) => crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: n }, await crypto.subtle.importKey('raw', new TextEncoder().encode(mk), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, [v]);
if (process.argv[2] === '--giai') {
  const k = JSON.parse(readFileSync(F, 'utf8').match(/= (\{.*\});/)[1]);
  const r = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: tu(k.iv) }, await khoa(tu(k.salt), k.n, 'decrypt'), tu(k.du));
  process.stdout.write(JSON.stringify(JSON.parse(new TextDecoder().decode(r)), null, 1) + '\n');
} else {
  const d = JSON.stringify(JSON.parse(readFileSync(process.argv[2], 'utf8'))), salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const du = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await khoa(salt, N, 'encrypt'), new TextEncoder().encode(d));
  writeFileSync(F, `// Nội dung đã mã hóa, tạo bằng ma-hoa-chinh-sach.mjs. Không sửa tay.\nwindow.CHINH_SACH = ${JSON.stringify({ n: N, salt: b64(salt), iv: b64(iv), du: b64(du) })};\n`);
  console.log('Đã mã hóa.');
}
