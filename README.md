# Java Online Judge — Lộ trình CSE201

Web luyện Java theo giáo trình CSE201 (Data Structures and Algorithms),
chạy trực tiếp trên trình duyệt, chấm bằng Wandbox / Judge0.

Mở `index.html` là làm bài được ngay, không cần cài đặt gì.

## Các giai đoạn

- **Giai đoạn 1 — Luyện cú pháp:** viết theo mẫu, điền chỗ trống, sửa lỗi —
  26 bài: cú pháp cơ bản, ArrayList (add/get/size/remove/indexOf/set),
  Stack, HashMap (đếm tần suất, tra cứu), Queue (offer/poll/peek, FIFO),
  class tự định nghĩa (SinhVien, SanPham, HinhVuong), LinkedList,
  PriorityQueue, TreeMap/TreeSet, String/StringBuilder, Arrays, Deque,
  HashSet. Kèm 12 bài lý thuyết DSA (Big-O, đệ quy, two pointers,
  sliding window + prefix sum, cây/BST, đồ thị BFS/DFS, quy hoạch động…).
  Dữ liệu bài bổ sung nằm ở `syntax-extra.js` và `dsa-extra.js`,
  được nạp vào `index.html` (mảng `PROBLEMS`).
- **Giai đoạn 3 — Giải đề thi:** 32 câu đề cuối kì CSE201 thật, chia theo
  năm học (2024–2025: Quý 1–4; 2025–2026: Quý 1–4), mỗi đề 4 câu / 100
  điểm / 120 phút, dữ liệu ở `exam-q2.js`, `exam-q4.js`, `exam-2024.js`,
  `exam-2025.js`. Mỗi câu có phần giải thích tiếng Việt đơn giản cho người
  học lại Java từ gốc (hiện ở khối “Giải thích cho người mới bắt đầu” dưới
  đề bài). Lưu ý: đề 2025–2026 Quý 2 và Quý 4 trùng với đề Quý 2/Quý 4 đã
  có nên không tạo lại.

