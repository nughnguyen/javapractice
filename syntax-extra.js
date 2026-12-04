// Bai tap cu phap bo sung (Giai doan 1): ArrayList, Map, Queue, user-defined type.
// Nap vao PROBLEMS trong index.html (giong EXAM_Q2 / EXAM_Q4).
var SYNTAX_EXTRA = [
{
 id:"MAU3", phase:1, kind:"Viết theo mẫu", title:"Mẫu 3 · ArrayList: remove theo vị trí", diff:"Dễ", tags:["ArrayList","remove","size()"],
 desc:"<p>Cho một danh sách số nguyên. Hãy xóa phần tử tại vị trí <code>k</code> (đánh số từ 0), rồi in danh sách còn lại và số phần tử.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li>Dòng 2: <code>n</code> số nguyên.</li><li>Dòng 3: số nguyên <code>k</code> — vị trí cần xóa (luôn hợp lệ).</li></ul><h3>Output</h3><ul><li>Dòng 1: danh sách sau khi xóa, định dạng ArrayList.</li><li>Dòng 2: <code>size = </code> kèm số phần tử còn lại.</li></ul>",
 hint:"Dùng remove(k) để xóa theo vị trí (khác với remove theo giá trị — muốn xóa theo giá trị thì dùng remove(Integer.valueOf(x))). Sau đó in trực tiếp danh sách và dùng size() để đếm.",
 sampleIn:"5\n1 2 3 4 5\n2",
 sampleOut:"[1, 2, 4, 5]\nsize = 4",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        ArrayList<Integer> ds = new ArrayList<>();\n        for (int i = 0; i < n; i++) ds.add(sc.nextInt());\n        int k = sc.nextInt();\n        // TODO 1: xoa phan tu tai vi tri k\n        // TODO 2: in danh sach con lai\n        // TODO 3: in dong \"size = ...\" (dung ds.size())\n    }\n}",
 tests:[
  {input:"5\n1 2 3 4 5\n2", expected:"[1, 2, 4, 5]\nsize = 4", hidden:false},
  {input:"3\n7 8 9\n0", expected:"[8, 9]\nsize = 2", hidden:false},
  {input:"4\n5 5 5 5\n3", expected:"[5, 5, 5]\nsize = 3", hidden:false},
  {input:"1\n9\n0", expected:"[]\nsize = 0", hidden:true}
 ]
},
{
 id:"TRONG3", phase:1, kind:"Điền chỗ trống", title:"Điền trống 3 · ArrayList: indexOf, contains, set", diff:"Dễ", tags:["indexOf","contains","set","điền tên hàm"],
 desc:"<p>Khung code trong editor còn <strong>3 chỗ trống</strong> <code>___</code> là tên hàm của ArrayList bị lấy đi. Điền đúng tên hàm vào từng chỗ (xem chú thích <code>CHO TRONG 1/2/3</code>) để chương trình chạy đúng.</p><p>Chương trình cần làm: đọc danh sách và hai số <code>x y</code>; tìm vị trí đầu tiên của <code>x</code>, nếu có thì thay nó bằng <code>y</code>; in danh sách và vị trí tìm được (không thấy thì in <code>-1</code>).</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li>Dòng 2: <code>n</code> số nguyên.</li><li>Dòng 3: hai số nguyên <code>x y</code>.</li></ul><h3>Output</h3><ul><li>Dòng 1: danh sách sau khi thay (hoặc giữ nguyên nếu không thấy <code>x</code>).</li><li>Dòng 2: <code>vi tri = </code> kèm vị trí của <code>x</code> (hoặc <code>-1</code>).</li></ul>",
 hint:"Ba hàm cần điền: tìm vị trí đầu tiên của một giá trị, kiểm tra danh sách có chứa giá trị đó không, và thay phần tử tại một vị trí bằng giá trị mới. Nhớ indexOf trả về -1 khi không thấy.",
 sampleIn:"4\n1 2 3 4\n3 99",
 sampleOut:"[1, 2, 99, 4]\nvi tri = 2",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        ArrayList<Integer> ds = new ArrayList<>();\n        for (int i = 0; i < n; i++) ds.add(sc.nextInt());\n        int x = sc.nextInt();\n        int y = sc.nextInt();\n        int idx = ds.___(x);          // CHO TRONG 1: vi tri dau tien cua x (-1 neu khong co)\n        boolean co = ds.___(x);       // CHO TRONG 2: ds co chua x khong\n        if (co) ds.___(idx, y);       // CHO TRONG 3: thay phan tu tai idx bang y\n        System.out.println(ds);\n        System.out.println(\"vi tri = \" + idx);\n    }\n}",
 tests:[
  {input:"4\n1 2 3 4\n3 99", expected:"[1, 2, 99, 4]\nvi tri = 2", hidden:false},
  {input:"3\n5 5 5\n5 0", expected:"[0, 5, 5]\nvi tri = 0", hidden:false},
  {input:"3\n1 2 3\n9 0", expected:"[1, 2, 3]\nvi tri = -1", hidden:false},
  {input:"5\n10 20 30 40 50\n40 44", expected:"[10, 20, 30, 44, 50]\nvi tri = 3", hidden:true}
 ]
},
{
 id:"MAU4", phase:1, kind:"Viết theo mẫu", title:"Mẫu 4 · HashMap: đếm tần suất", diff:"Trung bình", tags:["HashMap","TreeMap","getOrDefault","đếm tần suất"],
 desc:"<p>Cho một dãy số nguyên. Hãy đếm mỗi giá trị xuất hiện bao nhiêu lần, rồi in theo thứ tự giá trị tăng dần.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li>Dòng 2: <code>n</code> số nguyên.</li></ul><h3>Output</h3><ul><li>Mỗi dòng một giá trị phân biệt, dạng <code>gia tri: so lan</code>, xếp theo giá trị tăng dần.</li></ul><p>Gợi ý: dùng <code>TreeMap</code> thay vì <code>HashMap</code> thì các key tự xếp tăng dần khi duyệt; dùng <code>getOrDefault(x, 0)</code> để đếm mà không cần kiểm tra key đã có hay chưa.</p>",
 hint:"Đếm bằng map: với mỗi số x, đặt dem.put(x, dem.getOrDefault(x, 0) + 1). Sau đó duyệt map bằng for (int key : dem.keySet()) và in key + \": \" + dem.get(key). Dùng TreeMap để key tự xếp tăng dần.",
 sampleIn:"6\n1 2 2 3 3 3",
 sampleOut:"1: 1\n2: 2\n3: 3",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // TODO 1: khai bao TreeMap<Integer, Integer> de dem tan suat (key tu xep tang dan)\n        // TODO 2: doc n so, voi moi so x thi tang dem len 1 (goi y: getOrDefault)\n        // TODO 3: duyet keySet() va in moi dong dang \"key: so lan\"\n    }\n}",
 tests:[
  {input:"6\n1 2 2 3 3 3", expected:"1: 1\n2: 2\n3: 3", hidden:false},
  {input:"5\n5 5 5 5 5", expected:"5: 5", hidden:false},
  {input:"4\n-1 0 -1 0", expected:"-1: 2\n0: 2", hidden:false},
  {input:"7\n3 1 3 2 1 3 2", expected:"1: 2\n2: 2\n3: 3", hidden:true}
 ]
},
{
 id:"TRONG4", phase:1, kind:"Điền chỗ trống", title:"Điền trống 4 · HashMap: put, containsKey, get", diff:"Dễ", tags:["HashMap","put","containsKey","get","điền tên hàm"],
 desc:"<p>Khung code trong editor lưu điểm của các bạn vào một <code>HashMap</code> rồi trả lời các câu hỏi tra cứu, nhưng còn <strong>3 chỗ trống</strong> <code>___</code> là tên hàm của Map bị lấy đi. Điền đúng tên hàm vào từng chỗ (xem chú thích <code>CHO TRONG 1/2/3</code>) để chương trình chạy đúng.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code> — số học sinh.</li><li><code>n</code> dòng tiếp theo: mỗi dòng gồm tên (1 từ) và điểm.</li><li>Dòng tiếp theo: số nguyên <code>q</code> — số câu hỏi.</li><li><code>q</code> dòng tiếp theo: mỗi dòng một tên cần tra.</li></ul><h3>Output</h3><ul><li>Mỗi câu hỏi in một dòng: điểm của tên đó, hoặc <code>-1</code> nếu tên không có trong danh sách.</li></ul>",
 hint:"Ba hàm của Map cần điền: thêm một cặp key-value, kiểm tra key có trong map không, và lấy value theo key. Nhớ key ở đây là tên (String), value là điểm (Integer).",
 sampleIn:"3\nAn 9\nBinh 7\nChi 10\n2\nAn\nDung",
 sampleOut:"9\n-1",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        HashMap<String, Integer> diem = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            String ten = sc.next();\n            int d = sc.nextInt();\n            diem.___(ten, d);              // CHO TRONG 1: them cap ten-diem vao map\n        }\n        int q = sc.nextInt();\n        for (int i = 0; i < q; i++) {\n            String ten = sc.next();\n            if (diem.___(ten)) {           // CHO TRONG 2: kiem tra ten co trong map khong\n                System.out.println(diem.___(ten));  // CHO TRONG 3: lay diem cua ten\n            } else {\n                System.out.println(-1);\n            }\n        }\n    }\n}",
 tests:[
  {input:"3\nAn 9\nBinh 7\nChi 10\n2\nAn\nDung", expected:"9\n-1", hidden:false},
  {input:"2\nA 5\nB 6\n3\nA\nB\nC", expected:"5\n6\n-1", hidden:false},
  {input:"1\nX 100\n1\nX", expected:"100", hidden:true}
 ]
},
{
 id:"MAU5", phase:1, kind:"Viết theo mẫu", title:"Mẫu 5 · Queue: phục vụ theo lượt", diff:"Dễ", tags:["Queue","offer","poll","FIFO"],
 desc:"<p>Một quầy vé có một hàng đợi. Mọi người xếp hàng theo thứ tự đến; mỗi lượt phục vụ sẽ gọi đúng người đứng đầu hàng. Hãy mô phỏng: đọc danh sách tên theo thứ tự đến, phục vụ <code>k</code> người đầu tiên, rồi in những người còn lại trong hàng.</p><p>Queue hoạt động theo nguyên tắc FIFO — vào trước ra trước, ngược với Stack. Trong Java, hàng đợi thường được tạo bằng <code>Queue&lt;String&gt; q = new LinkedList&lt;&gt;();</code> với <code>offer</code> để xếp hàng và <code>poll</code> để gọi người đầu hàng ra.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li>Dòng 2: <code>n</code> tên (mỗi tên 1 từ).</li><li>Dòng 3: số nguyên <code>k</code> — số người được phục vụ.</li></ul><h3>Output</h3><ul><li>Dòng 1: tên những người còn lại theo đúng thứ tự hàng đợi, cách nhau bởi dấu cách — nếu hàng rỗng thì in <code>rong</code>.</li><li>Dòng 2: <code>con lai = </code> kèm số người còn lại.</li></ul>",
 hint:"Cho tất cả tên vào hàng đợi bằng offer, rồi lặp k lần gọi poll() để phục vụ người đầu hàng. Sau đó duyệt hàng đợi còn lại bằng for (String ten : q) để in tên — duyệt kiểu này không làm mất phần tử trong hàng.",
 sampleIn:"4\nAn Binh Chi Dung\n2",
 sampleOut:"Chi Dung\ncon lai = 2",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        Queue<String> q = new LinkedList<>();\n        // TODO 1: doc n ten va offer tung ten vao hang doi\n        // TODO 2: doc k, lap k lan poll() de phuc vu nguoi dau hang\n        // TODO 3: neu hang rong in \"rong\", neu khong thi in cac ten con lai cach nhau boi dau cach\n        // TODO 4: in dong \"con lai = ...\" (dung q.size())\n    }\n}",
 tests:[
  {input:"4\nAn Binh Chi Dung\n2", expected:"Chi Dung\ncon lai = 2", hidden:false},
  {input:"3\nA B C\n3", expected:"rong\ncon lai = 0", hidden:false},
  {input:"5\na b c d e\n1", expected:"b c d e\ncon lai = 4", hidden:false},
  {input:"2\nX Y\n0", expected:"X Y\ncon lai = 2", hidden:true}
 ]
},
{
 id:"TRONG5", phase:1, kind:"Điền chỗ trống", title:"Điền trống 5 · Queue: offer, poll, peek", diff:"Trung bình", tags:["Queue","offer","poll","peek","điền tên hàm"],
 desc:"<p>Khung code trong editor mô phỏng một hàng đợi nhận các lệnh, nhưng còn <strong>3 chỗ trống</strong> <code>___</code> là tên hàm của Queue bị lấy đi. Điền đúng tên hàm vào từng chỗ (xem chú thích <code>CHO TRONG 1/2/3</code>) để chương trình chạy đúng.</p><p>Có 3 loại lệnh: <code>push x</code> — thêm <code>x</code> vào cuối hàng; <code>pop</code> — lấy và xóa phần tử đầu hàng rồi in ra; <code>peek</code> — chỉ xem phần tử đầu hàng (không xóa) rồi in ra. Nếu hàng đang rỗng mà gặp <code>pop</code> hoặc <code>peek</code> thì in <code>rong</code>.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>m</code> — số lệnh.</li><li><code>m</code> dòng tiếp theo: mỗi dòng một lệnh (<code>push x</code>, <code>pop</code> hoặc <code>peek</code>).</li></ul><h3>Output</h3><ul><li>Mỗi lệnh <code>pop</code>/<code>peek</code> in một dòng kết quả.</li></ul>",
 hint:"Ba hàm của Queue cần điền: thêm vào cuối hàng, lấy và xóa phần tử đầu hàng, xem phần tử đầu hàng mà không xóa. Phân biệt poll (lấy ra, hàng ngắn đi) với peek (chỉ xem, hàng giữ nguyên).",
 sampleIn:"5\npush 1\npush 2\npeek\npop\npeek",
 sampleOut:"1\n1\n2",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int m = sc.nextInt();\n        Queue<Integer> q = new LinkedList<>();\n        for (int i = 0; i < m; i++) {\n            String op = sc.next();\n            if (op.equals(\"push\")) {\n                int x = sc.nextInt();\n                q.___(x);                    // CHO TRONG 1: them x vao cuoi hang doi\n            } else if (op.equals(\"pop\")) {\n                if (q.isEmpty()) System.out.println(\"rong\");\n                else System.out.println(q.___());  // CHO TRONG 2: lay va xoa phan tu dau hang\n            } else { // peek\n                if (q.isEmpty()) System.out.println(\"rong\");\n                else System.out.println(q.___());  // CHO TRONG 3: xem phan tu dau hang (khong xoa)\n            }\n        }\n    }\n}",
 tests:[
  {input:"5\npush 1\npush 2\npeek\npop\npeek", expected:"1\n1\n2", hidden:false},
  {input:"4\npush 5\npush 6\npop\npeek", expected:"5\n6", hidden:false},
  {input:"3\npeek\npush 9\npeek", expected:"rong\n9", hidden:false},
  {input:"6\npush 1\npush 2\npush 3\npop\npop\npop", expected:"1\n2\n3", hidden:true}
 ]
},
{
 id:"MAU6", phase:1, kind:"Viết theo mẫu", title:"Mẫu 6 · Class SinhVien: tìm điểm cao nhất", diff:"Trung bình", tags:["user-defined type","class","constructor","this"],
 desc:"<p>Định nghĩa một kiểu dữ liệu của riêng mình — class <code>SinhVien</code> có 2 trường <code>ten</code> (String) và <code>diem</code> (int) cùng một constructor nhận đủ 2 giá trị đó. Sau đó đọc <code>n</code> sinh viên, tạo object cho từng người, lưu vào một <code>ArrayList&lt;SinhVien&gt;</code> và tìm người có điểm cao nhất (nếu hòa thì lấy người gặp trước).</p><p>Class tự định nghĩa viết ngay trong cùng file, đặt trước <code>public class Main</code> (không cần <code>public</code>). Trong constructor, <code>this.ten = ten</code> nghĩa là gán tham số vào trường của object đang được tạo.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li><code>n</code> dòng tiếp theo: mỗi dòng gồm tên (1 từ) và điểm.</li></ul><h3>Output</h3><ul><li>Một dòng: <code>cao nhat: </code> kèm tên và điểm của người cao nhất.</li></ul>",
 hint:"Tạo object bằng new SinhVien(ten, diem) rồi add vào ArrayList<SinhVien>. Tìm max bằng cách duyệt list và so sánh sv.diem với điểm cao nhất hiện tại — chỉ đổi người dẫn đầu khi gặp điểm lớn hơn hẳn (dấu >), như vậy hòa điểm sẽ giữ người gặp trước.",
 sampleIn:"3\nAn 9\nBinh 7\nChi 10",
 sampleOut:"cao nhat: Chi 10",
 template:"import java.util.*;\n\nclass SinhVien {\n    String ten;\n    int diem;\n    // TODO 1: viet constructor SinhVien(String ten, int diem) gan 2 truong bang this\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // TODO 2: doc n sinh vien, new SinhVien(ten, diem) roi add vao ArrayList<SinhVien>\n        // TODO 3: duyet list tim diem cao nhat (chi doi khi gap diem lon hon han)\n        // TODO 4: in dong \"cao nhat: ten diem\"\n    }\n}",
 tests:[
  {input:"3\nAn 9\nBinh 7\nChi 10", expected:"cao nhat: Chi 10", hidden:false},
  {input:"4\nA 5\nB 8\nC 8\nD 6", expected:"cao nhat: B 8", hidden:false},
  {input:"1\nX 100", expected:"cao nhat: X 100", hidden:false},
  {input:"2\nA 0\nB 0", expected:"cao nhat: A 0", hidden:true}
 ]
},
{
 id:"LOI3", phase:1, kind:"Sửa lỗi", title:"Sửa lỗi 3 · Class SanPham: sắp xếp theo giá", diff:"Trung bình", tags:["sửa lỗi biên dịch","user-defined type","Comparator","sort"],
 desc:"<p>Code trong editor định nghĩa class <code>SanPham</code> (user-defined type) và muốn sắp xếp danh sách sản phẩm theo giá tăng dần, nhưng chứa đúng <strong>3 lỗi</strong> đã đánh dấu <code>LOI 1</code> đến <code>LOI 3</code>. Sửa cả 3 lỗi để chương trình chạy đúng. Hai lỗi đầu là lỗi biên dịch (CE), lỗi cuối là lỗi logic về cách sắp xếp.</p><p>Chương trình đúng phải: đọc <code>n</code> sản phẩm (tên và giá), sắp xếp theo giá tăng dần (giá bằng nhau thì giữ nguyên thứ tự nhập vào), rồi in tên các sản phẩm theo thứ tự đó, cách nhau bởi dấu cách.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li><code>n</code> dòng tiếp theo: mỗi dòng gồm tên sản phẩm (1 từ) và giá.</li></ul><h3>Output</h3><ul><li>Một dòng: tên các sản phẩm theo giá tăng dần, cách nhau bởi dấu cách.</li></ul>",
 hint:"Lỗi 1: tên constructor phải trùng khít tên class, kể cả hoa/thường. Lỗi 2: mỗi câu lệnh return phải kết thúc bằng dấu chấm phẩy. Lỗi 3: Collections.sort(danhSach) chỉ chạy khi class implements Comparable — class SanPham không có Comparable nên phải sort bằng Comparator so sánh theo trường gia, ví dụ Collections.sort(ds, (p1, p2) -> p1.gia - p2.gia).",
 sampleIn:"3\nBut 50\nVo 30\nGiay 40",
 sampleOut:"Vo Giay But",
 template:"import java.util.*;\n\nclass SanPham {\n    String ten;\n    int gia;\n    sanPham(String ten, int gia) {   // LOI 1: ten constructor phai trung khit ten class\n        this.ten = ten;\n        this.gia = gia;\n    }\n    int getGia() { return gia }     // LOI 2: thieu dau cham phay\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        ArrayList<SanPham> ds = new ArrayList<>();\n        for (int i = 0; i < n; i++) {\n            ds.add(new SanPham(sc.next(), sc.nextInt()));\n        }\n        Collections.sort(ds);   // LOI 3: SanPham khong implements Comparable nen khong sort kieu nay duoc\n        for (int i = 0; i < ds.size(); i++) System.out.print(ds.get(i).ten + \" \");\n        System.out.println();\n    }\n}",
 tests:[
  {input:"3\nBut 50\nVo 30\nGiay 40", expected:"Vo Giay But", hidden:false},
  {input:"4\nA 10\nB 5\nC 20\nD 15", expected:"B A D C", hidden:false},
  {input:"3\nA 10\nB 10\nC 5", expected:"C A B", hidden:false},
  {input:"2\nX 99\nY 1", expected:"Y X", hidden:true}
 ]
}
];
