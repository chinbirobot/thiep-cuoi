# Thiệp cưới online — hướng dẫn

## Trong thư mục có gì

| File | Dùng để |
|---|---|
| `index.html` | Trang xem thử và chọn 1 trong 3 mẫu |
| `mau-1-truyen-thong.html` | Mẫu đỏ vàng, có Song Hỷ, phong bì đỏ. Hợp gửi họ hàng, người lớn tuổi |
| `mau-2-hien-dai.html` | Mẫu tối giản kiểu Hàn Quốc, ảnh toàn màn hình. Hợp gửi bạn bè, đồng nghiệp |
| `mau-3-hoa-pastel.html` | Mẫu hoa lá xanh sage và tím, phong bì mở nắp |
| `gui-thiep.html` | Tạo link riêng cho từng khách (link mở ra có sẵn tên khách) |
| `config.js` | **Toàn bộ thông tin đám cưới, chỉ cần sửa file này** |
| `images/` | Ảnh cưới đã nén nhỏ để web tải nhanh |

Mẫu nào cũng có: mở thiệp kèm hiệu ứng, ghi tên khách, báo hỷ hai họ, lịch trình lễ vu quy / thành hôn, lịch tháng có đánh dấu ngày cưới, đếm ngược, nút thêm vào Google Calendar, album ảnh xem phóng to, hộp mừng cưới bằng mã QR ngân hàng, nút xác nhận tham dự, bản đồ Google Maps và nhạc nền.

## Bản nhà trai và bản nhà gái (cập nhật 10/12/2026)

Mỗi mẫu có 2 bản, đúng như thiệp giấy:

| Bản | Link | Thứ tự tên | Ngày tiệc | Có gì riêng |
|---|---|---|---|---|
| Nhà trai (100 thiệp) | `mau-1-truyen-thong.html` | Hoàng Quản & Thùy An | 11:00 CN 27/12/2026 | Lễ thành hôn + tiệc ở Gò Nọi |
| Nhà gái (200 thiệp) | `mau-1-truyen-thong.html?ben=gai` | Thùy An & Hoàng Quản | 09:30 T7 26/12/2026 | Lễ ăn hỏi + tiệc ở KĐT Danko |

Trong `gui-thiep.html` chọn **Bản thiệp: Nhà trai / Nhà gái** trước khi bấm Tạo link, link sẽ tự đúng bản.
Thông tin từng bên nằm trong `config.js`, mục `sides.trai` và `sides.gai`.
Mục *Mừng cưới* và nút *Xác nhận tham dự* đang tự ẩn vì chưa có số tài khoản / số điện thoại. Điền vào config là hiện.

Ảnh gốc đã chỉnh sửa nằm ở thư mục `Cưới Quan An/Ảnh đã chỉnh sửa/` (20 ảnh). Ảnh trong `images/` là bản nén nhỏ của chúng.

## Bước 1: Điền thông tin

Mở `config.js` bằng Notepad hoặc VS Code và sửa những chỗ có ghi `[SỬA]`:
- Tên cô dâu, tên bố mẹ hai bên, số điện thoại
- Ngày giờ cưới `date`, ngày âm lịch, các sự kiện kèm địa chỉ và link Google Maps
- Số tài khoản ngân hàng trong `gifts`. Mã QR sẽ được tạo tự động.
- Ảnh: muốn đổi ảnh thì chép ảnh vào `images/` rồi sửa tên file trong config

Muốn xem thử, mở `index.html` bằng Chrome là được.

## Bước 2: Đưa thiệp lên mạng (miễn phí)

**Cách dễ nhất là Netlify:**
1. Vào https://app.netlify.com/drop và đăng ký miễn phí (có thể đăng nhập bằng Google).
2. Kéo **cả thư mục** `Web thiệp cưới online` thả vào trang đó.
3. Netlify sẽ cấp một địa chỉ, ví dụ `https://abc123.netlify.app`. Vào *Site configuration → Change site name* để đổi thành tên dễ nhớ, ví dụ `quan-va-...netlify.app`.
4. Sau này sửa gì thì vào *Deploys*, kéo thả thư mục lại một lần nữa.

Cách khác cũng miễn phí: GitHub Pages hoặc Vercel.

## Bước 3: Gửi thiệp cho khách

1. Mở `https://<tên-web-của-bạn>.netlify.app/gui-thiep.html`.
2. Chọn mẫu, dán danh sách khách vào, mỗi người một dòng (ví dụ `Anh Nam & Chị Lan`), rồi bấm **Tạo link mời**.
3. Mỗi khách sẽ có một link riêng:
   - Trên điện thoại, bấm **Gửi** rồi chọn Zalo hoặc Messenger.
   - Trên máy tính, bấm **Chép lời mời** rồi dán vào Zalo.
   - Khách nào đã gửi rồi thì dòng đó bị làm mờ, nên không lo gửi trùng.
   - Có thể tải danh sách về dạng file Excel (CSV).

## Thiệp 1 file (ảnh nằm sẵn trong file)

Thư mục `thiep-1-file/` có 3 file thiệp. Ảnh, giao diện và thông tin đều đã được gói vào trong từng file, nên chỉ cần **một file .html** là mở được, không phải kèm thư mục `images`. File này gửi qua Zalo, email hay Google Drive đều được, cũng có thể đưa lên Netlify riêng một mình nó.

Lưu ý: file 1-file gửi trực tiếp luôn mở ra **bản nhà trai**. Muốn khách nhà gái thấy bản nhà gái thì gửi link web có `?ben=gai`.

Mỗi lần sửa `config.js` hoặc đổi ảnh thì phải tạo lại file:

```
python tao-file-don.py
```

Ghi chú: mỗi file nặng khoảng 2,5 MB. Nếu có thêm nhạc mp3 thì nhạc cũng bị gói vào nên file sẽ nặng hơn. Font chữ vẫn tải từ Google, vì vậy máy mở thiệp cần có mạng thì chữ mới đẹp đúng như thiết kế.

## Thêm (không bắt buộc)

- **Xác nhận tham dự và lời chúc:** vào Google Forms, tạo form có các câu Họ tên, Có tham dự không, Số người, Lời chúc. Bấm *Gửi → biểu tượng link*, chép link rồi dán vào `rsvpForm` trong config. Câu trả lời sẽ tự gom vào Google Sheets. Nếu để trống, nút này sẽ mở Zalo của chú rể.
- **Nhạc nền:** chép file mp3 vào thư mục `music/` rồi ghi `music: "music/ten-bai.mp3"` trong config.
- **Ảnh xem trước khi gửi link qua Zalo/Facebook:** sau khi có địa chỉ web, mở từng file mẫu, tìm dòng `og:image` và sửa `images/cover.jpg` thành link đầy đủ, ví dụ `https://abc123.netlify.app/images/cover.jpg`.

## Bản tiếng Pháp (17/12/2026)

`mau-1-francais.html` là mẫu 1 bằng tiếng Pháp để gửi bạn bên Pháp, luôn là bản nhà trai (CN 27/12/2026). Chữ tiếng Pháp nằm trong mục `fr` của `config.js`. Link mời có tên: `mau-1-francais.html?to=Romaric%20Tamou`.
