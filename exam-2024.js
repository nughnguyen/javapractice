// ============================================================================
// CSE201 - DE CUOI KI NAM HOC 2024-2025 (Quy 1, 2, 3, 4)
// Nguon: F241/F242/F243/F244_CSE_201_01__EIU_*.pdf (file anh gui, moi de
// 4 cau, 100 diem, thoi gian 120 phut). File nay viet theo dung dinh dang
// PROBLEMS[] cua javapractice/index.html - chi can chen cac object nay vao
// mang PROBLEMS (them chapter "DE_2024_Q1".."DE_2024_Q4" vao CHAPTERS) la
// chay duoc tren web.
// Luu y:
//  - Tat ca vi du mau trong file da duoc tinh lai bang tay. Rieng vi du cua
//    Cau 1 de F244 (dem nghich the, N=70 va N=63) qua lon nen khong the
//    tinh tay - giu nguyen so trong de (1230 / 856), chua duoc kiem chung
//    doc lap.
//  - Cau 2 de F241 (hoc bong A/B/C): GPA in ra lam tron 2 chu so thap phan,
//    bo so 0 thua o cuoi (69 chu khong phai 69.00, 64.5 chu khong phai
//    64.50) theo dung vi du mau trong de. Nhom cung GPA o dung vi tri cat:
//    neu nhet ca nhom vao mot hang ma vuot gioi han thi ca nhom rot xuong
//    hang duoi (hoac khong co hoc bong). So sanh GPA dung GPA goc chua lam
//    tron.
//  - Cau 3 de F243 giong het Cau 3 de F241 (top K loi nhuan rong); Cau 1
//    de F242 giong het Cau 1 de F241 (Merge Sort). Van giu du ca 2 ban
//    rieng cho tung de de moi de du 4 cau.
//   F241: Q1 Merge Sort | Q2 Hoc bong A/B/C | Q3 Top K loi nhuan rong
//         Q4 Gia ban tot nhat theo san pham
//   F242: Q1 Merge Sort | Q2 Top K loi nhuan | Q3 Gio lam viec
//         Q4 Robot kho hang (can bang tai)
//   F243: Q1 Quick Sort | Q2 Diem bai tap | Q3 Top K tien ao
//         Q4 The thanh vien (giam gia theo chi tieu 365 ngay)
//   F244: Q1 Dem nghich the | Q2 Hoc bong top 2 | Q3 Chia mang can bang
//         (debugging) | Q4 Robot cat co
// ============================================================================
var EXAM_2024 = [
{
 id:"F241_Q1", phase:3, chapter:"DE_2024_Q1", kind:"Đề thi cuối kì", title:"Đề 2024 Q1 · Câu 1 · Merge Sort (30đ)", diff:"Dễ", tags:["merge sort","sort","đệ quy"],
 desc:`<p><strong>Đề cuối kì Quý 1 (2024–2025), Câu 1 (30 điểm).</strong> Develop the Merge Sort algorithm on an integer list.</p><h3>Input</h3><ul><li>Dòng đầu là số nguyên <code>N</code> (1 ≤ N ≤ 10<sup>6</sup>), số lượng số nguyên.</li><li><code>N</code> dòng tiếp theo, mỗi dòng 1 số nguyên (0 ≤ n<sub>i</sub> ≤ 10<sup>9</sup>).</li></ul><h3>Output</h3><p>In ra <code>N</code> dòng, mỗi dòng 1 số nguyên theo thứ tự tăng dần.</p><p><em>Lưu ý:</em> đề yêu cầu dùng đúng thuật toán Merge Sort (thi thật dùng thuật toán khác sẽ bị 0 điểm). Trên web, máy chấm chỉ kiểm tra output đúng.</p>`,
 hint:"Chia mảng làm đôi, sắp xếp đệ quy từng nửa rồi trộn 2 nửa đã xếp bằng 2 con trỏ chạy song song. Đọc input bằng Scanner.nextInt() — không cần quan tâm các số nằm trên mấy dòng.",
 explain:"Merge Sort là thuật toán sắp xếp kiểu 'chia để trị'. Ý tưởng rất đơn giản: muốn xếp một dãy dài thì chia nó làm đôi, xếp từng nửa một, rồi trộn 2 nửa đã xếp lại với nhau. Việc trộn 2 dãy đã xếp rất dễ: so sánh phần tử đầu của 2 dãy, lấy số nhỏ hơn ra trước, cứ thế cho tới hết. Ví dụ trộn [1,4] với [2,3]: so 1 với 2 lấy 1, so 4 với 2 lấy 2, so 4 với 3 lấy 3, còn 4 — được [1,2,3,4]. Cứ chia đôi mãi tới khi mỗi nửa chỉ còn 1 phần tử (1 phần tử thì coi như đã xếp xong), rồi trộn ngược lên. Trong Java, phần khó nhất với người mới là phần trộn: cần 1 mảng phụ để chứa kết quả trộn, và 2 con trỏ i, j chạy trên 2 nửa; khi một nửa hết thì chép nốt nửa còn lại. Lỗi hay gặp: quên chép phần còn dư của một nửa sau khi nửa kia hết, hoặc tính sai chỉ số giữa của mảng (mid = (l+r)/2). Một lỗi khác là đọc input: đề cho mỗi số 1 dòng nhưng dùng Scanner.nextInt() thì đọc số nào cũng được, không cần đọc theo dòng. Số trong đề không âm và ≤ 10^9 nên dùng int là đủ.",
 sampleIn:"5\n5\n4\n1\n0\n3",
 sampleOut:"0\n1\n3\n4\n5",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        // TODO: cai dat Merge Sort (chia doi + tron) roi in mang da sap xep,
        // moi so tren 1 dong
    }
}`,
 tests:[
  {input:"5\n5\n4\n1\n0\n3", expected:"0\n1\n3\n4\n5", hidden:false},
  {input:"1\n42", expected:"42", hidden:false},
  {input:"6\n3\n1\n4\n1\n5\n9", expected:"1\n1\n3\n4\n5\n9", hidden:false},
  {input:"4\n9\n7\n5\n3", expected:"3\n5\n7\n9", hidden:true}
 ]
},
{
 id:"F241_Q2", phase:3, chapter:"DE_2024_Q1", kind:"Đề thi cuối kì", title:"Đề 2024 Q1 · Câu 2 · Học bổng A / B / C (30đ)", diff:"Khó", tags:["sort","GPA","tie","làm tròn"],
 desc:`<p><strong>Đề cuối kì Quý 1 (2024–2025), Câu 2 (30 điểm).</strong> Each student is considered for a scholarship at the end of the academic year. There are three types of scholarships A, B and C. Know that:</p><ul><li>Students who receive A scholarship must be in the group of 1/12 students with the highest GPA.</li><li>Students who receive B scholarships must be in the group of 1/3 students with the highest GPA and not receive scholarship A.</li><li>Students who receive C scholarships must be in the 1/2 group of students with the highest scores and not receiving scholarships A and B.</li><li>Students with the same GPA (not rounded off) will receive or not receive the same scholarship and the number of students who receive the scholarship will not exceed the specified rate.</li></ul><p>Compute the list of students with corresponding scholarships in descending order of scores and in ascending names.</p><h3>Input</h3><ul><li>Dòng đầu chứa số sinh viên <code>n</code> (n ≤ 10<sup>5</sup>).</li><li><code>n</code> dòng tiếp, mỗi dòng 1 sinh viên: tên (chữ thường, tối đa 20 ký tự), <code>p</code> số môn học (1 ≤ p ≤ 30), rồi <code>p</code> số nguyên là điểm từng môn. Điểm các môn đều ≥ 50.</li></ul><h3>Output</h3><p>Danh sách sinh viên gồm tên, GPA và loại học bổng, xếp theo điểm trung bình giảm dần và tên tăng dần (theo bảng chữ cái). GPA làm tròn tới 2 chữ số thập phân, <strong>bỏ số 0 thừa ở cuối</strong> (in <code>69</code> chứ không phải <code>69.00</code>, <code>64.5</code> chứ không phải <code>64.50</code> — đúng như ví dụ mẫu trong đề). Chỉ in sinh viên được học bổng.</p><p><em>Cách tính giới hạn (lấy phần nguyên):</em> học bổng A tối đa floor(n/12) người, A+B tối đa floor(n/3) người, A+B+C tối đa floor(n/2) người. Nhóm sinh viên cùng GPA ở đúng vị trí cắt: nếu nhét cả nhóm vào một hạng mà vượt giới hạn thì cả nhóm rớt xuống hạng dưới (hoặc không có học bổng). So sánh GPA dùng GPA gốc chưa làm tròn.</p>`,
 hint:"GPA = tổng điểm / số môn. Xếp sinh viên theo GPA gốc giảm dần, tên tăng dần (so GPA bằng nhân chéo tổng1*số_môn2 với tổng2*số_môn1, dùng long). Duyệt theo từng nhóm cùng GPA, xếp mỗi nhóm vào hạng cao nhất mà nhét cả nhóm vào vẫn không vượt giới hạn floor(n/12), floor(n/3), floor(n/2). In GPA bằng DecimalFormat(\"0.##\") để được 69 và 64.5 như ví dụ mẫu.",
 explain:"Bài này có 2 phần: tính GPA rồi xếp hạng học bổng. GPA là điểm trung bình cộng của các môn: cộng hết điểm lại rồi chia cho số môn. Ví dụ bạn toan học 2 môn được 65 và 64 thì GPA = (65+64)/2 = 64.5. Sau đó xếp tất cả sinh viên theo GPA từ cao xuống thấp; ai bằng điểm nhau thì xếp theo tên a→z. Học bổng chia theo tỉ lệ: A là nhóm 1/12 cao nhất, B là nhóm 1/3 cao nhất (trừ A ra), C là nhóm 1/2 cao nhất (trừ A và B ra). Tỉ lệ này lấy phần nguyên: ví dụ n=14 thì A tối đa 14/12 = 1 người, A+B tối đa 14/3 = 4 người, A+B+C tối đa 14/2 = 7 người. Điểm khó nhất là quy tắc 'cùng GPA thì cùng học bổng': nếu 2 bạn cùng GPA 60 mà chỉ còn 1 suất ở hạng B thì cả 2 cùng rớt xuống hạng C, không được lấy 1 bỏ 1. Vì vậy phải duyệt theo từng nhóm cùng điểm chứ không duyệt từng người. Một lỗi rất hay gặp là so sánh GPA bằng số thực double đã làm tròn — 2 GPA 64.499 và 64.501 làm tròn đều ra 64.5 nhưng gốc thì khác nhau, nên phải so bằng phân số (nhân chéo tử số với mẫu số, dùng long để khỏi tràn). Lỗi thứ hai là in GPA: đề nói làm tròn 2 chữ số nhưng ví dụ in '69' và '64.5', tức là bỏ số 0 thừa ở cuối — trong Java dùng DecimalFormat với mẫu '0.##' sẽ ra đúng như vậy.",
 sampleIn:"14\nnam 1 56\nan 1 56\nngoc 1 60\nduc 1 58\nkhanh 1 53\nvu 1 69\nlinh 1 50\ntien 1 65\ntoan 2 65 64\ntu 1 60\ntrang 1 55\nson 1 55\ncanh 1 50\nlam 1 55",
 sampleOut:"vu 69 A\ntien 65 B\ntoan 64.5 B\nngoc 60 C\ntu 60 C\nduc 58 C",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO 1: doc tung sinh vien: ten, p, p diem -> tong diem (long), so mon
        // TODO 2: sort ON DINH theo GPA goc giam dan (nhan cheo), ten tang dan
        // TODO 3: duyet theo nhom cung GPA, xep vao hang cao nhat ma nhet ca
        //   nhom van khong vuot floor(n/12), floor(n/3), floor(n/2)
        // TODO 4: in ten, GPA (DecimalFormat "0.##"), loai hoc bong
    }
}`,
 tests:[
  {input:"14\nnam 1 56\nan 1 56\nngoc 1 60\nduc 1 58\nkhanh 1 53\nvu 1 69\nlinh 1 50\ntien 1 65\ntoan 2 65 64\ntu 1 60\ntrang 1 55\nson 1 55\ncanh 1 50\nlam 1 55", expected:"vu 69 A\ntien 65 B\ntoan 64.5 B\nngoc 60 C\ntu 60 C\nduc 58 C", hidden:false},
  {input:"12\nphuong 1 50\nminh 1 51\nlan 1 52\nkhanh 1 53\nha 1 54\ngiang 1 55\nem 1 60\ndung 1 70\ncuong 1 80\nbinh 1 90\nan 1 100\nngoc 1 50", expected:"an 100 A\nbinh 90 B\ncuong 80 B\ndung 70 B\nem 60 C\ngiang 55 C", hidden:false},
  {input:"6\na 1 80\nb 1 80\nc 1 70\nd 1 70\ne 1 60\nf 1 50", expected:"a 80 B\nb 80 B\ne 60 C", hidden:false},
  {input:"12\nx 3 100 100 99\ny 2 100 99\nz 1 99\np 1 50\nq 1 50\nr 1 50\ns 1 50\nt 1 50\nu 1 50\nv 1 50\nw 1 50\nk 1 50", expected:"x 99.67 A\ny 99.5 B\nz 99 B", hidden:true}
 ]
},
{
 id:"F241_Q3", phase:3, chapter:"DE_2024_Q1", kind:"Đề thi cuối kì", title:"Đề 2024 Q1 · Câu 3 · Top K sản phẩm lãi ròng cao nhất (20đ)", diff:"Trung bình", tags:["HashMap","top-K","sort"],
 desc:`<p><strong>Đề cuối kì Quý 1 (2024–2025), Câu 3 (20 điểm).</strong> You are given a list of transactions, each of them includes transaction code, product code, selling price, quantity and cost per unit. Your task is to write a program to print top K products which have the highest net income (total revenue − total cost).</p><h3>Input</h3><ul><li>Dòng đầu chứa 2 số nguyên <code>N</code> (số giao dịch) và <code>K</code> (1 ≤ N, K ≤ 10<sup>5</sup>).</li><li><code>N</code> dòng tiếp, mỗi dòng 5 số nguyên: mã giao dịch, mã sản phẩm, giá bán, số lượng, giá vốn mỗi đơn vị. Tất cả không vượt quá 10<sup>9</sup>.</li></ul><h3>Output</h3><p>Danh sách sản phẩm xếp theo lợi nhuận ròng giảm dần, mã sản phẩm tăng dần. Mỗi sản phẩm in 1 dòng: mã sản phẩm và lợi nhuận ròng. Nếu có sản phẩm có cùng lợi nhuận ròng với sản phẩm thứ K thì in cả những sản phẩm đó.</p>`,
 hint:"Lợi nhuận ròng của 1 sản phẩm = tổng qua các giao dịch của (giá bán − giá vốn) × số lượng. Dùng HashMap mã sản phẩm → tổng lợi nhuận (long, vì giá tới 10^9). Sort theo lợi nhuận giảm dần, mã tăng dần; ngưỡng là lợi nhuận của sản phẩm thứ K, in tất cả sản phẩm có lợi nhuận >= ngưỡng.",
 explain:"Bài này thực chất là bài cộng dồn rồi xếp hạng. Mỗi giao dịch bán được một số lượng hàng với giá bán và giá vốn cho trước. Lãi của 1 giao dịch = (giá bán − giá vốn) × số lượng. Ví dụ bán 2 cái giá 1000, vốn 400 thì lãi (1000−400)×2 = 1200. Một sản phẩm có thể xuất hiện trong nhiều giao dịch, nên phải cộng dồn lãi của cùng một mã sản phẩm lại — đây là lúc cần HashMap: khóa là mã sản phẩm, giá trị là tổng lãi đang có; gặp giao dịch nào thì cộng lãi của nó vào đúng mã đó. Sau khi cộng xong, xếp các sản phẩm theo lãi giảm dần, mã tăng dần nếu bằng lãi. 'Top K' ở đây có kèm quy tắc hòa: nếu sản phẩm thứ K lãi 170 mà còn sản phẩm khác cũng lãi 170 thì in luôn cả nó, không cắt ngang nhóm hòa. Lỗi hay gặp nhất là dùng int cho tổng lãi — giá và số lượng đều tới 10^9 nên (giá−vốn)×số lượng có thể tới 10^18, bắt buộc dùng long. Lỗi thứ hai là quên cộng dồn mà ghi đè, hoặc chỉ tính lãi của giao dịch cuối cùng của mỗi sản phẩm.",
 sampleIn:"5 2\n1111 1 1000 2 400\n1112 2 100 1 78\n1113 1 500 10 350\n1114 2 99 1 85\n1115 3 100 2 15",
 sampleOut:"1 2700\n3 170",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        // TODO 1: HashMap ma san pham -> tong loi nhuan (long); moi giao dich
        //   cong (giaBan - giaVon) * soLuong vao dung ma san pham do
        // TODO 2: sort theo loi nhuan giam dan, ma tang dan; nguong = loi
        //   nhuan cua san pham thu K, in tat ca co loi nhuan >= nguong
    }
}`,
 tests:[
  {input:"5 2\n1111 1 1000 2 400\n1112 2 100 1 78\n1113 1 500 10 350\n1114 2 99 1 85\n1115 3 100 2 15", expected:"1 2700\n3 170", hidden:false},
  {input:"4 2\n1 1 100 1 50\n2 2 100 1 50\n3 3 100 1 50\n4 4 10 1 0", expected:"1 50\n2 50\n3 50", hidden:false},
  {input:"3 1\n1 5 10 2 3\n2 5 20 1 5\n3 6 100 1 90", expected:"5 29", hidden:false},
  {input:"2 5\n1 1 10 2 50\n2 2 100 1 10", expected:"2 90\n1 -80", hidden:true}
 ]
},
{
 id:"F241_Q4", phase:3, chapter:"DE_2024_Q1", kind:"Đề thi cuối kì", title:"Đề 2024 Q1 · Câu 4 · Giá bán cho doanh thu cao nhất (20đ)", diff:"Trung bình", tags:["HashMap","sort"],
 desc:`<p><strong>Đề cuối kì Quý 1 (2024–2025), Câu 4 (20 điểm).</strong> You are given a list of transactions, each of them includes transaction code, product code, selling price, and quantity.</p><p>For each product, you must find out the selling price at which the revenue is the highest. If there are more than one product that has the same highest revenue, print the lowest price.</p><h3>Input</h3><ul><li>Dòng đầu chứa 1 số nguyên <code>N</code> — số giao dịch (1 ≤ N ≤ 10<sup>5</sup>).</li><li><code>N</code> dòng tiếp, mỗi dòng 4 số nguyên: mã giao dịch, mã sản phẩm, giá bán, số lượng. Tất cả không vượt quá 10<sup>9</sup>.</li></ul><h3>Output</h3><p>Với mỗi sản phẩm, in ra mã sản phẩm, giá bán cho doanh thu cao nhất và doanh thu cao nhất đó. Danh sách sản phẩm xếp theo mã sản phẩm tăng dần.</p><p><em>Cách tính doanh thu:</em> doanh thu tại một mức giá = giá đó × tổng số lượng đã bán ở đúng mức giá đó (cộng dồn các giao dịch cùng sản phẩm, cùng giá). Nếu nhiều mức giá cho cùng doanh thu cao nhất thì lấy giá thấp nhất.</p>`,
 hint:"Nhóm giao dịch theo (mã sản phẩm, giá bán): doanh thu tại mức giá đó = giá × tổng số lượng. Dùng HashMap lồng nhau hoặc 1 map với khóa là cặp (sản phẩm, giá). Với mỗi sản phẩm, chọn mức giá có doanh thu lớn nhất, hòa thì lấy giá nhỏ hơn. In theo mã sản phẩm tăng dần, dùng long cho doanh thu.",
 explain:"Doanh thu là số tiền thu về, tính bằng giá bán nhân số lượng bán được. Bài này có một chi tiết dễ hiểu nhầm: cùng một sản phẩm có thể bán ở nhiều mức giá khác nhau, và cùng một mức giá có thể xuất hiện trong nhiều giao dịch — vì vậy phải cộng dồn số lượng của cùng một mức giá trước rồi mới nhân với giá. Ví dụ sản phẩm 1 bán giá 1000 được 5 cái, doanh thu 5000; bán giá 500 được 10 cái, doanh thu cũng 5000 — 2 mức giá hòa nhau thì đề bảo lấy giá thấp hơn, tức 500. Cách làm: dùng một bảng băm (HashMap) gom theo cặp (mã sản phẩm, giá bán) để cộng tổng số lượng, rồi với mỗi sản phẩm duyệt qua các mức giá để tìm doanh thu lớn nhất, nhớ kèm quy tắc hòa thì lấy giá nhỏ. Cuối cùng xếp các sản phẩm theo mã tăng dần. Lỗi hay gặp: tính doanh thu theo từng giao dịch riêng lẻ mà không cộng dồn số lượng cùng giá (sẽ ra đáp án sai khi cùng giá xuất hiện nhiều lần), và dùng int cho doanh thu — giá × số lượng có thể tới 10^18 nên phải dùng long.",
 sampleIn:"5\n1111 1 1000 5\n1112 2 100 1\n1113 1 500 10\n1114 2 99 1\n1115 3 100 2",
 sampleOut:"1 500 5000\n2 100 100\n3 100 200",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO 1: gom theo (ma san pham, gia ban): tong so luong (long)
        // TODO 2: voi moi san pham, tim muc gia co doanh thu = gia * tong
        //   so luong lon nhat; hoa thi lay gia nho hon
        // TODO 3: in theo ma san pham tang dan: ma, gia, doanh thu
    }
}`,
 tests:[
  {input:"5\n1111 1 1000 5\n1112 2 100 1\n1113 1 500 10\n1114 2 99 1\n1115 3 100 2", expected:"1 500 5000\n2 100 100\n3 100 200", hidden:false},
  {input:"4\n1 1 100 2\n2 1 100 3\n3 1 200 1\n4 2 50 4", expected:"1 100 500\n2 50 200", hidden:false},
  {input:"3\n1 1 10 10\n2 1 20 5\n3 1 5 20", expected:"1 5 100", hidden:false},
  {input:"1\n99 7 250 4", expected:"7 250 1000", hidden:true}
 ]
},
{
 id:"F242_Q1", phase:3, chapter:"DE_2024_Q2", kind:"Đề thi cuối kì", title:"Đề 2024 Q2 · Câu 1 · Merge Sort (25đ)", diff:"Dễ", tags:["merge sort","sort","đệ quy"],
 desc:`<p><strong>Đề cuối kì Quý 2 (2024–2025), Câu 1 (25 điểm).</strong> Develop the Merge Sort algorithm on an integer list.</p><h3>Input</h3><ul><li>Dòng đầu là số nguyên <code>N</code> (1 ≤ N ≤ 10<sup>6</sup>), số lượng số nguyên.</li><li><code>N</code> dòng tiếp theo, mỗi dòng 1 số nguyên (0 ≤ n<sub>i</sub> ≤ 10<sup>9</sup>).</li></ul><h3>Output</h3><p>In ra <code>N</code> dòng, mỗi dòng 1 số nguyên theo thứ tự tăng dần.</p><p><em>Lưu ý:</em> đề yêu cầu dùng đúng thuật toán Merge Sort (thi thật dùng thuật toán khác sẽ bị 0 điểm). Trên web, máy chấm chỉ kiểm tra output đúng. Đây là cùng 1 câu hỏi với Câu 1 đề Quý 1.</p>`,
 hint:"Chia mảng làm đôi, sắp xếp đệ quy từng nửa rồi trộn 2 nửa đã xếp bằng 2 con trỏ chạy song song. Đọc input bằng Scanner.nextInt() — không cần quan tâm các số nằm trên mấy dòng.",
 explain:"Merge Sort là thuật toán sắp xếp kiểu 'chia để trị'. Ý tưởng rất đơn giản: muốn xếp một dãy dài thì chia nó làm đôi, xếp từng nửa một, rồi trộn 2 nửa đã xếp lại với nhau. Việc trộn 2 dãy đã xếp rất dễ: so sánh phần tử đầu của 2 dãy, lấy số nhỏ hơn ra trước, cứ thế cho tới hết. Ví dụ trộn [1,4] với [2,3]: so 1 với 2 lấy 1, so 4 với 2 lấy 2, so 4 với 3 lấy 3, còn 4 — được [1,2,3,4]. Cứ chia đôi mãi tới khi mỗi nửa chỉ còn 1 phần tử (1 phần tử thì coi như đã xếp xong), rồi trộn ngược lên. Trong Java, phần khó nhất với người mới là phần trộn: cần 1 mảng phụ để chứa kết quả trộn, và 2 con trỏ i, j chạy trên 2 nửa; khi một nửa hết thì chép nốt nửa còn lại. Lỗi hay gặp: quên chép phần còn dư của một nửa sau khi nửa kia hết, hoặc tính sai chỉ số giữa của mảng (mid = (l+r)/2). Một lỗi khác là đọc input: đề cho mỗi số 1 dòng nhưng dùng Scanner.nextInt() thì đọc số nào cũng được, không cần đọc theo dòng. Số trong đề không âm và ≤ 10^9 nên dùng int là đủ.",
 sampleIn:"5\n5\n4\n1\n0\n3",
 sampleOut:"0\n1\n3\n4\n5",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        // TODO: cai dat Merge Sort (chia doi + tron) roi in mang da sap xep,
        // moi so tren 1 dong
    }
}`,
 tests:[
  {input:"5\n5\n4\n1\n0\n3", expected:"0\n1\n3\n4\n5", hidden:false},
  {input:"1\n42", expected:"42", hidden:false},
  {input:"6\n3\n1\n4\n1\n5\n9", expected:"1\n1\n3\n4\n5\n9", hidden:false},
  {input:"4\n9\n7\n5\n3", expected:"3\n5\n7\n9", hidden:true}
 ]
},
{
 id:"F242_Q2", phase:3, chapter:"DE_2024_Q2", kind:"Đề thi cuối kì", title:"Đề 2024 Q2 · Câu 2 · Top K sản phẩm lãi cao nhất (25đ)", diff:"Trung bình", tags:["HashMap","top-K","sort"],
 desc:`<p><strong>Đề cuối kì Quý 2 (2024–2025), Câu 2 (25 điểm).</strong> Your store has n products, each product has unique identity. Given the cost, the price and the number of items you sold last month for each product, find out the top k highest profit products. Note that if some products have the same profit as the k-highest profit product, output them too.</p><h3>Input</h3><ul><li>Dòng đầu chứa 2 số nguyên <code>n</code> và <code>k</code> (k ≤ n ≤ 10<sup>5</sup>).</li><li><code>n</code> dòng tiếp, mỗi dòng: mã sản phẩm, tên sản phẩm, giá bán, giá vốn và số lượng đã bán. Tất cả số nguyên nhỏ hơn 2×10<sup>5</sup>.</li></ul><h3>Output</h3><p>Danh sách top sản phẩm lãi cao nhất, xếp theo tổng lợi nhuận giảm dần, mã sản phẩm tăng dần. Mỗi sản phẩm in 1 dòng: mã sản phẩm, tên sản phẩm và tổng lợi nhuận. Lợi nhuận của 1 sản phẩm = (giá bán − giá vốn) × số lượng.</p>`,
 hint:"Lợi nhuận mỗi sản phẩm = (giá bán − giá vốn) × số lượng. Sort theo lợi nhuận giảm dần, mã tăng dần; ngưỡng là lợi nhuận của sản phẩm thứ K, in tất cả sản phẩm có lợi nhuận >= ngưỡng. Dùng long cho lợi nhuận.",
 explain:"Bài này chỉ có 1 công thức duy nhất: lãi = (giá bán − giá vốn) × số lượng. Ví dụ điện thoại bán 100, vốn 87, bán được 1 cái thì lãi (100−87)×1 = 13. Tính lãi cho từng sản phẩm rồi xếp từ cao xuống thấp, ai bằng lãi nhau thì xếp theo mã tăng dần. 'Top K' ở đây có kèm quy tắc hòa: nếu sản phẩm thứ K lãi 6 mà còn sản phẩm khác cũng lãi 6 thì in luôn cả nó. Lỗi hay gặp: tính nhầm thứ tự giá bán và giá vốn (trong input, giá bán đứng trước giá vốn), hoặc quên nhân với số lượng. Một lỗi khác là đọc nhầm định dạng: mỗi dòng gồm mã (số), tên (chuỗi không dấu cách), giá bán, giá vốn, số lượng — đọc bằng sc.nextInt() cho mã, sc.next() cho tên, rồi 3 số nextInt() nữa. Tên sản phẩm không có dấu cách nên đọc bằng next() là an toàn.",
 sampleIn:"4 2\n1 laptop 10 8 3\n2 watch 20 17 2\n3 phone 100 87 1\n4 glasses 10 9 5",
 sampleOut:"3 phone 13\n1 laptop 6\n2 watch 6",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        // TODO 1: doc tung san pham: id (int), ten (next()), gia ban,
        //   gia von, so luong -> loi nhuan = (giaBan - giaVon) * soLuong
        // TODO 2: sort theo loi nhuan giam dan, id tang dan; nguong = loi
        //   nhuan cua san pham thu K, in tat ca co loi nhuan >= nguong
    }
}`,
 tests:[
  {input:"4 2\n1 laptop 10 8 3\n2 watch 20 17 2\n3 phone 100 87 1\n4 glasses 10 9 5", expected:"3 phone 13\n1 laptop 6\n2 watch 6", hidden:false},
  {input:"5 2\n1 a 10 5 2\n2 b 20 10 1\n1 a 30 20 1\n3 c 5 1 10\n4 d 100 90 1", expected:"3 c 40\n1 a 20", hidden:false},
  {input:"3 1\n1 x 10 0 1\n2 y 10 0 1\n3 z 5 0 1", expected:"1 x 10\n2 y 10", hidden:false},
  {input:"2 2\n1 m 100 200 1\n2 n 50 40 2", expected:"2 n 20\n1 m -100", hidden:true}
 ]
},
{
 id:"F242_Q3", phase:3, chapter:"DE_2024_Q2", kind:"Đề thi cuối kì", title:"Đề 2024 Q2 · Câu 3 · Tính giờ làm việc (25đ)", diff:"Trung bình", tags:["HashMap","sort"],
 desc:`<p><strong>Đề cuối kì Quý 2 (2024–2025), Câu 3 (25 điểm).</strong> Given the list of check-in and check-out time of employees. Output the number of working hours of them.</p><h3>Input</h3><ul><li>Dòng đầu chứa số lượng bản ghi check-in, check-out <code>N</code> (1 &lt; N &lt; 10<sup>5</sup>).</li><li><code>N</code> dòng tiếp, mỗi dòng 2 số nguyên: mã nhân viên và thời điểm check-in/check-out. Các lần ghi giờ của cùng 1 nhân viên xen kẽ nhau: lần 1 là vào, lần 2 là ra, lần 3 là vào, lần 4 là ra...</li></ul><h3>Output</h3><p>Danh sách nhân viên theo mã tăng dần. Mỗi nhân viên in 1 dòng: mã nhân viên và tổng số giờ làm việc.</p><p><em>Cách tính:</em> xếp các mốc giờ của mỗi nhân viên theo thứ tự tăng dần rồi ghép từng cặp (vào, ra): giờ làm = (giờ ra − giờ vào) cộng dồn. Nếu 1 nhân viên có số lần ghi giờ lẻ thì lần cuối chưa có giờ ra nên không tính.</p>`,
 hint:"Dùng HashMap mã nhân viên → danh sách các mốc giờ. Xếp mỗi danh sách tăng dần rồi cộng (giờ[1]−giờ[0]) + (giờ[3]−giờ[2]) + ... In theo mã nhân viên tăng dần.",
 explain:"Mỗi nhân viên có một chuỗi các mốc giờ: lần ghi đầu là giờ vào, lần sau là giờ ra, rồi lại vào, lại ra... Ví dụ nhân viên 1 ghi 8, 12, 13, 17 thì làm 2 ca: 8→12 được 4 giờ, 13→17 được 4 giờ, tổng 8 giờ. Vì vậy việc cần làm là gom các mốc giờ theo từng nhân viên, xếp tăng dần, rồi ghép từng cặp liên tiếp (cặp 1-2, cặp 3-4...) và cộng các hiệu lại. Trong Java, cách gom nhóm tự nhiên nhất là HashMap: khóa là mã nhân viên, giá trị là một ArrayList chứa các mốc giờ; đọc tới đâu thì add giờ đó vào list của nhân viên đó. Sau đó duyệt từng nhân viên, sort list giờ của họ, rồi cộng dồn hiệu từng cặp. Lỗi hay gặp: quên sort mà ghép cặp theo đúng thứ tự input (nếu input không theo thứ tự thời gian sẽ ghép sai cặp), và quên trường hợp số mốc giờ lẻ — lần ghi cuối chưa có giờ ra thì phải bỏ qua, không được ghép nó với mốc nào khác.",
 sampleIn:"6\n1 8\n2 9\n1 12\n1 13\n2 15\n1 17",
 sampleOut:"1 8\n2 6",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO 1: HashMap ma nhan vien -> ArrayList cac moc gio
        // TODO 2: voi moi nhan vien: sort list gio tang dan, cong
        //   (gio[1]-gio[0]) + (gio[3]-gio[2]) + ... (bo qua moc le cuoi neu co)
        // TODO 3: in theo ma nhan vien tang dan: ma va tong gio
    }
}`,
 tests:[
  {input:"6\n1 8\n2 9\n1 12\n1 13\n2 15\n1 17", expected:"1 8\n2 6", hidden:false},
  {input:"4\n3 10\n3 12\n1 5\n1 9", expected:"1 4\n3 2", hidden:false},
  {input:"5\n1 8\n1 9\n1 10\n1 12\n1 14", expected:"1 3", hidden:false},
  {input:"4\n2 20\n1 8\n2 10\n1 18", expected:"1 10\n2 10", hidden:true}
 ]
},
{
 id:"F242_Q4", phase:3, chapter:"DE_2024_Q2", kind:"Đề thi cuối kì", title:"Đề 2024 Q2 · Câu 4 · Robot kho hàng cân bằng tải (25đ)", diff:"Khó", tags:["PriorityQueue","greedy","mô phỏng"],
 desc:`<p><strong>Đề cuối kì Quý 2 (2024–2025), Câu 4 (25 điểm).</strong> A company owns N robots in a warehouse to handle incoming packages. Each robot is uniquely identified by an ID from 1 to N, and at the start of the day, every robot's total processed load is 0. There are M packages arriving in sequence, each with an assigned weight. Every time a package arrives, the system will decide which robot should process it. The company wants to keep the warehouse load balanced at all times, subject to the following rules:</p><ol><li>After a package is processed, the difference between the heaviest-loaded and lightest-loaded robot should be as small as possible.</li><li>If two robots have the same total load, the robot that has handled fewer packages overall is chosen.</li><li>If there is still a tie (same total load and same number of processed packages), the robot with the smaller ID is chosen.</li><li>Once a robot processes one package, it must wait for at least K additional packages in the queue before it is eligible to process another.</li></ol><p>You must output the final total loads processed by each robot after all M packages have been assigned, sorted in descending order first by total load and then by robot ID.</p><h3>Input</h3><ul><li>Dòng đầu chứa 3 số nguyên <code>N</code> — số robot (2 ≤ N ≤ 10<sup>5</sup>), <code>M</code> — số gói hàng (1 ≤ M ≤ 2×10<sup>5</sup>), <code>K</code> — khoảng chờ của mỗi robot (K &lt; N).</li><li>Dòng thứ 2 chứa <code>M</code> số nguyên, mỗi số là khối lượng của 1 gói hàng đến.</li></ul><h3>Output</h3><p><code>N</code> dòng, mỗi dòng chứa mã robot và tổng tải mà robot đó đã xử lý, xếp theo tổng tải giảm dần. Nếu 2 robot có cùng tổng tải thì robot có <strong>mã lớn hơn</strong> in trước.</p><p><em>Luật chờ (quy tắc 4):</em> robot xử lý gói ở vị trí i (tính từ 0) thì phải chờ ít nhất K gói khác đi qua, tức là được nhận gói tiếp theo sớm nhất ở vị trí i+K+1.</p>`,
 hint:"Mô phỏng từng gói theo thứ tự đến. Giữ 3 mảng: tổng tải, số gói đã xử lý, vị trí gói gần nhất mỗi robot đã xử lý. Với mỗi gói, xét các robot đủ điều kiện chờ (vị trí hiện tại − vị trí gần nhất > K), chọn robot có tổng tải nhỏ nhất, hòa thì ít gói hơn, hòa nữa thì mã nhỏ hơn. Cuối cùng sort theo tổng tải giảm dần, mã giảm dần.",
 explain:"Đây là bài mô phỏng: có N robot và M gói hàng đến lần lượt, mỗi gói phải giao cho đúng 1 robot theo 4 quy tắc. Quy tắc 1 nghe phức tạp nhưng thực ra chỉ có nghĩa là 'giao cho robot đang nhẹ tải nhất' — vì giao cho robot nhẹ nhất thì chênh lệch tải sau đó là nhỏ nhất có thể. Nếu nhiều robot cùng nhẹ tải thì so tiếp quy tắc 2 (ai xử lý ít gói hơn thì chọn), vẫn hòa thì quy tắc 3 (mã nhỏ hơn). Quy tắc 4 là 'thời gian nghỉ': robot vừa xử lý 1 gói thì phải chờ K gói khác đi qua mới được nhận tiếp — ví dụ K=1 thì robot xử lý gói số 0 phải chờ tới gói số 2 mới được làm tiếp. Cách làm trong Java: giữ 3 mảng song song — tổng tải của mỗi robot, số gói mỗi robot đã làm, và vị trí gói gần nhất mỗi robot đã làm (để kiểm tra điều kiện chờ). Với mỗi gói đến, duyệt qua các robot đủ điều kiện chờ rồi chọn robot tốt nhất theo thứ tự ưu tiên tải → số gói → mã. Lỗi hay gặp: hiểu sai luật chờ (cho robot làm lại ngay gói sau, hoặc chờ K gói tính cả gói nó vừa làm), và xếp output sai chiều khi hòa tải — đề bảo hòa tải thì mã LỚN hơn in trước, ngược với trực giác. Một lỗi nữa là dùng int cho tổng tải: khối lượng gói không giới hạn rõ trong đề nên dùng long cho an toàn.",
 sampleIn:"4 5 1\n1000 3000 2000 500 3000",
 sampleOut:"1 4000\n2 3000\n3 2000\n4 500",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int m = sc.nextInt();
        int k = sc.nextInt();
        // TODO 1: 3 mang: tong tai (long), so goi da xu ly, vi tri goi gan
        //   nhat da xu ly (khoi tao -1e9)
        // TODO 2: voi moi goi (vi tri i): chon robot du dieu kien cho
        //   (i - viTriGanNhat > K) co tong tai nho nhat, hoa thi it goi hon,
        //   hoa nua thi ma nho hon; cap nhat 3 mang
        // TODO 3: sort theo tong tai giam dan, ma giam dan roi in
    }
}`,
 tests:[
  {input:"4 5 1\n1000 3000 2000 500 3000", expected:"1 4000\n2 3000\n3 2000\n4 500", hidden:false},
  {input:"4 8 2\n10 5 3 20 15 1 6 30", expected:"4 50\n2 20\n1 16\n3 4", hidden:false},
  {input:"2 3 0\n10 20 30", expected:"1 40\n2 20", hidden:false},
  {input:"3 3 2\n5 5 5", expected:"3 5\n2 5\n1 5", hidden:true}
 ]
},
{
 id:"F243_Q1", phase:3, chapter:"DE_2024_Q3", kind:"Đề thi cuối kì", title:"Đề 2024 Q3 · Câu 1 · Quick Sort (30đ)", diff:"Dễ", tags:["quick sort","sort","đệ quy"],
 desc:`<p><strong>Đề cuối kì Quý 3 (2024–2025), Câu 1 (30 điểm).</strong> Develop the Quick Sort algorithm to sort an integer list.</p><h3>Input</h3><ul><li>Dòng đầu chứa 1 số nguyên <code>N</code> (N ≤ 10<sup>5</sup>).</li><li>Dòng thứ 2 chứa <code>N</code> số nguyên.</li></ul><h3>Output</h3><p>In ra dãy số đã sắp xếp theo thứ tự tăng dần, các số cách nhau bởi 1 khoảng trắng.</p><p><em>Lưu ý:</em> đề yêu cầu dùng đúng thuật toán Quick Sort (thi thật dùng thuật toán khác, kể cả hàm sort có sẵn, sẽ bị 0 điểm). Trên web, máy chấm chỉ kiểm tra output đúng.</p>`,
 hint:"Chọn 1 phần tử làm chốt (pivot), đưa các số nhỏ hơn chốt sang trái, lớn hơn sang phải, rồi đệ quy xếp 2 phía. Dùng int[] và partition theo kiểu Lomuto hoặc Hoare; cẩn thận trường hợp nhiều số bằng nhau để không đệ quy vô hạn.",
 explain:"Quick Sort cũng là thuật toán 'chia để trị' nhưng chia theo giá trị chứ không chia theo vị trí. Ý tưởng: chọn 1 số làm 'chốt' (pivot), rồi chia mảng thành 2 phần — phần trái toàn số ≤ chốt, phần phải toàn số ≥ chốt — sau đó xếp đệ quy 2 phần đó. Cách chia (partition) thường làm là dùng 2 con trỏ: một con chạy từ trái tìm số lớn hơn chốt, một con chạy từ phải tìm số nhỏ hơn chốt, gặp thì đổi chỗ cho nhau, tới khi 2 con trỏ gặp nhau thì dừng. Ví dụ mảng [5,4,1,0,3] lấy chốt 3: đổi chỗ để được [1,0,3,4,5] rồi xếp 2 phía [1,0] và [4,5]. Lỗi hay gặp nhất với người mới là partition sai khi có nhiều số bằng chốt — nếu không xử lý cẩn thận, đệ quy có thể không thu nhỏ được mảng và lặp vô hạn (StackOverflowError). Một lỗi khác là chọn chốt cố định là phần tử đầu tiên trên mảng đã gần xếp sẵn: Quick Sort sẽ chậm đi rất nhiều, nên trong thực tế hay chọn chốt ở giữa hoặc ngẫu nhiên. Trong bài này output in trên 1 dòng, các số cách nhau bằng 1 khoảng trắng — nhớ không in thừa khoảng trắng ở cuối dòng.",
 sampleIn:"5\n5 4 1 0 3",
 sampleOut:"0 1 3 4 5",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        // TODO: cai dat Quick Sort (chon pivot + partition + de quy 2 phia)
        // roi in mang da sap xep tren 1 dong, cac so cach nhau 1 khoang trang
    }
}`,
 tests:[
  {input:"5\n5 4 1 0 3", expected:"0 1 3 4 5", hidden:false},
  {input:"1\n7", expected:"7", hidden:false},
  {input:"8\n9 8 7 6 5 4 3 2", expected:"2 3 4 5 6 7 8 9", hidden:false},
  {input:"5\n4 4 4 4 4", expected:"4 4 4 4 4", hidden:true}
 ]
},
{
 id:"F243_Q2", phase:3, chapter:"DE_2024_Q3", kind:"Đề thi cuối kì", title:"Đề 2024 Q3 · Câu 2 · Điểm bài tập (30đ)", diff:"Trung bình", tags:["HashMap","sort","floor"],
 desc:`<p><strong>Đề cuối kì Quý 3 (2024–2025), Câu 2 (30 điểm).</strong> You are a teaching assistant of CSE201. At the end of the semester, you need to evaluate students' performance through exercise assignments.</p><ul><li>There are <code>n</code> students. Each student has a unique id.</li><li>There are <code>p</code> exercises. Each exercise has a unique code.</li><li>Each student can submit an exercise multiple times, and the final score for each exercise is the highest score among all submissions.</li><li>The average score of a student is the mean of scores of all <code>p</code> exercises (exercises not submitted count as 0).</li></ul><h3>Input</h3><ul><li>Dòng đầu chứa 3 số nguyên <code>n</code>, <code>p</code>, <code>m</code> (số lượng sinh viên, số bài tập, số lượng bài nộp).</li><li>Dòng thứ 2 chứa <code>n</code> số nguyên: mã sinh viên.</li><li>Dòng thứ 3 chứa <code>p</code> số nguyên: mã bài tập.</li><li><code>m</code> dòng tiếp, mỗi dòng 3 số nguyên: <code>ni</code> (mã sinh viên), <code>pi</code> (mã bài tập) và <code>si</code> (điểm, 0 ≤ s<sub>i</sub> ≤ 100).</li></ul><h3>Output</h3><p><code>n</code> dòng, mỗi dòng chứa mã sinh viên và điểm trung bình của sinh viên đó, xếp theo mã sinh viên tăng dần. Điểm trung bình là số nguyên, lấy phần nguyên (floor) của trung bình cộng.</p>`,
 hint:"Điểm mỗi (sinh viên, bài tập) là điểm cao nhất trong các lần nộp — dùng HashMap với khóa là cặp (mã sinh viên, mã bài tập), giữ max. Điểm trung bình = tổng điểm của tất cả p bài (bài chưa nộp tính 0) chia p, lấy phần nguyên. In theo mã sinh viên tăng dần.",
 explain:"Bài này có 2 quy tắc cần nắm: thứ nhất, mỗi bài tập chỉ tính lần nộp cao điểm nhất — nộp 70 rồi nộp 90 thì bài đó tính 90, nộp 90 rồi nộp 60 thì vẫn tính 90. Thứ hai, điểm trung bình tính trên TẤT CẢ p bài tập, bài nào chưa nộp thì tính 0 điểm. Ví dụ có 2 bài, bạn A nộp bài 11 được 80 và bài 12 được 90 thì trung bình (80+90)/2 = 85; bạn B chỉ nộp bài 12 được 100 thì trung bình (0+100)/2 = 50. Cách làm trong Java: dùng một bảng băm (HashMap) với khóa là cặp (mã sinh viên, mã bài tập) để lưu điểm cao nhất của từng cặp; khi đọc 1 bài nộp thì so với điểm đang lưu và giữ lại số lớn hơn. Sau đó với mỗi sinh viên, cộng điểm của tất cả p bài (bài nào không có trong map thì tính 0) rồi chia cho p lấy phần nguyên. Lỗi hay gặp: tính trung bình chỉ trên số bài đã nộp (sẽ ra 100 thay vì 50 ở ví dụ trên), hoặc lấy điểm lần nộp cuối cùng thay vì lần cao nhất, hoặc làm tròn thay vì lấy phần nguyên — ví dụ trung bình 99.67 thì đáp án là 99, không phải 100.",
 sampleIn:"2 2 3\n1 2\n11 12\n1 11 80\n1 12 90\n2 12 100",
 sampleOut:"1 85\n2 50",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int p = sc.nextInt();
        int m = sc.nextInt();
        // TODO 1: doc n ma sinh vien, p ma bai tap
        // TODO 2: HashMap (maSV, maBT) -> diem cao nhat (giua cac lan nop)
        // TODO 3: voi moi sinh vien: tong diem p bai (bai chua nop = 0),
        //   trung binh = tong / p (chia nguyen, lay phan nguyen)
        // TODO 4: in theo ma sinh vien tang dan
    }
}`,
 tests:[
  {input:"2 2 3\n1 2\n11 12\n1 11 80\n1 12 90\n2 12 100", expected:"1 85\n2 50", hidden:false},
  {input:"1 2 4\n5\n10 20\n5 10 70\n5 10 90\n5 20 60\n5 20 55", expected:"5 75", hidden:false},
  {input:"2 1 1\n3 4\n7\n3 7 100", expected:"3 100\n4 0", hidden:false},
  {input:"1 3 3\n9\n1 2 3\n9 1 100\n9 2 100\n9 3 99", expected:"9 99", hidden:true}
 ]
},
{
 id:"F243_Q3", phase:3, chapter:"DE_2024_Q3", kind:"Đề thi cuối kì", title:"Đề 2024 Q3 · Câu 3 · Top K tiền ảo lãi cao nhất (20đ)", diff:"Trung bình", tags:["HashMap","top-K","sort"],
 desc:`<p><strong>Đề cuối kì Quý 3 (2024–2025), Câu 3 (20 điểm).</strong> Top Performing Cryptocurrencies: you are given a list of transactions, each of them includes transaction code, product code, selling price, quantity and cost per unit. Your task is to write a program to print top K products which have the highest net income (total revenue − total cost).</p><h3>Input</h3><ul><li>Dòng đầu chứa 2 số nguyên <code>N</code> (số giao dịch) và <code>K</code> (1 ≤ N, K ≤ 10<sup>5</sup>).</li><li><code>N</code> dòng tiếp, mỗi dòng 5 số nguyên: mã giao dịch, mã tiền ảo, giá bán, số lượng, giá vốn mỗi đơn vị. Tất cả không vượt quá 10<sup>9</sup>.</li></ul><h3>Output</h3><p>Danh sách sản phẩm xếp theo lợi nhuận ròng giảm dần, mã sản phẩm tăng dần. Mỗi sản phẩm in 1 dòng: mã sản phẩm và lợi nhuận ròng. Nếu có sản phẩm có cùng lợi nhuận ròng với sản phẩm thứ K thì in cả những sản phẩm đó.</p><p><em>Lưu ý:</em> câu này giống hệt Câu 3 đề Quý 1 (chỉ đổi tên 'sản phẩm' thành 'tiền ảo').</p>`,
 hint:"Lợi nhuận ròng của 1 sản phẩm = tổng qua các giao dịch của (giá bán − giá vốn) × số lượng. Dùng HashMap mã sản phẩm → tổng lợi nhuận (long, vì giá tới 10^9). Sort theo lợi nhuận giảm dần, mã tăng dần; ngưỡng là lợi nhuận của sản phẩm thứ K, in tất cả sản phẩm có lợi nhuận >= ngưỡng.",
 explain:"Bài này thực chất là bài cộng dồn rồi xếp hạng. Mỗi giao dịch bán được một số lượng hàng với giá bán và giá vốn cho trước. Lãi của 1 giao dịch = (giá bán − giá vốn) × số lượng. Ví dụ bán 2 cái giá 1000, vốn 400 thì lãi (1000−400)×2 = 1200. Một sản phẩm có thể xuất hiện trong nhiều giao dịch, nên phải cộng dồn lãi của cùng một mã sản phẩm lại — đây là lúc cần HashMap: khóa là mã sản phẩm, giá trị là tổng lãi đang có; gặp giao dịch nào thì cộng lãi của nó vào đúng mã đó. Sau khi cộng xong, xếp các sản phẩm theo lãi giảm dần, mã tăng dần nếu bằng lãi. 'Top K' ở đây có kèm quy tắc hòa: nếu sản phẩm thứ K lãi 170 mà còn sản phẩm khác cũng lãi 170 thì in luôn cả nó, không cắt ngang nhóm hòa. Lỗi hay gặp nhất là dùng int cho tổng lãi — giá và số lượng đều tới 10^9 nên (giá−vốn)×số lượng có thể tới 10^18, bắt buộc dùng long. Lỗi thứ hai là quên cộng dồn mà ghi đè, hoặc chỉ tính lãi của giao dịch cuối cùng của mỗi sản phẩm.",
 sampleIn:"5 2\n1111 1 1000 2 400\n1112 2 100 1 78\n1113 1 500 10 350\n1114 2 99 1 85\n1115 3 100 2 15",
 sampleOut:"1 2700\n3 170",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        // TODO 1: HashMap ma san pham -> tong loi nhuan (long); moi giao dich
        //   cong (giaBan - giaVon) * soLuong vao dung ma san pham do
        // TODO 2: sort theo loi nhuan giam dan, ma tang dan; nguong = loi
        //   nhuan cua san pham thu K, in tat ca co loi nhuan >= nguong
    }
}`,
 tests:[
  {input:"5 2\n1111 1 1000 2 400\n1112 2 100 1 78\n1113 1 500 10 350\n1114 2 99 1 85\n1115 3 100 2 15", expected:"1 2700\n3 170", hidden:false},
  {input:"4 2\n1 1 100 1 50\n2 2 100 1 50\n3 3 100 1 50\n4 4 10 1 0", expected:"1 50\n2 50\n3 50", hidden:false},
  {input:"3 1\n1 5 10 2 3\n2 5 20 1 5\n3 6 100 1 90", expected:"5 29", hidden:false},
  {input:"2 5\n1 1 10 2 50\n2 2 100 1 10", expected:"2 90\n1 -80", hidden:true}
 ]
},
{
 id:"F243_Q4", phase:3, chapter:"DE_2024_Q3", kind:"Đề thi cuối kì", title:"Đề 2024 Q3 · Câu 4 · Thẻ thành viên (20đ)", diff:"Khó", tags:["sort","cửa sổ thời gian","làm tròn"],
 desc:`<p><strong>Đề cuối kì Quý 3 (2024–2025), Câu 4 (20 điểm).</strong> A member card of a supermarket: The discount rate is calculated based on the customer's total spending during the 365 days preceding the transaction date:</p><table border="1" cellpadding="4" cellspacing="0"><tr><th>Total spending (VND)</th><th>Discount</th></tr><tr><td>≥ 5,000,000</td><td>5%</td></tr><tr><td>≥ 10,000,000</td><td>10%</td></tr><tr><td>≥ 20,000,000</td><td>12%</td></tr><tr><td>≥ 50,000,000</td><td>15%</td></tr><tr><td>≥ 100,000,000</td><td>17%</td></tr><tr><td>≥ 200,000,000</td><td>20%</td></tr><tr><td>≥ 300,000,000</td><td>22%</td></tr><tr><td>≥ 500,000,000</td><td>25%</td></tr></table><p>Given a list of transactions, compute the total amount of money the customer can save with a member card.</p><h3>Input</h3><ul><li>Dòng đầu chứa 1 số nguyên <code>N</code> — số giao dịch (1 ≤ N ≤ 10<sup>5</sup>).</li><li><code>N</code> dòng tiếp, mỗi dòng 3 số nguyên: <code>Ci</code> — số tiền khách trả (sau khi đã giảm giá), <code>Ti</code> — ngày giao dịch, <code>Pi</code> — mã sản phẩm (không dùng).</li></ul><h3>Output</h3><p>In ra tổng số tiền tiết kiệm được (làm tròn tới số nguyên gần nhất). Chi tiết xem bên dưới.</p><p><em>Cách tính (đã kiểm chứng với cả 3 ví dụ trong đề):</em> với mỗi giao dịch tại ngày T, cộng tổng tiền đã trả trong cửa sổ <strong>[T−365, T)</strong> — tức là các giao dịch trước đó, kể cả giao dịch đúng 365 ngày trước, không kể giao dịch cùng ngày (các giao dịch cùng ngày không tính cho nhau). Tổng chi tiêu đó quyết định mức giảm giá d% của giao dịch hiện tại theo bảng trên. Số tiền tiết kiệm của giao dịch đó = Ci × d / (100 − d) — vì Ci là số tiền ĐÃ GIẢM, còn giá gốc = Ci × 100/(100−d) nên phần tiết kiệm = giá gốc − Ci. Cộng dồn tiền tiết kiệm của tất cả giao dịch rồi làm tròn tới số nguyên gần nhất MỘT LẦN ở cuối (không làm tròn từng giao dịch).</p>`,
 hint:"Xử lý giao dịch theo ngày tăng dần. Giữ tổng chi tiêu trong cửa sổ trượt [T−365, T): khi tới ngày T, cộng các giao dịch của ngày T vào tổng SAU khi đã tính xong mọi giao dịch của ngày T (để giao dịch cùng ngày không tính cho nhau), và trừ các giao dịch có ngày < T−365. Mức giảm tra theo bảng; tiền tiết kiệm mỗi giao dịch = Ci * d / (100 − d) (dùng double), cộng dồn rồi Math.round ở cuối.",
 explain:"Thẻ thành viên giảm giá theo tổng tiền khách đã chi trong 365 ngày trước đó: chi càng nhiều thì mức giảm càng cao, từ 5% tới 25%. Điểm tinh tế nhất là cách tính tiền tiết kiệm: đề cho Ci là số tiền khách THỰC TẾ trả, tức là đã trừ giảm giá rồi. Ví dụ giảm 5% mà khách trả 7.000.000 thì giá gốc là 7.000.000 × 100/95 ≈ 7.368.421, phần tiết kiệm là 368.421 — công thức là Ci × d/(100−d). Lỗi hay gặp là lấy Ci × d/100 (tính trên số tiền đã giảm, ra 350.000 — sai). Điểm tinh tế thứ hai là cửa sổ 365 ngày: chỉ tính các giao dịch TRƯỚC ngày hiện tại, kể cả giao dịch đúng 365 ngày trước, và các giao dịch cùng ngày không tính cho nhau. Ví dụ 3 giao dịch ngày 1, 2, 3 cùng 7 triệu: giao dịch ngày 2 chỉ được tính chi tiêu của ngày 1 (7 triệu → giảm 5%), giao dịch ngày 3 tính ngày 1+2 (14 triệu → giảm 10%). Cách làm hiệu quả: sort giao dịch theo ngày, dùng 2 con trỏ trượt (sliding window) để duy trì tổng chi tiêu trong cửa sổ, xử lý từng ngày một — cộng các giao dịch của ngày đó vào tổng SAU khi tính xong ngày đó. Tổng tiền có thể rất lớn (tới 10^5 giao dịch × tiền lớn) nên dùng long cho tổng chi tiêu, double cho tiền tiết kiệm, và chỉ làm tròn 1 lần ở cuối bằng Math.round.",
 sampleIn:"3\n7000000 1 1111\n7000000 2 1111\n7000000 3 1111",
 sampleOut:"1315789",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO 1: doc cac giao dich (Ci, Ti), bo qua Pi; sort theo Ti
        // TODO 2: cua so truot [T-365, T): duyet theo tung ngay; khi tinh
        //   giao dich ngay T thi tong chi tieu chi gom cac ngay < T va >= T-365;
        //   cong giao dich ngay T vao tong SAU khi tinh xong ngay do
        // TODO 3: muc giam d theo bang; tiet kiem moi giao dich = Ci * d /
        //   (100 - d) (double); cong don roi Math.round o cuoi
    }
}`,
 tests:[
  {input:"3\n7000000 1 1111\n7000000 2 1111\n7000000 3 1111", expected:"1315789", hidden:false},
  {input:"1\n7000000 1 1111", expected:"368421", hidden:false},
  {input:"2\n7000000 1 1111\n7000000 2 1111", expected:"1257310", hidden:false},
  {input:"3\n50000000 1 1111\n50000000 2 1111\n50000000 3 1111", expected:"19064493", hidden:true},
  {input:"3\n6000000 1 1111\n6000000 366 1111\n6000000 367 1111", expected:"631579", hidden:true}
 ]
},
{
 id:"F244_Q1", phase:3, chapter:"DE_2024_Q4", kind:"Đề thi cuối kì", title:"Đề 2024 Q4 · Câu 1 · Đếm nghịch thế (30đ)", diff:"Khó", tags:["nghịch thế","merge sort","long"],
 desc:`<p><strong>Đề cuối kì Quý 4 (2024–2025), Câu 1 (30 điểm).</strong> A sequence of integers is constructed as follows:</p><ul><li>array[0] = (A × A) % P</li><li>array[i] = (array[i−1] × A) % P</li></ul><p>Given a sequence, calculate the number of pairs of indices (i, j) such that i &lt; j and array[i] &gt; array[j]. This number is called the number of inversions.</p><h3>Input</h3><ul><li>Dòng đầu chứa số nguyên <code>T</code> — số test case (T ≤ 10).</li><li>Mỗi test case 1 dòng gồm 3 số nguyên: <code>N</code> (1 ≤ N ≤ 10<sup>5</sup>), <code>A</code> (1 ≤ A ≤ 10<sup>9</sup>), <code>P</code> (1 ≤ P ≤ 10<sup>9</sup>).</li></ul><h3>Output</h3><p>Với mỗi test case, in ra số nghịch thế trên 1 dòng.</p><p><em>Lưu ý:</em> A có thể tới 10<sup>9</sup> nên A×A tới 10<sup>18</sup> — phải dùng <code>long</code> khi nhân, không dùng <code>int</code>. Ví dụ mẫu trong đề (N=70 và N=63) quá lớn nên chưa được kiểm chứng độc lập bằng tay — giữ nguyên số trong đề.</p>`,
 hint:"Sinh mảng theo công thức rồi đếm nghịch thế bằng Merge Sort đếm (khi trộn, mỗi lần lấy phần tử ở nửa phải trước phần tử nửa trái thì cộng thêm số phần tử còn lại của nửa trái). Dùng long cho cả phép nhân A×A và số nghịch thế (tối đa ~N²/2). Đừng đếm bằng 2 vòng lặp lồng nhau với N=10^5.",
 explain:"Một cặp nghịch thế là cặp 2 số mà số đứng trước lớn hơn số đứng sau: ví dụ [9,7,1,3,9] có các cặp nghịch thế (9,7), (9,1), (9,3), (7,1), (7,3) — tổng 5 cặp. Bài này cho công thức sinh ra dãy số: số đầu là A² chia dư P, các số sau bằng số trước nhân A rồi chia dư P. Ví dụ A=3, P=10: số đầu 9, rồi 9×3=27 dư 10 là 7, 7×3=21 dư 10 là 1, 1×3=3, 3×3=9 — được [9,7,1,3,9]. Sau khi có dãy thì đếm nghịch thế. Cách đếm ngây thơ là 2 vòng lặp so từng cặp — với N=10^5 thì có tới 10^10 cặp, máy không chạy nổi. Cách đúng là đếm trong lúc Merge Sort: khi trộn 2 nửa đã xếp, nếu lấy 1 số ở nửa phải ra trước thì số đó nhỏ hơn TẤT CẢ các số còn lại của nửa trái, nên cộng luôn số lượng đó vào đáp án. Ví dụ trộn [1,9] với [3,7]: lấy 1 (trái), rồi lấy 3 (phải) — vì 3 nhỏ hơn 9 còn lại ở trái nên cộng 1; lấy 7 (phải) — 7 nhỏ hơn 9 nên cộng 1 nữa; tổng 2 nghịch thế trong lần trộn này. Lỗi hay gặp nhất: dùng int để tính A×A — A tới 10^9 nên A² tới 10^18, vượt xa int (2×10^9), phải dùng long. Lỗi thứ hai: số nghịch thế tối đa ~ N²/2 ≈ 5×10^9, cũng vượt int, nên đáp án cũng phải là long.",
 sampleIn:"2\n70 1356 1000000297\n63 159 1000002937",
 sampleOut:"1230\n856",
 template:`import java.util.*;

