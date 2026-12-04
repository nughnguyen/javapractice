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

Giao diện có bảng điều khiển 3 giai đoạn với thanh tiến trình, nút
“Học tiếp”, tìm kiếm và lọc bài theo độ khó/trạng thái. Tiến trình học
(bài đã AC, code đã viết, bài đang làm) được lưu vào localStorage nên
tải lại trang không mất.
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
