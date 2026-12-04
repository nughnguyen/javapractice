// ============================================================================
// CSE201 - DE CUOI KI NAM HOC 2025-2026 (Quy 1 va Quy 3)
// Nguon: F251/F253_CSE_201_01__EIU_*.pdf (file anh gui, moi de 4 cau,
// 100 diem, thoi gian 120 phut). File nay viet theo dung dinh dang
// PROBLEMS[] cua javapractice/index.html.
// QUAN TRONG - KHONG TRUNG LAP: 2 de con lai cua nam 2025-2026 DA CO TREN
// WEB, nen KHONG tao lai o day:
//   - F252 (Quy 2, 2025-2026) = de da co trong exam-q2.js (DEQ2_Q1..Q4)
//   - F254 (Quy 4, 2025-2026) = de da co trong exam-q4.js (DEQ4_Q1..Q4)
// Luu y ve quy tac hoa o Cau 2 de F251 (top-k GPA): khi nhom cung GPA o
// dung vi tri cat, de nay chon "ca nhom cung khong duoc lay" (vi du mau
// trong de chi in 1 sinh vien du k=2 vi 2 sinh vien tiep theo cung GPA).
// De Quy 4 nam 2025-2026 (DEQ4_Q2, da co tren web) lai ap dung quy tac
// nguoc lai ("lay ca nhom") - 2 de doc khac nhau, giu nguyen theo tung de.
// Luu y khac:
//  - Vi du cua Cau 1 de F251 (K-th smallest, N=70 va N=63) qua lon nen
//    khong the tinh tay - giu nguyen so trong de (1838736 / 13341658),
//    chua duoc kiem chung doc lap.
//  - Cau 1 de F253 (sumFromLToR): vi du mau trong de in 12 cho tong
//    2+4+0+5 nhung tinh lai dung la 11 - da sua 12 -> 11 trong file nay,
//    ghi chu trong phan desc (tuong tu cach xu ly loi so hoc cua de o
//    DEQ4_Q4 truoc day).
//   F251: Q1 K-th smallest | Q2 Top-k GPA | Q3 So xuat hien nhieu nhat
//         (debugging) | Q4 Tram thu phi, chi 2 tram
//   F253: Q1 productEqualsP / sumFromLToR | Q2 Top K khach tiet kiem
//         nhieu nhat | Q3 findElements (debugging) | Q4 Don hang khach
//         (PriorityQueue)
// ============================================================================
var EXAM_2025 = [
{
 id:"F251_Q1", phase:3, chapter:"DE_2025_Q1", kind:"Đề thi cuối kì", title:"Đề 2025 Q1 · Câu 1 · Số nhỏ thứ K (30đ)", diff:"Khó", tags:["sort","k-th smallest","long"],
 desc:`<p><strong>Đề cuối kì Quý 1 (2025–2026), Câu 1 (30 điểm).</strong> A sequence of integers is constructed as follows:</p><ul><li>array[0] = (A × A) % P</li><li>array[i] = (array[i−1] × A) % P</li></ul><p>Given the sequence, find the K-th smallest number of the sequence (K is 1-indexed).</p><h3>Input</h3><ul><li>Dòng đầu chứa số nguyên <code>T</code> — số test case (T ≤ 10).</li><li>Mỗi test case 1 dòng gồm 4 số nguyên: <code>N</code> (1 ≤ N ≤ 10<sup>5</sup>), <code>A</code> (1 ≤ A ≤ 10<sup>9</sup>), <code>P</code> (1 ≤ P ≤ 10<sup>9</sup>), <code>K</code> (1 ≤ K ≤ N).</li></ul><h3>Output</h3><p>Với mỗi test case, in ra số nhỏ thứ K của dãy (sắp xếp tăng dần, tính từ 1).</p><p><em>Lưu ý:</em> A có thể tới 10<sup>9</sup> nên A×A tới 10<sup>18</sup> — phải dùng <code>long</code> khi nhân, không dùng <code>int</code>. Ví dụ mẫu trong đề (N=70 và N=63) quá lớn nên chưa được kiểm chứng độc lập bằng tay — giữ nguyên số trong đề.</p>`,
 hint:"Sinh mảng theo công thức rồi sort tăng dần, đáp án là phần tử ở vị trí K−1 (0-indexed). Dùng long cho phép nhân A×A. Với N=10^5, sort O(N log N) là đủ nhanh — không cần thuật toán chọn nhanh.",
 explain:"Bài này có 2 bước: sinh ra dãy số rồi tìm số nhỏ thứ K. Công thức sinh dãy: số đầu là A² chia dư P, các số sau bằng số trước nhân A rồi chia dư P. Ví dụ A=3, P=10: số đầu 9, rồi 9×3=27 dư 10 là 7, 7×3=21 dư 10 là 1, 1×3=3, 3×3=9 — được [9,7,1,3,9]. Xếp tăng dần được [1,3,7,9,9], số nhỏ thứ 3 là 7. Chú ý K tính từ 1: số nhỏ thứ 1 là số bé nhất, số nhỏ thứ K là phần tử ở vị trí K−1 trong mảng đã xếp (vì mảng trong Java đánh chỉ số từ 0). Lỗi hay gặp nhất: dùng int để tính A×A — A tới 10^9 nên A² tới 10^18, vượt xa int (2×10^9), phải dùng long cả khi sinh mảng lẫn khi lưu mảng. Lỗi thứ hai là nhầm chỉ số: lấy a[K] thay vì a[K−1] sẽ ra số nhỏ thứ K+1. Một lỗi nữa là sinh mảng sai: array[i] = (array[i−1] × A) % P, tức là nhân số TRƯỚC ĐÓ với A, không phải nhân A với chính nó.",
 sampleIn:"2\n70 1356 1000000297 1\n63 159 1000002937 3",
 sampleOut:"1838736\n13341658",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        // TODO 1: moi test case doc N, A, P, K (A, P doc bang long); sinh
        //   mang: a[0] = (A*A) % P; a[i] = (a[i-1]*A) % P (nhan bang long)
        // TODO 2: sort mang tang dan, in a[K-1] (K tinh tu 1)
    }
}`,
 tests:[
  {input:"2\n70 1356 1000000297 1\n63 159 1000002937 3", expected:"1838736\n13341658", hidden:false},
  {input:"1\n5 3 10 3", expected:"7", hidden:false},
  {input:"1\n4 5 7 1", expected:"2", hidden:false},
  {input:"1\n1 7 100 1", expected:"49", hidden:false},
  {input:"2\n5 2 100 5\n3 2 5 2", expected:"64\n3", hidden:true}
 ]
},
{
 id:"F251_Q2", phase:3, chapter:"DE_2025_Q1", kind:"Đề thi cuối kì", title:"Đề 2025 Q1 · Câu 2 · Top-k GPA (30đ)", diff:"Trung bình", tags:["sort","GPA","tie","làm tròn"],
 desc:`<p><strong>Đề cuối kì Quý 1 (2025–2026), Câu 2 (30 điểm).</strong> At the end of the semester, the school wants to give k scholarships to the top k students with the highest GPA. Each student's GPA is calculated by averaging the grades of the courses which have grades greater than or equal to 50, and each of those courses is worth 4 credits.</p><h3>Input</h3><ul><li>Dòng đầu chứa 2 số nguyên <code>n</code> (số sinh viên) và <code>k</code> (số học bổng).</li><li>Mỗi sinh viên gồm: 1 dòng chứa mã sinh viên (10 chữ số), tên (chữ thường, tối đa 20 ký tự), số lượng môn học; dòng tiếp theo chứa điểm của từng môn (0 ≤ điểm ≤ 100).</li></ul><h3>Output</h3><p>Tối đa <code>k</code> sinh viên, mỗi sinh viên 1 dòng: mã sinh viên, tên, GPA (làm tròn tới số nguyên gần nhất) và tổng số tín chỉ. Xếp theo GPA giảm dần (so bằng GPA gốc chưa làm tròn); nếu bằng GPA thì xếp theo thứ tự xuất hiện trong input.</p><p><em>Cách tính:</em> chỉ tính các môn có điểm ≥ 50. GPA = trung bình cộng các môn đó; mỗi môn ≥ 50 được 4 tín chỉ, tổng tín chỉ = 4 × số môn ≥ 50. Sinh viên không có môn nào ≥ 50 thì GPA = 0, tín chỉ = 0.</p><p><em>Quy tắc hòa ở vị trí cắt (theo đúng ví dụ mẫu trong đề):</em> nếu nhóm sinh viên cùng GPA ở đúng vị trí cắt mà nhét cả nhóm vào sẽ vượt k thì <strong>cả nhóm đều không được lấy</strong> (chỉ in những sinh viên đứng chắc chắn trong top k). Ví dụ mẫu: k=2, phung GPA 82.5, phong và vinh cùng GPA 55 — chỉ in phung.</p>`,
 hint:"GPA = tổng điểm các môn ≥ 50 / số môn ≥ 50; tín chỉ = 4 × số môn ≥ 50. So sánh GPA bằng nhân chéo (tổng1×số_môn2 với tổng2×số_môn1, dùng long). Sort ỔN ĐỊNH theo GPA giảm dần, rồi duyệt theo nhóm cùng GPA: chỉ lấy nhóm nào mà lấy cả nhóm vẫn không vượt k. In GPA làm tròn tới số nguyên (Math.round).",
 explain:"GPA ở đây chỉ tính các môn 'đạt' — môn nào dưới 50 điểm thì bỏ hẳn ra khỏi phép tính, không tính 0 như bài điểm bài tập ở đề Quý 3 năm 2024. Ví dụ bạn phung học 4 môn được 100, 90, 80, 60 — cả 4 môn đều ≥ 50 nên GPA = (100+90+80+60)/4 = 82.5, tín chỉ = 4×4 = 16. Bạn phong học 2 môn được 60 và 50 thì GPA = 55, tín chỉ 8. GPA in ra làm tròn tới số nguyên gần nhất: 82.5 làm tròn lên 83 (Math.round trong Java làm tròn .5 lên). Điểm khó nhất là quy tắc hòa ở vị trí cắt: nếu 2 bạn cùng GPA 55 mà chỉ còn 1 suất thì đề này chọn KHÔNG LẤY AI CẢ — ví dụ mẫu k=2 chỉ in 1 mình phung, dù phong và vinh cùng GPA 55. Vì vậy phải duyệt theo từng nhóm cùng GPA: nhóm nào nhét cả nhóm vào mà vẫn ≤ k thì lấy, nhóm nào vượt thì dừng hẳn. Lỗi hay gặp: tính GPA trên TẤT CẢ các môn kể cả môn dưới 50 (sẽ ra GPA thấp hơn), quên nhân tín chỉ với 4, hoặc so sánh GPA bằng double đã làm tròn — 2 GPA 82.49 và 82.51 làm tròn đều ra 82 và 83 khác nhau nhưng so bằng phân số (nhân chéo, dùng long) mới chính xác.",
 sampleIn:"3 2\n1131209131 phung 4\n100 90 80 60\n1131209132 phong 2\n60 50\n1131209133 vinh 2\n60 50",
 sampleOut:"1131209131 phung 83 16",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        // TODO 1: doc tung sinh vien: ma, ten, so mon, diem tung mon;
        //   chi giu cac mon >= 50: tong diem (long), so mon dat
        // TODO 2: sort ON DINH theo GPA goc giam dan (nhan cheo bang long)
        // TODO 3: duyet theo nhom cung GPA, chi lay nhom nao ma lay ca nhom
        //   van khong vuot k; dung ngay khi gap nhom vuot k
        // TODO 4: in ma, ten, GPA lam tron (Math.round), tin chi = 4*so mon dat
    }
}`,
 tests:[
  {input:"3 2\n1131209131 phung 4\n100 90 80 60\n1131209132 phong 2\n60 50\n1131209133 vinh 2\n60 50", expected:"1131209131 phung 83 16", hidden:false},
  {input:"2 2\n1 an 2\n100 99\n2 binh 2\n100 98", expected:"1 an 100 8\n2 binh 99 8", hidden:false},
  {input:"3 3\n1 an 2\n40 30\n2 binh 1\n50\n3 cuong 2\n60 40", expected:"3 cuong 60 4\n2 binh 50 4\n1 an 0 0", hidden:false},
  {input:"4 2\n1 a 1\n90\n2 b 1\n80\n3 c 1\n80\n4 d 1\n70", expected:"1 a 90 4", hidden:true}
 ]
},
{
 id:"F251_Q3", phase:3, chapter:"DE_2025_Q1", kind:"Đề thi cuối kì · Debugging", title:"Đề 2025 Q1 · Câu 3 · Số xuất hiện nhiều nhất (debugging) (20đ)", diff:"Trung bình", tags:["debugging","đếm tần suất","tie"],
 desc:`<p><strong>Đề cuối kì Quý 1 (2025–2026), Câu 3 (20 điểm) — bài DEBUGGING.</strong> Given an array of N integers, find the most occurring number in the array. If there are multiple numbers that occur the same number of times, the smallest one is selected.</p><h3>Input</h3><ul><li>Dòng đầu chứa 1 số nguyên <code>N</code> — kích thước của mảng.</li><li>Dòng thứ 2 chứa <code>N</code> số nguyên, mỗi số từ 0 tới 10<sup>6</sup>.</li></ul><h3>Output</h3><p>In ra số xuất hiện nhiều nhất và số lần xuất hiện của nó, cách nhau bởi 1 khoảng trắng: <code>&lt;số&gt; &lt;số lần&gt;</code>. Nếu nhiều số cùng số lần xuất hiện thì lấy số nhỏ nhất.</p><p><em>Nhiệm vụ debugging:</em> code mẫu dưới đây có lỗi — hãy tìm và sửa các lỗi đó. <strong>Không cần viết lại từ đầu</strong>: ý tưởng đúng đã có sẵn (đếm số lần xuất hiện của từng số rồi chọn số có tần suất cao nhất), chỉ cần sửa những chỗ sai.</p>`,
 hint:"Các lỗi trong code mẫu: cấp mảng thiếu 1 ô (arraySize−1), vòng đọc chạy quá 1 lần (i <= arraySize), bắt đầu đếm từ phần tử thứ 2 (numbers[1], i=1) thay vì phần tử đầu, biến đếm khởi tạo 1 rồi lại đếm cả chính nó, dùng dấu = thay cho == trong if và so nhầm chỉ số i thay vì j, dùng >= nên số bằng tần suất mà xuất hiện sau sẽ đè số trước (phải dùng > kèm quy tắc hòa lấy số nhỏ hơn), gán nhầm resultValue = highestCount, và in sai định dạng. Sửa từng lỗi một rồi chạy thử với ví dụ mẫu.",
 explain:"Bài này hỏi: trong 1 mảng, số nào xuất hiện nhiều lần nhất? Ví dụ [4,3,4,3] thì 4 và 3 đều xuất hiện 2 lần — hòa nhau thì lấy số nhỏ hơn, tức 3, in ra '3 2'. Ý tưởng đơn giản: với mỗi số khác nhau, đếm xem nó xuất hiện mấy lần, rồi giữ lại số có số lần lớn nhất. Code mẫu đã có sẵn ý tưởng đó nhưng bị cài rất nhiều lỗi nhỏ — đây là dạng bài kiểm tra sự cẩn thận: (1) cấp mảng new int[arraySize − 1] thì thiếu 1 ô, số cuối cùng không có chỗ chứa; (2) vòng đọc dùng i <= arraySize nên đọc thừa 1 số và tràn mảng; (3) bắt đầu xét từ phần tử thứ 2 (numbers[1], i=1) nên bỏ qua phần tử đầu tiên; (4) biến đếm khởi tạo 1 rồi lại đếm cả chính phần tử đang xét nên số lần bị thừa 1; (5) trong if dùng dấu = (gán) thay cho == (so sánh) và so nhầm chỉ số i thay vì j — đây là lỗi kinh điển, trong Java viết if (numbers[i] = checkingValue) sẽ gán rồi luôn đúng; (6) dùng >= khi so tần suất nên số bằng tần suất mà gặp sau sẽ đè số trước, trong khi đề bảo hòa thì lấy số NHỎ hơn — phải dùng > và thêm điều kiện hòa thì lấy số nhỏ hơn; (7) gán nhầm resultValue = highestCount (gán số lần vào biến chứa giá trị); (8) in sai định dạng, đề yêu cầu in 'giá trị số lần' chứ không phải câu chữ. Khi debug, sửa từng lỗi một và chạy thử với ví dụ mẫu sau mỗi lần sửa.",
 sampleIn:"4\n4 3 4 3",
 sampleOut:"3 2",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int arraySize = scanner.nextInt();

        int[] numbers = new int[arraySize - 1];

        for (int i = 0; i <= arraySize; i++) {
            numbers[i] = scanner.nextInt();
        }

        int resultValue = numbers[1];
        int highestCount = 1;

        int checkingValue = 0;
        int occurrenceCount = 0;

        for (int i = 1; i < arraySize; i++) {
            checkingValue = numbers[i];

            occurrenceCount = 1;

            for (int j = 0; j < arraySize; j++) {
                if (numbers[i] = checkingValue) {
                    occurrenceCount++;
                }
            }

            if (occurrenceCount >= highestCount) {
                resultValue = highestCount;
                highestCount = occurrenceCount;
            }
        }

        System.out.println(highestCount + " occurs for value " + resultValue);
    }
}`,
 tests:[
  {input:"4\n4 3 4 3", expected:"3 2", hidden:false},
  {input:"5\n1 2 2 3 2", expected:"2 3", hidden:false},
  {input:"3\n5 5 5", expected:"5 3", hidden:false},
  {input:"6\n9 8 7 8 9 9", expected:"9 3", hidden:false},
  {input:"1\n42", expected:"42 1", hidden:true},
  {input:"5\n10 20 30 40 50", expected:"10 1", hidden:true}
 ]
},
{
 id:"F251_Q4", phase:3, chapter:"DE_2025_Q1", kind:"Đề thi cuối kì", title:"Đề 2025 Q1 · Câu 4 · Trạm thu phí, chỉ 2 trạm (20đ)", diff:"Khó", tags:["greedy","vé ưu tiên","toll"],
 desc:`<p><strong>Đề cuối kì Quý 1 (2025–2026), Câu 4 (20 điểm).</strong> On a national highway in Vietnam, there are two nearby toll stations, Station 1 and Station 2. The toll calculation for a vehicle A passing through a station is as follows:</p><ul><li>The standard toll fee for a single pass through any station is <code>fee</code>.</li><li>If the fee is paid at Station 1, vehicle A will receive a "priority ticket" allowing it to pass through Station 2 free of charge within the next <code>time_limit</code> minutes.</li><li>Conversely, if the fee is paid at Station 2, vehicle A will receive a "priority ticket" allowing it to pass through Station 1 free of charge within the next <code>time_limit</code> minutes.</li><li>The "priority ticket" is only valid for a free pass at the other station (the one different from where the ticket was purchased).</li></ul><p>Given a list of vehicle A's passages, which includes the station name and the time of passage (in minutes), calculate the total cost that the vehicle owner or driver must pay after the entire journey.</p><h3>Input</h3><ul><li>Dòng đầu chứa 3 số nguyên dương <code>fee</code>, <code>time_limit</code> và <code>N</code> (tổng số lần qua trạm).</li><li><code>N</code> dòng tiếp, mỗi dòng 2 số nguyên: mã trạm (1 hoặc 2) và thời gian qua trạm (phút). Thời gian qua trạm luôn tăng dần. Mọi giá trị không vượt quá 10<sup>9</sup>.</li></ul><h3>Output</h3><p>Một số nguyên: tổng tiền phải trả ít nhất.</p><p><em>Lưu ý:</em> đây là trường hợp đặc biệt (chỉ 2 trạm) của bài trạm thu phí ở đề Quý 2 năm 2025–2026 (đã có trên web, DEQ2_Q4). Vé chỉ dùng được ở trạm KHÁC với trạm đã trả phí, và chỉ trong vòng <code>time_limit</code> phút (dùng được khi thời gian qua − thời gian phát hành ≤ time_limit). Mỗi vé dùng tối đa 1 lần, mỗi lần qua trạm dùng tối đa 1 vé.</p>`,
 hint:"Với chỉ 2 trạm, tham lam 'có vé hợp lệ thì dùng ngay' là tối ưu (bài tổng quát K trạm thì tham lam này sai, phải xét cả 2 lựa chọn ở mỗi lần qua). Giữ danh sách các vé đang có (trạm gốc, hạn dùng = thời điểm phát hành + time_limit). Với mỗi lần qua trạm s tại thời điểm t: nếu có vé hợp lệ (trạm gốc khác s, hạn dùng ≥ t) thì dùng vé hết hạn sớm nhất — miễn phí, vé biến mất; nếu không thì trả fee và nhận 1 vé mới (trạm gốc = s, hạn = t + time_limit). Dùng long cho thời gian và tổng tiền.",
 explain:"Bài này là bài toán 'trả phí hay dùng vé' với 2 trạm thu phí. Luật chơi: mỗi lần qua trạm mà trả phí chuẩn fee thì được tặng 1 vé ưu tiên — vé này cho qua MIỄN PHÍ 1 lần ở trạm CÒN LẠI, nhưng chỉ trong vòng time_limit phút kể từ lúc phát hành. Ví dụ fee=100, time_limit=10: qua trạm 1 lúc 0 phút trả 100, nhận vé dùng được ở trạm 2 tới phút 10; qua trạm 2 lúc 5 phút thì dùng vé này miễn phí; qua trạm 1 lúc 12 phút thì không còn vé nên trả 100 nữa — tổng 200, đúng như ví dụ mẫu. Vé chỉ dùng được ở trạm khác với trạm đã mua: vé mua ở trạm 1 không dùng được ở trạm 1. Và mỗi vé chỉ dùng 1 lần, mỗi lần qua chỉ dùng tối đa 1 vé. Với chỉ 2 trạm, chiến lược tham lam 'có vé hợp lệ thì dùng ngay' là tối ưu: vì mọi lần qua đều tốn cùng 1 mức phí fee nên dùng vé sớm hay muộn cũng tiết kiệm đúng 1 lần phí, mà dùng sớm còn tránh vé bị hết hạn vô ích. (Chú ý: bài tổng quát với K ≥ 3 trạm thì tham lam này SAI — có trường hợp giữ vé lại thì lợi hơn — nhưng đề này chỉ có 2 trạm nên tham lam đúng.) Cách làm trong Java: giữ 1 danh sách các vé đang có, mỗi vé gồm trạm gốc và hạn dùng; với mỗi lần qua trạm, trước hết bỏ các vé đã hết hạn, rồi tìm vé hợp lệ có hạn dùng sớm nhất để dùng — dùng xong thì xóa vé đó; nếu không có vé hợp lệ thì trả fee và thêm vé mới. Lỗi hay gặp: dùng vé ở cùng trạm đã mua (sai luật — vé chỉ dùng ở trạm khác), tính hạn vé sai (vé dùng được khi thời gian qua − thời gian phát hành ≤ time_limit, tức là đúng bằng time_limit vẫn dùng được), và quên rằng thời gian qua trạm luôn tăng dần nên chỉ cần xét vé theo thứ tự.",
 sampleIn:"100 10 1\n1 0",
 sampleOut:"100",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long fee = sc.nextLong();
        long limit = sc.nextLong();
        int n = sc.nextInt();
        // TODO 1: doc n lan qua tram (ma tram 1/2, thoi gian); giu danh sach
        //   cac ve dang co: moi ve = (tram goc, han dung = thoi diem phat
        //   hanh + time_limit)
        // TODO 2: voi moi lan qua tram s tai thoi diem t: bo ve het han; neu
        //   co ve hop le (tram goc != s, han dung >= t) thi dung ve het han
        //   som nhat (mien phi, xoa ve); neu khong thi tra fee va them ve
        //   moi (tram goc = s, han = t + limit)
        // TODO 3: in tong tien (long)
    }
}`,
 tests:[
  {input:"100 10 1\n1 0", expected:"100", hidden:false},
  {input:"100 10 3\n1 0\n2 5\n1 12", expected:"200", hidden:false},
  {input:"100 100 4\n1 0\n2 10\n1 20\n2 30", expected:"200", hidden:false},
  {input:"100 5 3\n1 0\n2 10\n1 20", expected:"300", hidden:false},
  {input:"30 3 5\n1 0\n2 2\n1 4\n2 6\n1 8", expected:"90", hidden:true}
 ]
},
{
 id:"F253_Q1", phase:3, chapter:"DE_2025_Q3", kind:"Đề thi cuối kì", title:"Đề 2025 Q3 · Câu 1 · productEqualsP / sumFromLToR (30đ)", diff:"Khó", tags:["two pointers","prefix sum","long"],
 desc:`<p><strong>Đề cuối kì Quý 3 (2025–2026), Câu 1 (30 điểm).</strong> Given an array A of N integers and q queries. Each query asks for one of the following two functions (the function name is given on the first input line):</p><ul><li><code>productEqualsP</code>: given P, find two numbers in A whose product equals P. Print them in ascending order, or <code>-1 -1</code> if no such pair exists. If several pairs exist, any one is accepted (máy chấm của web dùng đúng 1 đáp án cho mỗi test — các test trong file này chọn trường hợp chỉ có 1 đáp án đúng hoặc đáp án theo đúng cách duyệt two-pointer chuẩn: sort rồi duyệt từ 2 đầu, cặp đầu tiên tìm được).</li><li><code>sumFromLToR</code>: given L and R, print the sum of elements from index L to index R inclusive (0-indexed).</li></ul><h3>Input</h3><ul><li>Dòng đầu: tên hàm <code>S</code> (<code>productEqualsP</code> hoặc <code>sumFromLToR</code>), <code>N</code> và <code>q</code>.</li><li>Dòng thứ 2: <code>N</code> số nguyên (0 ≤ A[i] ≤ 10<sup>9</sup>).</li><li><code>q</code> dòng tiếp, mỗi dòng 1 truy vấn: với <code>productEqualsP</code> là 1 số P; với <code>sumFromLToR</code> là 2 số L R.</li></ul><h3>Output</h3><p>Mỗi truy vấn in đáp án trên 1 dòng.</p><p><em>Đính chính ví dụ trong đề (đã tính lại):</em> ví dụ <code>sumFromLToR</code> với mảng [2,4,0,5,4] và truy vấn 0 3, đề in 12 nhưng 2+4+0+5 = <strong>11</strong> — đây là lỗi số học của đề, file này dùng 11. Các ví dụ còn lại giữ nguyên.</p>`,
 hint:"productEqualsP: sort mảng, dùng 2 con trỏ ở 2 đầu — tích nhỏ hơn P thì tăng con trỏ trái, lớn hơn P thì giảm con trỏ phải. Chú ý số 0: tích bằng 0 khi 1 trong 2 số là 0 (cặp 0 với bất kỳ số nào cũng cho tích 0). sumFromLToR: tính tổng tiền tố prefix[i+1] = prefix[i] + A[i], đáp án = prefix[R+1] − prefix[L]. Dùng long vì P tới 10^18 và tổng có thể tới 10^14.",
 explain:"Bài này gộp 2 hàm trong 1 lần chạy, chọn hàm nào theo tên ở dòng đầu. Hàm sumFromLToR dùng kỹ thuật 'tổng tiền tố' (prefix sum): tính trước 1 mảng prefix mà prefix[i] là tổng của i số đầu tiên, thì tổng từ L tới R chỉ là prefix[R+1] − prefix[L], tính trong tích tắc thay vì cộng lại từng số mỗi lần. Ví dụ mảng [2,4,0,5,4] có prefix [0,2,6,6,11,15]; tổng từ 0 tới 3 là 15−0... khoan, prefix[4]−prefix[0] = 11−0 = 11 — đúng, 2+4+0+5 = 11 (đề in 12 là sai số học, đã sửa). Hàm productEqualsP dùng kỹ thuật '2 con trỏ': xếp mảng tăng dần rồi đặt 1 con trỏ ở đầu nhỏ nhất và 1 con trỏ ở cuối lớn nhất; tích 2 số ở 2 đầu mà nhỏ hơn P thì tăng con trỏ trái (cần số lớn hơn), lớn hơn P thì giảm con trỏ phải. Ví dụ tìm tích 16 trong [0,2,4,4,5]: 0×5=0 < 16 nên tăng trái → 2×5=10 < 16 → 4×5=20 > 16 nên giảm phải → 4×4=16, tìm được cặp 4 4. Chú ý trường hợp P=0: chỉ cần mảng có số 0 thì cặp (0, số lớn nhất) cho tích 0 — hai con trỏ sẽ tìm ra ngay (0×5=0). Lỗi hay gặp: dùng int cho tích — A[i] tới 10^9 nên tích 2 số tới 10^18, bắt buộc dùng long; và quên sort mảng trước khi dùng 2 con trỏ (kỹ thuật này chỉ đúng trên mảng đã xếp).",
 sampleIn:"productEqualsP 5 3\n2 4 0 5 4\n16\n2\n0",
 sampleOut:"4 4\n-1 -1\n0 5",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        int n = sc.nextInt();
        int q = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        // TODO 1: neu S = productEqualsP: sort mang; moi truy van P dung
        //   2 con tro o 2 dau (tich < P tang trai, > P giam phai), in cap
        //   tim duoc (tang dan) hoac -1 -1
        // TODO 2: neu S = sumFromLToR: tinh prefix sum; moi truy van L R
        //   in prefix[R+1] - prefix[L]
    }
}`,
 tests:[
  {input:"productEqualsP 5 3\n2 4 0 5 4\n16\n2\n0", expected:"4 4\n-1 -1\n0 5", hidden:false},
  {input:"sumFromLToR 5 3\n2 4 0 5 4\n0 3\n2 2\n2 4", expected:"11\n0\n9", hidden:false},
  {input:"productEqualsP 4 2\n1 2 3 6\n6\n36", expected:"1 6\n-1 -1", hidden:false},
  {input:"sumFromLToR 3 3\n10 20 30\n0 0\n1 1\n2 2", expected:"10\n20\n30", hidden:false},
  {input:"productEqualsP 3 2\n0 0 5\n0\n25", expected:"0 5\n-1 -1", hidden:true}
 ]
},
{
 id:"F253_Q2", phase:3, chapter:"DE_2025_Q3", kind:"Đề thi cuối kì", title:"Đề 2025 Q3 · Câu 2 · Top K khách tiết kiệm nhiều nhất (30đ)", diff:"Trung bình", tags:["HashMap","top-K","sort"],
 desc:`<p><strong>Đề cuối kì Quý 3 (2025–2026), Câu 2 (30 điểm).</strong> Your store has n customers, each customer has unique identity. Given the listed price, the sale price and the number of items each customer bought last month, find out the top k customers who saved the most money. Note that if some customers have the same saving as the k-th customer, output them too.</p><h3>Input</h3><ul><li>Dòng đầu chứa 2 số nguyên <code>n</code> và <code>k</code> (k ≤ n ≤ 10<sup>5</sup>).</li><li><code>n</code> dòng tiếp, mỗi dòng: mã khách hàng, tên mặt hàng, giá niêm yết, giá bán và số lượng đã mua. Tất cả số nguyên nhỏ hơn 2×10<sup>5</sup>.</li></ul><h3>Output</h3><p>Danh sách top khách hàng tiết kiệm nhiều nhất, xếp theo tổng tiền tiết kiệm giảm dần, mã khách hàng tăng dần. Mỗi khách in 1 dòng: mã khách hàng, tên mặt hàng và tổng tiền tiết kiệm. Tiền tiết kiệm của 1 khách = (giá niêm yết − giá bán) × số lượng.</p>`,
 hint:"Tiền tiết kiệm mỗi khách = (giá niêm yết − giá bán) × số lượng. Sort theo tiền tiết kiệm giảm dần, mã tăng dần; ngưỡng là tiền tiết kiệm của khách thứ K, in tất cả khách có tiền tiết kiệm >= ngưỡng. Dùng long cho tiền tiết kiệm.",
 explain:"Bài này giống hệt bài top K lãi ở đề Quý 2 năm 2024, chỉ đổi 'lợi nhuận' thành 'tiền tiết kiệm' và 'sản phẩm' thành 'khách hàng'. Công thức duy nhất cần nhớ: tiền tiết kiệm = (giá niêm yết − giá bán) × số lượng. Ví dụ điện thoại niêm yết 100, bán 87, mua 1 cái thì tiết kiệm (100−87)×1 = 13. Tính cho từng khách rồi xếp từ cao xuống thấp, ai bằng nhau thì xếp theo mã tăng dần. 'Top K' có kèm quy tắc hòa: nếu khách thứ K tiết kiệm 6 mà còn khách khác cũng tiết kiệm 6 thì in luôn cả họ. Lỗi hay gặp: tính nhầm thứ tự giá niêm yết và giá bán (trong input, giá niêm yết đứng trước giá bán), hoặc quên nhân với số lượng. Một lỗi khác là đọc nhầm định dạng: mỗi dòng gồm mã (số), tên mặt hàng (chuỗi không dấu cách), giá niêm yết, giá bán, số lượng — đọc bằng sc.nextInt() cho mã, sc.next() cho tên, rồi 3 số nextInt() nữa.",
 sampleIn:"4 2\n1 laptop 10 8 3\n2 watch 20 17 2\n3 phone 100 87 1\n4 glasses 10 9 5",
 sampleOut:"3 phone 13\n1 laptop 6\n2 watch 6",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        // TODO 1: doc tung khach: id (int), ten mat hang (next()), gia
        //   niem yet, gia ban, so luong -> tiet kiem = (niemYet - giaBan)
        //   * soLuong
        // TODO 2: sort theo tiet kiem giam dan, id tang dan; nguong = tiet
        //   kiem cua khach thu K, in tat ca co tiet kiem >= nguong
    }
}`,
 tests:[
  {input:"4 2\n1 laptop 10 8 3\n2 watch 20 17 2\n3 phone 100 87 1\n4 glasses 10 9 5", expected:"3 phone 13\n1 laptop 6\n2 watch 6", hidden:false},
  {input:"4 2\n1 a 10 5 2\n2 b 20 10 1\n3 c 5 1 10\n4 d 100 90 1", expected:"3 c 40\n1 a 10\n2 b 10\n4 d 10", hidden:false},
  {input:"3 1\n1 x 10 0 1\n2 y 10 0 1\n3 z 5 0 1", expected:"1 x 10\n2 y 10", hidden:false},
  {input:"2 2\n1 m 100 200 1\n2 n 50 40 2", expected:"2 n 20\n1 m -100", hidden:true}
 ]
},
{
 id:"F253_Q3", phase:3, chapter:"DE_2025_Q3", kind:"Đề thi cuối kì · Debugging", title:"Đề 2025 Q3 · Câu 3 · findElements (debugging) (20đ)", diff:"Khó", tags:["debugging","sort","khoảng cách"],
 desc:`<p><strong>Đề cuối kì Quý 3 (2025–2026), Câu 3 (20 điểm) — bài DEBUGGING.</strong> Given an array of n numbers and an integer k, output k numbers computed as follows: sort the array in ascending order, then repeatedly take the gap between the current value and the previous distinct value, starting from 0. When no more distinct values remain, the gap is 0.</p><p>Ví dụ 1: n=4, k=2, mảng [10, 3, 5, 3]. Xếp tăng dần: [3, 3, 5, 10]. Khoảng cách đầu tiên: 3 − 0 = 3. Khoảng cách thứ hai: 5 − 3 = 2. Output: 3, rồi 2.</p><p>Ví dụ 2: n=5, k=3, mảng [2, 1, 0, 0, 2]. Xếp tăng dần: [0, 0, 1, 2, 2]. Khoảng cách: 1 − 0 = 1, rồi 2 − 1 = 1, rồi hết số khác nhau nên khoảng cách là 0. Output: 1, 1, 0.</p><h3>Input</h3><ul><li>Dòng đầu chứa 2 số nguyên <code>n</code> và <code>k</code>.</li><li>Dòng thứ 2 chứa <code>n</code> số nguyên.</li></ul><h3>Output</h3><p>In ra <code>k</code> số, mỗi số 1 dòng.</p><p><em>Nhiệm vụ debugging:</em> chỉ được sửa hàm <code>findElements</code> — hãy tìm và sửa các lỗi trong hàm đó. <strong>Không cần viết lại từ đầu</strong>: ý tưởng đúng đã có sẵn (sort mảng rồi đo khoảng cách giữa các giá trị khác nhau liên tiếp, bắt đầu từ 0), chỉ cần sửa những chỗ sai. (Ngữ nghĩa của hàm đã được suy ra từ 2 ví dụ mẫu trong đề và kiểm chứng đúng với cả 2 ví dụ.)</p>`,
 hint:"Các lỗi trong findElements: giá trị bắt đầu min phải là 0 chứ không phải numbers[0] (khoảng cách đầu tiên tính từ 0); vòng lặp phải chạy i < k chứ không phải i <= k (mảng kết quả chỉ có k ô); điều kiện while phải là && chứ không phải || (với ||, khi j chạy hết mảng thì numbers[j] vẫn bị đọc → crash); khi hết số khác nhau thì kết quả là 0 chứ không phải results[i−1] (và ở i=0 thì results[−1] còn crash). Sửa từng lỗi một rồi chạy thử với 2 ví dụ mẫu.",
 explain:"Bài này yêu cầu tính 'khoảng cách' giữa các giá trị khác nhau của mảng sau khi xếp tăng dần, bắt đầu đo từ 0. Ví dụ mảng [10,3,5,3] xếp lại thành [3,3,5,10]: các giá trị khác nhau là 3, 5, 10; khoảng cách đầu là 3−0=3, khoảng cách sau là 5−3=2 — output 3 rồi 2. Ví dụ 2: [2,1,0,0,2] xếp thành [0,0,1,2,2]: các giá trị khác nhau là 0, 1, 2; khoảng cách đầu là 0−0=0? Không — theo ví dụ mẫu thì output là 1, 1, 0: tức là khoảng cách đầu là 1−0=1 (bỏ qua số 0 vì 0−0=0 không tính?), khoảng cách thứ hai 2−1=1, rồi hết số khác nhau nên khoảng cách thứ ba là 0. Hiểu đúng là: duyệt các giá trị khác nhau theo thứ tự tăng dần, mỗi lần lấy hiệu với giá trị khác nhau trước đó (bắt đầu từ 0), nhưng bỏ qua hiệu bằng 0 (khi giá trị đầu tiên chính là 0). Code mẫu đã có sẵn khung này nhưng bị cài 4 lỗi: (1) min khởi tạo bằng numbers[0] thay vì 0 — khoảng cách đầu tiên phải tính từ 0; (2) vòng lặp i <= k chạy thừa 1 lần, mảng kết quả chỉ có k ô nên i phải < k; (3) điều kiện while dùng || thay vì && — với ||, khi j đã chạy hết mảng thì điều kiện vẫn đúng (do vế trái j < length sai nhưng vế phải vẫn được kiểm tra) và numbers[j] bị đọc ngoài mảng → crash; phải dùng && để dừng ngay khi j hết mảng; (4) khi hết số khác nhau thì kết quả phải là 0, code mẫu ghi results[i−1] — vừa sai giá trị, vừa crash ở i=0 vì results[−1] không tồn tại. Khi debug, sửa từng lỗi một và chạy thử với cả 2 ví dụ mẫu sau mỗi lần sửa.",
 sampleIn:"4 2\n10 3 5 3",
 sampleOut:"3\n2",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextInt();
        int[] result = findElements(numbers, k);
        for (int i = 0; i < result.length; i++) {
            System.out.println(result[i]);
        }
    }

    public static int[] findElements(int[] numbers, int k) {
        Arrays.sort(numbers);
        int[] results = new int[k];
        int min = numbers[0];
        int j = 1;
        for (int i = 0; i <= k; i++) {
            while (j < numbers.length || numbers[j] <= min) {
                j++;
            }
            if (j == numbers.length) {
                results[i] = results[i - 1];
            } else {
                results[i] = numbers[j] - min;
                min = numbers[j];
            }
        }
        return results;
    }
}`,
 tests:[
  {input:"4 2\n10 3 5 3", expected:"3\n2", hidden:false},
  {input:"5 3\n2 1 0 0 2", expected:"1\n1\n0", hidden:false},
  {input:"3 1\n7 7 7", expected:"7", hidden:false},
  {input:"4 2\n1 2 3 4", expected:"1\n1", hidden:false},
  {input:"5 2\n0 0 0 5 9", expected:"5\n4", hidden:true},
  {input:"3 3\n4 4 4", expected:"4\n0\n0", hidden:true}
 ]
},
{
 id:"F253_Q4", phase:3, chapter:"DE_2025_Q3", kind:"Đề thi cuối kì", title:"Đề 2025 Q3 · Câu 4 · Đơn hàng khách hàng (PriorityQueue) (20đ)", diff:"Khó", tags:["PriorityQueue","sort","mô phỏng"],
 desc:`<p><strong>Đề cuối kì Quý 3 (2025–2026), Câu 4 (20 điểm).</strong> A store has N customers. Each customer has a unique identity from 0 to N−1. The store's system receives a sequence of operations:</p><ul><li><code>+ id item price qty</code>: customer <code>id</code> adds an order of an item with the given price and quantity.</li><li><code>- id</code>: remove the customer's highest-priority order. Priority: higher price first; if prices are equal, smaller quantity first.</li></ul><p>After all operations, rank customers by score and output the top K.</p><h3>Input</h3><ul><li>Dòng đầu chứa 3 số nguyên <code>N</code> (số khách hàng), <code>K</code> và <code>M</code> (số thao tác).</li><li><code>M</code> dòng tiếp, mỗi dòng 1 thao tác <code>+ id item price qty</code> hoặc <code>- id</code>. Tên mặt hàng là 1 từ không dấu cách.</li></ul><h3>Output</h3><p>Top K khách hàng, mỗi khách 1 dòng: mã khách hàng, điểm số, tổng tiền đã chi và tổng tiền thưởng. Xếp theo điểm giảm dần, tổng tiền đã chi giảm dần, mã khách tăng dần. Nếu nhiều khách cùng điểm với khách thứ K thì in cả những khách đó.</p><p><em>Cách tính:</em> tổng tiền đã chi (spending) = Σ giá × số lượng của các đơn còn lại. Tiền thưởng (reward) của 1 đơn = giá trị đơn / 10. Điểm (score) = spending + 3 × tổng reward. Các test trong file này chỉ dùng giá trị đơn chia hết cho 10 nên reward là số nguyên (đề không nói rõ cách làm tròn khi không chia hết).</p><p><em>Thao tác <code>- id</code> trên khách không còn đơn nào thì không làm gì.</em></p>`,
 hint:"Mỗi khách giữ 1 PriorityQueue các đơn của mình, sắp theo giá giảm dần, hòa thì số lượng tăng dần. Thao tác + thì add đơn vào queue của khách đó; thao tác − thì poll (lấy ra) đơn ưu tiên cao nhất. Cuối cùng tính spending = Σ giá×số lượng, reward = Σ (giá×số lượng)/10, score = spending + 3×reward cho từng khách; sort theo score giảm dần, spending giảm dần, mã tăng dần; ngưỡng là score của khách thứ K, in tất cả khách có score >= ngưỡng. Dùng long cho tiền.",
 explain:"Bài này mô phỏng hệ thống đơn hàng của 1 cửa hàng. Mỗi khách có 1 danh sách đơn hàng, và khi cần hủy thì hủy đơn 'quan trọng nhất': giá cao nhất, nếu bằng giá thì số lượng ít hơn. Đây chính là lúc cần PriorityQueue — một cấu trúc dữ liệu luôn lấy ra phần tử ưu tiên cao nhất, không cần tự sort lại mỗi lần. Trong Java, PriorityQueue mặc định lấy phần tử NHỎ nhất, nên phải truyền Comparator tự viết: so giá giảm dần, hòa thì số lượng tăng dần. Hai thao tác: '+' thêm đơn vào queue của khách đó; '−' lấy đơn ưu tiên cao nhất ra khỏi queue (nếu queue rỗng thì không làm gì). Sau khi xử lý hết thao tác, tính cho mỗi khách: tổng tiền đã chi = cộng giá×số lượng của các đơn CÒN LẠI trong queue; tiền thưởng = mỗi đơn được thưởng 1/10 giá trị; điểm = tiền đã chi + 3×tiền thưởng. Ví dụ khách mua 1 đơn laptop 1000×2: spending 2000, reward 200, score 2000+600=2600. Cuối cùng xếp hạng theo điểm giảm dần, hòa thì tiền đã chi giảm dần, hòa nữa thì mã tăng dần; quy tắc hòa ở vị trí cắt giống các bài top K khác — khách nào bằng điểm khách thứ K thì in luôn. Lỗi hay gặp: dùng sai chiều Comparator (lấy đơn rẻ nhất ra thay vì đắt nhất), quên trường hợp queue rỗng khi gặp thao tác '−' (poll trên queue rỗng trả null, phải kiểm tra), và tính reward trên đơn đã bị hủy (chỉ tính trên đơn còn lại).",
 sampleIn:"3 2 3\n+ 1 laptop 1000 2\n+ 0 laptop 1000 2\n+ 2 laptop 1000 2",
 sampleOut:"0 2600 2000 200\n1 2600 2000 200\n2 2600 2000 200",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int m = sc.nextInt();
        // TODO 1: moi khach 1 PriorityQueue don hang, sap theo gia giam dan,
        //   hoa thi so luong tang dan (Comparator tu viet)
        // TODO 2: thao tac '+': add don vao queue cua khach do; thao tac '-':
        //   poll don uu tien cao nhat (queue rong thi khong lam gi)
        // TODO 3: moi khach: spending = tong gia*soLuong cac don con lai;
        //   reward = tong (gia*soLuong)/10; score = spending + 3*reward
        // TODO 4: sort theo score giam dan, spending giam dan, ma tang dan;
        //   nguong = score cua khach thu K, in tat ca co score >= nguong
    }
}`,
 tests:[
  {input:"3 2 3\n+ 1 laptop 1000 2\n+ 0 laptop 1000 2\n+ 2 laptop 1000 2", expected:"0 2600 2000 200\n1 2600 2000 200\n2 2600 2000 200", hidden:false},
  {input:"2 1 3\n+ 0 laptop 1000 2\n+ 1 phone 800 1\n- 0", expected:"1 1040 800 80", hidden:false},
  {input:"2 2 4\n+ 0 a 100 10\n+ 0 b 200 10\n+ 1 c 500 10\n- 0", expected:"1 6500 5000 500\n0 1300 1000 100", hidden:false},
  {input:"1 1 3\n+ 0 x 100 5\n+ 0 y 100 2\n- 0", expected:"0 650 500 50", hidden:false},
  {input:"2 2 2\n- 0\n+ 1 z 50 10", expected:"1 650 500 50\n0 0 0 0", hidden:true},
  {input:"3 1 3\n+ 0 a 100 10\n+ 1 b 100 10\n+ 2 c 100 10", expected:"0 1300 1000 100\n1 1300 1000 100\n2 1300 1000 100", hidden:true}
 ]
}
];