public class Main {
    static long inv;
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        // TODO 1: moi test case doc N, A, P (long); sinh mang theo cong thuc:
        //   a[0] = (A*A) % P; a[i] = (a[i-1]*A) % P (nhan bang long)
        // TODO 2: dem nghich the bang Merge Sort dem (khi tron, lay phan tu
        //   nua phai truoc thi cong them so phan tu con lai cua nua trai)
        // TODO 3: in so nghich the (long) moi test case 1 dong
    }
}`,
 tests:[
  {input:"2\n70 1356 1000000297\n63 159 1000002937", expected:"1230\n856", hidden:false},
  {input:"1\n5 3 10", expected:"5", hidden:false},
  {input:"1\n4 5 7", expected:"4", hidden:false},
  {input:"1\n5 2 100", expected:"0", hidden:false},
  {input:"2\n1 7 100\n3 2 5", expected:"0\n3", hidden:true}
 ]
},
{
 id:"F244_Q2", phase:3, chapter:"DE_2024_Q4", kind:"Đề thi cuối kì", title:"Đề 2024 Q4 · Câu 2 · Học bổng top 2 (30đ)", diff:"Trung bình", tags:["sort","GPA","top-K"],
 desc:`<p><strong>Đề cuối kì Quý 4 (2024–2025), Câu 2 (30 điểm).</strong> At the end of the semester, the school wants to give 2 scholarships to the top 2 students with the highest average score.</p><h3>Input</h3><ul><li>Dòng đầu chứa số sinh viên <code>n</code>.</li><li><code>n</code> dòng tiếp, mỗi dòng 1 sinh viên: tên, <code>m</code> số môn học, rồi <code>m</code> điểm số.</li></ul><h3>Output</h3><p>Tên của 2 sinh viên có điểm trung bình cao nhất, mỗi tên 1 dòng, xếp theo điểm trung bình giảm dần. Nếu có nhiều sinh viên cùng điểm trung bình thì ưu tiên sinh viên xuất hiện trước trong input (lấy theo đúng thứ tự input, ổn định).</p>`,
 hint:"Điểm trung bình = tổng điểm / số môn. So sánh 2 GPA bằng nhân chéo (tổng1×số_môn2 với tổng2×số_môn1, dùng long) để khỏi sai số double. Sort ỔN ĐỊNH theo GPA giảm dần (Collections.sort / Arrays.sort trên object là ổn định) rồi lấy 2 người đầu. Chỉ in tên.",
 explain:"Bài này đơn giản hơn bài học bổng A/B/C ở đề Quý 1 nhiều: chỉ cần tìm 2 người có điểm trung bình cao nhất. Điểm trung bình = tổng điểm các môn chia cho số môn. Ví dụ bạn Tu học 3 môn được 90, 90, 100 thì trung bình (90+90+100)/3 = 93.33; bạn Dung học 3 môn 80, 90, 85 thì trung bình 85 — Tu cao hơn Dung. Quy tắc hòa: nếu 2 người bằng điểm nhau thì ai xuất hiện trước trong input thì xếp trước — ví dụ An và Binh cùng 80 thì An (nhập trước) đứng trước Binh. Trong Java, cách an toàn nhất là sort ỔN ĐỊNH (stable sort): các hàm sort có sẵn của Java (Arrays.sort trên mảng object, Collections.sort trên List) đều là sort ổn định, tức là phần tử bằng nhau giữ nguyên thứ tự ban đầu. Lỗi hay gặp: so sánh điểm trung bình bằng double — 2 GPA 63.333... và 63.334 tính bằng double có thể bị sai số làm tròn làm lệch thứ tự; cách đúng là so sánh phân số bằng nhân chéo: so tổng1×số_môn2 với tổng2×số_môn1, dùng long để khỏi tràn. Lỗi thứ hai: tính trung bình bằng phép chia nguyên (tổng/số_môn) sẽ mất phần thập phân — ví dụ 190/3 = 63 thay vì 63.33 — may mắn là so sánh bằng nhân chéo không cần chia nên tránh được lỗi này.",
 sampleIn:"5\nDai 3 60 50 70\nHuy 3 80 70 90\nTan 3 60 60 70\nTu 3 90 90 100\nDung 3 80 90 85",
 sampleOut:"Tu\nDung",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO 1: doc tung sinh vien: ten, m, m diem -> tong diem (long)
        // TODO 2: sort ON DINH theo GPA goc giam dan (nhan cheo bang long)
        // TODO 3: in ten 2 nguoi dau tien, moi ten 1 dong
    }
}`,
 tests:[
  {input:"5\nDai 3 60 50 70\nHuy 3 80 70 90\nTan 3 60 60 70\nTu 3 90 90 100\nDung 3 80 90 85", expected:"Tu\nDung", hidden:false},
  {input:"1\nAn 3 90 90 90", expected:"An", hidden:false},
  {input:"3\nAn 1 90\nBinh 1 80\nCuong 1 80", expected:"An\nBinh", hidden:false},
  {input:"4\nA 2 50 50\nB 2 60 40\nC 1 50\nD 3 50 50 50", expected:"A\nB", hidden:true}
 ]
},
{
 id:"F244_Q3", phase:3, chapter:"DE_2024_Q4", kind:"Đề thi cuối kì · Debugging", title:"Đề 2024 Q4 · Câu 3 · Chia mảng cân bằng (debugging) (20đ)", diff:"Khó", tags:["binary search","debugging","chia mảng"],
 desc:`<p><strong>Đề cuối kì Quý 4 (2024–2025), Câu 3 (20 điểm) — bài DEBUGGING.</strong> Given a positive integer array A of size N and an integer K (K ≤ N), split the array into at most K contiguous segments (each element belongs to exactly one segment) such that the largest segment sum is minimized. Print this minimized largest segment sum.</p><p>Ví dụ: A = [2, 3, 1, 4, 6], K = 3. Chia thành [2,3] | [1,4] | [6] thì các tổng đoạn là 5, 5, 6 → tổng đoạn lớn nhất là 6. Không có cách chia nào cho tổng lớn nhất nhỏ hơn 6.</p><h3>Input</h3><ul><li>Dòng đầu chứa 2 số nguyên <code>N</code> và <code>K</code>.</li><li>Dòng thứ 2 chứa <code>N</code> số nguyên dương.</li></ul><h3>Output</h3><p>In ra tổng đoạn lớn nhất nhỏ nhất có thể (chỉ in số, không in thêm chữ).</p><p><em>Nhiệm vụ debugging:</em> code mẫu dưới đây có lỗi — hãy tìm và sửa các lỗi đó. <strong>Không cần viết lại từ đầu</strong>: thuật toán đúng đã có sẵn (tìm kiếm nhị phân trên đáp án + hàm kiểm tra), chỉ cần sửa những chỗ sai.</p>`,
 hint:"Thuật toán đúng: tìm kiếm nhị phân trên đáp án X (từ max(A) tới sum(A)); hàm kiểm tra đếm xem cần bao nhiêu đoạn nếu mỗi đoạn ≤ X. Các lỗi trong code mẫu: đọc thừa 1 số (i <= N), biên tìm kiếm sai (low=0, high=max), low = mid gây lặp vô hạn, in thêm chữ 'Answer is: ', và hàm kiểm tra không tính đoạn cuối cùng. Sửa từng lỗi một rồi chạy thử với ví dụ mẫu.",
 explain:"Bài này là bài toán 'chia mảng sao cho đoạn nặng nhất nhẹ nhất có thể'. Ví dụ mảng [2,3,1,4,6] chia tối đa 3 đoạn: nếu chia [2,3,1] | [4] | [6] thì tổng các đoạn là 6, 4, 6 → đoạn nặng nhất là 6; không chia nào tốt hơn được. Cách giải chuẩn là tìm kiếm nhị phân trên đáp án: đoán 1 số X (tổng đoạn lớn nhất cho phép), rồi kiểm tra xem có chia được mảng thành tối đa K đoạn mà mỗi đoạn ≤ X không — việc kiểm tra này rất dễ: duyệt mảng, cộng dồn vào đoạn hiện tại, khi cộng thêm 1 số mà vượt X thì cắt đoạn mới. Nếu chia được với ≤ K đoạn thì X đủ lớn, thử X nhỏ hơn; nếu không thì phải tăng X. Biên tìm kiếm: X nhỏ nhất phải bằng số lớn nhất trong mảng (vì 1 số đơn lẻ cũng là 1 đoạn), X lớn nhất bằng tổng cả mảng. Đây là bài debugging nên code mẫu đã có sẵn thuật toán này, chỉ bị cài 5 lỗi: (1) vòng đọc dùng i <= N nên đọc thừa 1 số và tràn mảng; (2) biên tìm kiếm đặt low=0, high=max — ngược hẳn với biên đúng low=max, high=sum; (3) trong nhánh else ghi low = mid thay vì low = mid+1 nên khi mid == low thì vòng lặp quay mãi không thoát; (4) in thêm chữ 'Answer is: ' trong khi máy chấm chỉ so đúng con số; (5) hàm kiểm tra đếm số lần cắt mà quên cộng đoạn cuối cùng — ví dụ mảng chia làm 3 đoạn thì chỉ đếm được 2 lần cắt, nên phải trả về segments+1 <= K (hoặc bắt đầu đếm từ 1). Khi debug, hãy sửa từng lỗi một và chạy thử với ví dụ mẫu sau mỗi lần sửa — đừng sửa hết một lúc rồi mới chạy, vì nếu còn sai sẽ không biết lỗi nào chưa sửa.",
 sampleIn:"5 3\n2 3 1 4 6",
 sampleOut:"6",
 template:`import java.util.*;

public class Q3 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int N = sc.nextInt();
        int K = sc.nextInt();
        int[] A = new int[N];
        for (int i = 0; i <= N; i++) {
            A[i] = sc.nextInt();
        }
        int max = 0, sum = 0;
        for (int i = 0; i < N; i++) {
            max = Math.max(max, A[i]);
            sum += A[i];
        }
        int low = 0, high = max, ans = max;
        while (low <= high) {
            int mid = (low + high) / 2;
            if (canSplit(A, mid, K)) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid;
            }
        }
        System.out.println("Answer is: " + ans);
    }

    static boolean canSplit(int[] A, int limit, int K) {
        int segments = 0, current = 0;
        for (int i = 0; i < A.length; i++) {
            if (current + A[i] > limit) {
                segments++;
                current = A[i];
            } else {
                current += A[i];
            }
        }
        return segments <= K;
    }
}`,
 tests:[
  {input:"5 3\n2 3 1 4 6", expected:"6", hidden:false},
  {input:"4 1\n1 2 3 4", expected:"10", hidden:false},
  {input:"4 4\n5 1 4 2", expected:"5", hidden:false},
  {input:"6 2\n10 20 30 40 50 60", expected:"110", hidden:false},
  {input:"1 1\n42", expected:"42", hidden:true},
  {input:"3 2\n7 7 7", expected:"14", hidden:true}
 ]
},
{
 id:"F244_Q4", phase:3, chapter:"DE_2024_Q4", kind:"Đề thi cuối kì", title:"Đề 2024 Q4 · Câu 4 · Robot cắt cỏ (20đ)", diff:"Trung bình", tags:["HashMap","sort","mô phỏng"],
 desc:`<p><strong>Đề cuối kì Quý 4 (2024–2025), Câu 4 (20 điểm).</strong> A company has N robots to mow the grass. Each record includes the date, the robot's ID and the width/length of the grass area it mowed (area = width × length). For each day, find the most efficient robot(s) of the day.</p><h3>Input</h3><ul><li>Dòng đầu chứa số nguyên <code>N</code> — số bản ghi (1 ≤ N ≤ 10<sup>5</sup>).</li><li><code>N</code> dòng tiếp, mỗi dòng 4 số nguyên: ngày (số nguyên), mã robot, chiều rộng, chiều dài.</li></ul><h3>Output</h3><p>Với MỌI ngày từ ngày sớm nhất tới ngày muộn nhất trong input, in ra 1 dòng cho mỗi robot hiệu quả nhất trong ngày đó: ngày, mã robot và diện tích đã cắt. Nếu nhiều robot cùng hiệu quả nhất trong 1 ngày thì in tất cả, xếp theo mã robot tăng dần. Ngày nào không có bản ghi thì in <code>ngày 0 0</code>.</p><p><em>Cách tính:</em> hiệu quả của 1 robot trong 1 ngày = TỔNG diện tích (rộng × dài) của tất cả các bản ghi của robot đó trong ngày đó.</p>`,
 hint:"Dùng HashMap (ngày, robot) → tổng diện tích (long), và ghi lại ngày nhỏ nhất/lớn nhất. Với mỗi ngày từ min tới max, tìm diện tích lớn nhất trong ngày rồi in mọi robot đạt diện tích đó, xếp theo mã tăng dần; ngày không có bản ghi thì in 'ngày 0 0'.",
 explain:"Bài này là bài gom nhóm 2 lớp: trước hết gom theo ngày, trong mỗi ngày gom theo robot. Hiệu quả của 1 robot trong 1 ngày là TỔNG diện tích nó cắt trong ngày đó — ví dụ robot 1 ngày 10 cắt 2 mảnh 20×200=4000 và 5×5=25 thì tổng là 4025, không phải chỉ lấy mảnh lớn nhất. Trong Java, cách gom tự nhiên là dùng HashMap với khóa là cặp (ngày, mã robot) và giá trị là tổng diện tích đang có; đọc tới bản ghi nào thì cộng diện tích của nó vào đúng cặp đó. Sau đó duyệt từng ngày từ ngày sớm nhất tới ngày muộn nhất — CHÚ Ý: phải in cả những ngày không có bản ghi nào, dạng 'ngày 0 0', ví dụ ngày 11 và 13 trong ví dụ mẫu. Với mỗi ngày có dữ liệu, tìm diện tích lớn nhất rồi in tất cả robot đạt diện tích đó, xếp theo mã tăng dần. Lỗi hay gặp: quên in các ngày trống (chỉ in ngày có dữ liệu), tính diện tích bằng int trong khi rộng×dài và tổng nhiều mảnh có thể vượt int — nên dùng long, và lấy mảnh lớn nhất thay vì cộng dồn tất cả các mảnh của cùng 1 robot trong 1 ngày.",
 sampleIn:"8\n10 1 20 200\n10 2 10 150\n12 3 18 100\n14 2 20 180\n14 4 30 80\n14 3 40 90\n16 4 15 90\n16 1 10 180",
 sampleOut:"10 1 4000\n11 0 0\n12 3 1800\n13 0 0\n14 2 3600\n14 3 3600\n15 0 0\n16 1 1800",
 template:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO 1: HashMap (ngay, robot) -> tong dien tich (long); ghi lai
        //   ngay nho nhat va lon nhat
        // TODO 2: voi moi ngay tu min den max: tim dien tich lon nhat trong
        //   ngay; in moi robot dat dien tich do (ma tang dan); ngay khong co
        //   ban ghi thi in "ngay 0 0"
    }
}`,
 tests:[
  {input:"8\n10 1 20 200\n10 2 10 150\n12 3 18 100\n14 2 20 180\n14 4 30 80\n14 3 40 90\n16 4 15 90\n16 1 10 180", expected:"10 1 4000\n11 0 0\n12 3 1800\n13 0 0\n14 2 3600\n14 3 3600\n15 0 0\n16 1 1800", hidden:false},
  {input:"3\n5 1 10 10\n5 1 5 5\n5 2 20 10", expected:"5 2 200", hidden:false},
  {input:"1\n7 3 2 3", expected:"7 3 6", hidden:false},
  {input:"2\n1 2 10 10\n1 1 5 20", expected:"1 1 100\n1 2 100", hidden:true}
 ]
}
];
