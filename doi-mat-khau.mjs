// Đổi mật khẩu mục Tìm kiếm khách hàng: MAT_KHAU=... node doi-mat-khau.mjs
// Kho công khai, không ghi mật khẩu vào đây.
import { writeFileSync } from 'node:fs';
const mk = process.env.MAT_KHAU, n = 1_000_000, b64 = b => Buffer.from(b).toString('base64'), S = crypto.subtle;
if (!mk) throw Error('Thiếu biến MAT_KHAU');
const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
const k = await S.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: n }, await S.importKey('raw', new TextEncoder().encode(mk), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const du = await S.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode('{"ok":1}'));
writeFileSync(new URL('khoa.js', import.meta.url), `// Tạo bằng doi-mat-khau.mjs. Không sửa tay.\nwindow.KHOA = ${JSON.stringify({ n, salt: b64(salt), iv: b64(iv), du: b64(du) })};\n`);
