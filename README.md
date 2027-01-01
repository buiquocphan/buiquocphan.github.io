# Bùi Quốc Phấn – Giải pháp số Viettel tại Hà Tĩnh

Trang tĩnh, mở `index.html` là chạy. Địa chỉ: https://buiquocphan.github.io

- `cau-hinh.js`: tên, số điện thoại, email, Tammi, link nhận đăng ký qua mail.
- `du-lieu.js`, `mo-ta.js`: danh mục và nội dung sản phẩm.
- `gia.js`: giá từ shop.viettel.vn. Cập nhật bằng `node cap-nhat-gia.mjs`.
- `gui-mail.gs`, `HUONG-DAN-MAIL.md`: nhận đăng ký qua Gmail.
- `sp/`: link chia sẻ của từng sản phẩm, kèm ảnh xem trước. Tạo lại bằng `node tao-chia-se.mjs` (cần Playwright) khi thêm, đổi sản phẩm.
- `khoa.js`: khóa mục Tìm kiếm khách hàng. Đổi mật khẩu bằng `MAT_KHAU=... node doi-mat-khau.mjs`, không ghi mật khẩu vào kho.

Đây không phải website chính thức của Viettel.
