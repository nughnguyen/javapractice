// ============================================================================
// CSE201 - DE CUOI KI, QUY 4, NAM HOC 2025-2026
// Nguon: QuestionPaper_Final_CSE201.pdf (file anh gui, 4 cau, 100 diem,
// thoi gian 120 phut). File nay viet theo dung dinh dang PROBLEMS[] cua
// javapractice/index.html - chi can chen 4 object nay vao mang PROBLEMS
// (them chapter "DE_Q4" vao CHAPTERS) la chay duoc tren web.
// Luu y: vi du trong file PDF goc bi lech dong khi trich xuat, cac vi du
// duoi day da duoc tinh lai bang tay va kiem tra so hoc. Rieng vi du 2
// cua Cau 4 trong PDF co so khong khop cong thuc (805 + 3*80 = 1045,
// khong phai 1040) nen o day dung vi du moi: phone 800 1 -> 1040.
//   Q1: Binary Search findPositionX / Sliding Window countMinSumSubarray
//   Q2: Top k sinh vien theo GPA (chi tinh mon >= 50, lay ca nhom hoa)
//   Q3: Debugging - kiem tra ngoac bang Stack
//   Q4: Top K dai dien ban hang (PriorityQueue theo gia / so luong)
// ============================================================================
var EXAM_Q4 = [
{
 id:"DEQ4_Q1", phase:3, chapter:"DE_Q4", kind:"Đề thi cuối kì", title:"Đề Q4 · Câu 1 · Binary Search + Sliding Window đếm tổng nhỏ nhất (30đ)", diff:"Khó", tags:["binary search","sliding window","lower bound","long"],
 desc:`<p><strong>Đề cuối kì Quý 4, Câu 1 (30 điểm).</strong> Cho mảng nguyên <code>A</code> và nhiều truy vấn. Hoàn thành 2 hàm theo đúng thuật toán yêu cầu (dùng thuật toán khác hoặc thư viện có sẵn — trừ <code>Arrays.sort</code> — sẽ bị 0 điểm):</p><ul><li><strong>findPositionX:</strong> dùng <strong>Binary Search</strong> tìm chỉ số của <code>X</code> trong mảng <strong>sau khi đã sắp xếp</strong>. Không có thì trả <code>-1</code>. Nếu <code>X</code> xuất hiện nhiều lần, trả <strong>chỉ số đầu tiên</strong>.</li><li><strong>countMinSumSubarray:</strong> dùng <strong>Sliding Window</strong> đếm số đoạn con liên tục có độ dài <code>K</code> mà tổng của đoạn đó là <strong>nhỏ nhất</strong> (đoạn con xét trên mảng gốc, chưa sắp xếp).</li></ul><p>Tổng đoạn con có thể tràn <code>int</code> — dùng <code>long</code> để tính tổng.</p><h3>Input</h3><ul><li>Dòng 1: <code>N Q</code> — độ dài mảng, số truy vấn.</li><li>Dòng 2: <code>N</code> số nguyên <code>A[i]</code>.</li><li><code>Q</code> dòng tiếp, mỗi dòng: <code>findPositionX X</code> hoặc <code>countMinSumSubarray K</code>.</li></ul><h3>Output</h3><ul><li><code>Q</code> dòng, mỗi dòng là đáp án của 1 truy vấn theo đúng thứ tự.</li></ul>`,
 hint:"findPositionX: sort một bản sao của mảng bằng Arrays.sort, rồi binary search tìm vị trí đầu tiên >= X (lower bound): duy trì khoảng [lo, hi), nếu a[mid] >= X thì hi = mid, ngược lại lo = mid+1; cuối cùng kiểm tra a[lo] == X thì in lo, không thì -1. countMinSumSubarray: tính tổng cửa sổ đầu tiên (long), trượt dần, ghi lại tổng nhỏ nhất và đếm số cửa sổ đạt tổng đó — đếm trong cùng 1 lượt trượt: gặp tổng nhỏ hơn thì đặt lại đếm = 1, gặp tổng bằng thì đếm++. Hai hàm dùng 2 bản mảng khác nhau: tìm kiếm dùng mảng đã sort, đếm đoạn con dùng mảng gốc.",
 sampleIn:"5 4\n0 4 0 5 4\nfindPositionX 4\ncountMinSumSubarray 2\ncountMinSumSubarray 3\nfindPositionX 1",
 sampleOut:"2\n2\n1\n-1",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int q = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        // TODO 1: sort BAN SAO cua a de dung cho findPositionX
        // TODO 2: doc tung truy van (ten bang sc.next())
        //   findPositionX X: binary search lower bound tren mang da sort
        //   countMinSumSubarray K: sliding window tren mang GOC, dem so cua so
        //   co tong nho nhat
    }
}`,
 tests:[
  {input:"5 4\n0 4 0 5 4\nfindPositionX 4\ncountMinSumSubarray 2\ncountMinSumSubarray 3\nfindPositionX 1", expected:"2\n2\n1\n-1", hidden:false},
  {input:"1 3\n-7\nfindPositionX -7\ncountMinSumSubarray 1\nfindPositionX 7", expected:"0\n1\n-1", hidden:false},
  {input:"6 4\n5 5 5 5 5 5\nfindPositionX 5\nfindPositionX 4\ncountMinSumSubarray 6\ncountMinSumSubarray 1", expected:"0\n-1\n1\n6", hidden:false},
  {input:"7 3\n3 -1 4 -1 5 -9 2\nfindPositionX -1\ncountMinSumSubarray 3\ncountMinSumSubarray 7", expected:"1\n1\n1", hidden:false},
  {input:"8 4\n10 -5 10 -5 10 -5 10 -5\nfindPositionX 10\ncountMinSumSubarray 2\ncountMinSumSubarray 4\nfindPositionX -5", expected:"4\n7\n5\n0", hidden:false},
  {input:"3 2\n1000000000 1000000000 -1000000000\nfindPositionX 1000000000\ncountMinSumSubarray 2", expected:"1\n1", hidden:true},
  {input:"4 3\n-2 -2 -1 -1\nfindPositionX -1\ncountMinSumSubarray 2\ncountMinSumSubarray 3", expected:"2\n1\n1", hidden:true},
  {input:"10 3\n9 1 8 2 7 3 6 4 5 0\nfindPositionX 0\ncountMinSumSubarray 5\nfindPositionX 9", expected:"0\n1\n9", hidden:true},
  {input:"5 2\n0 0 0 0 0\ncountMinSumSubarray 3\nfindPositionX 0", expected:"4\n0", hidden:true},
  {input:"6 5\n-3 1 -3 1 -3 1\nfindPositionX 1\ncountMinSumSubarray 2\ncountMinSumSubarray 3\ncountMinSumSubarray 1\nfindPositionX -3", expected:"3\n5\n2\n3\n0", hidden:true}
 ]
},
{
 id:"DEQ4_Q2", phase:3, chapter:"DE_Q4", kind:"Đề thi cuối kì", title:"Đề Q4 · Câu 2 · Top k sinh viên theo GPA (30đ)", diff:"Trung bình", tags:["sort","GPA","làm tròn","tie","stable sort"],
 desc:`<p><strong>Đề cuối kì Quý 4, Câu 2 (30 điểm).</strong> Mỗi sinh viên có: mã số (số nguyên 10 chữ số), tên (chữ thường, không dấu cách, tối đa 20 ký tự), số môn học, điểm từng môn (0–100). <strong>GPA chỉ tính các môn có điểm ≥ 50</strong>, mỗi môn 4 tín chỉ. GPA là trung bình cộng điểm các môn đạt (không phải trung bình có trọng số khác, vì mọi môn đều 4 tín chỉ). In ra tối đa <code>k</code> sinh viên có GPA cao nhất.</p><h3>Input</h3><ul><li>Dòng 1: <code>n k</code>.</li><li><code>n</code> dòng tiếp, mỗi dòng: <code>mã_số tên số_môn điểm_1 ... điểm_số_môn</code>.</li></ul><h3>Output</h3><ul><li>Mỗi sinh viên 1 dòng: <code>mã_số tên GPA_làm_tròn số_tín_chỉ</code>. GPA làm tròn tới số nguyên gần nhất (0.5 làm tròn lên).</li><li>Xếp theo GPA <strong>gốc (chưa làm tròn)</strong> giảm dần. Hòa GPA thì giữ đúng thứ tự nhập vào.</li><li>Nếu GPA của sinh viên cuối cùng được chọn còn có sinh viên khác cùng GPA đó thì <strong>lấy tất cả</strong> các sinh viên cùng GPA đó (không lấy thì không lấy ai trong nhóm).</li><li>Sinh viên không có môn nào ≥ 50 thì GPA = 0, tín chỉ = 0.</li></ul>`,
 hint:"Với mỗi sinh viên, cộng điểm các môn >= 50 (sum) và đếm số môn đạt (cnt); tín chỉ = cnt * 4; GPA gốc = sum / cnt (dạng phân số, đừng so bằng double). So sánh 2 GPA bằng nhân chéo: sum1*cnt2 so với sum2*cnt1 (dùng long). Sort ổn định (Collections.sort trong Java là ổn định) theo GPA giảm dần, giữ nguyên thứ tự nhập khi hòa. Làm tròn: (2*sum + cnt) / (2*cnt) theo phép chia nguyên, hoặc floor(sum/cnt + 0.5). Ngưỡng ở vị trí K là GPA gốc của sinh viên thứ K, in tất cả sinh viên có GPA gốc đúng bằng ngưỡng đó.",
 sampleIn:"5 3\n1131200001 an 4 100 100 100 100\n1131200002 binh 4 90 90 95 90\n1131200003 cuong 4 70 80 80 80\n1131200004 dung 4 80 75 75 80\n1131200006 lan 4 70 65 70 70",
 sampleOut:"1131200001 an 100 16\n1131200002 binh 91 16\n1131200003 cuong 78 16\n1131200004 dung 78 16",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        // TODO 1: doc tung sinh vien, chi cong cac mon >= 50 (sum, cnt)
        // TODO 2: sort ON DINH theo GPA goc giam dan (so bang nhan cheo sum*cnt)
        // TODO 3: GPA lam tron = (2*sum + cnt) / (2*cnt); tin chi = cnt * 4
        // TODO 4: nguong = GPA goc cua sinh vien thu K, in tat ca co GPA == nguong
    }
}`,
 tests:[
  {input:"5 3\n1131200001 an 4 100 100 100 100\n1131200002 binh 4 90 90 95 90\n1131200003 cuong 4 70 80 80 80\n1131200004 dung 4 80 75 75 80\n1131200006 lan 4 70 65 70 70", expected:"1131200001 an 100 16\n1131200002 binh 91 16\n1131200003 cuong 78 16\n1131200004 dung 78 16", hidden:false},
  {input:"3 2\n1 a 3 40 60 80\n2 b 2 49 51\n3 c 1 100", expected:"1 a 70 8\n2 b 51 4", hidden:false},
  {input:"2 1\n1 a 2 10 20\n2 b 1 49", expected:"1 a 0 0\n2 b 0 0", hidden:false},
  {input:"3 3\n1 a 5 77 78 78 77 78\n2 b 5 78 78 78 78 77\n3 c 1 50", expected:"2 b 78 20\n1 a 78 20\n3 c 50 4", hidden:false},
  {input:"2 2\n2 b 1 60\n1 a 1 60", expected:"2 b 60 4\n1 a 60 4", hidden:false},
  {input:"3 1\n1 a 1 90\n2 b 0\n3 c 1 80", expected:"1 a 90 4", hidden:true},
  {input:"2 1\n1 a 5 80 80 80 80 82\n2 b 1 79", expected:"1 a 80 20", hidden:true},
  {input:"4 2\n1 a 1 90\n2 b 1 80\n3 c 1 80\n4 d 1 80", expected:"1 a 90 4\n2 b 80 4\n3 c 80 4\n4 d 80 4", hidden:true},
  {input:"2 2\n1 a 2 50 49\n2 b 2 49 50", expected:"1 a 50 4\n2 b 50 4", hidden:true},
  {input:"3 2\n1 a 4 80 80 80 80\n2 b 1 80\n3 c 2 70 70", expected:"1 a 80 16\n2 b 80 4", hidden:true}
 ]
},
{
 id:"DEQ4_Q3", phase:3, chapter:"DE_Q4", kind:"Đề thi cuối kì · Debugging", title:"Đề Q4 · Câu 3 · Sửa code: kiểm tra ngoặc cân bằng (20đ)", diff:"Trung bình", tags:["debugging","Stack","bracket matching"],
 desc:`<p><strong>Đề cuối kì Quý 4, Câu 3 (20 điểm) — bài sửa lỗi.</strong> Cho các chuỗi chỉ gồm ngoặc <code>()[]{}</code>, kiểm tra mỗi chuỗi có cân bằng không: mọi ngoặc mở đều có ngoặc đóng đúng loại, đúng thứ tự lồng nhau.</p><p>Code mẫu trong editor là code gốc của đề (đã đổi tên class thành <code>Main</code> cho máy chấm), chứa nhiều lỗi: sai kiểu dữ liệu của stack, sai cách tách chuỗi thành ký tự, sai phép logic trong <code>isOpen</code>, sai cặp ngoặc trong <code>isClose</code>, và sai logic pop / kiểm tra rỗng / giá trị trả về trong <code>isValid</code>. Hãy sửa tối thiểu để code chạy đúng, <strong>đừng viết lại toàn bộ</strong> — thi thật viết lại hết sẽ bị 0 điểm câu này.</p><h3>Input</h3><ul><li>Dòng 1: số test <code>T</code>.</li><li><code>T</code> dòng tiếp, mỗi dòng 1 chuỗi ngoặc (không có dấu cách).</li></ul><h3>Output</h3><ul><li><code>T</code> dòng, mỗi dòng <code>true</code> hoặc <code>false</code> (chữ thường, đúng như code mẫu in ra).</li></ul>`,
 hint:"Các lỗi cần sửa: (1) List không có push/pop — dùng Stack<Character> (hoặc Deque). (2) s.split(\" \") trả về String[], không phải Character[] — duyệt bằng s.toCharArray() hoặc s.charAt(i). (3) isOpen dùng && thì 1 ký tự không bao giờ bằng cả 3 ngoặc cùng lúc — phải dùng ||. (4) isClose sai cặp: '[' phải đi với ']', '(' phải đi với ')'. (5) Trong isValid: gặp ngoặc đóng mà stack rỗng thì sai ngay; pop 1 lần để lấy ngoặc mở trên đỉnh rồi so cặp — đừng pop 2 lần; không khớp thì trả false (không phải true); duyệt hết chuỗi thì trả về stack.isEmpty().",
 sampleIn:"6\n{[()]}\n{[}]\n()[){}\n()[]{}\n((()))\n([)]",
 sampleOut:"true\nfalse\nfalse\ntrue\ntrue\nfalse",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        StringBuilder sb = new StringBuilder();
        int testcases = sc.nextInt();
        for (int t = 0; t < testcases; t++) {
            String s = sc.next();
            boolean isValid = isValid(s);
            if (isValid) {
                sb.append("true").append("\\n");
            } else {
                sb.append("false").append("\\n");
            }
        }
        System.out.print(sb.toString());
    }

    static boolean isValid(String s) {
        List<String> openStack = new ArrayList<>();   // LOI: List khong co push/pop
        Character[] brackets = s.split(" ");          // LOI: split tra ve String[]
        for (int i = 0; i < brackets.length; i++) {
            String current = brackets[i];
            if (isOpen(current)) {                     // LOI: kieu khong khop
                openStack.push(current);               // LOI: List khong co push
            } else {
                String lastOpen = openStack.pop();     // LOI: pop khi rong se loi
                if (!openStack.isEmpty() && isClose(lastOpen, current)) {
                    openStack.pop();                   // LOI: pop lan 2 la sai
                } else {
                    return true;                       // LOI: khong khop phai tra false
                }
            }
        }
        return true;                                   // LOI: phai tra ve stack rong hay khong
    }

    static boolean isOpen(Character s) {
        return s.equals("{") && s.equals("[") && s.equals("(");  // LOI: && phai la ||
    }

    static boolean isClose(String l, String r) {
        if (l.equals("{") && r.equals("}")) return true;
        if (l.equals("[") && r.equals(")")) return true;  // LOI: '[' phai di voi ']'
        if (l.equals("(") && r.equals("]")) return true;  // LOI: '(' phai di voi ')'
        return false;
    }
}`,
 tests:[
  {input:"6\n{[()]}\n{[}]\n()[){}\n()[]{}\n((()))\n([)]", expected:"true\nfalse\nfalse\ntrue\ntrue\nfalse", hidden:false},
  {input:"4\n(\n)\n{}\n[]", expected:"false\nfalse\ntrue\ntrue", hidden:false},
  {input:"5\n((((((((((\n))))))))))\n{[()()]}\n{[(])}\n()()()()()", expected:"false\nfalse\ntrue\nfalse\ntrue", hidden:false},
  {input:"3\n{[{}]}\n{[]}\n{[}", expected:"true\ntrue\nfalse", hidden:false},
  {input:"1\n()()()()()()()()()()", expected:"true", hidden:true},
  {input:"4\n({[}])\n({[]})\n([{}])\n([}{])", expected:"false\ntrue\ntrue\nfalse", hidden:true},
  {input:"2\n{{{{{}}}}}\n{{{{{}}}}}}", expected:"true\nfalse", hidden:true},
  {input:"6\n(\n)\n[\n]\n{\n}", expected:"false\nfalse\nfalse\nfalse\nfalse\nfalse", hidden:true},
  {input:"4\n()[]{}()[]{}\n([{}])([{}])\n((([[[{{{}}}]]])))\n((([[[{{{}}}]]]))", expected:"true\ntrue\ntrue\nfalse", hidden:true},
  {input:"5\n({[]})\n({[}])\n({[]})({[]})\n({[]})({[}])\n(({{[[()]]}}))", expected:"true\nfalse\ntrue\nfalse\ntrue", hidden:true}
 ]
},
{
 id:"DEQ4_Q4", phase:3, chapter:"DE_Q4", kind:"Đề thi cuối kì", title:"Đề Q4 · Câu 4 · Top K đại diện bán hàng (20đ)", diff:"Khó", tags:["PriorityQueue","top-K","tie","thiết kế cấu trúc"],
 desc:`<p><strong>Đề cuối kì Quý 4, Câu 4 (20 điểm).</strong> Công ty có <code>N</code> đại diện bán hàng (ID 0..N−1). Mỗi đại diện ghi nhiều giao dịch, mỗi giao dịch gồm tên sản phẩm, đơn giá, số lượng. Giao dịch được xử lý theo độ ưu tiên: <strong>giá cao trước; giá bằng nhau thì số lượng nhỏ trước</strong>. Tổng bán hàng = tổng <code>giá × số lượng</code> các giao dịch. Mỗi giao dịch được điểm thưởng = <code>giá trị / 10</code>, làm tròn xuống (<strong>tính riêng từng giao dịch</strong>, không phải làm tròn trên tổng). Điểm hiệu suất = <code>Tổng bán hàng + 3 × Tổng điểm thưởng</code>.</p><p>Hệ thống hỗ trợ: thêm giao dịch, xóa giao dịch có độ ưu tiên cao nhất của 1 đại diện, và tìm top <code>K</code> đại diện.</p><h3>Input</h3><ul><li>Dòng 1: <code>N K Q</code>.</li><li><code>Q</code> dòng tiếp, mỗi dòng 1 trong 2 dạng: <code>+ id tên_sản_phẩm giá số_lượng</code> (thêm giao dịch) hoặc <code>- id</code> (xóa giao dịch ưu tiên cao nhất của đại diện đó; nếu không có giao dịch nào thì không làm gì).</li></ul><h3>Output</h3><ul><li>Mỗi đại diện trong top 1 dòng: <code>ID điểm_hiệu_suất tổng_bán_hàng tổng_điểm_thưởng</code>.</li><li>Xếp theo điểm hiệu suất giảm dần; hòa thì tổng bán hàng cao hơn trước; vẫn hòa thì ID nhỏ trước.</li><li>Nếu nhiều đại diện có cùng điểm hiệu suất với đại diện ở vị trí thứ <code>K</code>, in <strong>tất cả</strong> các đại diện đó.</li></ul>`,
 hint:"Mỗi đại diện giữ 1 PriorityQueue giao dịch với Comparator: giá giảm dần, giá bằng nhau thì số lượng tăng dần. Khi thêm giao dịch thì cộng tổng bán hàng và điểm thưởng (giá*số lượng/10, chia nguyên từng giao dịch). Khi xóa thì poll() giao dịch đầu khỏi queue rồi trừ đúng tổng và điểm thưởng của giao dịch đó ra khỏi tổng. Cuối cùng cho tất cả N đại diện vào 1 list, sort theo điểm hiệu suất giảm dần, tổng bán hàng giảm dần, ID tăng dần; ngưỡng là điểm của đại diện thứ K, in tất cả đại diện có điểm >= ngưỡng. Dùng long cho mọi tổng (giá*số lượng có thể tới 10^18).",
 sampleIn:"3 2 3\n+ 1 laptop 1000 2\n+ 0 laptop 1000 2\n+ 2 laptop 1000 2",
 sampleOut:"0 2600 2000 200\n1 2600 2000 200\n2 2600 2000 200",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int q = sc.nextInt();
        // TODO 1: moi dai dien 1 PriorityQueue: gia giam dan, gia bang nhau
        //   thi so luong tang dan; kem theo tong ban hang + tong diem thuong (long)
        // TODO 2: '+' doc id, ten (sc.next()), gia, so luong -> offer vao queue,
        //   cong tong; '-' doc id -> poll() giao dich dau, tru tong cua no ra
        // TODO 3: sort tat ca dai dien: diem giam dan, tong giam dan, ID tang dan;
        //   nguong = diem cua dai dien thu K, in tat ca co diem >= nguong
    }
}`,
 tests:[
  {input:"3 2 3\n+ 1 laptop 1000 2\n+ 0 laptop 1000 2\n+ 2 laptop 1000 2", expected:"0 2600 2000 200\n1 2600 2000 200\n2 2600 2000 200", hidden:false},
  {input:"2 1 3\n+ 0 laptop 1000 2\n+ 1 phone 800 1\n- 0", expected:"1 1040 800 80", hidden:false},
  {input:"2 1 4\n+ 0 a 100 5\n+ 0 b 200 1\n+ 0 c 200 3\n- 0", expected:"0 1430 1100 110", hidden:false},
  {input:"3 2 5\n+ 0 x 10 10\n+ 1 y 20 10\n+ 2 z 30 10\n- 1\n- 1", expected:"2 390 300 30\n0 130 100 10", hidden:false},
  {input:"2 1 3\n+ 0 item 100 1\n+ 1 item 99 1\n+ 1 item 4 1", expected:"1 130 103 9\n0 130 100 10", hidden:false},
  {input:"3 3 1\n+ 2 pen 50 2", expected:"2 130 100 10\n0 0 0 0\n1 0 0 0", hidden:true},
  {input:"2 2 4\n+ 0 a 15 1\n+ 0 b 15 1\n+ 1 c 30 1\n+ 1 d 1 1", expected:"1 40 31 3\n0 36 30 2", hidden:true},
  {input:"1 1 5\n+ 0 a 10 1\n+ 0 b 30 1\n+ 0 c 20 1\n- 0\n- 0", expected:"0 13 10 1", hidden:true},
  {input:"3 2 6\n+ 0 laptop 1000 2\n+ 0 mouse 50 10\n+ 1 laptop 1000 2\n+ 1 mouse 50 10\n+ 2 laptop 500 4\n- 2", expected:"0 3250 2500 250\n1 3250 2500 250", hidden:true},
  {input:"2 1 2\n+ 0 big 1000000 1000\n+ 1 big 999999 1000", expected:"0 1300000000 1000000000 100000000", hidden:true}
 ]
}
];
