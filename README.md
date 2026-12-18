<p align="center"><img src="dist/logo.svg" alt="" width="72"></p>

# MạchLab · CE124

**Tự học Các thiết bị và mạch điện tử trong 30 ngày.** Mỗi buổi học bắt đầu bằng một câu hỏi về mạch, tiếp theo là mô phỏng và bài tập có giải thích. Giao diện tiếng Việt, dùng được trên máy tính và điện thoại.

[Chạy ngay](#chạy-ngay) · [Cấu hình Firebase](#cấu-hình-firebase) · [Kiểm thử](#kiểm-thử) · [Mã nguồn](#mã-nguồn)

## Học gì trong MạchLab?

| Chương | Nội dung luyện tập | Bài học | Trắc nghiệm | Tự luận |
| --- | --- | ---: | ---: | ---: |
| Diode | Mối nối P–N, chỉnh lưu, PIV, lọc nguồn, ổn áp Zener | 8 | 100 | 10 |
| Transistor | Các dòng chân, vùng hoạt động, đường tải, công tắc | 6 | 100 | 10 |
| BJT | Phân cực, mạch tương đương, CE, CC và độ lợi | 8 | 100 | 10 |
| FET | Shockley, điểm Q, chọn nghiệm, JFET và MOSFET | 7 | 100 | 10 |
| OpAmp | Hồi tiếp, so sánh, cộng, tích phân, vi phân và dao động | 12 | 100 | 10 |
| Mạch lọc | Đáp ứng tần số, RC, Sallen–Key và thông dải đa hồi tiếp | 7 | 100 | 10 |
| **Tổng** | | **48** | **600** | **60** |

- **Phòng lab** cho phép thay đổi thông số, đo hiệu điện thế giữa hai nút và quan sát dòng quy ước. Trong ví dụ nguồn 12 V, hãy dự đoán điện thế sau diode rồi so sánh dòng ở hai nhánh tải.
- **Trắc nghiệm** gồm 50 câu lý thuyết và 50 câu vận dụng mỗi chương. Mỗi dạng tính toán có hai bộ dữ kiện. Đề tổng hợp có 12 câu trong 20 phút.
- **Tự luận** gồm 5 bài vận dụng và 5 bài vận dụng cao mỗi chương. Có thể vẽ tay, nhập lời giải và chọn luyện tự do hoặc bấm giờ. Đề tổng hợp chọn một bài mỗi chương trong 90 phút.
- **Chấm bài** dành 6 điểm cho ba kết quả số, chấp nhận sai số 1% và dấu phẩy thập phân. Người học tự đối chiếu 4 điểm lập luận sau khi nộp. Điểm phục vụ tự học.
- **Hỏi AI** phân loại câu hỏi và tìm phần giải thích trong tài liệu ngay trên trình duyệt. Với câu hỏi ngoài phạm vi, hãy tra lại bài học và tài liệu gốc.

## Chạy ngay

Cần Node.js 22 trở lên. Chế độ khách chạy trực tiếp bằng mã tĩnh và máy chủ đi kèm.

```sh
git clone https://github.com/Kuro-Nguyen/MachLab.git
cd MachLab
npm start
```

Mở [trang chủ](http://127.0.0.1:4173/), [phòng lab](http://127.0.0.1:4173/#lab), [trắc nghiệm](http://127.0.0.1:4173/#exam) hoặc [tự luận](http://127.0.0.1:4173/#written). Khách học và lưu tiến độ trên trình duyệt mà không cần Firebase.

## Cấu hình Firebase

### Thử tài khoản trên máy cá nhân

Dùng bản clone mới, có Java 21 trở lên và Node.js. Trình giả lập chỉ lắng nghe trên địa chỉ loopback. Dùng email và mật khẩu giả để thử.

```sh
npm ci
npm run build -- --demo
npm run emulators
```

Trong cửa sổ dòng lệnh thứ hai chạy `npm start`. Mở ảnh đại diện, chọn **Tạo tài khoản**, làm một bài, sau đó đăng xuất và đăng nhập lại. Hệ thống giả lập dùng dự án `demo-machlab`, cổng 9099 cho Auth và 8088 cho Firestore. Dữ liệu giả lập mặc định chỉ tồn tại trong phiên chạy.

### Kết nối một dự án thật

1. Đăng ký ứng dụng Web trong [Firebase Console](https://console.firebase.google.com/). Dùng một dự án học tập riêng. Đọc [hướng dẫn Web SDK](https://firebase.google.com/docs/web/setup) và [Email/Password](https://firebase.google.com/docs/auth/web/password-auth).
2. Sao chép `src/firebase-config.example.js` thành `src/firebase-config.js` và điền cấu hình **Web** của dự án. Nếu đã thử demo, thay cấu hình demo bằng cấu hình Web. Tuyệt đối tránh dùng khóa quản trị, mã đăng nhập hoặc tệp tài khoản dịch vụ trong ứng dụng trình duyệt.
3. Kiểm tra `firebase.json` và `firestore.rules` rồi chạy các lệnh bên dưới cho dự án học tập của bạn. Thay `YOUR_PROJECT_ID` bằng ID thực. Bộ lệnh triển khai cấu hình xác thực và quy tắc truy cập, có thể thay thế quy tắc hiện tại. Cơ sở dữ liệu mặc định mới sẽ dùng vùng Singapore `asia-southeast1`.

```sh
npm ci
npx firebase login
npx firebase deploy --only auth,firestore:rules --project YOUR_PROJECT_ID
npm run build
npm start
```

4. Khi đưa web lên máy chủ tĩnh, chỉ phục vụ thư mục `dist/` đã build qua HTTPS. Sau khi đổi cấu hình, chạy lại `npm run build`. Quản lý người dùng trong **Authentication → Users** và kiểm tra dữ liệu trong **Firestore Database → Data**.

### Dữ liệu được lưu thế nào?

| Vị trí | Chức năng |
| --- | --- |
| `localStorage` | Tiến độ khách, không tự động chuyển sang tài khoản khác |
| `sessionStorage` | Phiên tài khoản và bản tạm của thẻ hiện tại |
| `users/{uid}/studyData/study` | Bài học, ghi chú, sổ tay, trắc nghiệm và lịch sử |
| `users/{uid}/studyData/paper-N` | Từng bài tự luận, bản vẽ, hạn giờ và điểm tự đánh giá |

Khi đăng ký, người học có thể chủ động sao chép dữ liệu khách. Mỗi lần lưu chỉ gửi phần thay đổi. Trước khi đổi máy, chọn **Đồng bộ ngay** và chờ xác nhận. Nếu hai thiết bị sửa cùng bản lưu, web chặn ghi đè phiên bản cũ và cho phép tải bản trong thẻ về trước khi lấy bản trên mây. Các nét vẽ quá lớn có thể vượt hạn mức một tài liệu.

[Quy tắc Firestore](firestore.rules) kiểm tra UID theo đường dẫn, tên tài liệu, cấu trúc, kích thước, thời gian và số phiên bản. Nội dung bài làm nằm trong chuỗi JSON riêng của từng người. Điểm do trình duyệt tính, không dùng cho kỳ thi có giám sát. Trước khi mở cho nhiều người, rà soát [quy tắc truy cập](https://firebase.google.com/docs/firestore/security/rules-conditions), hạn mức, bảo vệ chống lạm dụng và quy trình xóa dữ liệu.

## Kiểm thử

```sh
npm test
npm run test:firebase
```

Lệnh đầu kiểm tra nội dung, đáp án, cách chọn đề, chấm điểm, khôi phục bài và tính nhất quán của mô phỏng. Lệnh sau cần `npm ci` và Java, tự khởi động Firebase Emulator. Hãy dừng phiên `npm run emulators` trước khi chạy để tránh trùng cổng. Các lần từ chối ghi có chủ đích trong kiểm thử quy tắc có thể tạo thông báo `PERMISSION_DENIED` trong nhật ký.

## Mã nguồn

| Đường dẫn | Trách nhiệm |
| --- | --- |
| `dist/index.html`, `dist/app.js` | Điều hướng theo hash, bài học và hồ sơ |
| `dist/course.js`, `dist/quiz*.js` | Nội dung học và ngân hàng trắc nghiệm |
| `dist/papers.js`, `dist/paper-bank.js`, `dist/written.js` | Đề tự luận, tiêu chí và bài làm. ID 12 dành riêng cho đề tổng hợp |
| `dist/diagrams.js`, `dist/circuits.js`, `dist/walk.js`, `dist/labs.js` | Sơ đồ SVG và mô phỏng |
| `dist/tutor.js` | Trợ giảng cục bộ |
| `dist/account.js`, `src/firebase-client.js` | Chế độ khách, xác thực, đọc và lưu tiến độ |
| `scripts/`, `test/` | Đóng gói SDK, máy chủ cục bộ và kiểm thử |

## Học liệu và ghi công

Các bài tự luyện được biên soạn theo slide CE124 của giảng viên Trịnh Lê Huy và *Electronic Devices*, Thomas L. Floyd, ấn bản 7. Mục **Nguồn học liệu** giải thích số buổi, trang và ký hiệu §. Các bài tập có thay đổi dữ kiện để luyện phương pháp. Thời lượng và thang điểm do MạchLab đề xuất.

Bản công khai dùng sơ đồ do ứng dụng dựng và thẻ công thức thay cho ảnh slide. PDF, ảnh bài giảng gốc, tệp cấu hình của chủ dự án và bản đóng gói chứa cấu hình riêng được loại khỏi Git. Xem [ghi công phông chữ và biểu tượng](dist/licenses.txt).
