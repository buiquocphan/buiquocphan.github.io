# Nhận đăng ký của khách qua Gmail

Nên làm trên máy tính, mất vài phút, chỉ làm một lần.

1. Mở https://script.google.com, đăng nhập bằng Gmail muốn nhận đăng ký, bấm **Dự án mới** (New project).
2. Xóa hết nội dung có sẵn, dán toàn bộ nội dung tệp `gui-mail.gs`, rồi bấm biểu tượng **Lưu**.
3. Ở thanh trên, chọn hàm **guiThu**, bấm **Chạy** (Run). Google hỏi quyền thì chọn tài khoản của anh và cho phép.
   Google có thể báo "Google chưa xác minh ứng dụng này" vì đây là đoạn mã riêng của anh: bấm **Nâng cao** (Advanced) rồi **Đi tới dự án**.
4. Mở Gmail, kiểm tra thư "Khách đăng ký: Mail thử từ website". Không thấy thì xem mục Thư rác.
5. Bấm **Triển khai** (Deploy) > **Tùy chọn triển khai mới** (New deployment), chọn loại **Ứng dụng web** (Web app):
   - Thực thi bằng tài khoản (Execute as): **Tôi** (Me)
   - Người có quyền truy cập (Who has access): **Bất kỳ ai** (Anyone), không chọn loại cần tài khoản Google
6. Bấm **Triển khai**, chép link **Ứng dụng web** kết thúc bằng `/exec`. Dán link vào `linkGui` trong `cau-hinh.js`, hoặc gửi cho Claude.

Lưu ý
- Mỗi ngày nhận tối đa 80 đăng ký, tránh bị gửi rác làm đầy hộp thư. Đổi ở dòng `TOI_DA_MOI_NGAY`.
- Khi sửa mã, vào Triển khai > Quản lý các bản triển khai > Sửa > Phiên bản mới. Link giữ nguyên.
- Muốn ngừng nhận: Quản lý các bản triển khai > Lưu trữ.
