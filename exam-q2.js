// ============================================================================
// CSE201 - DE CUOI KI, QUY 2, NAM HOC 2025-2026
// Nguon: QuestionPaper_Final_CSE201.docx.pdf (file anh gui, 4 cau, 100 diem,
// thoi gian 120 phut). File nay viet theo dung dinh dang PROBLEMS[] cua
// javapractice/index.html - chi can chen 4 object nay vao mang PROBLEMS
// (them chapter "DE_Q2" vao CHAPTERS) la chay duoc tren web, dung may cham
// Wandbox / Judge0 nhu cac bai cu.
// Luu y: vi du trong file PDF goc bi lech dong khi trich xuat, cac vi du
// duoi day da duoc tinh lai bang tay va kiem tra so hoc.
//   Q1: SlidingWindow / TwoPointer / PrefixSum
//   Q2: Top K san pham co loi nhuan cao nhat (gom theo ID, lay ca nhom hoa
//       o vi tri cat)
//   Q3: Debugging - toi da hoa khoang cach nho nhat (binary search on answer)
//   Q4: Tram thu phi - tong tien toi thieu (tim kiem toan bo trang thai ve;
//       N trong test nho. Greedy "co ve la dung ngay" SAI - xem test 5.)
// ============================================================================
var EXAM_Q2 = [
{
 id:"DEQ2_Q1", phase:3, chapter:"DE_Q2", kind:"Đề thi cuối kì", title:"Đề Q2 · Câu 1 · Sliding Window / Two Pointers / Prefix Sum (30đ)", diff:"Khó", tags:["sliding window","two pointers","prefix sum","long"],
 desc:`<p><strong>Đề cuối kì Quý 2, Câu 1 (30 điểm).</strong> Cho mảng nguyên <code>A</code>. Hoàn thành 3 hàm theo đúng thuật toán yêu cầu (dùng thuật toán khác sẽ bị 0 điểm):</p><ul><li><strong>SlidingWindow K:</strong> tổng lớn nhất của một đoạn con liên tục có độ dài <code>K</code>.</li><li><strong>TwoPointer S:</strong> tìm 2 phần tử (ở 2 vị trí khác nhau) có tổng bằng <code>S</code>, in theo thứ tự tăng dần. Không có thì in <code>-1 -1</code>. Nếu có nhiều cặp, chọn cặp có <strong>hiệu nhỏ nhất</strong>; nếu vẫn hòa, chọn cặp có phần tử đầu nhỏ nhất.</li><li><strong>PrefixSum L R:</strong> tổng các phần tử từ chỉ số <code>L</code> đến <code>R</code> (tính cả 2 đầu, đánh số từ 0).</li></ul><p>Giá trị có thể tới 10<sup>9</sup>, tổng có thể tràn <code>int</code> — phải dùng <code>long</code>.</p><h3>Input</h3><ul><li>Dòng 1: <code>N F</code> — độ dài mảng, số hàm/truy vấn.</li><li>Dòng 2: <code>N</code> số nguyên <code>A[i]</code>.</li><li><code>F</code> dòng tiếp: <code>SlidingWindow K</code> hoặc <code>TwoPointer S</code> hoặc <code>PrefixSum L R</code>.</li></ul><h3>Output</h3><ul><li>Mỗi truy vấn in 1 dòng, đúng thứ tự trong input.</li></ul>`,
 hint:"SlidingWindow: tính tổng cửa sổ đầu tiên rồi trượt đi 1: trừ A[i-K], cộng A[i]. TwoPointer: sort một bản sao của mảng rồi đặt 2 con trỏ ở 2 đầu, thu hẹp theo tổng so với S; khi gặp tổng bằng S thì ghi nhận cặp rồi thu hẹp tiếp để tìm cặp có hiệu nhỏ hơn (đừng dừng ở cặp đầu tiên). PrefixSum: dựng mảng prefix[0]=0, prefix[i+1]=prefix[i]+A[i], tổng [L,R] = prefix[R+1]-prefix[L]. Tất cả các tổng dùng long.",
 sampleIn:"7 3\n-1 2 4 -1 6 -10 1\nSlidingWindow 4\nTwoPointer 10\nPrefixSum 2 4",
 sampleOut:"11\n4 6\n9",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int f = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        // TODO 1: dung mang prefix (long) cho PrefixSum
        // TODO 2: doc tung truy van (ten ham bang sc.next())
        //   SlidingWindow K: sliding window, in tong lon nhat
        //   TwoPointer S: sort BAN SAO cua a, 2 con tro, in cap hieu nho nhat
        //   PrefixSum L R: in prefix[R+1] - prefix[L]
    }
}`,
 tests:[
  {input:"7 3\n-1 2 4 -1 6 -10 1\nSlidingWindow 4\nTwoPointer 10\nPrefixSum 2 4", expected:"11\n4 6\n9", hidden:false},
  {input:"1 3\n5\nSlidingWindow 1\nTwoPointer 10\nPrefixSum 0 0", expected:"5\n-1 -1\n5", hidden:false},
  {input:"5 3\n1 2 3 4 5\nSlidingWindow 5\nTwoPointer 9\nPrefixSum 0 4", expected:"15\n4 5\n15", hidden:false},
  {input:"6 3\n-5 -2 0 3 7 10\nSlidingWindow 2\nTwoPointer 5\nPrefixSum 1 3", expected:"17\n-2 7\n1", hidden:false},
  {input:"8 2\n1 2 3 4 6 7 8 9\nSlidingWindow 3\nTwoPointer 10", expected:"24\n4 6", hidden:false},
  {input:"4 2\n-10 -3 -7 -1\nSlidingWindow 2\nPrefixSum 0 3", expected:"-8\n-21", hidden:true},
  {input:"5 2\n2 2 2 2 2\nSlidingWindow 4\nTwoPointer 5", expected:"8\n-1 -1", hidden:true},
  {input:"6 3\n5 5 5 10 0 0\nTwoPointer 10\nSlidingWindow 2\nPrefixSum 4 5", expected:"5 5\n15\n0", hidden:true},
  {input:"3 3\n1000000000 -1000000000 1000000000\nSlidingWindow 2\nTwoPointer 0\nPrefixSum 0 2", expected:"0\n-1000000000 1000000000\n1000000000", hidden:true},
  {input:"10 3\n0 0 0 0 0 0 0 0 0 0\nSlidingWindow 10\nTwoPointer 0\nPrefixSum 3 7", expected:"0\n0 0\n0", hidden:true}
 ]
},
{
 id:"DEQ2_Q2", phase:3, chapter:"DE_Q2", kind:"Đề thi cuối kì", title:"Đề Q2 · Câu 2 · Top K sản phẩm lợi nhuận cao nhất (30đ)", diff:"Trung bình", tags:["HashMap","gom nhóm","top-K","tie"],
 desc:`<p><strong>Đề cuối kì Quý 2, Câu 2 (30 điểm).</strong> Cửa hàng ghi lại các giao dịch bán hàng. Mỗi giao dịch gồm: mã sản phẩm, tên, giá bán, giá vốn, số lượng. Lợi nhuận 1 giao dịch = <code>(giá bán − giá vốn) × số lượng</code>. Một sản phẩm có thể xuất hiện nhiều lần — lợi nhuận tổng của nó là tổng lợi nhuận các lần xuất hiện. Tìm <code>K</code> sản phẩm có tổng lợi nhuận cao nhất.</p><h3>Input</h3><ul><li>Dòng 1: <code>N K</code> — số giao dịch, số sản phẩm cần chọn.</li><li><code>N</code> dòng tiếp, mỗi dòng: <code>ID tên giá_bán giá_vốn số_lượng</code> (tên 1 từ).</li></ul><h3>Output</h3><ul><li>Mỗi sản phẩm 1 dòng: <code>ID tên tổng_lợi_nhuận</code>, xếp theo tổng lợi nhuận <strong>giảm dần</strong>, hòa nhau thì mã <strong>tăng dần</strong>.</li><li>Nếu nhiều sản phẩm có cùng tổng lợi nhuận với sản phẩm ở vị trí thứ <code>K</code>, in <strong>tất cả</strong> các sản phẩm đó.</li></ul>`,
 hint:"Gom theo mã sản phẩm bằng HashMap: lần đầu gặp thì lưu tên, các lần sau cộng dồn lợi nhuận (dùng long, (giaBan-giaVon)*soLuong có thể tới 10^18). Xong thì cho tất cả sản phẩm vào một list, sort theo lợi nhuận giảm dần, mã tăng dần. Lấy lợi nhuận của sản phẩm thứ K (chỉ số K-1) làm ngưỡng, in tất cả sản phẩm có lợi nhuận >= ngưỡng (theo thứ tự đã sort).",
 sampleIn:"4 2\n1 laptop 10 8 3\n2 watch 20 17 2\n3 phone 100 87 1\n4 glasses 10 9 5",
 sampleOut:"3 phone 13\n1 laptop 6\n2 watch 6",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        // TODO 1: HashMap<Long, ...> gom loi nhuan theo ID (nho ten o lan gap dau)
        // TODO 2: cho vao list, sort: loi nhuan giam dan, ID tang dan
        // TODO 3: nguong = loi nhuan cua san pham thu K, in tat ca >= nguong
    }
}`,
 tests:[
  {input:"4 2\n1 laptop 10 8 3\n2 watch 20 17 2\n3 phone 100 87 1\n4 glasses 10 9 5", expected:"3 phone 13\n1 laptop 6\n2 watch 6", hidden:false},
  {input:"5 2\n1 a 10 5 2\n2 b 20 10 1\n1 a 10 5 3\n3 c 5 5 10\n2 b 20 10 2", expected:"2 b 30\n1 a 25", hidden:false},
  {input:"3 1\n1 x 5 10 2\n2 y 10 9 1\n3 z 8 8 5", expected:"2 y 1", hidden:false},
  {input:"4 2\n5 p 10 0 1\n3 q 20 10 1\n4 r 5 0 2\n1 s 100 90 1", expected:"1 s 10\n3 q 10\n4 r 10\n5 p 10", hidden:false},
  {input:"2 2\n2 b 10 8 1\n1 a 10 8 1", expected:"1 a 2\n2 b 2", hidden:false},
  {input:"3 2\n1 a 100 0 100\n2 b 1 0 1\n3 c 50 49 1000", expected:"1 a 10000\n3 c 1000", hidden:true},
  {input:"6 3\n1 a 10 9 10\n2 b 10 9 10\n3 c 10 9 10\n4 d 10 9 5\n5 e 20 0 1\n6 f 30 0 1", expected:"6 f 30\n5 e 20\n1 a 10\n2 b 10\n3 c 10", hidden:true},
  {input:"2 1\n1 big 1000000000 0 1000000000\n2 small 10 0 1", expected:"1 big 1000000000000000000", hidden:true},
  {input:"3 1\n2 b 5 0 4\n1 a 10 5 4\n3 c 100 80 1", expected:"1 a 20\n2 b 20\n3 c 20", hidden:true},
  {input:"1 1\n99 only 7 3 2", expected:"99 only 8", hidden:true}
 ]
},
{
 id:"DEQ2_Q3", phase:3, chapter:"DE_Q2", kind:"Đề thi cuối kì · Debugging", title:"Đề Q2 · Câu 3 · Sửa code: khoảng cách nhỏ nhất lớn nhất (20đ)", diff:"Khó", tags:["debugging","binary search on answer","sửa lỗi logic"],
 desc:`<p><strong>Đề cuối kì Quý 2, Câu 3 (20 điểm) — bài sửa lỗi.</strong> Cho mảng đã sắp xếp tăng dần gồm <code>n</code> số nguyên, chọn ra <code>k</code> số (2 ≤ k ≤ n) sao cho <strong>khoảng cách nhỏ nhất giữa 2 số được chọn liên tiếp là lớn nhất có thể</strong>. In khoảng cách lớn nhất đó.</p><p>Code mẫu trong editor gần như đúng nhưng có <strong>5 lỗi logic</strong> (đã đánh dấu BUG 1–5). Hãy sửa tối thiểu các lỗi đó, <strong>đừng viết lại toàn bộ</strong> — thi thật viết lại hết sẽ bị 0 điểm câu này.</p><h3>Input</h3><ul><li>Dòng 1: <code>n k</code>.</li><li>Dòng 2: <code>n</code> số nguyên đã sắp xếp tăng dần.</li></ul><h3>Output</h3><ul><li>Một số nguyên: khoảng cách nhỏ nhất lớn nhất.</li></ul>`,
 hint:"BUG 1: cận phải của binary search phải là hiệu lớn nhất có thể (số cuối − số đầu), không phải số cuối. BUG 2: đáp án ban đầu nên là 0. BUG 3: left = mid sẽ kẹt vòng lặp vô hạn khi left+1 == right — dùng mid trên (left+right+1)/2, hoặc khung while(left <= right). BUG 4: count phải bắt đầu bằng 1 (số đầu tiên luôn được chọn). BUG 5: last phải bắt đầu là a[0], không phải a[n-1], và vòng for nên bắt đầu từ i=1.",
 sampleIn:"4 3\n1 2 6 25",
 sampleOut:"5",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int left = 0;
        int right = a[n - 1];              // BUG 1: can phai sai
        int ans = Integer.MIN_VALUE;       // BUG 2: gia tri khoi tao sai
        while (left < right) {
            int mid = (left + right) / 2;
            if (count(a, mid) >= k) {
                ans = mid;
                left = mid;                // BUG 3: ket vong lap vo han
            } else {
                right = mid;
            }
        }
        System.out.println(ans);
    }
    static int count(int[] arr, int mid) {
        int cnt = 0;                       // BUG 4: phai bat dau bang 1
        int last = arr[arr.length - 1];    // BUG 5: phai la arr[0]
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] >= last + mid) {
                last = arr[i];
                cnt++;
            }
        }
        return cnt;
    }
}`,
 tests:[
  {input:"4 3\n1 2 6 25", expected:"5", hidden:false},
  {input:"5 2\n1 2 3 4 5", expected:"4", hidden:false},
  {input:"5 5\n10 20 30 40 50", expected:"10", hidden:false},
  {input:"3 2\n0 1000000000 1000000001", expected:"1000000001", hidden:false},
  {input:"6 3\n1 2 4 8 9 10", expected:"3", hidden:false},
  {input:"4 3\n5 5 5 5", expected:"0", hidden:true},
  {input:"7 4\n0 5 10 15 20 25 30", expected:"10", hidden:true},
  {input:"5 3\n1 100 101 200 201", expected:"100", hidden:true},
  {input:"2 2\n-10 10", expected:"20", hidden:true},
  {input:"8 3\n3 6 9 12 15 18 21 24", expected:"9", hidden:true},
  {input:"6 4\n0 2 3 4 7 9", expected:"2", hidden:true}
 ]
},
{
 id:"DEQ2_Q4", phase:3, chapter:"DE_Q2", kind:"Đề thi cuối kì", title:"Đề Q2 · Câu 4 · Trạm thu phí: trả ít nhất (20đ)", diff:"Khó", tags:["tìm kiếm trạng thái","vé ưu tiên","DP","greedy sai"],
 desc:`<p><strong>Đề cuối kì Quý 2, Câu 4 (20 điểm).</strong> Có <code>K</code> trạm thu phí (đánh số 1..K). Xe đi qua các trạm nhiều lần, thời gian đi qua tăng dần. Phí chuẩn mỗi lần qua trạm là <code>fee</code>. Nếu trả phí ở trạm <code>i</code> lúc <code>t</code> thì nhận 1 <strong>vé ưu tiên</strong>: được qua <strong>1 lần miễn phí</strong> ở bất kỳ trạm khác <code>j ≠ i</code>, trong vòng <code>time_limit</code> phút kể từ lúc phát hành (dùng được khi <code>thời gian qua − thời gian phát hành ≤ time_limit</code>). Mỗi vé dùng tối đa 1 lần, mỗi lần qua trạm dùng tối đa 1 vé. Nếu có vé hợp lệ, xe <em>có thể chọn</em> dùng vé hoặc trả phí — không bắt buộc phải dùng.</p><p><strong>Cảnh báo:</strong> tham lam “có vé là dùng ngay” là <strong>sai</strong> với K ≥ 3 — test 5 là phản ví dụ: dùng vé ở trạm 1 thì sau đó phải trả 2 lần, còn trả phí ở trạm 1 thì được miễn phí 2 lần sau đó (tổng 200 thay vì 300). Bài này cần xét cả 2 lựa chọn ở mỗi lần qua trạm (tìm kiếm / DP trên tập vé đang có).</p><h3>Input</h3><ul><li>Dòng 1: <code>K fee time_limit N</code>.</li><li><code>N</code> dòng tiếp, mỗi dòng: <code>trạm thời_gian</code>.</li></ul><h3>Output</h3><ul><li>Một số nguyên: tổng tiền ít nhất phải trả.</li></ul>`,
 hint:"Đây không phải bài greedy. Ở mỗi lần qua trạm, thử cả 2 nhánh: (1) trả phí — tốn fee, thêm 1 vé mới (trạm hiện tại, hết hạn = t + time_limit); (2) dùng 1 vé hợp lệ bất kỳ (trạm khác trạm hiện tại, chưa hết hạn) — miễn phí, vé đó biến mất, không có vé mới. Tìm kiếm có nhớ (memo) theo (chỉ số lần qua, danh sách vé đang có đã sort). Số lần qua trong test trên web nhỏ nên tìm kiếm này chạy được. Với K ≤ 2 thì greedy dùng vé sớm nhất lại đúng — nhưng đừng chỉ làm cho K ≤ 2.",
 sampleIn:"2 100 10 3\n1 0\n2 5\n1 12",
 sampleOut:"200",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        long fee = sc.nextLong();
        long limit = sc.nextLong();
        int n = sc.nextInt();
        int[] station = new int[n];
        long[] time = new long[n];
        for (int i = 0; i < n; i++) {
            station[i] = sc.nextInt();
            time[i] = sc.nextLong();
        }
        // TODO: tim kiem / DP tren tap ve dang co.
        // Trang thai: dang o lan qua thu i, dang co cac ve (tram goc, han su dung).
        // Moi lan qua: nhanh 1 tra phi (+fee, them ve moi),
        // nhanh 2 dung 1 ve hop le (tram goc != tram hien tai, han >= t hien tai).
        // Lay min cua 2 nhanh. N trong test nho nen de quy + memo la du.
    }
}`,
 tests:[
  {input:"2 100 10 3\n1 0\n2 5\n1 12", expected:"200", hidden:false},
  {input:"3 50 100 3\n1 0\n1 10\n1 20", expected:"150", hidden:false},
  {input:"2 100 100 4\n1 0\n2 10\n1 20\n2 30", expected:"200", hidden:false},
  {input:"2 100 5 3\n1 0\n2 10\n1 20", expected:"300", hidden:false},
  {input:"3 100 10 4\n3 0\n1 1\n2 2\n2 3", expected:"200", hidden:false},
  {input:"2 100 10 2\n1 0\n2 10", expected:"100", hidden:true},
  {input:"3 100 10 5\n1 0\n2 1\n3 2\n1 3\n2 4", expected:"300", hidden:true},
  {input:"5 70 10 1\n3 0", expected:"70", hidden:true},
  {input:"2 30 3 5\n1 0\n2 2\n1 4\n2 6\n1 8", expected:"90", hidden:true},
  {input:"4 25 100 4\n1 0\n2 1\n3 2\n4 3", expected:"50", hidden:true},
  {input:"3 100 5 4\n3 0\n1 1\n2 2\n2 6", expected:"300", hidden:true},
  {input:"3 100 10 5\n3 0\n1 1\n2 2\n2 3\n1 4", expected:"300", hidden:true}
 ]
}
];