Giao diện kiểu W3Schools: topbar trắng (logo xanh, link 3 giai đoạn, ô tìm
kiếm chung lọc cả 3 giai đoạn, tiến trình AC, nút đổi chế độ tối/sáng),
sidebar trái 260px kiểu mục lục (thẻ tiến trình từng giai đoạn + nút Học
tiếp ở trên, bài đang chọn nền xanh #04AA6D), khung bài + editor bên phải,
trang không cuộn. Nút “Bài trước / Bài tiếp theo” kiểu Previous/Next của
W3Schools; nút “Bài tiếp theo” chỉ hiện khi bài hiện tại đã AC hết
testcase. Tiến trình học (bài đã AC, code đã viết, bài đang làm) được lưu
vào localStorage nên tải lại trang không mất.
- **Giai đoạn 2 — Giải quyết vấn đề:** theo đúng thứ tự chương của giáo trình
  CSE201 (Chương 2 → Chương 9 + bài tổng hợp).
- **Giai đoạn 3 — Giải đề thi:** 2 đề cuối kì thật, năm học 2025–2026,
  mỗi đề 4 câu, 100 điểm, 120 phút:
  - Đề cuối kì Quý 2: Sliding Window / Two Pointers / Prefix Sum,
    Top K sản phẩm, sửa code khoảng cách nhỏ nhất, trạm thu phí.
  - Đề cuối kì Quý 4: Binary Search + Sliding Window đếm tổng nhỏ nhất,
    Top k sinh viên theo GPA, sửa code kiểm tra ngoặc,
    Top K đại diện bán hàng.
  - Phần Giữa kì đang để trống, chờ đề giữa kì rồi thêm vào.

Dữ liệu 8 câu đề thi nằm ở `exam-q2.js` và `exam-q4.js`, được nạp vào
`index.html` (mảng `PROBLEMS`). Lời giải tham khảo và ghi chú về các
ví dụ đã tính lại nằm trong thư mục làm việc của tác giả, không commit
kèm repo này.

## 2026-12-04 — Bố cục bài học kiểu W3Schools (danh sách + chi tiết từng bài)

- **Danh sách bài học (sidebar):** giống mục lục W3Schools — mỗi bài chỉ là
  1 dòng link (✓ đã AC / ○ chưa làm + tên bài), không còn ô tìm kiếm riêng
  từng giai đoạn, không còn chip lọc độ khó/trạng thái, không còn badge
  loại bài/độ khó trên từng dòng. Tìm kiếm chung vẫn ở thanh topbar.
  Bỏ luôn 3 thẻ tổng kết giai đoạn ở đầu sidebar (tiến độ từng giai đoạn
  vẫn hiện ở tiêu đề mục + số liệu trên topbar).
- **Chi tiết từng bài học:** giống trang bài viết W3Schools — 1 cột duy
  nhất: đề bài ở trên (tiêu đề lớn 34px, chữ 16px, hộp ví dụ nền xám
  #f1f1f1), trình soạn code ở dưới như mục "Try it Yourself", cuộn trong
  cột chính. Nút "❮ Bài trước / Bài tiếp theo ❯" có ở cả đầu và cuối đề
  bài (nút "Bài tiếp theo" vẫn chỉ hiện sau khi AC hết testcase).

- **Sidebar không còn dropdown (2026-12-04):** mọi nhóm chương (Giai đoạn 2)
  và nhóm đề thi (Giai đoạn 3) giờ là tiêu đề chữ đậm, các bài liệt kê
  phẳng bên dưới, bấm tên bài là màn hình chính hiện đề ngay. 25 bài lý
  thuyết (13 bài viết sẵn + 12 bài DSA) cũng thành link trong sidebar —
  bấm vào thì nội dung bài hiện ở màn hình chính (có nút Bài trước /
  Bài tiếp theo để lật bài lý thuyết), khung editor ẩn đi vì bài lý
  thuyết không cần chạy code; bấm sang bài tập thì editor hiện lại.

- **Thiết kế lại giao diện cho hợp lý (2026-12-04):** sidebar chỉ hiện 1
  giai đoạn một lúc qua 3 tab dính trên đầu (① Cú pháp / ② Vấn đề /
  ③ Đề thi, kèm số bài đã AC từng giai đoạn) thay vì danh sách dài
  101 mục; bấm bài ở giai đoạn nào thì tab tự chuyển sang giai đoạn đó,
  tìm kiếm thấy kết quả ở giai đoạn khác cũng tự chuyển tab. Màn hình
  chính trở lại dạng 2 cột: đề bài bên trái, editor bên phải luôn nhìn
  thấy khi code (không phải cuộn qua hết đề mới tới chỗ code); xem bài
  lý thuyết thì đề bài chiếm trọn chiều rộng, editor ẩn đi. Link giai
  đoạn thừa ở thanh trên cùng đã bỏ.

- **Theo đúng file mẫu W3Schools anh gửi (2026-12-04):** topbar 60px
  (logo ô vuông xanh + tab Giai đoạn 1/2/3 gạch chân, ô tìm kiếm bo tròn
  có nút xóa ✕, viên thống kê "0/76 Bài đã AC | 0 lượt chấm", nút Thu
  hẹp sidebar, đổi theme); sidebar 290px nền xám #E7E9EB với thẻ
  "Học tiếp", thẻ tóm tắt giai đoạn (huy hiệu, số bài AC, thanh tiến
  trình, mô tả bấm để mở) và tiêu đề "Danh sách bài học" + số bài;
  nội dung chính là bài viết căn giữa rộng tối đa 920px với hàng badge
  (loại bài / chương / độ khó / trạng thái AC), thẻ Ví dụ nền xám có
  viền xanh lá bên trái và nút "▶ Chạy thử code »". Trình soạn code
  chuyển vào modal "Try it Yourself" (mở bằng nút Chạy thử code, đóng
  bằng ✕ / bấm nền / Esc), mọi tính năng IDE (gợi ý, hoàn tác, tô màu,
  chấm bài 3 máy) giữ nguyên trong modal. Trên mobile tab giai đoạn
  hiện thành thanh riêng dưới topbar.

- **Đề bài hiện trong modal Chạy thử (2026-12-04):** modal "Try it
  Yourself" giờ chia 2 cột — đề bài bên trái (tiêu đề, mô tả, ví dụ,
  bảng testcase, gợi ý) và editor bên phải — để vừa đọc đề vừa code
  mà không phải đóng modal. Đổi bài trong lúc modal đang mở thì cột đề
  bài và tiêu đề modal tự cập nhật theo.

- **Sửa Esc trong modal (2026-12-05):** nhấn Esc khi bảng gợi ý code
  đang mở chỉ tắt bảng gợi ý (không thoát modal nữa); nhấn Esc lần
  nữa mới đóng modal. Lỗi do phím Esc lan từ ô code lên bộ lắng nghe
  của modal. Sửa tương tự cho ô Tìm kiếm trong editor.
