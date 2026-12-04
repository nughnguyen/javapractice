// Ly thuyet DSA + bai tap cu phap bo sung (Giai doan 1).
// Nap vao index.html (giong EXAM_Q2 / SYNTAX_EXTRA):
//   <script src="dsa-extra.js"></script>
//   DSA_LESSONS -> render thanh cac <details class="lesson">
//   DSA_PROBLEMS -> PROBLEMS.push.apply(PROBLEMS, DSA_PROBLEMS)
// Chu y: Sắp xếp và Tìm kiếm nhị phân đã có trong Lý thuyết 2.6 / 2.7 nên
// không lặp lại ở đây; 12 bài lý thuyết dưới đây bổ sung phần còn thiếu.
var DSA_LESSONS = [
{
 id:"DSA-L1", phase:1,
 summary:"Lý thuyết DSA 1 · Big-O — đo độ phức tạp của thuật toán",
 body:"<p>Big-O đo tốc độ tăng của thời gian chạy khi n lớn dần — không đo bằng giây mà đo “quy mô tăng”. Bỏ hằng số và chỉ giữ số hạng lớn nhất: O(2n) viết thành O(n), O(n + 100) viết thành O(n).</p><table><tr><th>Độ phức tạp</th><th>Ví dụ</th><th>n = 1.000.000</th></tr><tr><td>O(1)</td><td>truy cập a[i], HashMap.get</td><td>1</td></tr><tr><td>O(log n)</td><td>binary search, TreeMap</td><td>~20</td></tr><tr><td>O(n)</td><td>duyệt mảng 1 lượt</td><td>1.000.000</td></tr><tr><td>O(n log n)</td><td>sort thư viện</td><td>~20.000.000</td></tr><tr><td>O(n²)</td><td>2 vòng for lồng nhau</td><td>10^12 — quá chậm</td></tr><tr><td>O(2^n)</td><td>đệ quy liệt kê mọi tập con</td><td>không chạy nổi</td></tr></table><p>Quy tắc đếm nhanh: vòng lặp đơn là O(n); hai vòng lồng nhau là O(n²); vòng lặp mà mỗi lần cắt đôi khoảng tìm kiếm là O(log n). Khi n ≤ 10^5 thì O(n log n) vẫn chạy tốt, O(n²) thì không.</p><pre class=\"sample\">// O(n): duyet 1 luot\nint tong = 0;\nfor (int x : a) tong += x;\n// O(n^2): 2 vong long nhau\nfor (int i = 0; i &lt; n; i++)\n    for (int j = 0; j &lt; n; j++) { ... }</pre>"
},
{
 id:"DSA-L2", phase:1,
 summary:"Lý thuyết DSA 2 · Đệ quy — base case và công thức truy hồi",
 body:"<p>Đệ quy là hàm tự gọi chính nó với bài toán nhỏ hơn. Mọi hàm đệ quy cần đúng 2 phần: <strong>base case</strong> (trường hợp dừng, không gọi nữa) và <strong>bước truy hồi</strong> (thu nhỏ bài toán). Thiếu base case là vòng lặp vô hạn, cuối cùng ném <code>StackOverflowError</code>.</p><pre class=\"sample\">int giaiThua(int n) {\n    if (n &lt;= 1) return 1;          // base case\n    return n * giaiThua(n - 1);    // buoc truy hoi\n}\n// fib(5) = fib(4) + fib(3); fib(0) = 0, fib(1) = 1</pre><p>Đệ quy “ngây thơ” tính lại cùng một giá trị nhiều lần (fib(30) gọi fib(3) hàng triệu lần). Cách sửa: <strong>memoization</strong> — lưu kết quả đã tính vào mảng hoặc map, lần sau gặp lại thì lấy ra dùng ngay. Đệ quy cũng là xương sống của DFS trên cây và đồ thị.</p><p>Bẫy hay gặp: quên base case, bài toán không nhỏ dần (gọi lại chính n), và đệ quy quá sâu (n = 100.000) làm tràn stack — khi đó phải đổi sang vòng lặp.</p>"
},
{
 id:"DSA-L3", phase:2,
 summary:"Lý thuyết DSA 8 · Two Pointers — hai con trỏ trên mảng đã sắp xếp",
 body:"<p>Two Pointers dùng hai con trỏ chạy trên mảng (thường đã sắp xếp) thay vì hai vòng for lồng nhau, giảm O(n²) xuống O(n). Ba mẫu hay gặp: cặp có tổng bằng S, hai đầu dồn vào giữa, và cửa sổ trượt.</p><pre class=\"sample\">Arrays.sort(a);\nint l = 0, r = n - 1;\nwhile (l &lt; r) {\n    long sum = (long) a[l] + a[r];\n    if (sum == S) { /* tim thay cap */ l++; r--; }\n    else if (sum &lt; S) l++;   // tong nho qua: tang dau trai\n    else r--;                // tong lon qua: giam dau phai\n}</pre><p>Vì sao đúng: mảng đã sắp xếp nên khi tổng nhỏ hơn S, mọi cặp dùng đầu trái hiện tại đều nhỏ hơn S — tăng l là an toàn; ngược lại giảm r. Muốn cặp có hiệu nhỏ nhất thì ghi lại cặp mỗi lần tổng bằng S rồi dồn cả hai đầu vào trong. Nhớ ép <code>long</code> khi cộng hai số int để khỏi tràn.</p>"
},
{
 id:"DSA-L4", phase:2,
 summary:"Lý thuyết DSA 9 · Sliding Window + Prefix Sum — tổng đoạn trong O(1)",
 body:"<p><strong>Prefix Sum:</strong> tiền tính mảng tổng dồn pre[i+1] = pre[i] + a[i] để tổng đoạn [l, r] chỉ còn một phép trừ: pre[r+1] - pre[l], O(1) mỗi truy vấn. Cẩn thận tràn int — dùng <code>long</code> cho mảng pre.</p><pre class=\"sample\">long[] pre = new long[n + 1];\nfor (int i = 0; i &lt; n; i++) pre[i + 1] = pre[i] + a[i];\n// tong doan [l, r] = pre[r + 1] - pre[l]\n// cua so co dinh k: tong dau = sum(a[0..k-1])\n// roi tru a[i-k], cong a[i] moi buoc</pre><p><strong>Sliding Window:</strong> khi cần tổng lớn nhất của đoạn dài đúng k, tính tổng cửa sổ đầu tiên rồi “trượt” sang phải — mỗi bước chỉ trừ phần tử rời khỏi cửa sổ và cộng phần tử mới vào, O(n) thay vì O(n·k). Cửa sổ co giãn (độ dài thay đổi) dùng hai con trỏ l, r: mở rộng r, thu hẹp l khi vi phạm điều kiện.</p>"
},
{
 id:"DSA-L5", phase:1,
 summary:"Lý thuyết DSA 3 · LinkedList — danh sách liên kết",
 body:"<p>LinkedList là danh sách liên kết: mỗi phần tử (node) giữ giá trị và trỏ tới node tiếp theo. Thêm/xóa ở hai đầu là O(1), nhưng truy cập vị trí i phải đi từng node nên get(i) là O(n) — ngược với ArrayList (get O(1), chèn giữa O(n)).</p><pre class=\"sample\">LinkedList&lt;Integer&gt; ds = new LinkedList&lt;&gt;();\nds.addLast(3); ds.addFirst(1); ds.addLast(5); // [1, 3, 5]\nds.removeFirst();        // [3, 5]\nds.getFirst();           // 3 (peekFirst() khong nem loi khi rong)\nds.size();               // 2</pre><p>LinkedList cài đặt cả List và Deque nên có đủ addFirst/addLast/removeFirst/removeLast. Dùng khi bài toán thêm/xóa nhiều ở hai đầu (hàng đợi hai đầu, mô phỏng); chỉ cần truy cập ngẫu nhiên theo vị trí thì ArrayList nhanh hơn.</p>"
},
{
 id:"DSA-L6", phase:1,
 summary:"Lý thuyết DSA 4 · Stack, Queue, Deque — LIFO và FIFO",
 body:"<p>Ba cấu trúc này khác nhau ở đầu nào được lấy ra: Stack LIFO (vào sau ra trước), Queue FIFO (vào trước ra trước), Deque lấy được cả hai đầu.</p><table><tr><th>Cấu trúc</th><th>Thêm</th><th>Lấy ra</th><th>Xem (không xóa)</th><th>Dùng khi</th></tr><tr><td>Stack</td><td>push(x)</td><td>pop()</td><td>peek()</td><td>khớp ngoặc, đảo ngược, DFS</td></tr><tr><td>Queue</td><td>offer(x)</td><td>poll()</td><td>peek()</td><td>hàng đợi, BFS</td></tr><tr><td>Deque</td><td>offerFirst / offerLast</td><td>pollFirst / pollLast</td><td>peekFirst / peekLast</td><td>cửa sổ trượt cực trị</td></tr></table><pre class=\"sample\">Deque&lt;Integer&gt; dq = new ArrayDeque&lt;&gt;(); // dung ArrayDeque thay Stack cu\ndq.offerLast(1); dq.offerFirst(0); // [0, 1]\ndq.pollFirst();                    // 0\n// nho: offer/poll tra null khi rong, con add/remove thi nem exception</pre><p>Trong Java hiện đại, Stack là class cũ (đồng bộ, chậm) — nên dùng ArrayDeque làm stack (push = offerFirst, pop = pollFirst). Queue thường tạo bằng <code>new LinkedList&lt;&gt;()</code> hoặc ArrayDeque.</p>"
},

{
 id:"DSA-L7", phase:1,
 summary:"Lý thuyết DSA 5 · PriorityQueue — hàng đợi ưu tiên (heap)",
 body:"<p>PriorityQueue là hàng đợi ưu tiên: phần tử “nhỏ nhất” (theo thứ tự tự nhiên hoặc Comparator) luôn ở đầu, lấy ra bằng poll(). Bên trong nó là heap nhị phân nên offer và poll đều O(log n), peek là O(1).</p><pre class=\"sample\">PriorityQueue&lt;Integer&gt; pq = new PriorityQueue&lt;&gt;(); // min-heap mac dinh\npq.offer(5); pq.offer(1); pq.offer(3);\npq.poll(); // 1 (nho nhat ra truoc)\nPriorityQueue&lt;Integer&gt; max = new PriorityQueue&lt;&gt;(Collections.reverseOrder());\nmax.offer(5); max.offer(1); max.poll(); // 5</pre><p>Ứng dụng số 1 là Top-K: giữ một min-heap cỡ k chứa k phần tử lớn nhất — phần tử mới lớn hơn đầu heap thì thay vào, cuối cùng heap chính là đáp án, O(n log k). Nhớ: PriorityQueue KHÔNG duyệt theo thứ tự — chỉ poll() mới ra đúng thứ tự, in trực tiếp pq sẽ thấy thứ tự lộn xộn.</p>"
},
{
 id:"DSA-L8", phase:1,
 summary:"Lý thuyết DSA 6 · HashMap và HashSet — tra cứu O(1)",
 body:"<p>HashMap lưu cặp khóa → giá trị, HashSet chỉ lưu giá trị phân biệt; cả hai tra cứu/add/remove trung bình O(1) nhờ hàm băm. Muốn đếm tần suất thì mẫu getOrDefault là ngắn nhất.</p><pre class=\"sample\">HashMap&lt;String, Integer&gt; dem = new HashMap&lt;&gt;();\ndem.put(x, dem.getOrDefault(x, 0) + 1); // dem tan suat\ndem.containsKey(k); dem.get(k); dem.keySet();\nHashSet&lt;Integer&gt; s = new HashSet&lt;&gt;();\ns.add(5); s.contains(5); // true; s.size() = so phan biet</pre><p>Hai lưu ý quan trọng: (1) thứ tự duyệt HashMap/HashSet là KHÔNG đảm bảo — cần thứ tự thì dùng TreeMap/TreeSet hoặc LinkedHashMap; (2) key phải là kiểu có hashCode/equals đúng (String, Integer dùng được ngay; class tự định nghĩa thì phải tự viết hai hàm này).</p>"
},
{
 id:"DSA-L9", phase:1,
 summary:"Lý thuyết DSA 7 · TreeMap và TreeSet — dữ liệu có thứ tự",
 body:"<p>TreeMap và TreeSet giữ dữ liệu luôn có thứ tự (cây đỏ-đen, Red-Black Tree): mọi thao tác add/remove/contains đều O(log n), duyệt ra là thứ tự tăng dần. Đây là điểm khác lớn nhất với họ Hash (O(1) nhưng không có thứ tự).</p><pre class=\"sample\">TreeMap&lt;Integer, String&gt; m = new TreeMap&lt;&gt;();\nm.put(3, \"c\"); m.put(1, \"a\"); // duyet: 1, 3\nm.firstKey(); m.lastKey(); m.floorKey(2); // 1\nTreeSet&lt;Integer&gt; s = new TreeSet&lt;&gt;();\ns.add(5); s.add(2); s.first(); // 2, s.last(); // 5</pre><p>Khi nào dùng Tree? Cần in ra theo thứ tự, cần khóa nhỏ nhất/lớn nhất, hoặc cần “phần tử lớn nhất mà ≤ x” (floor) — ví dụ đếm tần suất rồi in theo giá trị tăng dần. Chỉ cần tra cứu nhanh mà không cần thứ tự thì Hash nhanh hơn.</p>"
},
{
 id:"DSA-L10", phase:2,
 summary:"Lý thuyết DSA 10 · Cây và BST — duyệt cây",
 body:"<p>Cây là cấu trúc phân cấp: mỗi node có tối đa 2 con (cây nhị phân) hoặc nhiều con. BST (cây tìm kiếm nhị phân) thêm quy tắc: con trái &lt; node &lt; con phải — nhờ đó tìm/chèn/xóa đều O(h), h là chiều cao cây; cây cân bằng thì h = O(log n), cây lệch thì h = O(n).</p><pre class=\"sample\">class Node {\n    int val; Node left, right;\n    Node(int v) { val = v; }\n}\n// duyet inorder (trai - goc - phai) cua BST ra day tang dan\nvoid inorder(Node u) {\n    if (u == null) return;\n    inorder(u.left);\n    System.out.print(u.val + \" \");\n    inorder(u.right);\n}</pre><p>Ba kiểu duyệt: preorder (gốc-trái-phải), inorder (trái-gốc-phải), postorder (trái-phải-gốc). Inorder của BST cho dãy tăng dần — tính chất này hay được dùng để kiểm tra một cây có phải BST hay không. Duyệt cây hầu hết viết bằng đệ quy.</p>"
},
{
 id:"DSA-L11", phase:2,
 summary:"Lý thuyết DSA 11 · Đồ thị: BFS và DFS",
 body:"<p>Đồ thị lưu bằng danh sách kề: List&lt;List&lt;Integer&gt;&gt; (mỗi đỉnh → danh sách đỉnh kề). Hai cách duyệt: BFS dùng Queue, đi theo từng lớp — tìm đường ngắn nhất (số cạnh) trên đồ thị không trọng số; DFS dùng Stack hoặc đệ quy, đi sâu hết một nhánh rồi quay lại — dùng để kiểm tra liên thông, tô màu, tìm chu trình.</p><pre class=\"sample\">// BFS\nQueue&lt;Integer&gt; q = new LinkedList&lt;&gt;();\nboolean[] vis = new boolean[n];\nq.offer(0); vis[0] = true;\nwhile (!q.isEmpty()) {\n    int u = q.poll();\n    for (int v : adj[u]) if (!vis[v]) { vis[v] = true; q.offer(v); }\n}\n// DFS de quy: dfs(u) { vis[u] = true; for (v : adj[u]) if (!vis[v]) dfs(v); }</pre><p>Điểm chung bắt buộc: mảng vis[] đánh dấu đỉnh đã thăm — quên nó là BFS/DFS sẽ lặp vô hạn trên đồ thị có chu trình. Độ phức tạp cả hai đều O(V + E).</p>"
},
{
 id:"DSA-L12", phase:2,
 summary:"Lý thuyết DSA 12 · Quy hoạch động — nhớ kết quả đã tính",
 body:"<p>Quy hoạch động (DP) dùng khi bài toán có 2 tính chất: bài toán con gối lên nhau (cùng một trạng thái được tính đi tính lại) và cấu trúc tối ưu (đáp án tối ưu chứa đáp án tối ưu của bài toán con). Cách làm: định nghĩa trạng thái dp[i] = đáp án cho bài toán con i, viết công thức truy hồi, rồi tính từ nhỏ đến lớn.</p><pre class=\"sample\">// fib co nho (memoization): O(n) thay vi O(2^n)\nlong[] memo = new long[n + 1];\nlong fib(int n) {\n    if (n &lt;= 1) return n;\n    if (memo[n] != 0) return memo[n];\n    return memo[n] = fib(n - 1) + fib(n - 2);\n}\n// dang bang (tabulation): dp[0] = 0; dp[1] = 1;\n// dp[i] = dp[i-1] + dp[i-2];</pre><p>Quy trình 3 bước khi gặp bài DP: (1) trạng thái là gì (dp[i] nghĩa là gì), (2) công thức chuyển trạng thái, (3) base case và thứ tự tính. Ví dụ kinh điển: dãy con tăng dài nhất, ba lô 0/1, số cách đổi tiền.</p>"
}
];

var DSA_PROBLEMS = [
{
 id:"LL1", phase:1, kind:"Viết theo mẫu", title:"Mẫu · LinkedList: addFirst, addLast", diff:"Dễ", tags:["LinkedList","addFirst","addLast"],
 desc:"<p>Cho một danh sách số nguyên. Hãy thêm một số <code>x</code> vào đầu danh sách và một số <code>y</code> vào cuối danh sách, rồi in danh sách kết quả.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li>Dòng 2: <code>n</code> số nguyên.</li><li>Dòng 3: hai số nguyên <code>x y</code>.</li></ul><h3>Output</h3><ul><li>Một dòng: danh sách sau khi thêm, định dạng LinkedList (giống ArrayList).</li></ul>",
 hint:"LinkedList có addFirst(x) để thêm vào đầu và addLast(y) để thêm vào cuối, cả hai đều O(1). In trực tiếp danh sách bằng System.out.println(ds) là ra đúng định dạng.",
 sampleIn:"3\n1 2 3\n0 4",
 sampleOut:"[0, 1, 2, 3, 4]",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        LinkedList<Integer> ds = new LinkedList<>();\n        for (int i = 0; i < n; i++) ds.addLast(sc.nextInt());\n        int x = sc.nextInt();\n        int y = sc.nextInt();\n        // TODO 1: them x vao dau danh sach\n        // TODO 2: them y vao cuoi danh sach\n        // TODO 3: in danh sach\n    }\n}",
 tests:[
  {input:"3\n1 2 3\n0 4", expected:"[0, 1, 2, 3, 4]", hidden:false},
  {input:"1\n9\n8 10", expected:"[8, 9, 10]", hidden:false},
  {input:"4\n5 5 6 7\n5 5", expected:"[5, 5, 5, 6, 7, 5]", hidden:false},
  {input:"2\n3 1\n2 2", expected:"[2, 3, 1, 2]", hidden:true}
 ]
},
{
 id:"LL2", phase:1, kind:"Điền chỗ trống", title:"Điền trống · LinkedList: removeFirst, getFirst, size", diff:"Dễ", tags:["LinkedList","removeFirst","getFirst","điền tên hàm"],
 desc:"<p>Khung code trong editor còn <strong>3 chỗ trống</strong> <code>___</code> là tên hàm của LinkedList bị lấy đi. Điền đúng tên hàm vào từng chỗ (xem chú thích <code>CHO TRONG 1/2/3</code>) để chương trình chạy đúng.</p><p>Chương trình cần làm: đọc danh sách, xóa phần tử đầu tiên, rồi in phần tử hiện đang đứng đầu, in danh sách và số phần tử còn lại.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code> (n ≥ 2).</li><li>Dòng 2: <code>n</code> số nguyên.</li></ul><h3>Output</h3><ul><li>Dòng 1: <code>dau = </code> kèm phần tử đứng đầu sau khi đã xóa.</li><li>Dòng 2: danh sách còn lại.</li><li>Dòng 3: <code>size = </code> kèm số phần tử còn lại.</li></ul>",
 hint:"Ba hàm cần điền: xóa phần tử đầu tiên, lấy phần tử đầu tiên (không xóa), và đếm số phần tử. Nhớ getFirst() ném lỗi nếu danh sách rỗng — đề đảm bảo n ≥ 2 nên sau khi xóa vẫn còn phần tử.",
 sampleIn:"4\n1 2 3 4",
 sampleOut:"dau = 2\n[2, 3, 4]\nsize = 3",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        LinkedList<Integer> ds = new LinkedList<>();\n        for (int i = 0; i < n; i++) ds.addLast(sc.nextInt());\n        ds.___();                  // CHO TRONG 1: xoa phan tu dau tien\n        System.out.println(\"dau = \" + ds.___());  // CHO TRONG 2: lay phan tu dau (khong xoa)\n        System.out.println(ds);\n        System.out.println(\"size = \" + ds.___()); // CHO TRONG 3: so phan tu con lai\n    }\n}",
 tests:[
  {input:"4\n1 2 3 4", expected:"dau = 2\n[2, 3, 4]\nsize = 3", hidden:false},
  {input:"2\n7 8", expected:"dau = 8\n[8]\nsize = 1", hidden:false},
  {input:"3\n9 9 9", expected:"dau = 9\n[9, 9]\nsize = 2", hidden:false},
  {input:"5\n10 20 30 40 50", expected:"dau = 20\n[20, 30, 40, 50]\nsize = 4", hidden:true}
 ]
},
{
 id:"PQ1", phase:1, kind:"Viết theo mẫu", title:"Mẫu · PriorityQueue: k số nhỏ nhất", diff:"Dễ", tags:["PriorityQueue","min-heap","offer","poll"],
 desc:"<p>Cho một dãy số nguyên. Hãy đưa tất cả vào một PriorityQueue (min-heap mặc định), rồi lấy ra <code>k</code> số nhỏ nhất theo thứ tự tăng dần.</p><h3>Input</h3><ul><li>Dòng 1: hai số nguyên <code>n k</code>.</li><li>Dòng 2: <code>n</code> số nguyên.</li></ul><h3>Output</h3><ul><li>Một dòng: <code>k</code> số nhỏ nhất, tăng dần, cách nhau bởi dấu cách.</li></ul>",
 hint:"PriorityQueue mặc định là min-heap: poll() luôn trả về phần tử nhỏ nhất hiện có. Cho hết n số vào bằng offer, rồi lặp k lần poll() và in ra — không cần sort cả mảng.",
 sampleIn:"5 3\n4 1 5 2 3",
 sampleOut:"1 2 3",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int k = sc.nextInt();\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        // TODO 1: doc n so va offer tung so vao pq\n        // TODO 2: lap k lan poll() va in moi so (cach nhau boi dau cach)\n    }\n}",
 tests:[
  {input:"5 3\n4 1 5 2 3", expected:"1 2 3", hidden:false},
  {input:"4 2\n10 20 30 40", expected:"10 20", hidden:false},
  {input:"3 3\n7 7 7", expected:"7 7 7", hidden:false},
  {input:"6 4\n9 3 6 3 8 1", expected:"1 3 3 6", hidden:true}
 ]
},
{
 id:"PQ2", phase:1, kind:"Điền chỗ trống", title:"Điền trống · PriorityQueue max-heap: reverseOrder, offer, poll", diff:"Trung bình", tags:["PriorityQueue","max-heap","reverseOrder","điền tên hàm"],
 desc:"<p>Khung code trong editor còn <strong>3 chỗ trống</strong> <code>___</code>. Điền đúng vào từng chỗ (xem chú thích <code>CHO TRONG 1/2/3</code>) để chương trình lấy ra <code>k</code> số lớn nhất theo thứ tự giảm dần.</p><p>Muốn PriorityQueue thành max-heap thì truyền <code>Collections.reverseOrder()</code> vào constructor — khi đó poll() trả về phần tử lớn nhất.</p><h3>Input</h3><ul><li>Dòng 1: hai số nguyên <code>n k</code>.</li><li>Dòng 2: <code>n</code> số nguyên.</li></ul><h3>Output</h3><ul><li>Một dòng: <code>k</code> số lớn nhất, giảm dần, cách nhau bởi dấu cách.</li></ul>",
 hint:"Ba chỗ cần điền: thứ tự đảo ngược trong constructor để thành max-heap, thêm phần tử vào heap, và lấy phần tử lớn nhất ra. Chỉ cần đổi constructor, phần còn lại giống hệt bài min-heap.",
 sampleIn:"5 2\n4 1 5 2 3",
 sampleOut:"5 4",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int k = sc.nextInt();\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.___());  // CHO TRONG 1: thu tu dao nguoc -> max-heap\n        for (int i = 0; i < n; i++) pq.___(sc.nextInt());  // CHO TRONG 2: them so vao heap\n        for (int i = 0; i < k; i++) System.out.print(pq.___() + \" \");  // CHO TRONG 3: lay so lon nhat ra\n        System.out.println();\n    }\n}",
 tests:[
  {input:"5 2\n4 1 5 2 3", expected:"5 4", hidden:false},
  {input:"4 3\n10 20 30 40", expected:"40 30 20", hidden:false},
  {input:"3 2\n7 7 7", expected:"7 7", hidden:false},
  {input:"6 3\n9 3 6 3 8 1", expected:"9 8 6", hidden:true}
 ]
},
{
 id:"TM1", phase:1, kind:"Viết theo mẫu", title:"Mẫu · TreeMap: đếm từ, khóa nhỏ/lớn nhất", diff:"Trung bình", tags:["TreeMap","firstKey","lastKey","đếm tần suất"],
 desc:"<p>Cho <code>n</code> từ. Hãy đếm mỗi từ xuất hiện bao nhiêu lần bằng TreeMap, in ra theo thứ tự từ điển tăng dần, rồi in từ nhỏ nhất và từ lớn nhất.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li>Dòng 2: <code>n</code> từ (mỗi từ 1 từ, không có khoảng trắng).</li></ul><h3>Output</h3><ul><li>Mỗi từ phân biệt in một dòng dạng <code>tu: so lan</code>, theo thứ tự từ điển.</li><li>Dòng tiếp theo: <code>nho nhat = </code> kèm từ nhỏ nhất (firstKey).</li><li>Dòng cuối: <code>lon nhat = </code> kèm từ lớn nhất (lastKey).</li></ul>",
 hint:"TreeMap tự xếp key tăng dần khi duyệt keySet(), nên không cần sort. Đếm bằng getOrDefault giống HashMap; lấy khóa nhỏ nhất/lớn nhất bằng firstKey()/lastKey().",
 sampleIn:"5\napple banana apple cherry banana",
 sampleOut:"apple: 2\nbanana: 2\ncherry: 1\nnho nhat = apple\nlon nhat = cherry",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        TreeMap<String, Integer> dem = new TreeMap<>();\n        // TODO 1: doc n tu, dem bang getOrDefault\n        // TODO 2: duyet keySet() (da xep tang dan) va in \"tu: so lan\"\n        // TODO 3: in \"nho nhat = \" + dem.firstKey() va \"lon nhat = \" + dem.lastKey()\n    }\n}",
 tests:[
  {input:"5\napple banana apple cherry banana", expected:"apple: 2\nbanana: 2\ncherry: 1\nnho nhat = apple\nlon nhat = cherry", hidden:false},
  {input:"3\ndog cat dog", expected:"cat: 1\ndog: 2\nnho nhat = cat\nlon nhat = dog", hidden:false},
  {input:"1\njava", expected:"java: 1\nnho nhat = java\nlon nhat = java", hidden:false},
  {input:"4\nb a b a", expected:"a: 2\nb: 2\nnho nhat = a\nlon nhat = b", hidden:true}
 ]
},
{
 id:"TS1", phase:1, kind:"Điền chỗ trống", title:"Điền trống · TreeSet: add, first, last", diff:"Dễ", tags:["TreeSet","add","first","last","điền tên hàm"],
 desc:"<p>Khung code trong editor còn <strong>3 chỗ trống</strong> <code>___</code> là tên hàm của TreeSet bị lấy đi. Điền đúng tên hàm vào từng chỗ (xem chú thích <code>CHO TRONG 1/2/3</code>) để chương trình chạy đúng.</p><p>TreeSet tự loại trùng và tự xếp tăng dần: cho các số vào rồi in ra là được dãy phân biệt đã sắp xếp. Chương trình còn in số nhỏ nhất, số lớn nhất và kiểm tra một số <code>x</code> có trong tập không.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li>Dòng 2: <code>n</code> số nguyên.</li><li>Dòng 3: số nguyên <code>x</code> cần kiểm tra.</li></ul><h3>Output</h3><ul><li>Dòng 1: tập số phân biệt đã xếp tăng dần, định dạng TreeSet.</li><li>Dòng 2: <code>nho nhat = </code> kèm số nhỏ nhất.</li><li>Dòng 3: <code>lon nhat = </code> kèm số lớn nhất.</li><li>Dòng 4: <code>co x = </code> kèm true/false.</li></ul>",
 hint:"Ba hàm cần điền: thêm phần tử vào tập, lấy phần tử nhỏ nhất, lấy phần tử lớn nhất. Hàm contains(x) đã cho sẵn trong code để kiểm tra x có trong tập không.",
 sampleIn:"5\n3 1 4 1 5\n4",
 sampleOut:"[1, 3, 4, 5]\nnho nhat = 1\nlon nhat = 5\nco 4 = true",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        TreeSet<Integer> s = new TreeSet<>();\n        for (int i = 0; i < n; i++) s.___(sc.nextInt());  // CHO TRONG 1: them so vao tap\n        int x = sc.nextInt();\n        System.out.println(s);\n        System.out.println(\"nho nhat = \" + s.___());  // CHO TRONG 2: phan tu nho nhat\n        System.out.println(\"lon nhat = \" + s.___());  // CHO TRONG 3: phan tu lon nhat\n        System.out.println(\"co \" + x + \" = \" + s.contains(x));\n    }\n}",
 tests:[
  {input:"5\n3 1 4 1 5\n4", expected:"[1, 3, 4, 5]\nnho nhat = 1\nlon nhat = 5\nco 4 = true", hidden:false},
  {input:"3\n7 7 7\n8", expected:"[7]\nnho nhat = 7\nlon nhat = 7\nco 8 = false", hidden:false},
  {input:"4\n-2 0 5 -2\n0", expected:"[-2, 0, 5]\nnho nhat = -2\nlon nhat = 5\nco 0 = true", hidden:false},
  {input:"6\n10 20 10 30 20 40\n25", expected:"[10, 20, 30, 40]\nnho nhat = 10\nlon nhat = 40\nco 25 = false", hidden:true}
 ]
},

{
 id:"STR1", phase:1, kind:"Viết theo mẫu", title:"Mẫu · StringBuilder: đảo chuỗi, kiểm tra palindrome", diff:"Dễ", tags:["StringBuilder","reverse","palindrome"],
 desc:"<p>Cho một từ. Hãy đảo ngược nó bằng StringBuilder rồi kiểm tra xem từ đó có phải palindrome (đọc xuôi và đọc ngược giống nhau) hay không.</p><p>String trong Java là bất biến (immutable) — muốn đảo chuỗi thì dùng <code>new StringBuilder(s).reverse().toString()</code>. So sánh hai chuỗi bằng <code>equals</code>, không dùng <code>==</code>.</p><h3>Input</h3><ul><li>Một từ (không có khoảng trắng).</li></ul><h3>Output</h3><ul><li>Dòng 1: từ đã đảo ngược.</li><li>Dòng 2: <code>palindrome = </code> kèm true/false.</li></ul>",
 hint:"Đảo chuỗi: new StringBuilder(s).reverse().toString(). Palindrome khi chuỗi gốc equals chuỗi đã đảo. Đừng quên StringBuilder.reverse() đổi chính object đó rồi trả về chính nó nên có thể nối chuỗi gọi hàm.",
 sampleIn:"level",
 sampleOut:"level\npalindrome = true",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        // TODO 1: dao chuoi bang StringBuilder\n        // TODO 2: in chuoi da dao\n        // TODO 3: in \"palindrome = ...\" (dung s.equals(chuoiDao))\n    }\n}",
 tests:[
  {input:"level", expected:"level\npalindrome = true", hidden:false},
  {input:"hello", expected:"olleh\npalindrome = false", hidden:false},
  {input:"madam", expected:"madam\npalindrome = true", hidden:false},
  {input:"ab", expected:"ba\npalindrome = false", hidden:true}
 ]
},
{
 id:"STR2", phase:1, kind:"Điền chỗ trống", title:"Điền trống · String: length, charAt, substring", diff:"Dễ", tags:["String","length","charAt","substring","điền tên hàm"],
 desc:"<p>Khung code trong editor còn <strong>3 chỗ trống</strong> <code>___</code> là tên hàm của String bị lấy đi. Điền đúng tên hàm vào từng chỗ (xem chú thích <code>CHO TRONG 1/2/3</code>) để chương trình chạy đúng.</p><p>Chương trình cần làm: đọc một từ, in độ dài của nó, ký tự đầu tiên, và 3 ký tự đầu tiên.</p><h3>Input</h3><ul><li>Một từ có ít nhất 3 ký tự (không có khoảng trắng).</li></ul><h3>Output</h3><ul><li>Dòng 1: <code>do dai = </code> kèm độ dài.</li><li>Dòng 2: <code>ky tu dau = </code> kèm ký tự đầu tiên.</li><li>Dòng 3: <code>3 ky tu dau = </code> kèm 3 ký tự đầu tiên.</li></ul>",
 hint:"Ba hàm cần điền: độ dài chuỗi, ký tự tại một vị trí, và chuỗi con từ vị trí a đến trước vị trí b (substring(0, 3) lấy 3 ký tự đầu). Nhớ vị trí trong String đánh số từ 0.",
 sampleIn:"hello",
 sampleOut:"do dai = 5\nky tu dau = h\n3 ky tu dau = hel",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        System.out.println(\"do dai = \" + s.___());       // CHO TRONG 1: do dai chuoi\n        System.out.println(\"ky tu dau = \" + s.___(0));   // CHO TRONG 2: ky tu tai vi tri 0\n        System.out.println(\"3 ky tu dau = \" + s.___(0, 3)); // CHO TRONG 3: chuoi con [0, 3)\n    }\n}",
 tests:[
  {input:"hello", expected:"do dai = 5\nky tu dau = h\n3 ky tu dau = hel", hidden:false},
  {input:"java", expected:"do dai = 4\nky tu dau = j\n3 ky tu dau = jav", hidden:false},
  {input:"abc", expected:"do dai = 3\nky tu dau = a\n3 ky tu dau = abc", hidden:false},
  {input:"code", expected:"do dai = 4\nky tu dau = c\n3 ky tu dau = cod", hidden:true}
 ]
},
{
 id:"ARR1", phase:1, kind:"Viết theo mẫu", title:"Mẫu · Arrays: sort + binarySearch", diff:"Dễ", tags:["Arrays","sort","binarySearch","toString"],
 desc:"<p>Cho một mảng số nguyên và một số <code>x</code>. Hãy sắp xếp mảng tăng dần bằng <code>Arrays.sort</code>, in mảng đã sắp xếp, rồi tìm vị trí của <code>x</code> bằng <code>Arrays.binarySearch</code>.</p><p>Lưu ý: binarySearch chỉ đúng khi mảng đã sắp xếp. Nếu tìm thấy thì trả về vị trí của x; nếu không thấy thì trả về số âm theo công thức <code>-(điểm chèn) - 1</code>, ví dụ chèn vào vị trí 2 thì trả về -3.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li>Dòng 2: <code>n</code> số nguyên.</li><li>Dòng 3: số nguyên <code>x</code> cần tìm.</li></ul><h3>Output</h3><ul><li>Dòng 1: mảng đã sắp xếp, định dạng <code>Arrays.toString</code>.</li><li>Dòng 2: vị trí của <code>x</code> (hoặc số âm nếu không thấy).</li></ul>",
 hint:"Sắp xếp trước rồi mới binarySearch — tìm trên mảng chưa sắp xếp thì kết quả vô nghĩa. In mảng bằng Arrays.toString(a) (in trực tiếp mảng a sẽ ra dạng [I@...).",
 sampleIn:"5\n5 2 8 1 9\n8",
 sampleOut:"[1, 2, 5, 8, 9]\n3",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        int x = sc.nextInt();\n        // TODO 1: sap xep mang tang dan bang Arrays.sort\n        // TODO 2: in mang bang Arrays.toString(a)\n        // TODO 3: in vi tri cua x bang Arrays.binarySearch(a, x)\n    }\n}",
 tests:[
  {input:"5\n5 2 8 1 9\n8", expected:"[1, 2, 5, 8, 9]\n3", hidden:false},
  {input:"4\n4 3 2 1\n1", expected:"[1, 2, 3, 4]\n0", hidden:false},
  {input:"3\n10 20 30\n25", expected:"[10, 20, 30]\n-3", hidden:false},
  {input:"6\n9 7 5 3 1 2\n7", expected:"[1, 2, 3, 5, 7, 9]\n4", hidden:true}
 ]
},
{
 id:"ARR2", phase:1, kind:"Sửa lỗi", title:"Sửa lỗi · Arrays: fill, copyOf, toString", diff:"Trung bình", tags:["sửa lỗi biên dịch","Arrays","fill","copyOf"],
 desc:"<p>Code trong editor muốn lấp đầy một mảng bằng giá trị <code>v</code>, sao chép nó sang mảng mới rồi in ra, nhưng chứa đúng <strong>3 lỗi</strong> đã đánh dấu <code>LOI 1</code> đến <code>LOI 3</code>. Sửa cả 3 lỗi để chương trình chạy đúng.</p><p>Chương trình đúng phải: đọc <code>n</code>, mảng ban đầu và giá trị <code>v</code>; lấp đầy mảng bằng <code>v</code>; sao chép mảng sang mảng mới cùng độ dài; in mảng mới ra.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li>Dòng 2: <code>n</code> số nguyên (giá trị ban đầu, sẽ bị lấp đầy).</li><li>Dòng 3: số nguyên <code>v</code> — giá trị dùng để lấp đầy.</li></ul><h3>Output</h3><ul><li>Một dòng: mảng mới sau khi sao chép, định dạng <code>Arrays.toString</code>.</li></ul>",
 hint:"Lỗi 1: fill và copyOf là hàm tĩnh của class Arrays — phải gọi Arrays.fill(...) và Arrays.copyOf(...), không gọi trực tiếp trên mảng. Lỗi 2: copyOf nhận 2 tham số là mảng nguồn và độ dài mới. Lỗi 3: in trực tiếp mảng ra dạng [I@... — phải dùng Arrays.toString để in nội dung.",
 sampleIn:"4\n1 2 3 4\n9",
 sampleOut:"[9, 9, 9, 9]",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        int v = sc.nextInt();\n        a.fill(v);                        // LOI 1: fill la ham tinh cua class Arrays\n        int[] b = a.copyOf(n);            // LOI 2: copyOf cung la ham tinh cua Arrays\n        System.out.println(b);            // LOI 3: in truc tiep mang chi ra dia chi [I@...\n    }\n}",
 tests:[
  {input:"4\n1 2 3 4\n9", expected:"[9, 9, 9, 9]", hidden:false},
  {input:"2\n5 6\n0", expected:"[0, 0]", hidden:false},
  {input:"1\n42\n-3", expected:"[-3]", hidden:false},
  {input:"3\n7 8 9\n100", expected:"[100, 100, 100]", hidden:true}
 ]
},
{
 id:"DQ1", phase:1, kind:"Viết theo mẫu", title:"Mẫu · Deque: addFirst, pollLast", diff:"Dễ", tags:["Deque","ArrayDeque","addFirst","pollLast"],
 desc:"<p>Cho một dãy số nguyên. Hãy đưa từng số vào đầu một Deque (nên dãy bị đảo ngược), rồi lấy ra <code>k</code> số ở cuối Deque, cuối cùng in Deque còn lại và số phần tử.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li>Dòng 2: <code>n</code> số nguyên.</li><li>Dòng 3: số nguyên <code>k</code> — số phần tử lấy ra ở cuối (k ≤ n).</li></ul><h3>Output</h3><ul><li>Dòng 1: Deque còn lại, định dạng như danh sách.</li><li>Dòng 2: <code>size = </code> kèm số phần tử còn lại.</li></ul>",
 hint:"Deque tạo bằng new ArrayDeque<>(). addFirst(x) đưa x lên đầu — cho lần lượt 1, 2, 3 vào thì Deque thành [3, 2, 1]. pollLast() lấy và xóa phần tử cuối. In trực tiếp Deque là ra đúng định dạng.",
 sampleIn:"4\n1 2 3 4\n1",
 sampleOut:"[4, 3, 2]\nsize = 3",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        Deque<Integer> dq = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) dq.addFirst(sc.nextInt());\n        int k = sc.nextInt();\n        // TODO 1: lap k lan pollLast() de lay k so o cuoi ra\n        // TODO 2: in Deque con lai\n        // TODO 3: in dong \"size = ...\" (dung dq.size())\n    }\n}",
 tests:[
  {input:"4\n1 2 3 4\n1", expected:"[4, 3, 2]\nsize = 3", hidden:false},
  {input:"3\n5 6 7\n2", expected:"[7]\nsize = 1", hidden:false},
  {input:"2\n8 9\n0", expected:"[9, 8]\nsize = 2", hidden:false},
  {input:"5\n1 1 2 3 5\n3", expected:"[5, 3]\nsize = 2", hidden:true}
 ]
},
{
 id:"HS1", phase:1, kind:"Viết theo mẫu", title:"Mẫu · HashSet: đếm số phân biệt", diff:"Dễ", tags:["HashSet","add","contains","khử trùng"],
 desc:"<p>Cho một dãy số nguyên và một số <code>x</code>. Hãy đưa tất cả các số vào một HashSet (tự loại trùng), rồi in số lượng giá trị phân biệt và kiểm tra xem <code>x</code> có trong dãy không.</p><p>HashSet chỉ giữ mỗi giá trị một lần nên size() của nó chính là số giá trị phân biệt. Lưu ý: không bao giờ in trực tiếp HashSet rồi so thứ tự — thứ tự duyệt của nó không đảm bảo.</p><h3>Input</h3><ul><li>Dòng 1: số nguyên <code>n</code>.</li><li>Dòng 2: <code>n</code> số nguyên.</li><li>Dòng 3: số nguyên <code>x</code> cần kiểm tra.</li></ul><h3>Output</h3><ul><li>Dòng 1: <code>phan biet = </code> kèm số giá trị phân biệt.</li><li>Dòng 2: <code>co x = </code> kèm true/false (với x là số đã cho).</li></ul>",
 hint:"Cho từng số vào HashSet bằng add — số trùng tự bị loại. Số phân biệt là s.size(). Kiểm tra x có trong tập không bằng s.contains(x). Chỉ in size và kết quả contains, đừng in cả tập ra vì thứ tự không đảm bảo.",
 sampleIn:"6\n1 2 2 3 3 3\n2",
 sampleOut:"phan biet = 3\nco 2 = true",
 template:"import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        HashSet<Integer> s = new HashSet<>();\n        // TODO 1: doc n so va add tung so vao HashSet\n        // TODO 2: doc x\n        // TODO 3: in \"phan biet = \" + s.size()\n        // TODO 4: in \"co \" + x + \" = \" + s.contains(x)\n    }\n}",
 tests:[
  {input:"6\n1 2 2 3 3 3\n2", expected:"phan biet = 3\nco 2 = true", hidden:false},
  {input:"3\n5 5 5\n5", expected:"phan biet = 1\nco 5 = true", hidden:false},
  {input:"4\n1 2 3 4\n9", expected:"phan biet = 4\nco 9 = false", hidden:false},
  {input:"5\n-1 0 -1 2 0\n0", expected:"phan biet = 3\nco 0 = true", hidden:true}
 ]
}
];
