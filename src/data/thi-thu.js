// Bộ đề thi thử ngắn theo lớp. a = vị trí đáp án đúng (0 = A). viz: mô hình 3D minh họa (tùy chọn). e = lời giải ngắn, h = gợi ý (không lộ đáp án), s = các bước giải.
export const TESTS = {
  "toan-6": {
    "subject": "Toán",
    "grade": 6,
    "questions": [
      {
        "q": "Kết quả của phép tính 2³ · 3 là",
        "o": [
          "18",
          "12",
          "36",
          "24"
        ],
        "a": 3,
        "e": "2³ = 8 nên 8 · 3 = 24.",
        "h": "Tính lũy thừa trước rồi mới nhân.",
        "s": [
          "2³ = 2 × 2 × 2 = 8.",
          "8 × 3 = 24."
        ]
      },
      {
        "q": "Phân số nào sau đây bằng phân số 2/3?",
        "o": [
          "4/9",
          "6/4",
          "4/6",
          "3/2"
        ],
        "a": 2,
        "e": "Nhân cả tử và mẫu của 2/3 với 2 được 4/6.",
        "h": "Nhân hoặc chia cả tử và mẫu với cùng một số khác 0.",
        "s": [
          "Nhân cả tử và mẫu của 2/3 với 2.",
          "2/3 = 4/6."
        ]
      },
      {
        "q": "Ước chung lớn nhất của 12 và 18 là",
        "o": [
          "6",
          "3",
          "36",
          "9"
        ],
        "a": 0,
        "e": "12 = 2² · 3 và 18 = 2 · 3², nên ƯCLN = 2 · 3 = 6.",
        "h": "Phân tích từng số ra thừa số nguyên tố, lấy thừa số chung với số mũ nhỏ nhất.",
        "s": [
          "12 = 2² · 3 và 18 = 2 · 3².",
          "Thừa số chung: 2 và 3.",
          "ƯCLN = 2 · 3 = 6."
        ]
      },
      {
        "q": "Kết quả của phép tính (−5) + (−7) là",
        "o": [
          "−2",
          "12",
          "−12",
          "2"
        ],
        "a": 2,
        "e": "Cộng hai số nguyên âm: cộng hai giá trị tuyệt đối rồi đặt dấu âm, được −12.",
        "h": "Cộng hai số nguyên cùng dấu âm: cộng hai giá trị tuyệt đối rồi giữ dấu âm.",
        "s": [
          "|−5| + |−7| = 5 + 7 = 12.",
          "Giữ dấu âm nên kết quả là −12."
        ]
      },
      {
        "q": "Lớp có 40 học sinh, trong đó 3/8 số học sinh đạt loại giỏi. Số học sinh giỏi là",
        "o": [
          "12",
          "15",
          "18",
          "5"
        ],
        "a": 1,
        "e": "40 · 3/8 = 15 học sinh.",
        "h": "Tìm 3/8 của 40 bằng cách nhân 40 với phân số đó.",
        "s": [
          "Số học sinh giỏi là 40 × 3/8.",
          "40 : 8 = 5, rồi 5 × 3 = 15.",
          "Vậy có 15 học sinh giỏi."
        ]
      },
      {
        "q": "Hình chữ nhật có chiều dài 8 cm và chiều rộng 5 cm. Chu vi của nó là",
        "o": [
          "26 cm",
          "40 cm",
          "13 cm",
          "24 cm"
        ],
        "a": 0,
        "e": "Chu vi = (8 + 5) × 2 = 26 cm.",
        "h": "Chu vi hình chữ nhật bằng hai lần tổng chiều dài và chiều rộng.",
        "s": [
          "Nửa chu vi: 8 + 5 = 13.",
          "Chu vi: 13 × 2 = 26.",
          "Vậy chu vi là 26 cm."
        ]
      },
      {
        "q": "Số nào sau đây là số nguyên tố?",
        "o": [
          "15",
          "21",
          "27",
          "17"
        ],
        "a": 3,
        "e": "17 chỉ chia hết cho 1 và 17. Còn 15, 21, 27 đều chia hết cho 3.",
        "h": "Số nguyên tố chỉ có đúng hai ước là 1 và chính nó. Hãy thử chia cho 3.",
        "s": [
          "15 = 3 × 5, 21 = 3 × 7, 27 = 3 × 9 nên đều là hợp số.",
          "17 không chia hết cho 2, 3, 5, 7... nên chỉ có hai ước.",
          "Vậy 17 là số nguyên tố."
        ]
      },
      {
        "q": "Bội chung nhỏ nhất của 4 và 6 là",
        "o": [
          "24",
          "2",
          "12",
          "10"
        ],
        "a": 2,
        "e": "Bội khác 0 của 4: 4, 8, 12... Bội khác 0 của 6: 6, 12... Bội chung nhỏ nhất khác 0 là 12.",
        "h": "Liệt kê vài bội khác 0 đầu tiên của mỗi số và tìm số chung nhỏ nhất.",
        "s": [
          "Bội của 4: 4, 8, 12, 16.",
          "Bội của 6: 6, 12, 18.",
          "Số chung nhỏ nhất là 12."
        ]
      },
      {
        "q": "25% của 80 là",
        "o": [
          "25",
          "20",
          "40",
          "32"
        ],
        "a": 1,
        "e": "25% = 1/4, và 80 : 4 = 20.",
        "h": "Đổi 25% thành phân số rồi lấy phân số đó của 80.",
        "s": [
          "25% = 25/100 = 1/4.",
          "80 × 1/4 = 80 : 4 = 20."
        ]
      },
      {
        "q": "Trong các số −7, −2, 0, −10, số lớn nhất là",
        "o": [
          "0",
          "−2",
          "−7",
          "−10"
        ],
        "a": 0,
        "e": "Mọi số âm đều nhỏ hơn 0 nên 0 là số lớn nhất trong bốn số.",
        "h": "Hãy so sánh các số âm với số 0 trên trục số.",
        "s": [
          "−7, −2, −10 đều là số âm.",
          "Số âm luôn nhỏ hơn 0.",
          "Vậy số lớn nhất là 0."
        ]
      },
      {
        "q": "Kết quả của phép tính 3,5 + 2,75 là",
        "o": [
          "5,25",
          "6,35",
          "5,80",
          "6,25"
        ],
        "a": 3,
        "e": "Đặt cột dọc thẳng hàng dấu phẩy: 3,50 + 2,75 = 6,25.",
        "h": "Viết 3,5 thành 3,50 rồi cộng theo cột, thẳng hàng dấu phẩy.",
        "s": [
          "Viết 3,5 = 3,50.",
          "3,50 + 2,75 = 6,25."
        ]
      },
      {
        "q": "Tứ giác có bốn cạnh bằng nhau và bốn góc vuông gọi là hình gì?",
        "o": [
          "Hình chữ nhật",
          "Hình thoi",
          "Hình vuông",
          "Hình bình hành"
        ],
        "a": 2,
        "e": "Tứ giác vừa có 4 cạnh bằng nhau vừa có 4 góc vuông là hình vuông.",
        "h": "Hình chữ nhật chỉ cần 4 góc vuông, hình thoi chỉ cần 4 cạnh bằng nhau. Hình nào có cả hai?",
        "s": [
          "Cần cả hai điều kiện: 4 cạnh bằng nhau và 4 góc vuông.",
          "Hình chữ nhật và hình thoi mỗi hình chỉ thỏa một điều kiện.",
          "Vậy đó là hình vuông."
        ]
      },
      {
        "q": "Hình vuông có cạnh 6 cm. Diện tích của nó là",
        "o": [
          "24 cm²",
          "36 cm²",
          "12 cm²",
          "18 cm²"
        ],
        "a": 1,
        "e": "S = 6 × 6 = 36 cm².",
        "h": "Diện tích hình vuông bằng cạnh nhân cạnh.",
        "s": [
          "Cạnh bằng 6 cm.",
          "S = 6 × 6 = 36.",
          "Vậy S = 36 cm²."
        ]
      },
      {
        "q": "Khi tung một con xúc xắc sáu mặt, có bao nhiêu kết quả có thể xảy ra?",
        "o": [
          "6",
          "2",
          "3",
          "12"
        ],
        "a": 0,
        "e": "Mặt xuất hiện có thể là 1, 2, 3, 4, 5 hoặc 6 chấm: 6 kết quả.",
        "h": "Liệt kê các số chấm có thể xuất hiện ở mặt trên.",
        "s": [
          "Các mặt có 1, 2, 3, 4, 5, 6 chấm.",
          "Vậy có 6 kết quả có thể xảy ra."
        ]
      },
      {
        "q": "Một cuốn sách dày 120 trang. Bạn An đã đọc 2/5 cuốn sách. Số trang còn lại chưa đọc là",
        "o": [
          "48 trang",
          "80 trang",
          "60 trang",
          "72 trang"
        ],
        "a": 3,
        "e": "Đã đọc 120 · 2/5 = 48 trang, còn 120 − 48 = 72 trang.",
        "h": "Tính số trang đã đọc trước, rồi lấy tổng trừ đi.",
        "s": [
          "Đã đọc: 120 × 2/5 = 48 trang.",
          "Còn lại: 120 − 48 = 72 trang."
        ]
      }
    ]
  },
  "toan-7": {
    "subject": "Toán",
    "grade": 7,
    "questions": [
      {
        "q": "Thể tích của hình lập phương có cạnh 3 cm là",
        "o": [
          "9 cm³",
          "27 cm³",
          "18 cm³",
          "81 cm³"
        ],
        "a": 1,
        "e": "V = a³ = 3³ = 27 cm³.",
        "viz": "cube",
        "vizLabel": "a = 3 cm",
        "h": "Nhớ công thức thể tích hình lập phương: V = a³.",
        "s": [
          "Cạnh a = 3 cm.",
          "V = a³ = 3 × 3 × 3 = 27.",
          "Vậy V = 27 cm³."
        ]
      },
      {
        "q": "Thể tích của hình hộp chữ nhật có ba kích thước 4 cm, 3 cm, 2 cm là",
        "o": [
          "9 cm³",
          "14 cm³",
          "48 cm³",
          "24 cm³"
        ],
        "a": 3,
        "e": "V = 4 · 3 · 2 = 24 cm³.",
        "viz": "box",
        "vizLabel": "4 × 3 × 2 cm",
        "h": "Thể tích hình hộp chữ nhật bằng tích ba kích thước.",
        "s": [
          "Các kích thước: 4, 3 và 2 cm.",
          "V = 4 × 3 × 2 = 24.",
          "Vậy V = 24 cm³."
        ]
      },
      {
        "q": "Hình lập phương có bao nhiêu cạnh?",
        "o": [
          "12",
          "8",
          "6",
          "10"
        ],
        "a": 0,
        "e": "Hình lập phương có 6 mặt, 8 đỉnh và 12 cạnh.",
        "viz": "cube",
        "h": "Đếm các cạnh theo từng mặt hoặc nhớ số cạnh của khối lập phương.",
        "s": [
          "Hình lập phương có 6 mặt và 8 đỉnh.",
          "Mỗi đỉnh có 3 cạnh, mỗi cạnh nối 2 đỉnh: 8 × 3 : 2 = 12.",
          "Vậy có 12 cạnh."
        ]
      },
      {
        "q": "Kết quả của phép tính −1/2 + 3/4 là",
        "o": [
          "−1/4",
          "5/4",
          "1/4",
          "1/2"
        ],
        "a": 2,
        "e": "−2/4 + 3/4 = 1/4.",
        "h": "Quy đồng mẫu số hai phân số trước khi cộng.",
        "s": [
          "Quy đồng: −1/2 = −2/4.",
          "−2/4 + 3/4 = 1/4.",
          "Vậy kết quả là 1/4."
        ]
      },
      {
        "q": "Mua 3 quyển vở cùng loại hết 36 000 đồng. Mua 5 quyển vở như thế hết",
        "o": [
          "50 000 đồng",
          "60 000 đồng",
          "72 000 đồng",
          "48 000 đồng"
        ],
        "a": 1,
        "e": "Giá một quyển là 36 000 : 3 = 12 000 đồng, nên 5 quyển hết 60 000 đồng.",
        "h": "Số vở và số tiền là hai đại lượng tỉ lệ thuận, hãy tìm giá một quyển trước.",
        "s": [
          "Giá một quyển: 36 000 : 3 = 12 000 đồng.",
          "5 quyển: 12 000 × 5 = 60 000 đồng."
        ]
      },
      {
        "q": "Hình hộp chữ nhật có đáy 5 cm × 3 cm, chiều cao 2 cm. Diện tích xung quanh là",
        "o": [
          "30 cm²",
          "32 cm²",
          "62 cm²",
          "16 cm²"
        ],
        "a": 1,
        "e": "Sxq = chu vi đáy × chiều cao = 2(5 + 3) · 2 = 32 cm².",
        "viz": "box",
        "vizLabel": "5 × 3 × 2 cm",
        "h": "Diện tích xung quanh bằng chu vi đáy nhân chiều cao.",
        "s": [
          "Đáy 5 × 3 nên chu vi đáy = 2(5 + 3) = 16.",
          "Chiều cao 2 cm.",
          "Sxq = 16 × 2 = 32 cm²."
        ]
      },
      {
        "q": "Diện tích toàn phần của hình lập phương có cạnh 2 cm là",
        "o": [
          "24 cm²",
          "8 cm²",
          "16 cm²",
          "12 cm²"
        ],
        "a": 0,
        "e": "Có 6 mặt, mỗi mặt 2 × 2 = 4 cm², nên S = 24 cm².",
        "viz": "cube",
        "vizLabel": "a = 2 cm",
        "h": "Hình lập phương có 6 mặt là các hình vuông bằng nhau.",
        "s": [
          "Mỗi mặt có diện tích 2 × 2 = 4 cm².",
          "Có 6 mặt.",
          "Stp = 6 × 4 = 24 cm²."
        ]
      },
      {
        "q": "Hình lập phương có thể tích 64 cm³ thì độ dài cạnh là",
        "o": [
          "8 cm",
          "16 cm",
          "32 cm",
          "4 cm"
        ],
        "a": 3,
        "e": "a³ = 64 = 4³ nên a = 4 cm.",
        "viz": "cube",
        "vizLabel": "V = 64 cm³",
        "h": "Tìm số mà lập phương của nó bằng 64.",
        "s": [
          "V = a³ = 64.",
          "4 × 4 × 4 = 64.",
          "Vậy a = 4 cm."
        ]
      },
      {
        "q": "Giá trị của |−3,5| là",
        "o": [
          "−3,5",
          "0",
          "3,5",
          "7"
        ],
        "a": 2,
        "e": "Giá trị tuyệt đối của một số là khoảng cách từ số đó đến 0, luôn không âm: |−3,5| = 3,5.",
        "h": "Giá trị tuyệt đối không bao giờ âm.",
        "s": [
          "−3,5 cách 0 một khoảng 3,5.",
          "Vậy |−3,5| = 3,5."
        ]
      },
      {
        "q": "Kết quả của (−2)³ là",
        "o": [
          "8",
          "−8",
          "−6",
          "6"
        ],
        "a": 1,
        "e": "(−2)³ = (−2)(−2)(−2) = 4 · (−2) = −8.",
        "h": "Lũy thừa bậc lẻ của số âm là số âm.",
        "s": [
          "(−2) · (−2) = 4.",
          "4 · (−2) = −8."
        ]
      },
      {
        "q": "4 người làm xong một việc trong 6 ngày. Với cùng năng suất, 8 người làm xong việc đó trong",
        "o": [
          "3 ngày",
          "12 ngày",
          "2 ngày",
          "4 ngày"
        ],
        "a": 0,
        "e": "Số người và số ngày tỉ lệ nghịch: 4 · 6 = 8 · x nên x = 3.",
        "h": "Số người tăng gấp đôi thì thời gian thay đổi thế nào?",
        "s": [
          "Số người và số ngày là hai đại lượng tỉ lệ nghịch.",
          "4 × 6 = 8 × x.",
          "x = 24 : 8 = 3 ngày."
        ]
      },
      {
        "q": "Giá trị của biểu thức 2x² − 3 tại x = −2 là",
        "o": [
          "−11",
          "1",
          "−5",
          "5"
        ],
        "a": 3,
        "e": "x² = 4, nên 2 · 4 − 3 = 5.",
        "h": "Thay x = −2 vào biểu thức, nhớ (−2)² = 4.",
        "s": [
          "(−2)² = 4.",
          "2 · 4 − 3 = 8 − 3.",
          "Vậy giá trị là 5."
        ]
      },
      {
        "q": "Tam giác ABC có góc A = 50° và góc B = 60°. Số đo góc C là",
        "o": [
          "110°",
          "80°",
          "70°",
          "130°"
        ],
        "a": 2,
        "e": "Tổng ba góc là 180°: C = 180° − 50° − 60° = 70°.",
        "h": "Tổng ba góc trong một tam giác bằng 180°.",
        "s": [
          "A + B = 50° + 60° = 110°.",
          "C = 180° − 110° = 70°."
        ]
      },
      {
        "q": "Gieo một con xúc xắc cân đối. Xác suất xuất hiện mặt có số chấm chẵn là",
        "o": [
          "1/6",
          "1/2",
          "1/3",
          "2/3"
        ],
        "a": 1,
        "e": "Có 3 mặt chẵn (2, 4, 6) trong 6 mặt: 3/6 = 1/2.",
        "h": "Đếm số kết quả thuận lợi rồi chia cho tổng số kết quả.",
        "s": [
          "Mặt chẵn: 2, 4, 6, tức 3 kết quả.",
          "Tổng số kết quả: 6.",
          "Xác suất = 3/6 = 1/2."
        ]
      },
      {
        "q": "Làm tròn số 12,3456 đến hàng phần trăm ta được",
        "o": [
          "12,35",
          "12,34",
          "12,3",
          "12,346"
        ],
        "a": 0,
        "e": "Hàng phần trăm là chữ số 4; chữ số kế tiếp là 5 nên làm tròn lên: 12,35.",
        "h": "Nhìn chữ số ngay sau hàng phần trăm để quyết định làm tròn lên hay xuống.",
        "s": [
          "Hàng phần trăm là chữ số 4 (12,34...).",
          "Chữ số kế tiếp là 5 ≥ 5 nên tăng 4 lên 5.",
          "Vậy 12,35."
        ]
      }
    ]
  },
  "toan-8": {
    "subject": "Toán",
    "grade": 8,
    "questions": [
      {
        "q": "Hình chóp tứ giác đều có tất cả bao nhiêu mặt?",
        "o": [
          "4",
          "6",
          "5",
          "8"
        ],
        "a": 2,
        "e": "1 mặt đáy và 4 mặt bên, tổng cộng 5 mặt.",
        "viz": "pyramid",
        "h": "Đếm mặt đáy và các mặt bên của hình chóp tứ giác.",
        "s": [
          "Đáy là một tứ giác nên có 1 mặt đáy.",
          "Có 4 mặt bên là các tam giác.",
          "Tổng cộng 1 + 4 = 5 mặt."
        ]
      },
      {
        "q": "Hình chóp có diện tích đáy 6 cm² và chiều cao 5 cm. Thể tích của nó là",
        "o": [
          "30 cm³",
          "10 cm³",
          "15 cm³",
          "11 cm³"
        ],
        "a": 1,
        "e": "V = 1/3 · S · h = 1/3 · 6 · 5 = 10 cm³.",
        "viz": "pyramid",
        "vizLabel": "S đáy = 6 cm², h = 5 cm",
        "h": "Thể tích hình chóp bằng một phần ba tích diện tích đáy và chiều cao.",
        "s": [
          "V = 1/3 · S · h.",
          "V = 1/3 · 6 · 5 = 10.",
          "Vậy V = 10 cm³."
        ]
      },
      {
        "q": "Khai triển (x + 2)² ta được",
        "o": [
          "x² + 4",
          "x² + 2x + 4",
          "x² + 4x + 4",
          "x² + 4x + 2"
        ],
        "a": 2,
        "e": "(x + 2)² = x² + 2 · x · 2 + 2² = x² + 4x + 4.",
        "h": "Dùng hằng đẳng thức bình phương của một tổng.",
        "s": [
          "(a + b)² = a² + 2ab + b² với a = x, b = 2.",
          "2ab = 2 · x · 2 = 4x và b² = 4.",
          "Vậy (x + 2)² = x² + 4x + 4."
        ]
      },
      {
        "q": "Phân tích đa thức x² − 9 thành nhân tử ta được",
        "o": [
          "(x − 9)(x + 1)",
          "x(x − 9)",
          "(x − 3)²",
          "(x − 3)(x + 3)"
        ],
        "a": 3,
        "e": "Hằng đẳng thức hiệu hai bình phương: x² − 3² = (x − 3)(x + 3).",
        "h": "Hãy nhìn 9 dưới dạng một bình phương, rồi dùng hiệu hai bình phương.",
        "s": [
          "9 = 3², nên x² − 9 = x² − 3².",
          "a² − b² = (a − b)(a + b).",
          "Vậy x² − 9 = (x − 3)(x + 3)."
        ]
      },
      {
        "q": "Tam giác ABC có D thuộc AB, E thuộc AC, DE // BC. Biết AD = 2 cm, DB = 4 cm, AE = 3 cm. Độ dài EC là",
        "o": [
          "6 cm",
          "1,5 cm",
          "4 cm",
          "9 cm"
        ],
        "a": 0,
        "e": "Theo định lí Thalès: AD/DB = AE/EC nên 2/4 = 3/EC, suy ra EC = 6 cm.",
        "h": "Đường thẳng song song với một cạnh của tam giác cắt hai cạnh kia theo các đoạn thẳng tỉ lệ (định lí Thalès).",
        "s": [
          "DE // BC nên AD/DB = AE/EC.",
          "2/4 = 3/EC.",
          "EC = 3 · 4 : 2 = 6 cm."
        ]
      },
      {
        "q": "Hình chóp tứ giác đều có tất cả bao nhiêu cạnh?",
        "o": [
          "6",
          "10",
          "8",
          "12"
        ],
        "a": 2,
        "e": "4 cạnh đáy và 4 cạnh bên, tổng cộng 8 cạnh.",
        "viz": "pyramid",
        "h": "Đếm riêng các cạnh ở đáy và các cạnh bên.",
        "s": [
          "Đáy là tứ giác: 4 cạnh.",
          "Có 4 cạnh bên nối đỉnh với đáy.",
          "Tổng: 4 + 4 = 8 cạnh."
        ]
      },
      {
        "q": "Các mặt bên của hình chóp tứ giác đều là",
        "o": [
          "Các hình vuông",
          "Các tam giác cân bằng nhau",
          "Các tam giác vuông",
          "Các hình thang"
        ],
        "a": 1,
        "e": "Mỗi mặt bên là một tam giác cân có chung đỉnh của hình chóp, và bốn tam giác này bằng nhau.",
        "viz": "pyramid",
        "h": "Mỗi mặt bên chứa đỉnh chóp và một cạnh đáy.",
        "s": [
          "Mặt bên gồm đỉnh chóp và một cạnh đáy: là tam giác.",
          "Hai cạnh bên bằng nhau nên tam giác cân.",
          "Bốn mặt bên bằng nhau."
        ]
      },
      {
        "q": "Hình chóp tứ giác đều có cạnh đáy 4 cm và trung đoạn 5 cm. Diện tích xung quanh là",
        "o": [
          "40 cm²",
          "80 cm²",
          "20 cm²",
          "60 cm²"
        ],
        "a": 0,
        "e": "Sxq = nửa chu vi đáy × trung đoạn = 8 · 5 = 40 cm².",
        "viz": "pyramid",
        "vizLabel": "cạnh đáy 4 cm, trung đoạn 5 cm",
        "h": "Diện tích xung quanh bằng nửa chu vi đáy nhân trung đoạn.",
        "s": [
          "Chu vi đáy: 4 × 4 = 16, nửa chu vi = 8.",
          "Trung đoạn = 5 cm.",
          "Sxq = 8 × 5 = 40 cm²."
        ]
      },
      {
        "q": "Nghiệm của phương trình 3x − 6 = 0 là",
        "o": [
          "x = −2",
          "x = 3",
          "x = 6",
          "x = 2"
        ],
        "a": 3,
        "e": "3x = 6 nên x = 2.",
        "h": "Chuyển vế để cô lập 3x rồi chia cho hệ số.",
        "s": [
          "Chuyển vế: 3x = 6.",
          "Chia hai vế cho 3.",
          "x = 2."
        ]
      },
      {
        "q": "Tam giác vuông có hai cạnh góc vuông dài 6 cm và 8 cm. Cạnh huyền dài",
        "o": [
          "14 cm",
          "12 cm",
          "10 cm",
          "7 cm"
        ],
        "a": 2,
        "e": "Pythagore: 6² + 8² = 36 + 64 = 100 nên cạnh huyền là 10 cm.",
        "h": "Dùng định lí Pythagore: bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.",
        "s": [
          "Cạnh huyền² = 6² + 8² = 36 + 64 = 100.",
          "Cạnh huyền = √100 = 10 cm."
        ]
      },
      {
        "q": "Khai triển (x − 3)² ta được",
        "o": [
          "x² − 9",
          "x² − 6x + 9",
          "x² − 3x + 9",
          "x² + 6x + 9"
        ],
        "a": 1,
        "e": "(a − b)² = a² − 2ab + b² nên (x − 3)² = x² − 6x + 9.",
        "h": "Dùng hằng đẳng thức bình phương của một hiệu.",
        "s": [
          "a = x, b = 3.",
          "−2ab = −2 · x · 3 = −6x, b² = 9.",
          "Vậy x² − 6x + 9."
        ]
      },
      {
        "q": "Rút gọn phân thức (x² − 4)/(x − 2) (với x ≠ 2) ta được",
        "o": [
          "x + 2",
          "x − 2",
          "x + 4",
          "x² + 2"
        ],
        "a": 0,
        "e": "x² − 4 = (x − 2)(x + 2), chia cho x − 2 được x + 2.",
        "h": "Phân tích tử thành nhân tử rồi triệt tiêu nhân tử chung.",
        "s": [
          "x² − 4 = (x − 2)(x + 2).",
          "Triệt tiêu x − 2 ở tử và mẫu.",
          "Còn lại x + 2."
        ]
      },
      {
        "q": "Đồ thị hàm số y = −2x + 4 đi qua điểm nào sau đây?",
        "o": [
          "(1; 4)",
          "(2; 4)",
          "(0; −4)",
          "(1; 2)"
        ],
        "a": 3,
        "e": "Với x = 1: y = −2 + 4 = 2, nên điểm (1; 2) thuộc đồ thị.",
        "h": "Thay hoành độ của từng điểm vào công thức và so với tung độ.",
        "s": [
          "Thử x = 1: y = −2 · 1 + 4 = 2.",
          "Tung độ bằng 2, khớp điểm (1; 2).",
          "Các điểm còn lại không thỏa."
        ]
      },
      {
        "q": "Gieo một con xúc xắc cân đối. Xác suất xuất hiện mặt có số chấm lớn hơn hoặc bằng 5 là",
        "o": [
          "1/6",
          "1/2",
          "1/3",
          "2/3"
        ],
        "a": 2,
        "e": "Mặt 5 hoặc 6: 2 kết quả trong 6, tức 2/6 = 1/3.",
        "h": "Đếm các mặt thỏa điều kiện rồi chia cho 6.",
        "s": [
          "Mặt thỏa điều kiện: 5 và 6, có 2 mặt.",
          "Xác suất = 2/6 = 1/3."
        ]
      },
      {
        "q": "Hai đường chéo của hình bình hành luôn",
        "o": [
          "Bằng nhau",
          "Cắt nhau tại trung điểm của mỗi đường",
          "Vuông góc với nhau",
          "Song song với nhau"
        ],
        "a": 1,
        "e": "Tính chất của hình bình hành: hai đường chéo cắt nhau tại trung điểm mỗi đường.",
        "h": "Chỉ hình chữ nhật mới có hai đường chéo bằng nhau, chỉ hình thoi mới có hai đường chéo vuông góc.",
        "s": [
          "Hai đường chéo luôn cắt nhau nên không song song.",
          "Bằng nhau hay vuông góc chỉ đúng với hình đặc biệt.",
          "Tính chất chung: cắt nhau tại trung điểm mỗi đường."
        ]
      }
    ]
  },
  "toan-9": {
    "subject": "Toán",
    "grade": 9,
    "questions": [
      {
        "q": "Thể tích của hình trụ có bán kính đáy 3 cm và chiều cao 5 cm là",
        "o": [
          "15π cm³",
          "45π cm³",
          "30π cm³",
          "90π cm³"
        ],
        "a": 1,
        "e": "V = πr²h = π · 9 · 5 = 45π cm³.",
        "viz": "cylinder",
        "vizLabel": "r = 3 cm, h = 5 cm",
        "h": "Nhớ công thức thể tích hình trụ: V = πr²h.",
        "s": [
          "r = 3 cm, h = 5 cm.",
          "V = π · 3² · 5 = π · 9 · 5.",
          "Vậy V = 45π cm³."
        ]
      },
      {
        "q": "Diện tích mặt cầu có bán kính 3 cm là",
        "o": [
          "9π cm²",
          "12π cm²",
          "36π cm²",
          "108π cm²"
        ],
        "a": 2,
        "e": "S = 4πR² = 4π · 9 = 36π cm².",
        "viz": "sphere",
        "vizLabel": "R = 3 cm",
        "h": "Nhớ công thức diện tích mặt cầu: S = 4πR².",
        "s": [
          "R = 3 cm nên R² = 9.",
          "S = 4π · 9.",
          "Vậy S = 36π cm²."
        ]
      },
      {
        "q": "Hình nón có bán kính đáy 3 cm và chiều cao 4 cm. Độ dài đường sinh là",
        "o": [
          "5 cm",
          "7 cm",
          "4,5 cm",
          "25 cm"
        ],
        "a": 0,
        "e": "l = √(3² + 4²) = √25 = 5 cm.",
        "viz": "cone",
        "vizLabel": "r = 3 cm, h = 4 cm",
        "h": "Bán kính, chiều cao và đường sinh của hình nón tạo thành một tam giác vuông.",
        "s": [
          "l² = r² + h² = 3² + 4².",
          "l² = 9 + 16 = 25.",
          "Vậy l = 5 cm."
        ]
      },
      {
        "q": "Giá trị của √16 + √9 là",
        "o": [
          "5",
          "25",
          "12",
          "7"
        ],
        "a": 3,
        "e": "√16 = 4 và √9 = 3 nên tổng bằng 7.",
        "h": "Tính từng căn bậc hai rồi cộng lại.",
        "s": [
          "√16 = 4 và √9 = 3.",
          "4 + 3 = 7."
        ]
      },
      {
        "q": "Nghiệm (x; y) của hệ phương trình x + y = 5 và x − y = 1 là",
        "o": [
          "(2; 3)",
          "(4; 1)",
          "(3; 2)",
          "(1; 4)"
        ],
        "a": 2,
        "e": "Cộng hai phương trình được 2x = 6 nên x = 3, từ đó y = 2.",
        "h": "Cộng hoặc trừ hai phương trình vế theo vế để khử một ẩn.",
        "s": [
          "Cộng hai phương trình: 2x = 6, nên x = 3.",
          "Thay vào x + y = 5: y = 5 − 3 = 2.",
          "Vậy (x; y) = (3; 2)."
        ]
      },
      {
        "q": "Thể tích của hình cầu có bán kính 3 cm là",
        "o": [
          "12π cm³",
          "27π cm³",
          "108π cm³",
          "36π cm³"
        ],
        "a": 3,
        "e": "V = 4/3 · π · R³ = 4/3 · π · 27 = 36π cm³.",
        "viz": "sphere",
        "vizLabel": "R = 3 cm",
        "h": "Nhớ công thức V = 4/3 πR³.",
        "s": [
          "R³ = 27.",
          "V = 4/3 · π · 27 = 4π · 9.",
          "V = 36π cm³."
        ]
      },
      {
        "q": "Diện tích xung quanh của hình trụ có bán kính đáy 2 cm và chiều cao 5 cm là",
        "o": [
          "10π cm²",
          "40π cm²",
          "20π cm²",
          "8π cm²"
        ],
        "a": 2,
        "e": "Sxq = 2πrh = 2π · 2 · 5 = 20π cm².",
        "viz": "cylinder",
        "vizLabel": "r = 2 cm, h = 5 cm",
        "h": "Nhớ công thức Sxq = 2πrh.",
        "s": [
          "r = 2, h = 5.",
          "Sxq = 2π · 2 · 5.",
          "Vậy Sxq = 20π cm²."
        ]
      },
      {
        "q": "Thể tích của hình nón có bán kính đáy 3 cm và chiều cao 4 cm là",
        "o": [
          "36π cm³",
          "12π cm³",
          "15π cm³",
          "48π cm³"
        ],
        "a": 1,
        "e": "V = 1/3 · πr²h = 1/3 · π · 9 · 4 = 12π cm³.",
        "viz": "cone",
        "vizLabel": "r = 3 cm, h = 4 cm",
        "h": "Thể tích hình nón bằng một phần ba thể tích hình trụ cùng đáy và chiều cao.",
        "s": [
          "V = 1/3 · π · r² · h.",
          "V = 1/3 · π · 9 · 4.",
          "V = 12π cm³."
        ]
      },
      {
        "q": "Nghiệm của phương trình x² − 5x + 6 = 0 là",
        "o": [
          "x = 2 và x = 3",
          "x = −2 và x = −3",
          "x = 1 và x = 6",
          "x = 2 và x = −3"
        ],
        "a": 0,
        "e": "x² − 5x + 6 = (x − 2)(x − 3) = 0, nên x = 2 hoặc x = 3.",
        "h": "Tìm hai số có tổng bằng 5 và tích bằng 6.",
        "s": [
          "Hai số có tổng 5, tích 6 là 2 và 3.",
          "Phân tích: (x − 2)(x − 3) = 0.",
          "x = 2 hoặc x = 3."
        ]
      },
      {
        "q": "Đồ thị hàm số y = ax² đi qua điểm (1; 3). Hệ số a bằng",
        "o": [
          "1",
          "1/3",
          "6",
          "3"
        ],
        "a": 3,
        "e": "Thay x = 1, y = 3: a · 1² = 3 nên a = 3.",
        "h": "Thay tọa độ điểm vào công thức hàm số.",
        "s": [
          "Thay x = 1, y = 3 vào y = ax².",
          "3 = a · 1.",
          "a = 3."
        ]
      },
      {
        "q": "Góc nội tiếp chắn nửa đường tròn có số đo bằng",
        "o": [
          "180°",
          "45°",
          "90°",
          "60°"
        ],
        "a": 2,
        "e": "Góc nội tiếp chắn nửa đường tròn là góc vuông.",
        "h": "Nhớ định lí về góc nội tiếp chắn nửa đường tròn.",
        "s": [
          "Nửa đường tròn ứng với cung 180°.",
          "Góc nội tiếp bằng nửa số đo cung bị chắn.",
          "180° : 2 = 90°."
        ]
      },
      {
        "q": "Góc ở tâm chắn cung 80° thì góc nội tiếp cùng chắn cung đó bằng",
        "o": [
          "80°",
          "40°",
          "160°",
          "20°"
        ],
        "a": 1,
        "e": "Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung: 80° : 2 = 40°.",
        "h": "Góc nội tiếp bằng nửa số đo cung bị chắn.",
        "s": [
          "Góc ở tâm = số đo cung = 80°.",
          "Góc nội tiếp = 80° : 2.",
          "Vậy 40°."
        ]
      },
      {
        "q": "Rút gọn √12 ta được",
        "o": [
          "2√3",
          "3√2",
          "4√3",
          "6"
        ],
        "a": 0,
        "e": "√12 = √(4 · 3) = 2√3.",
        "h": "Tách 12 thành tích của một số chính phương và một số khác.",
        "s": [
          "12 = 4 · 3.",
          "√12 = √4 · √3.",
          "= 2√3."
        ]
      },
      {
        "q": "Tung hai đồng xu cân đối. Xác suất để cả hai đều sấp là",
        "o": [
          "1/2",
          "1/3",
          "3/4",
          "1/4"
        ],
        "a": 3,
        "e": "Có 4 kết quả đồng khả năng (SS, SN, NS, NN), chỉ 1 kết quả cả hai sấp.",
        "h": "Liệt kê tất cả kết quả có thể của hai đồng xu.",
        "s": [
          "Các kết quả: SS, SN, NS, NN, tổng 4.",
          "Thuận lợi: SS, có 1 kết quả.",
          "Xác suất = 1/4."
        ]
      },
      {
        "q": "Tam giác ABC vuông tại A có AB = 3, AC = 4. Giá trị sin B là",
        "o": [
          "3/5",
          "3/4",
          "4/5",
          "4/3"
        ],
        "a": 2,
        "e": "BC = 5; sin B = cạnh đối/cạnh huyền = AC/BC = 4/5.",
        "h": "Tìm cạnh huyền BC trước, rồi lấy cạnh đối của góc B chia cạnh huyền.",
        "s": [
          "BC = √(3² + 4²) = 5.",
          "Cạnh đối góc B là AC = 4.",
          "sin B = 4/5."
        ]
      }
    ]
  },
  "toan-10": {
    "subject": "Toán",
    "grade": 10,
    "questions": [
      {
        "q": "Cho A = {1; 2; 3} và B = {2; 3; 4}. Tập A ∩ B là",
        "o": [
          "{1; 2; 3; 4}",
          "{2; 3}",
          "{1; 4}",
          "{2}"
        ],
        "a": 1,
        "e": "Giao của hai tập hợp gồm các phần tử thuộc cả A và B, đó là 2 và 3.",
        "h": "Giao của hai tập hợp là các phần tử thuộc cả hai tập.",
        "s": [
          "A có 1, 2, 3 và B có 2, 3, 4.",
          "Phần tử chung: 2 và 3.",
          "Vậy A ∩ B = {2; 3}."
        ]
      },
      {
        "q": "Giá trị của hàm số y = 2x − 1 tại x = 3 là",
        "o": [
          "6",
          "7",
          "5",
          "4"
        ],
        "a": 2,
        "e": "y = 2 · 3 − 1 = 5.",
        "h": "Thay x = 3 vào công thức hàm số.",
        "s": [
          "y = 2 · 3 − 1.",
          "y = 6 − 1 = 5."
        ]
      },
      {
        "q": "Tập nghiệm của bất phương trình x² − 5x + 6 < 0 là",
        "o": [
          "2 < x < 3",
          "x < 2 hoặc x > 3",
          "−3 < x < −2",
          "x > 2"
        ],
        "a": 0,
        "e": "x² − 5x + 6 = (x − 2)(x − 3), tam thức âm khi x nằm giữa hai nghiệm 2 và 3.",
        "h": "Phân tích tam thức thành nhân tử rồi xét dấu giữa hai nghiệm.",
        "s": [
          "x² − 5x + 6 = (x − 2)(x − 3), có hai nghiệm 2 và 3.",
          "Hệ số a = 1 > 0 nên tam thức âm trong khoảng giữa hai nghiệm.",
          "Vậy 2 < x < 3."
        ]
      },
      {
        "q": "Cho hình bình hành ABCD. Khi đó AB + AD (véc-tơ) bằng",
        "o": [
          "BD",
          "CA",
          "DB",
          "AC"
        ],
        "a": 3,
        "e": "Quy tắc hình bình hành: véc-tơ AB cộng véc-tơ AD bằng véc-tơ AC.",
        "h": "Dùng quy tắc hình bình hành cho hai véc-tơ chung gốc A.",
        "s": [
          "AB và AD là hai cạnh liền kề chung gốc A.",
          "Quy tắc hình bình hành: AB + AD = AC (đường chéo xuất phát từ A)."
        ]
      },
      {
        "q": "Tam giác ABC có AB = AC = 4 và góc A = 60°. Độ dài BC là",
        "o": [
          "2",
          "4",
          "8",
          "4√3"
        ],
        "a": 1,
        "e": "BC² = 4² + 4² − 2 · 4 · 4 · cos 60° = 32 − 16 = 16, suy ra BC = 4.",
        "h": "Dùng định lí cosin: BC² = AB² + AC² − 2·AB·AC·cos A.",
        "s": [
          "BC² = 16 + 16 − 2 · 4 · 4 · cos 60°.",
          "cos 60° = 1/2 nên BC² = 32 − 16 = 16.",
          "Vậy BC = 4."
        ]
      },
      {
        "q": "Phủ định của mệnh đề \"Mọi số tự nhiên đều lớn hơn hoặc bằng 0\" là",
        "o": [
          "Có số tự nhiên nhỏ hơn 0",
          "Mọi số tự nhiên đều nhỏ hơn 0",
          "Có số tự nhiên lớn hơn 0",
          "Mọi số tự nhiên đều khác 0"
        ],
        "a": 0,
        "e": "Phủ định của \"mọi ... ≥ 0\" là \"tồn tại ... < 0\".",
        "h": "Phủ định đổi \"mọi\" thành \"tồn tại\" và đảo chiều so sánh.",
        "s": [
          "\"Mọi\" đổi thành \"có (tồn tại)\".",
          "\"Lớn hơn hoặc bằng 0\" đổi thành \"nhỏ hơn 0\".",
          "Vậy: có số tự nhiên nhỏ hơn 0."
        ]
      },
      {
        "q": "Giá trị của sin 150° là",
        "o": [
          "−1/2",
          "√3/2",
          "−√3/2",
          "1/2"
        ],
        "a": 3,
        "e": "sin 150° = sin(180° − 150°) = sin 30° = 1/2.",
        "h": "Hai góc bù nhau có sin bằng nhau.",
        "s": [
          "150° và 30° bù nhau (tổng 180°).",
          "sin 150° = sin 30°.",
          "= 1/2."
        ]
      },
      {
        "q": "Đỉnh của parabol y = x² − 4x + 3 là",
        "o": [
          "I(2; 1)",
          "I(−2; −1)",
          "I(2; −1)",
          "I(4; 3)"
        ],
        "a": 2,
        "e": "Hoành độ đỉnh x = −b/2a = 2, tung độ y = 4 − 8 + 3 = −1.",
        "h": "Hoành độ đỉnh là −b/(2a), rồi thay vào hàm số.",
        "s": [
          "x = −(−4)/(2 · 1) = 2.",
          "y = 2² − 4 · 2 + 3 = −1.",
          "Đỉnh I(2; −1)."
        ]
      },
      {
        "q": "Cho A(1; 2) và B(4; 6). Độ dài đoạn AB là",
        "o": [
          "7",
          "5",
          "25",
          "√7"
        ],
        "a": 1,
        "e": "AB = √(3² + 4²) = 5.",
        "h": "Tính hiệu tọa độ rồi dùng công thức độ dài.",
        "s": [
          "Véc-tơ AB = (4 − 1; 6 − 2) = (3; 4).",
          "|AB| = √(9 + 16) = √25.",
          "= 5."
        ]
      },
      {
        "q": "Nghiệm của phương trình √(x + 1) = 2 là",
        "o": [
          "x = 3",
          "x = 1",
          "x = 5",
          "x = 2"
        ],
        "a": 0,
        "e": "Bình phương hai vế: x + 1 = 4, nên x = 3 (thử lại: √4 = 2).",
        "h": "Bình phương hai vế rồi nhớ thử lại nghiệm.",
        "s": [
          "Bình phương: x + 1 = 4.",
          "x = 3.",
          "Thử: √(3 + 1) = 2, đúng."
        ]
      },
      {
        "q": "Giao của hai tập [1; 5] và (3; 7) là",
        "o": [
          "[3; 5)",
          "(3; 5)",
          "[1; 7)",
          "(3; 5]"
        ],
        "a": 3,
        "e": "Phần chung gồm x > 3 và x ≤ 5, tức (3; 5].",
        "h": "Vẽ hai khoảng trên trục số và chú ý đầu mút nào lấy, đầu mút nào không.",
        "s": [
          "[1; 5]: 1 ≤ x ≤ 5. (3; 7): 3 < x < 7.",
          "Chung: 3 < x ≤ 5.",
          "Vậy (3; 5]."
        ]
      },
      {
        "q": "Gieo hai con xúc xắc cân đối. Xác suất để tổng số chấm bằng 7 là",
        "o": [
          "1/12",
          "1/36",
          "1/6",
          "1/3"
        ],
        "a": 2,
        "e": "Có 6 cặp có tổng 7 trong 36 kết quả: 6/36 = 1/6.",
        "h": "Đếm các cặp (a; b) có a + b = 7 rồi chia cho 36.",
        "s": [
          "Các cặp: (1;6), (2;5), (3;4), (4;3), (5;2), (6;1): 6 cặp.",
          "Tổng số kết quả: 36.",
          "Xác suất = 6/36 = 1/6."
        ]
      },
      {
        "q": "Có bao nhiêu cách chọn 2 bạn từ một nhóm 5 bạn?",
        "o": [
          "20",
          "10",
          "25",
          "7"
        ],
        "a": 1,
        "e": "Tổ hợp: C(5, 2) = 5 · 4 : 2 = 10.",
        "h": "Chọn 2 bạn không phân biệt thứ tự, nên dùng tổ hợp.",
        "s": [
          "C(5, 2) = 5 · 4 / 2.",
          "= 10."
        ]
      },
      {
        "q": "Đường thẳng đi qua A(1; 2) và có véc-tơ pháp tuyến (2; 1) có phương trình",
        "o": [
          "2x + y − 4 = 0",
          "2x + y + 4 = 0",
          "x + 2y − 4 = 0",
          "2x − y − 4 = 0"
        ],
        "a": 0,
        "e": "2(x − 1) + 1(y − 2) = 0 hay 2x + y − 4 = 0.",
        "h": "Dùng dạng a(x − x₀) + b(y − y₀) = 0 với (a; b) là véc-tơ pháp tuyến.",
        "s": [
          "a = 2, b = 1, điểm (1; 2).",
          "2(x − 1) + (y − 2) = 0.",
          "2x + y − 4 = 0."
        ]
      },
      {
        "q": "Số trung bình cộng của dãy số liệu 2, 4, 6, 8, 10 là",
        "o": [
          "5",
          "8",
          "7",
          "6"
        ],
        "a": 3,
        "e": "Tổng bằng 30, chia 5 số được 6.",
        "h": "Lấy tổng các số chia cho số lượng số.",
        "s": [
          "Tổng: 2 + 4 + 6 + 8 + 10 = 30.",
          "Có 5 số.",
          "30 : 5 = 6."
        ]
      }
    ]
  },
  "toan-11": {
    "subject": "Toán",
    "grade": 11,
    "questions": [
      {
        "q": "Giá trị của sin(π/6) là",
        "o": [
          "√3/2",
          "1/2",
          "1",
          "√2/2"
        ],
        "a": 1,
        "e": "π/6 tương ứng 30°, sin 30° = 1/2.",
        "h": "Đổi π/6 sang độ rồi nhớ giá trị lượng giác đặc biệt.",
        "s": [
          "π/6 rad = 30°.",
          "sin 30° = 1/2."
        ]
      },
      {
        "q": "Cấp số cộng có số hạng đầu u₁ = 2 và công sai d = 3. Số hạng u₅ là",
        "o": [
          "17",
          "12",
          "14",
          "15"
        ],
        "a": 2,
        "e": "u₅ = u₁ + 4d = 2 + 12 = 14.",
        "h": "Dùng công thức số hạng tổng quát: uₙ = u₁ + (n − 1)d.",
        "s": [
          "u₅ = u₁ + 4d.",
          "u₅ = 2 + 4 · 3 = 14."
        ]
      },
      {
        "q": "Giới hạn lim (2n + 1)/(n + 3) khi n → +∞ bằng",
        "o": [
          "1",
          "0",
          "+∞",
          "2"
        ],
        "a": 3,
        "e": "Chia tử và mẫu cho n: (2 + 1/n)/(1 + 3/n) → 2.",
        "h": "Chia cả tử và mẫu cho n rồi cho n → +∞.",
        "s": [
          "Chia tử và mẫu cho n: (2 + 1/n)/(1 + 3/n).",
          "Khi n → +∞ thì 1/n và 3/n tiến về 0.",
          "Giới hạn bằng 2/1 = 2."
        ]
      },
      {
        "q": "Cho hình chóp tứ giác đều S.ABCD, O là tâm của đáy. SO vuông góc với mặt phẳng nào sau đây?",
        "o": [
          "(SAB)",
          "(SAC)",
          "(ABCD)",
          "(SBC)"
        ],
        "a": 2,
        "e": "Hình chóp đều có chân đường cao trùng tâm đáy, nên SO ⊥ (ABCD).",
        "viz": "pyramid",
        "vizLabel": "S.ABCD, O là tâm đáy",
        "h": "Hình chóp đều có chân đường cao ở đâu so với đáy?",
        "s": [
          "Hình chóp tứ giác đều: chân đường cao là tâm O của đáy.",
          "Nên SO là đường cao, vuông góc với mặt đáy.",
          "Vậy SO ⊥ (ABCD)."
        ]
      },
      {
        "q": "Đạo hàm của hàm số f(x) = x² + 3x tại x = 2 là",
        "o": [
          "7",
          "5",
          "10",
          "4"
        ],
        "a": 0,
        "e": "f′(x) = 2x + 3 nên f′(2) = 7.",
        "h": "Dùng đạo hàm của x² và của ax, rồi thay x = 2.",
        "s": [
          "f′(x) = 2x + 3.",
          "f′(2) = 2 · 2 + 3.",
          "Vậy f′(2) = 7."
        ]
      },
      {
        "q": "Cấp số nhân có u₁ = 3 và công bội q = 2. Số hạng u₄ là",
        "o": [
          "18",
          "24",
          "12",
          "48"
        ],
        "a": 1,
        "e": "u₄ = u₁ · q³ = 3 · 8 = 24.",
        "h": "Dùng uₙ = u₁ · qⁿ⁻¹.",
        "s": [
          "u₄ = u₁ · q³.",
          "q³ = 8.",
          "u₄ = 3 · 8 = 24."
        ]
      },
      {
        "q": "Nghiệm của phương trình cos x = 1 là",
        "o": [
          "x = k2π (k ∈ ℤ)",
          "x = π/2 + k2π",
          "x = kπ",
          "x = π + k2π"
        ],
        "a": 0,
        "e": "cos x = 1 khi x = 0 cộng bội của 2π.",
        "h": "Nhớ trên đường tròn lượng giác cos x = 1 ứng với điểm nào.",
        "s": [
          "cos x = 1 tại điểm (1; 0).",
          "Điểm đó ứng với x = 0 và các góc cách nhau 2π.",
          "x = k2π."
        ]
      },
      {
        "q": "Giá trị của log₂ 8 là",
        "o": [
          "4",
          "2",
          "16",
          "3"
        ],
        "a": 3,
        "e": "2³ = 8 nên log₂ 8 = 3.",
        "h": "Tìm số mũ để 2 lũy thừa lên được 8.",
        "s": [
          "2 · 2 · 2 = 8.",
          "Vậy log₂ 8 = 3."
        ]
      },
      {
        "q": "Cho hình hộp chữ nhật ABCD.A′B′C′D′. Đường thẳng AA′ vuông góc với mặt phẳng",
        "o": [
          "(ABB′A′)",
          "(ADD′A′)",
          "(ABCD)",
          "(BCC′B′)"
        ],
        "a": 2,
        "e": "AA′ vuông góc với hai cạnh AB và AD của đáy nên AA′ ⊥ (ABCD). AA′ nằm trong hai mặt (ABB′A′), (ADD′A′) và song song với (BCC′B′).",
        "viz": "box",
        "vizLabel": "ABCD.A′B′C′D′",
        "h": "Cạnh bên của hình hộp chữ nhật vuông góc với mặt đáy.",
        "s": [
          "AA′ ⊥ AB và AA′ ⊥ AD.",
          "AB và AD cắt nhau trong (ABCD).",
          "Vậy AA′ ⊥ (ABCD)."
        ]
      },
      {
        "q": "Hai biến cố độc lập A, B có P(A) = 0,5 và P(B) = 0,4. Xác suất P(AB) là",
        "o": [
          "0,9",
          "0,2",
          "0,1",
          "0,45"
        ],
        "a": 1,
        "e": "Biến cố độc lập: P(AB) = P(A) · P(B) = 0,5 · 0,4 = 0,2.",
        "h": "Với hai biến cố độc lập, xác suất cùng xảy ra bằng tích hai xác suất.",
        "s": [
          "P(AB) = P(A) · P(B).",
          "0,5 · 0,4 = 0,2."
        ]
      },
      {
        "q": "Giới hạn lim (x² − 4)/(x − 2) khi x → 2 bằng",
        "o": [
          "4",
          "0",
          "2",
          "+∞"
        ],
        "a": 0,
        "e": "Rút gọn: (x − 2)(x + 2)/(x − 2) = x + 2 → 4.",
        "h": "Phân tích tử thành nhân tử để khử dạng 0/0.",
        "s": [
          "x² − 4 = (x − 2)(x + 2).",
          "Rút gọn được x + 2.",
          "Khi x → 2 thì x + 2 → 4."
        ]
      },
      {
        "q": "Đạo hàm của hàm số y = sin x là",
        "o": [
          "−cos x",
          "−sin x",
          "tan x",
          "cos x"
        ],
        "a": 3,
        "e": "(sin x)′ = cos x.",
        "h": "Nhớ công thức đạo hàm cơ bản của hàm lượng giác.",
        "s": [
          "Dùng công thức đạo hàm cơ bản.",
          "(sin x)′ = cos x."
        ]
      },
      {
        "q": "Đường chéo của hình lập phương cạnh 2 cm dài",
        "o": [
          "4 cm",
          "2√2 cm",
          "2√3 cm",
          "8 cm"
        ],
        "a": 2,
        "e": "Đường chéo = a√3 = 2√3 cm (hay √(4 + 4 + 4) = √12).",
        "viz": "cube",
        "vizLabel": "a = 2 cm",
        "h": "Dùng định lí Pythagore hai lần: d² = a² + a² + a².",
        "s": [
          "d² = a² + a² + a² = 12.",
          "d = √12.",
          "d = 2√3 cm."
        ]
      },
      {
        "q": "Tiếp tuyến của đồ thị y = x² tại điểm (1; 1) có phương trình",
        "o": [
          "y = 2x + 1",
          "y = 2x − 1",
          "y = x",
          "y = 2x − 2"
        ],
        "a": 1,
        "e": "y′ = 2x nên hệ số góc k = 2; y = 2(x − 1) + 1 = 2x − 1.",
        "h": "Tính đạo hàm tại x = 1 để có hệ số góc, rồi viết phương trình qua điểm đã cho.",
        "s": [
          "y′ = 2x, k = y′(1) = 2.",
          "y − 1 = 2(x − 1).",
          "y = 2x − 1."
        ]
      },
      {
        "q": "Tổng 5 số hạng đầu của cấp số cộng có u₁ = 1 và d = 2 là",
        "o": [
          "25",
          "15",
          "20",
          "30"
        ],
        "a": 0,
        "e": "1 + 3 + 5 + 7 + 9 = 25 (hoặc S₅ = 5/2 · (2 · 1 + 4 · 2) = 25).",
        "h": "Liệt kê 5 số hạng đầu rồi cộng lại.",
        "s": [
          "Các số hạng: 1, 3, 5, 7, 9.",
          "Tổng: 1 + 3 + 5 + 7 + 9.",
          "= 25."
        ]
      }
    ]
  },
  "toan-12": {
    "subject": "Toán",
    "grade": 12,
    "questions": [
      {
        "q": "Khối chóp S.ABCD có đáy là hình vuông cạnh 3 cm, chiều cao 4 cm. Thể tích khối chóp là",
        "o": [
          "12 cm³",
          "36 cm³",
          "18 cm³",
          "9 cm³"
        ],
        "a": 0,
        "e": "V = 1/3 · 3² · 4 = 12 cm³.",
        "viz": "pyramid",
        "vizLabel": "đáy 3 × 3 cm, h = 4 cm",
        "h": "Thể tích khối chóp là V = 1/3 · B · h, với B là diện tích đáy.",
        "s": [
          "Đáy hình vuông cạnh 3 nên B = 9 cm².",
          "V = 1/3 · 9 · 4 = 12.",
          "Vậy V = 12 cm³."
        ]
      },
      {
        "q": "Hàm số y = x³ − 3x đạt cực đại tại",
        "o": [
          "x = 1",
          "x = 0",
          "x = −1",
          "x = 3"
        ],
        "a": 2,
        "e": "y′ = 3x² − 3 = 0 nên x = ±1. y′ đổi dấu từ dương sang âm khi qua x = −1, nên đó là điểm cực đại.",
        "h": "Tìm nghiệm của y′ rồi xem y′ đổi dấu thế nào.",
        "s": [
          "y′ = 3x² − 3 = 0 cho x = 1 hoặc x = −1.",
          "Qua x = −1, y′ đổi dấu từ + sang −.",
          "Vậy cực đại tại x = −1."
        ]
      },
      {
        "q": "Nguyên hàm của hàm số f(x) = 2x là",
        "o": [
          "x + C",
          "x² + C",
          "2x² + C",
          "2 + C"
        ],
        "a": 1,
        "e": "(x²)′ = 2x nên ∫2x dx = x² + C.",
        "h": "Tìm hàm số mà đạo hàm của nó bằng 2x.",
        "s": [
          "(x²)′ = 2x.",
          "Vậy ∫2x dx = x² + C."
        ]
      },
      {
        "q": "Một nguyên hàm của hàm số f(x) = 2x là",
        "o": [
          "F(x) = 2",
          "F(x) = x²",
          "F(x) = 2x²",
          "F(x) = x"
        ],
        "a": 1,
        "e": "Đạo hàm của x² bằng 2x nên x² là một nguyên hàm của 2x.",
        "h": "Tìm hàm số có đạo hàm bằng 2x.",
        "s": [
          "Cần F(x) sao cho F′(x) = 2x.",
          "(x²)′ = 2x.",
          "Vậy F(x) = x² là một nguyên hàm của f(x) = 2x."
        ]
      },
      {
        "q": "Khối trụ có bán kính đáy 2 cm và chiều cao 3 cm. Thể tích khối trụ là",
        "o": [
          "6π cm³",
          "18π cm³",
          "4π cm³",
          "12π cm³"
        ],
        "a": 3,
        "e": "V = πr²h = π · 4 · 3 = 12π cm³.",
        "viz": "cylinder",
        "vizLabel": "r = 2 cm, h = 3 cm",
        "h": "Nhớ công thức thể tích khối trụ: V = πr²h.",
        "s": [
          "r = 2 cm, h = 3 cm.",
          "V = π · 2² · 3 = π · 4 · 3.",
          "Vậy V = 12π cm³."
        ]
      },
      {
        "q": "Khối nón có bán kính đáy 3 cm và chiều cao 5 cm. Thể tích khối nón là",
        "o": [
          "45π cm³",
          "30π cm³",
          "15π cm³",
          "5π cm³"
        ],
        "a": 2,
        "e": "V = 1/3 · π · 9 · 5 = 15π cm³.",
        "viz": "cone",
        "vizLabel": "r = 3 cm, h = 5 cm",
        "h": "Thể tích khối nón V = 1/3 · πr²h.",
        "s": [
          "r² = 9, h = 5.",
          "V = 1/3 · π · 9 · 5.",
          "V = 15π cm³."
        ]
      },
      {
        "q": "Khối cầu có bán kính 2 cm. Thể tích khối cầu là",
        "o": [
          "16π/3 cm³",
          "32π/3 cm³",
          "8π cm³",
          "32π cm³"
        ],
        "a": 1,
        "e": "V = 4/3 · π · 2³ = 32π/3 cm³.",
        "viz": "sphere",
        "vizLabel": "R = 2 cm",
        "h": "Thể tích khối cầu V = 4/3 · πR³.",
        "s": [
          "R³ = 8.",
          "V = 4/3 · π · 8.",
          "V = 32π/3 cm³."
        ]
      },
      {
        "q": "Hình hộp chữ nhật có ba kích thước 2 cm, 3 cm, 4 cm. Độ dài đường chéo là",
        "o": [
          "√29 cm",
          "9 cm",
          "√24 cm",
          "5 cm"
        ],
        "a": 0,
        "e": "d = √(2² + 3² + 4²) = √29 cm.",
        "viz": "box",
        "vizLabel": "2 × 3 × 4 cm",
        "h": "Bình phương đường chéo bằng tổng bình phương ba kích thước.",
        "s": [
          "d² = 4 + 9 + 16.",
          "d² = 29.",
          "d = √29 cm."
        ]
      },
      {
        "q": "Nguyên hàm của hàm số f(x) = cos x là",
        "o": [
          "−sin x + C",
          "cos x + C",
          "−cos x + C",
          "sin x + C"
        ],
        "a": 3,
        "e": "(sin x)′ = cos x nên ∫cos x dx = sin x + C.",
        "h": "Tìm hàm có đạo hàm bằng cos x.",
        "s": [
          "(sin x)′ = cos x.",
          "Vậy ∫cos x dx = sin x + C."
        ]
      },
      {
        "q": "Tích phân ∫₀¹ 2x dx bằng",
        "o": [
          "2",
          "0",
          "1",
          "1/2"
        ],
        "a": 2,
        "e": "∫₀¹ 2x dx = [x²]₀¹ = 1 − 0 = 1.",
        "h": "Tìm nguyên hàm rồi thay hai cận.",
        "s": [
          "Nguyên hàm của 2x là x².",
          "Thay cận: 1² − 0² = 1."
        ]
      },
      {
        "q": "Nghiệm của phương trình 2ˣ = 8 là",
        "o": [
          "x = 2",
          "x = 3",
          "x = 4",
          "x = 16"
        ],
        "a": 1,
        "e": "2³ = 8 nên x = 3.",
        "h": "Viết 8 thành lũy thừa của 2.",
        "s": [
          "8 = 2³.",
          "2ˣ = 2³.",
          "x = 3."
        ]
      },
      {
        "q": "Tiệm cận ngang của đồ thị hàm số y = (2x + 1)/(x − 1) là",
        "o": [
          "y = 2",
          "y = 1",
          "x = 2",
          "y = −1"
        ],
        "a": 0,
        "e": "Khi x → ∞, y → 2/1 = 2 nên tiệm cận ngang là y = 2.",
        "h": "Tính giới hạn của y khi x → ±∞.",
        "s": [
          "Chia tử và mẫu cho x: (2 + 1/x)/(1 − 1/x).",
          "Khi x → ∞ giới hạn là 2.",
          "Tiệm cận ngang y = 2."
        ]
      },
      {
        "q": "Trong không gian Oxyz, khoảng cách từ gốc tọa độ O đến điểm A(2; 3; 6) là",
        "o": [
          "11",
          "49",
          "7",
          "5"
        ],
        "a": 2,
        "e": "OA = √(2² + 3² + 6²) = √49 = 7.",
        "h": "Dùng công thức độ dài OA = √(x² + y² + z²).",
        "s": [
          "OA² = 2² + 3² + 6² = 4 + 9 + 36 = 49.",
          "OA = √49 = 7."
        ]
      },
      {
        "q": "Trong không gian Oxyz cho A(1; 2; 3) và B(3; 2; 1). Trung điểm I của AB có tọa độ",
        "o": [
          "(4; 4; 4)",
          "(1; 0; −1)",
          "(2; 2; 2)",
          "(2; 0; −2)"
        ],
        "a": 2,
        "e": "I = ((1 + 3)/2; (2 + 2)/2; (3 + 1)/2) = (2; 2; 2).",
        "h": "Tọa độ trung điểm là trung bình cộng tọa độ hai đầu mút.",
        "s": [
          "x = (1 + 3)/2 = 2.",
          "y = (2 + 2)/2 = 2, z = (3 + 1)/2 = 2.",
          "I(2; 2; 2)."
        ]
      },
      {
        "q": "Biết P(AB) = 0,2 và P(B) = 0,5. Xác suất có điều kiện P(A | B) là",
        "o": [
          "0,1",
          "0,4",
          "0,7",
          "2,5"
        ],
        "a": 1,
        "e": "P(A | B) = P(AB)/P(B) = 0,2/0,5 = 0,4.",
        "h": "Dùng công thức P(A | B) = P(AB)/P(B).",
        "s": [
          "P(A | B) = P(AB) / P(B).",
          "= 0,2 / 0,5.",
          "= 0,4."
        ]
      }
    ]
  },
  "khtn-6": {
    "subject": "KHTN",
    "grade": 6,
    "questions": [
      {
        "q": "Đơn vị đo chiều dài trong hệ đo lường SI là",
        "o": [
          "kg",
          "s",
          "cm",
          "m"
        ],
        "a": 3,
        "e": "Đơn vị chiều dài của hệ SI là mét (m).",
        "h": "Nhớ đơn vị cơ bản của chiều dài trong hệ SI.",
        "s": [
          "Hệ SI dùng mét làm đơn vị chiều dài.",
          "Ký hiệu là m."
        ]
      },
      {
        "q": "Đơn vị cấu trúc và chức năng của cơ thể sống là",
        "o": [
          "Mô",
          "Cơ quan",
          "Tế bào",
          "Hệ cơ quan"
        ],
        "a": 2,
        "e": "Mọi cơ thể sống đều cấu tạo từ tế bào, đó là đơn vị cơ bản về cấu trúc và chức năng.",
        "h": "Nghĩ về thành phần nhỏ nhất cấu tạo nên mọi cơ thể sống.",
        "s": [
          "Mô, cơ quan, hệ cơ quan đều được tạo từ các thành phần nhỏ hơn.",
          "Thành phần nhỏ nhất, thực hiện được các chức năng sống là tế bào."
        ]
      },
      {
        "q": "Băng (nước đá) tan thành nước là hiện tượng",
        "o": [
          "Đông đặc",
          "Nóng chảy",
          "Bay hơi",
          "Ngưng tụ"
        ],
        "a": 1,
        "e": "Chuyển từ thể rắn sang thể lỏng gọi là sự nóng chảy.",
        "h": "Nước đá chuyển từ thể nào sang thể nào?",
        "s": [
          "Băng là thể rắn, nước là thể lỏng.",
          "Rắn chuyển sang lỏng gọi là sự nóng chảy."
        ]
      },
      {
        "q": "Đơn vị của lực là",
        "o": [
          "N",
          "kg",
          "m",
          "J"
        ],
        "a": 0,
        "e": "Lực được đo bằng đơn vị niutơn (N).",
        "h": "Đơn vị này được đặt theo tên một nhà bác học người Anh.",
        "s": [
          "Lực có đơn vị là niutơn.",
          "Ký hiệu là N."
        ]
      },
      {
        "q": "Muốn tách muối ăn ra khỏi nước muối, em nên dùng cách nào?",
        "o": [
          "Lọc qua giấy lọc",
          "Dùng nam châm",
          "Cô cạn",
          "Để lắng"
        ],
        "a": 2,
        "e": "Muối tan trong nước nên không lọc được. Đun cho nước bay hơi (cô cạn) thì muối ăn còn lại.",
        "h": "Muối tan trong nước, còn nước thì có thể bay hơi.",
        "s": [
          "Muối tan nên không lọc hay để lắng tách được.",
          "Đun cho nước bay hơi thì muối ở lại.",
          "Cách này gọi là cô cạn."
        ]
      },
      {
        "q": "Dụng cụ nào dùng để đo thể tích chất lỏng?",
        "o": [
          "Thước dây",
          "Cân",
          "Nhiệt kế",
          "Bình chia độ"
        ],
        "a": 3,
        "e": "Bình chia độ có vạch chia để đo thể tích chất lỏng.",
        "h": "Dụng cụ này có vạch chia thể tích ghi bằng mL hoặc cm³.",
        "s": [
          "Thước đo chiều dài, cân đo khối lượng, nhiệt kế đo nhiệt độ.",
          "Đo thể tích chất lỏng dùng bình chia độ."
        ]
      },
      {
        "q": "Nước sôi ở điều kiện thường có nhiệt độ khoảng",
        "o": [
          "0 °C",
          "37 °C",
          "100 °C",
          "212 °C"
        ],
        "a": 2,
        "e": "Nước sôi ở 100 °C (thang Celsius); 0 °C là nhiệt độ đông đặc, 37 °C là nhiệt độ cơ thể.",
        "h": "Nhớ hai mốc của thang Celsius: nước đá tan và nước sôi.",
        "s": [
          "Thang Celsius lấy 0 °C là nước đá đang tan.",
          "Mốc còn lại là nước sôi.",
          "Vậy nước sôi ở 100 °C."
        ]
      },
      {
        "q": "Lực xuất hiện khi lò xo bị nén hoặc bị giãn là",
        "o": [
          "Lực hấp dẫn",
          "Lực đàn hồi",
          "Lực ma sát",
          "Lực từ"
        ],
        "a": 1,
        "e": "Lò xo bị biến dạng sinh ra lực đàn hồi.",
        "h": "Lực này làm vật biến dạng muốn trở lại hình dạng ban đầu.",
        "s": [
          "Lò xo bị nén hoặc giãn là bị biến dạng.",
          "Vật biến dạng sinh ra lực chống lại sự biến dạng.",
          "Đó là lực đàn hồi."
        ]
      },
      {
        "q": "Khí oxygen chiếm khoảng bao nhiêu phần trăm thể tích không khí?",
        "o": [
          "21%",
          "78%",
          "1%",
          "50%"
        ],
        "a": 0,
        "e": "Không khí gồm khoảng 78% nitrogen, 21% oxygen và 1% các khí khác.",
        "h": "Nhớ thành phần chính của không khí: nitrogen nhiều nhất, oxygen đứng thứ hai.",
        "s": [
          "Nitrogen khoảng 78%.",
          "Oxygen khoảng 21%.",
          "Các khí khác khoảng 1%."
        ]
      },
      {
        "q": "Chất nào sau đây là chất tinh khiết?",
        "o": [
          "Nước muối",
          "Không khí",
          "Nước đường",
          "Nước cất"
        ],
        "a": 3,
        "e": "Nước cất chỉ gồm một chất là nước; còn lại đều là hỗn hợp.",
        "h": "Chất tinh khiết chỉ gồm một chất duy nhất.",
        "s": [
          "Nước muối, nước đường là hỗn hợp nước và chất tan.",
          "Không khí là hỗn hợp nhiều khí.",
          "Nước cất chỉ có nước."
        ]
      },
      {
        "q": "Hiện tượng sương đọng trên lá cây vào buổi sáng sớm là sự",
        "o": [
          "Bay hơi",
          "Nóng chảy",
          "Ngưng tụ",
          "Đông đặc"
        ],
        "a": 2,
        "e": "Hơi nước trong không khí gặp lạnh ngưng tụ thành giọt nước.",
        "h": "Hơi nước chuyển thành nước lỏng, đó là quá trình nào?",
        "s": [
          "Hơi nước gặp bề mặt lạnh.",
          "Chuyển từ thể khí sang thể lỏng.",
          "Đó là sự ngưng tụ."
        ]
      },
      {
        "q": "Bộ phận nào của tế bào điều khiển mọi hoạt động sống của tế bào?",
        "o": [
          "Màng tế bào",
          "Nhân",
          "Tế bào chất",
          "Không bào"
        ],
        "a": 1,
        "e": "Nhân chứa vật chất di truyền và điều khiển hoạt động của tế bào.",
        "h": "Bộ phận này chứa vật chất di truyền.",
        "s": [
          "Màng tế bào bao bọc và bảo vệ.",
          "Tế bào chất là nơi diễn ra nhiều hoạt động.",
          "Nhân chứa vật chất di truyền, điều khiển tế bào."
        ]
      },
      {
        "q": "Sinh vật nào sau đây là cơ thể đơn bào?",
        "o": [
          "Trùng roi xanh",
          "Cây bắp cải",
          "Con ếch",
          "Cây hoa hồng"
        ],
        "a": 0,
        "e": "Trùng roi xanh chỉ có một tế bào; còn lại đều là cơ thể đa bào.",
        "h": "Cơ thể đơn bào chỉ gồm một tế bào duy nhất, thường rất nhỏ.",
        "s": [
          "Cây bắp cải, ếch, hoa hồng đều gồm rất nhiều tế bào.",
          "Trùng roi xanh chỉ có một tế bào."
        ]
      },
      {
        "q": "Trong phân loại sinh vật, bậc phân loại nhỏ nhất là",
        "o": [
          "Chi",
          "Họ",
          "Giới",
          "Loài"
        ],
        "a": 3,
        "e": "Thứ tự từ nhỏ đến lớn: loài, chi, họ, bộ, lớp, ngành, giới.",
        "h": "Nhớ thứ tự 7 bậc phân loại, xếp từ lớn đến nhỏ.",
        "s": [
          "Thứ tự từ nhỏ đến lớn: loài, chi, họ, bộ, lớp, ngành, giới.",
          "Bậc nhỏ nhất là loài."
        ]
      },
      {
        "q": "Thành phần nào có ở tế bào thực vật mà không có ở tế bào động vật?",
        "o": [
          "Màng tế bào",
          "Nhân",
          "Thành tế bào",
          "Tế bào chất"
        ],
        "a": 2,
        "e": "Tế bào thực vật có thành tế bào bao ngoài màng tế bào.",
        "h": "Thành phần này làm cho tế bào thực vật có hình dạng cố định.",
        "s": [
          "Cả hai loại tế bào đều có màng tế bào, tế bào chất và nhân.",
          "Chỉ tế bào thực vật có thành tế bào."
        ]
      }
    ]
  },
  "khtn-7": {
    "subject": "KHTN",
    "grade": 7,
    "questions": [
      {
        "q": "Nguyên tử được cấu tạo từ",
        "o": [
          "Chỉ các hạt proton và electron",
          "Chỉ các hạt neutron",
          "Hạt nhân (proton, neutron) và lớp vỏ electron",
          "Hạt nhân và các phân tử"
        ],
        "a": 2,
        "e": "Nguyên tử gồm hạt nhân mang điện dương (proton, neutron) và các electron chuyển động quanh hạt nhân.",
        "viz": "atom",
        "h": "Nghĩ về hạt nhân ở giữa và các hạt chuyển động xung quanh.",
        "s": [
          "Ở giữa là hạt nhân gồm proton và neutron.",
          "Xung quanh là lớp vỏ electron.",
          "Vậy nguyên tử gồm hạt nhân và vỏ electron."
        ]
      },
      {
        "q": "Một phân tử nước (H₂O) có tất cả bao nhiêu nguyên tử?",
        "o": [
          "2",
          "3",
          "4",
          "1"
        ],
        "a": 1,
        "e": "Gồm 2 nguyên tử hydrogen và 1 nguyên tử oxygen, tổng cộng 3 nguyên tử.",
        "viz": "h2o",
        "h": "Đọc chỉ số dưới trong công thức H₂O rồi cộng lại.",
        "s": [
          "H₂ nghĩa là 2 nguyên tử hydrogen.",
          "O nghĩa là 1 nguyên tử oxygen.",
          "Tổng: 2 + 1 = 3 nguyên tử."
        ]
      },
      {
        "q": "Phân tử khí carbon dioxide (CO₂) gồm",
        "o": [
          "2 nguyên tử C và 1 nguyên tử O",
          "1 nguyên tử C và 1 nguyên tử O",
          "1 nguyên tử C và 2 nguyên tử O",
          "1 nguyên tử C và 3 nguyên tử O"
        ],
        "a": 2,
        "e": "Công thức CO₂ cho biết có 1 nguyên tử carbon và 2 nguyên tử oxygen.",
        "viz": "co2",
        "h": "Đọc chỉ số dưới của từng ký hiệu trong công thức CO₂.",
        "s": [
          "C không có chỉ số nên có 1 nguyên tử carbon.",
          "O₂ nghĩa là 2 nguyên tử oxygen.",
          "Vậy 1 nguyên tử C và 2 nguyên tử O."
        ]
      },
      {
        "q": "Một xe đi quãng đường 100 m trong 20 s. Tốc độ của xe là",
        "o": [
          "2000 m/s",
          "0,2 m/s",
          "80 m/s",
          "5 m/s"
        ],
        "a": 3,
        "e": "v = s/t = 100 : 20 = 5 m/s.",
        "h": "Tốc độ bằng quãng đường chia cho thời gian.",
        "s": [
          "v = s/t.",
          "v = 100 : 20 = 5.",
          "Vậy v = 5 m/s."
        ]
      },
      {
        "q": "Quá trình quang hợp ở cây xanh tạo ra",
        "o": [
          "Khí CO₂ và nước",
          "Chất hữu cơ và khí oxygen",
          "Chất hữu cơ và khí CO₂",
          "Nước và khí oxygen"
        ],
        "a": 1,
        "e": "Cây dùng nước, CO₂ và ánh sáng để tạo chất hữu cơ (glucose) và giải phóng khí oxygen.",
        "h": "Nghĩ xem cây lấy gì vào và tạo ra gì khi có ánh sáng.",
        "s": [
          "Nguyên liệu: nước, khí CO₂ và ánh sáng.",
          "Sản phẩm: chất hữu cơ (glucose) và khí oxygen.",
          "Chọn đáp án có chất hữu cơ và khí oxygen."
        ]
      },
      {
        "q": "Đơn vị của tần số là",
        "o": [
          "Hz",
          "dB",
          "m/s",
          "N"
        ],
        "a": 0,
        "e": "Tần số đo bằng hec (Hz), là số dao động trong một giây.",
        "h": "Tần số là số dao động trong 1 giây.",
        "s": [
          "dB đo độ to của âm, m/s đo tốc độ, N đo lực.",
          "Tần số có đơn vị hec.",
          "Ký hiệu Hz."
        ]
      },
      {
        "q": "Âm thanh không truyền được trong môi trường nào sau đây?",
        "o": [
          "Nước",
          "Không khí",
          "Thép",
          "Chân không"
        ],
        "a": 3,
        "e": "Âm cần môi trường vật chất để truyền, nên không truyền được trong chân không.",
        "h": "Âm thanh truyền nhờ các phân tử của môi trường dao động.",
        "s": [
          "Âm truyền qua chất rắn, lỏng, khí.",
          "Chân không không có phân tử nào.",
          "Vậy âm không truyền trong chân không."
        ]
      },
      {
        "q": "Tia sáng tới gương phẳng với góc tới 30°. Góc phản xạ bằng",
        "o": [
          "60°",
          "0°",
          "30°",
          "90°"
        ],
        "a": 2,
        "e": "Định luật phản xạ ánh sáng: góc phản xạ bằng góc tới.",
        "h": "Nhớ định luật phản xạ ánh sáng.",
        "s": [
          "Góc phản xạ bằng góc tới.",
          "Góc tới 30°.",
          "Vậy góc phản xạ 30°."
        ]
      },
      {
        "q": "Một xe đi quãng đường 90 km trong 1,5 giờ. Tốc độ trung bình của xe là",
        "o": [
          "135 km/h",
          "60 km/h",
          "45 km/h",
          "40 km/h"
        ],
        "a": 1,
        "e": "v = s/t = 90 : 1,5 = 60 km/h.",
        "h": "Tốc độ bằng quãng đường chia thời gian.",
        "s": [
          "v = s/t.",
          "v = 90 : 1,5.",
          "v = 60 km/h."
        ]
      },
      {
        "q": "Sản phẩm của quá trình hô hấp tế bào gồm",
        "o": [
          "Khí CO₂, nước và năng lượng",
          "Chất hữu cơ và khí oxygen",
          "Khí oxygen và nước",
          "Chất hữu cơ và năng lượng"
        ],
        "a": 0,
        "e": "Hô hấp phân giải chất hữu cơ với oxygen tạo CO₂, nước và năng lượng.",
        "h": "Hô hấp tế bào là quá trình ngược lại với quang hợp.",
        "s": [
          "Nguyên liệu: chất hữu cơ và oxygen.",
          "Sản phẩm: khí CO₂, nước và năng lượng."
        ]
      },
      {
        "q": "Cơ quan chủ yếu hấp thụ nước và muối khoáng của cây là",
        "o": [
          "Lá",
          "Thân",
          "Hoa",
          "Rễ"
        ],
        "a": 3,
        "e": "Rễ, nhất là lông hút, hấp thụ nước và muối khoáng từ đất.",
        "h": "Cơ quan này nằm trong đất.",
        "s": [
          "Cơ quan hấp thụ nằm trong đất.",
          "Đó là rễ, nhờ các lông hút."
        ]
      },
      {
        "q": "Cây lấy khí nào từ không khí qua khí khổng để quang hợp?",
        "o": [
          "Khí oxygen",
          "Khí nitrogen",
          "Khí carbon dioxide",
          "Khí hydrogen"
        ],
        "a": 2,
        "e": "Quang hợp cần nguyên liệu là CO₂ và nước.",
        "h": "Hãy nhớ nguyên liệu của quang hợp.",
        "s": [
          "Nguyên liệu quang hợp: nước và CO₂.",
          "CO₂ vào lá qua khí khổng."
        ]
      },
      {
        "q": "Hiện tượng ngọn cây mọc cong về phía có ánh sáng gọi là",
        "o": [
          "Tính hướng đất",
          "Tính hướng sáng",
          "Tính hướng nước",
          "Tính hướng hóa"
        ],
        "a": 1,
        "e": "Cây phản ứng với ánh sáng nên gọi là tính hướng sáng.",
        "h": "Tên của hiện tượng nói rõ cây hướng về yếu tố nào.",
        "s": [
          "Yếu tố kích thích là ánh sáng.",
          "Cây hướng về phía ánh sáng.",
          "Đó là tính hướng sáng."
        ]
      },
      {
        "q": "Kí hiệu hóa học của nguyên tố carbon là",
        "o": [
          "C",
          "Ca",
          "Cl",
          "Co"
        ],
        "a": 0,
        "e": "Carbon có kí hiệu C; Ca là calcium, Cl là chlorine, Co là cobalt.",
        "h": "Kí hiệu thường lấy chữ cái đầu tên nguyên tố.",
        "s": [
          "Carbon bắt đầu bằng chữ C.",
          "Kí hiệu chỉ có một chữ C."
        ]
      },
      {
        "q": "Khối lượng phân tử của CO₂ là (C = 12, O = 16)",
        "o": [
          "28 amu",
          "32 amu",
          "60 amu",
          "44 amu"
        ],
        "a": 3,
        "e": "12 + 2 · 16 = 44 amu.",
        "viz": "co2",
        "h": "Cộng khối lượng các nguyên tử trong phân tử.",
        "s": [
          "CO₂ có 1 C và 2 O.",
          "12 + 2 · 16 = 44.",
          "Vậy 44 amu."
        ]
      }
    ]
  },
  "khtn-8": {
    "subject": "KHTN",
    "grade": 8,
    "questions": [
      {
        "q": "Khối lượng mol của nước H₂O là (H = 1, O = 16)",
        "o": [
          "16 g/mol",
          "18 g/mol",
          "17 g/mol",
          "20 g/mol"
        ],
        "a": 1,
        "e": "M = 2 · 1 + 16 = 18 g/mol.",
        "h": "Cộng khối lượng nguyên tử của các nguyên tử trong phân tử.",
        "s": [
          "H₂O có 2 nguyên tử H và 1 nguyên tử O.",
          "M = 2 · 1 + 16 = 18.",
          "Vậy M = 18 g/mol."
        ]
      },
      {
        "q": "Một vật tác dụng lên mặt sàn áp lực 60 N, diện tích tiếp xúc 3 m². Áp suất tác dụng lên sàn là",
        "o": [
          "180 Pa",
          "63 Pa",
          "0,05 Pa",
          "20 Pa"
        ],
        "a": 3,
        "e": "p = F/S = 60 : 3 = 20 Pa.",
        "h": "Áp suất bằng áp lực chia cho diện tích bị ép.",
        "s": [
          "p = F/S.",
          "p = 60 : 3 = 20.",
          "Vậy p = 20 Pa."
        ]
      },
      {
        "q": "Cơ quan nào đóng vai trò như chiếc bơm đẩy máu trong hệ tuần hoàn?",
        "o": [
          "Tim",
          "Phổi",
          "Gan",
          "Thận"
        ],
        "a": 0,
        "e": "Tim co bóp để đẩy máu đi khắp cơ thể.",
        "h": "Nghĩ xem cơ quan nào co bóp liên tục để đẩy máu đi.",
        "s": [
          "Máu cần một cơ quan tạo lực đẩy để lưu thông.",
          "Cơ quan đó là tim, co bóp để bơm máu."
        ]
      },
      {
        "q": "Dung dịch NaOH (base) làm quỳ tím chuyển sang màu",
        "o": [
          "Đỏ",
          "Không đổi màu",
          "Xanh",
          "Vàng"
        ],
        "a": 2,
        "e": "Dung dịch base làm quỳ tím hóa xanh.",
        "h": "Nhớ màu quỳ tím khi gặp acid và khi gặp base.",
        "s": [
          "NaOH là base (kiềm).",
          "Dung dịch base làm quỳ tím hóa xanh."
        ]
      },
      {
        "q": "Một vật có khối lượng 540 g và thể tích 200 cm³. Khối lượng riêng của vật là",
        "o": [
          "0,37 g/cm³",
          "2,7 g/cm³",
          "340 g/cm³",
          "27 g/cm³"
        ],
        "a": 1,
        "e": "D = m/V = 540 : 200 = 2,7 g/cm³.",
        "h": "Khối lượng riêng bằng khối lượng chia cho thể tích.",
        "s": [
          "D = m/V.",
          "D = 540 : 200 = 2,7.",
          "Vậy D = 2,7 g/cm³."
        ]
      },
      {
        "q": "Một vật nổi yên trên mặt nước. Lực đẩy Archimedes tác dụng lên vật",
        "o": [
          "Lớn hơn trọng lượng của vật",
          "Bằng trọng lượng của vật",
          "Nhỏ hơn trọng lượng của vật",
          "Bằng 0"
        ],
        "a": 1,
        "e": "Vật nằm yên thì lực đẩy cân bằng với trọng lượng.",
        "h": "Vật không chìm cũng không bay lên thì các lực thế nào?",
        "s": [
          "Vật đứng yên nên hợp lực bằng 0.",
          "Lực đẩy hướng lên, trọng lượng hướng xuống.",
          "Hai lực bằng nhau."
        ]
      },
      {
        "q": "Áp suất của chất lỏng tại một điểm tăng khi",
        "o": [
          "Độ sâu của điểm đó tăng",
          "Độ sâu của điểm đó giảm",
          "Diện tích bình chứa tăng",
          "Thể tích chất lỏng giảm"
        ],
        "a": 0,
        "e": "Áp suất chất lỏng p = d · h, tăng theo độ sâu h.",
        "h": "Nghĩ khi lặn sâu hơn thì có cảm giác thế nào.",
        "s": [
          "p = d · h.",
          "h là độ sâu.",
          "Độ sâu tăng thì áp suất tăng."
        ]
      },
      {
        "q": "Trong dây dẫn kim loại, dòng điện là dòng chuyển dời có hướng của",
        "o": [
          "Proton",
          "Neutron",
          "Ion dương",
          "Electron tự do"
        ],
        "a": 3,
        "e": "Trong kim loại, các electron tự do dịch chuyển có hướng tạo thành dòng điện.",
        "h": "Hạt nào di chuyển tự do trong kim loại?",
        "s": [
          "Kim loại có các electron tự do.",
          "Electron dịch chuyển có hướng thành dòng điện."
        ]
      },
      {
        "q": "Số mol của 5,6 g sắt Fe (M = 56 g/mol) là",
        "o": [
          "1 mol",
          "0,5 mol",
          "0,1 mol",
          "10 mol"
        ],
        "a": 2,
        "e": "n = m/M = 5,6 : 56 = 0,1 mol.",
        "h": "Số mol bằng khối lượng chia khối lượng mol.",
        "s": [
          "n = m/M.",
          "n = 5,6 : 56.",
          "n = 0,1 mol."
        ]
      },
      {
        "q": "Đốt cháy hoàn toàn 4 g hydrogen với vừa đủ 32 g oxygen, khối lượng nước thu được là",
        "o": [
          "18 g",
          "36 g",
          "32 g",
          "72 g"
        ],
        "a": 1,
        "e": "Theo định luật bảo toàn khối lượng: 4 + 32 = 36 g.",
        "h": "Khối lượng các chất tham gia bằng khối lượng các sản phẩm.",
        "s": [
          "Tổng khối lượng chất phản ứng: 4 + 32 = 36 g.",
          "Bảo toàn khối lượng.",
          "Nước thu được 36 g."
        ]
      },
      {
        "q": "Chất nào sau đây là acid?",
        "o": [
          "HCl",
          "NaOH",
          "NaCl",
          "Ca(OH)₂"
        ],
        "a": 0,
        "e": "HCl phân li ra H⁺ nên là acid; NaOH, Ca(OH)₂ là base, NaCl là muối.",
        "h": "Acid thường có H ở đầu công thức và làm quỳ tím hóa đỏ.",
        "s": [
          "NaOH và Ca(OH)₂ là base (có OH).",
          "NaCl là muối.",
          "HCl là acid."
        ]
      },
      {
        "q": "Cơ quan nào hấp thụ phần lớn chất dinh dưỡng trong hệ tiêu hóa?",
        "o": [
          "Dạ dày",
          "Ruột già",
          "Thực quản",
          "Ruột non"
        ],
        "a": 3,
        "e": "Ruột non có nhiều nếp gấp và lông ruột, hấp thụ phần lớn chất dinh dưỡng.",
        "h": "Cơ quan này dài nhất và có diện tích bề mặt lớn.",
        "s": [
          "Thực quản chỉ dẫn thức ăn.",
          "Dạ dày chủ yếu tiêu hóa, ruột già hấp thụ nước.",
          "Ruột non hấp thụ chất dinh dưỡng."
        ]
      },
      {
        "q": "Sự trao đổi khí ở phổi diễn ra tại",
        "o": [
          "Khí quản",
          "Phế quản",
          "Phế nang",
          "Thanh quản"
        ],
        "a": 2,
        "e": "Phế nang có thành mỏng, nhiều mao mạch nên trao đổi khí diễn ra ở đó.",
        "h": "Đó là những túi nhỏ ở cuối cây phế quản.",
        "s": [
          "Khí quản, phế quản, thanh quản chỉ dẫn khí.",
          "Phế nang có thành mỏng bao quanh bởi mao mạch.",
          "Trao đổi khí ở phế nang."
        ]
      },
      {
        "q": "Thành phần nào của máu vận chuyển oxygen?",
        "o": [
          "Bạch cầu",
          "Hồng cầu",
          "Tiểu cầu",
          "Huyết tương"
        ],
        "a": 1,
        "e": "Hồng cầu chứa hemoglobin, kết hợp với oxygen để vận chuyển.",
        "h": "Thành phần này chứa hemoglobin.",
        "s": [
          "Bạch cầu bảo vệ, tiểu cầu đông máu.",
          "Hồng cầu có hemoglobin.",
          "Hồng cầu vận chuyển oxygen."
        ]
      },
      {
        "q": "Bộ phận trung ương của hệ thần kinh gồm",
        "o": [
          "Não và tủy sống",
          "Dây thần kinh và hạch thần kinh",
          "Não và các dây thần kinh",
          "Tủy sống và hạch thần kinh"
        ],
        "a": 0,
        "e": "Bộ phận trung ương là não và tủy sống; dây thần kinh và hạch thuộc bộ phận ngoại biên.",
        "h": "Phần còn lại, dây thần kinh và hạch, thuộc bộ phận ngoại biên.",
        "s": [
          "Trung ương: não và tủy sống.",
          "Ngoại biên: dây thần kinh và hạch."
        ]
      }
    ]
  },
  "khtn-9": {
    "subject": "KHTN",
    "grade": 9,
    "questions": [
      {
        "q": "Đặt hiệu điện thế 12 V vào hai đầu điện trở 6 Ω. Cường độ dòng điện qua điện trở là",
        "o": [
          "72 A",
          "0,5 A",
          "6 A",
          "2 A"
        ],
        "a": 3,
        "e": "Theo định luật Ohm: I = U/R = 12 : 6 = 2 A.",
        "h": "Dùng định luật Ohm: cường độ dòng điện bằng hiệu điện thế chia điện trở.",
        "s": [
          "I = U/R.",
          "I = 12 : 6 = 2.",
          "Vậy I = 2 A."
        ]
      },
      {
        "q": "Kim loại nào sau đây phản ứng được với dung dịch HCl giải phóng khí hydrogen?",
        "o": [
          "Zn",
          "Cu",
          "Ag",
          "Au"
        ],
        "a": 0,
        "e": "Zn đứng trước H trong dãy hoạt động hóa học, còn Cu, Ag, Au đứng sau H.",
        "h": "Kim loại đứng trước hydrogen trong dãy hoạt động hóa học mới đẩy được H₂ khỏi acid.",
        "s": [
          "Dãy hoạt động: ... Zn ... H ... Cu, Ag, Au.",
          "Chỉ Zn đứng trước H.",
          "Vậy Zn phản ứng với HCl tạo H₂."
        ]
      },
      {
        "q": "Tia sáng đi qua quang tâm của thấu kính hội tụ sẽ",
        "o": [
          "Bị phản xạ trở lại",
          "Truyền thẳng, không đổi hướng",
          "Bị hấp thụ hoàn toàn",
          "Đi qua tiêu điểm"
        ],
        "a": 1,
        "e": "Tia tới đi qua quang tâm thì truyền thẳng.",
        "h": "Nhớ ba tia đặc biệt qua thấu kính hội tụ.",
        "s": [
          "Tia tới qua quang tâm O là một trong ba tia đặc biệt.",
          "Tia này truyền thẳng, không bị đổi hướng."
        ]
      },
      {
        "q": "Phân tử mang thông tin di truyền ở hầu hết sinh vật là",
        "o": [
          "Lipid",
          "Tinh bột",
          "DNA",
          "Nước"
        ],
        "a": 2,
        "e": "Thông tin di truyền được lưu trong phân tử DNA.",
        "h": "Nghĩ về phân tử nằm trong nhiễm sắc thể, chứa gene.",
        "s": [
          "Gene là đoạn của một phân tử nằm trong nhiễm sắc thể.",
          "Phân tử đó là DNA."
        ]
      },
      {
        "q": "Cho 6,5 g Zn (M = 65 g/mol) tác dụng hết với dung dịch HCl (Zn + 2HCl → ZnCl₂ + H₂). Số mol khí H₂ thu được là",
        "o": [
          "0,2 mol",
          "0,05 mol",
          "0,1 mol",
          "1 mol"
        ],
        "a": 2,
        "e": "n(Zn) = 6,5 : 65 = 0,1 mol. Theo phương trình, n(H₂) = n(Zn) = 0,1 mol.",
        "h": "Tính số mol Zn trước rồi dùng tỉ lệ mol trong phương trình.",
        "s": [
          "n(Zn) = 6,5 : 65 = 0,1 mol.",
          "Tỉ lệ Zn : H₂ = 1 : 1.",
          "Vậy n(H₂) = 0,1 mol."
        ]
      },
      {
        "q": "Đèn dùng ở hiệu điện thế 220 V, cường độ dòng điện 0,5 A. Công suất của đèn là",
        "o": [
          "440 W",
          "11 W",
          "110 W",
          "1100 W"
        ],
        "a": 2,
        "e": "P = U · I = 220 · 0,5 = 110 W.",
        "h": "Công suất điện bằng hiệu điện thế nhân cường độ dòng điện.",
        "s": [
          "P = U · I.",
          "P = 220 · 0,5.",
          "P = 110 W."
        ]
      },
      {
        "q": "Hai điện trở R₁ = 3 Ω và R₂ = 5 Ω mắc nối tiếp. Điện trở tương đương là",
        "o": [
          "2 Ω",
          "8 Ω",
          "15 Ω",
          "1,875 Ω"
        ],
        "a": 1,
        "e": "Mắc nối tiếp: R = R₁ + R₂ = 8 Ω.",
        "h": "Khi mắc nối tiếp, điện trở tương đương bằng tổng các điện trở.",
        "s": [
          "R = R₁ + R₂.",
          "R = 3 + 5.",
          "R = 8 Ω."
        ]
      },
      {
        "q": "Thấu kính hội tụ cho ảnh ảo khi vật đặt",
        "o": [
          "Trong khoảng từ quang tâm đến tiêu điểm",
          "Xa hơn tiêu điểm",
          "Đúng tại tiêu điểm",
          "Rất xa thấu kính"
        ],
        "a": 0,
        "e": "Vật nằm trong khoảng tiêu cự cho ảnh ảo, cùng chiều và lớn hơn vật.",
        "h": "Nhớ khi dùng kính lúp, vật phải đặt gần kính hơn hay xa hơn tiêu cự?",
        "s": [
          "Kính lúp là thấu kính hội tụ cho ảnh ảo lớn.",
          "Vật phải nằm gần hơn tiêu cự.",
          "Vậy vật nằm trong khoảng từ quang tâm đến tiêu điểm."
        ]
      },
      {
        "q": "Kim loại nào sau đây ở thể lỏng ở nhiệt độ thường?",
        "o": [
          "Natri (Na)",
          "Sắt (Fe)",
          "Nhôm (Al)",
          "Thủy ngân (Hg)"
        ],
        "a": 3,
        "e": "Thủy ngân là kim loại duy nhất ở thể lỏng ở điều kiện thường.",
        "h": "Nhiệt kế y tế cũ chứa kim loại này.",
        "s": [
          "Na, Fe, Al đều là chất rắn.",
          "Thủy ngân là chất lỏng."
        ]
      },
      {
        "q": "Công thức hóa học của ethylic alcohol (ethanol) là",
        "o": [
          "CH₃COOH",
          "CH₃OH",
          "C₂H₅OH",
          "C₂H₆"
        ],
        "a": 2,
        "e": "Ethanol có công thức C₂H₅OH; CH₃COOH là acetic acid, CH₃OH là methanol.",
        "h": "Ethanol có 2 nguyên tử carbon và nhóm −OH.",
        "s": [
          "Ethanol có 2 carbon.",
          "Có nhóm −OH.",
          "C₂H₅OH."
        ]
      },
      {
        "q": "Thành phần chính của khí thiên nhiên và khí biogas là",
        "o": [
          "Ethylene",
          "Methane",
          "Acetylene",
          "Hydrogen"
        ],
        "a": 1,
        "e": "Khí thiên nhiên và biogas chủ yếu là methane CH₄.",
        "h": "Đây là hydrocarbon đơn giản nhất, phân tử chỉ có 1 nguyên tử carbon.",
        "s": [
          "Hydrocarbon đơn giản nhất là CH₄.",
          "Đó là methane."
        ]
      },
      {
        "q": "Lai cây hoa đỏ thuần chủng (AA) với cây hoa trắng (aa). Kiểu gene của F₁ là",
        "o": [
          "Aa",
          "AA",
          "aa",
          "AA và aa"
        ],
        "a": 0,
        "e": "Giao tử A của bố/mẹ và giao tử a của mẹ/bố kết hợp thành Aa.",
        "h": "Mỗi bên cho một giao tử, ghép lại thành kiểu gene F₁.",
        "s": [
          "AA cho giao tử A, aa cho giao tử a.",
          "F₁ nhận A và a.",
          "Kiểu gene Aa."
        ]
      },
      {
        "q": "Lai một cặp tính trạng, trội hoàn toàn, F₂ có tỉ lệ kiểu hình",
        "o": [
          "1 trội : 1 lặn",
          "1 : 2 : 1",
          "9 : 3 : 3 : 1",
          "3 trội : 1 lặn"
        ],
        "a": 3,
        "e": "Theo quy luật phân li của Mendel, F₂ có 3 trội : 1 lặn.",
        "h": "Nhớ kết quả thí nghiệm lai một cặp tính trạng của Mendel.",
        "s": [
          "F₁ đồng loạt kiểu hình trội.",
          "F₁ tự thụ phấn.",
          "F₂ phân li 3 trội : 1 lặn."
        ]
      },
      {
        "q": "Tế bào người có bộ nhiễm sắc thể 2n = 46. Giao tử bình thường có số nhiễm sắc thể là",
        "o": [
          "46",
          "92",
          "23",
          "22"
        ],
        "a": 2,
        "e": "Giao tử chứa bộ nhiễm sắc thể đơn bội n = 46 : 2 = 23.",
        "h": "Giao tử có số nhiễm sắc thể giảm đi một nửa.",
        "s": [
          "Giảm phân làm giảm số nhiễm sắc thể một nửa.",
          "n = 46 : 2.",
          "n = 23."
        ]
      },
      {
        "q": "Trong hệ sinh thái, sinh vật sản xuất là",
        "o": [
          "Sâu ăn lá",
          "Cây xanh",
          "Vi khuẩn phân giải",
          "Con cú"
        ],
        "a": 1,
        "e": "Cây xanh quang hợp tạo chất hữu cơ, là sinh vật sản xuất.",
        "h": "Sinh vật sản xuất tự tạo chất hữu cơ từ chất vô cơ.",
        "s": [
          "Sinh vật sản xuất tự tổng hợp chất hữu cơ.",
          "Đó là sinh vật quang hợp.",
          "Vậy là cây xanh."
        ]
      }
    ]
  },
  "khoa-hoc-10": {
    "subject": "Khoa học",
    "grade": 10,
    "questions": [
      {
        "q": "Liên kết giữa nguyên tử O và nguyên tử H trong phân tử nước là liên kết",
        "o": [
          "Ion",
          "Cộng hóa trị phân cực",
          "Kim loại",
          "Cộng hóa trị không phân cực"
        ],
        "a": 1,
        "e": "O và H dùng chung cặp electron, độ âm điện khác nhau khá lớn nên cặp electron lệch về O: liên kết cộng hóa trị phân cực.",
        "viz": "h2o",
        "h": "Xét hiệu độ âm điện giữa O và H, cặp electron lệch về phía nào?",
        "s": [
          "O và H là hai phi kim, dùng chung cặp electron.",
          "Độ âm điện của O lớn hơn H nên cặp electron lệch về O.",
          "Đó là liên kết cộng hóa trị phân cực."
        ]
      },
      {
        "q": "Một vật bắt đầu chuyển động nhanh dần đều từ nghỉ với gia tốc 2 m/s². Sau 5 s, vận tốc của vật là",
        "o": [
          "7 m/s",
          "10 m/s",
          "2,5 m/s",
          "25 m/s"
        ],
        "a": 1,
        "e": "v = v₀ + at = 0 + 2 · 5 = 10 m/s.",
        "h": "Dùng công thức vận tốc của chuyển động nhanh dần đều.",
        "s": [
          "v = v₀ + at với v₀ = 0 (bắt đầu từ nghỉ).",
          "v = 0 + 2 · 5 = 10.",
          "Vậy v = 10 m/s."
        ]
      },
      {
        "q": "Bào quan thực hiện quang hợp ở tế bào thực vật là",
        "o": [
          "Ti thể",
          "Ribosome",
          "Lục lạp",
          "Lysosome"
        ],
        "a": 2,
        "e": "Lục lạp chứa diệp lục, là nơi diễn ra quang hợp.",
        "h": "Nghĩ bào quan nào chứa diệp lục.",
        "s": [
          "Diệp lục hấp thụ ánh sáng cho quang hợp.",
          "Bào quan chứa diệp lục là lục lạp."
        ]
      },
      {
        "q": "Nguyên tử Na (Z = 11) có bao nhiêu electron ở lớp ngoài cùng?",
        "o": [
          "1",
          "2",
          "8",
          "11"
        ],
        "a": 0,
        "e": "Cấu hình electron 1s²2s²2p⁶3s¹, lớp ngoài cùng (lớp 3) có 1 electron.",
        "viz": "atom",
        "vizLabel": "Na, Z = 11",
        "h": "Viết cấu hình electron của Na với 11 electron rồi đếm lớp ngoài cùng.",
        "s": [
          "Z = 11 nên có 11 electron: 2 + 8 + 1.",
          "Lớp ngoài cùng (lớp 3) có 1 electron."
        ]
      },
      {
        "q": "Vật khối lượng 2 kg chuyển động với tốc độ 3 m/s. Động năng của vật là",
        "o": [
          "6 J",
          "18 J",
          "3 J",
          "9 J"
        ],
        "a": 3,
        "e": "Wđ = 1/2 · m · v² = 1/2 · 2 · 9 = 9 J.",
        "h": "Dùng công thức động năng: Wđ = ½mv².",
        "s": [
          "m = 2 kg, v = 3 m/s.",
          "Wđ = ½ · 2 · 3² = ½ · 2 · 9.",
          "Vậy Wđ = 9 J."
        ]
      },
      {
        "q": "Vật khối lượng 2 kg chịu lực 6 N. Gia tốc của vật là",
        "o": [
          "1,5 m/s²",
          "12 m/s²",
          "4 m/s²",
          "3 m/s²"
        ],
        "a": 3,
        "e": "a = F/m = 6 : 2 = 3 m/s².",
        "h": "Dùng định luật II Newton: a = F/m.",
        "s": [
          "F = ma.",
          "a = F/m = 6/2.",
          "a = 3 m/s²."
        ]
      },
      {
        "q": "Một vật rơi tự do từ nghỉ, lấy g = 10 m/s². Sau 2 s, tốc độ của vật là",
        "o": [
          "5 m/s",
          "10 m/s",
          "20 m/s",
          "40 m/s"
        ],
        "a": 2,
        "e": "v = gt = 10 · 2 = 20 m/s.",
        "h": "Rơi tự do là chuyển động nhanh dần đều với gia tốc g.",
        "s": [
          "v = g · t.",
          "v = 10 · 2.",
          "v = 20 m/s."
        ]
      },
      {
        "q": "Lực 10 N kéo vật đi 3 m theo phương của lực. Công của lực là",
        "o": [
          "13 J",
          "30 J",
          "3,3 J",
          "300 J"
        ],
        "a": 1,
        "e": "A = F · s = 10 · 3 = 30 J.",
        "h": "Công bằng lực nhân quãng đường khi lực cùng hướng chuyển động.",
        "s": [
          "A = F · s.",
          "A = 10 · 3.",
          "A = 30 J."
        ]
      },
      {
        "q": "Nguyên tố nào sau đây thuộc nhóm IA (kim loại kiềm)?",
        "o": [
          "Na",
          "Mg",
          "Cl",
          "O"
        ],
        "a": 0,
        "e": "Na (Z = 11) có 1 electron lớp ngoài cùng, thuộc nhóm IA.",
        "viz": "atom",
        "vizLabel": "Na",
        "h": "Nguyên tố nhóm IA có 1 electron ở lớp ngoài cùng.",
        "s": [
          "Mg có 2 electron lớp ngoài, Cl có 7, O có 6.",
          "Na có 1.",
          "Na thuộc nhóm IA."
        ]
      },
      {
        "q": "Số oxi hóa của sắt trong Fe₂O₃ là",
        "o": [
          "+2",
          "+6",
          "0",
          "+3"
        ],
        "a": 3,
        "e": "O là −2, ba nguyên tử O là −6 nên hai Fe tổng +6, mỗi Fe là +3.",
        "h": "Tổng số oxi hóa trong hợp chất trung hòa bằng 0.",
        "s": [
          "3 nguyên tử O: 3 · (−2) = −6.",
          "2 Fe phải có tổng +6.",
          "Mỗi Fe là +3."
        ]
      },
      {
        "q": "Trong phân tử CO₂, giữa nguyên tử C và mỗi nguyên tử O có bao nhiêu cặp electron dùng chung?",
        "o": [
          "1",
          "3",
          "2",
          "4"
        ],
        "a": 2,
        "e": "Công thức cấu tạo O=C=O: mỗi liên kết C=O là liên kết đôi, 2 cặp electron chung.",
        "viz": "co2",
        "h": "Viết công thức cấu tạo của CO₂.",
        "s": [
          "C có 4 electron hóa trị, mỗi O có 6 và cần thêm 2 để đủ 8.",
          "Mỗi O liên kết đôi với C.",
          "Vậy 2 cặp electron chung."
        ]
      },
      {
        "q": "Thành phần chính cấu tạo nên màng sinh chất là",
        "o": [
          "Cellulose và pectin",
          "Phospholipid và protein",
          "DNA và RNA",
          "Tinh bột và glucose"
        ],
        "a": 1,
        "e": "Màng sinh chất gồm lớp kép phospholipid xen kẽ các protein.",
        "h": "Màng có dạng khảm lỏng gồm lipid và protein.",
        "s": [
          "Cellulose là của thành tế bào thực vật.",
          "DNA và RNA là axit nucleic.",
          "Màng gồm phospholipid và protein."
        ]
      },
      {
        "q": "Chất được coi là \"đồng tiền năng lượng\" của tế bào là",
        "o": [
          "ATP",
          "DNA",
          "Cellulose",
          "Lipid"
        ],
        "a": 0,
        "e": "ATP lưu trữ và cung cấp năng lượng cho hầu hết hoạt động của tế bào.",
        "h": "Phân tử này giải phóng năng lượng khi mất bớt một nhóm phosphate.",
        "s": [
          "ATP lưu trữ năng lượng ở liên kết phosphate.",
          "Tế bào dùng ATP cho mọi hoạt động."
        ]
      },
      {
        "q": "Một tế bào nguyên phân liên tiếp 3 lần tạo ra bao nhiêu tế bào con?",
        "o": [
          "6",
          "9",
          "16",
          "8"
        ],
        "a": 3,
        "e": "Số tế bào sau k lần nguyên phân là 2ᵏ = 2³ = 8.",
        "h": "Mỗi lần nguyên phân, số tế bào tăng gấp đôi.",
        "s": [
          "Sau 1 lần: 2, sau 2 lần: 4.",
          "Sau 3 lần: 8.",
          "Công thức 2³ = 8."
        ]
      },
      {
        "q": "Vai trò của enzyme trong tế bào là",
        "o": [
          "Cung cấp năng lượng cho tế bào",
          "Vận chuyển oxygen",
          "Xúc tác, làm tăng tốc độ phản ứng sinh hóa",
          "Lưu giữ thông tin di truyền"
        ],
        "a": 2,
        "e": "Enzyme là chất xúc tác sinh học, giúp phản ứng diễn ra nhanh hơn.",
        "h": "Enzyme là chất xúc tác sinh học.",
        "s": [
          "Enzyme không cung cấp năng lượng.",
          "Enzyme làm phản ứng xảy ra nhanh hơn.",
          "Đó là vai trò xúc tác."
        ]
      }
    ]
  },
  "khoa-hoc-11": {
    "subject": "Khoa học",
    "grade": 11,
    "questions": [
      {
        "q": "Vật dao động điều hòa có chu kì T = 2 s. Tần số dao động là",
        "o": [
          "2 Hz",
          "0,5 Hz",
          "4 Hz",
          "1 Hz"
        ],
        "a": 1,
        "e": "f = 1/T = 1/2 = 0,5 Hz.",
        "h": "Tần số và chu kì là hai đại lượng nghịch đảo của nhau.",
        "s": [
          "f = 1/T.",
          "f = 1/2 = 0,5.",
          "Vậy f = 0,5 Hz."
        ]
      },
      {
        "q": "Dung dịch HCl 0,01 M có pH bằng",
        "o": [
          "1",
          "12",
          "2",
          "0,01"
        ],
        "a": 2,
        "e": "HCl điện li hoàn toàn nên [H⁺] = 0,01 = 10⁻² M, suy ra pH = 2.",
        "h": "pH = −log[H⁺], và HCl là acid mạnh điện li hoàn toàn.",
        "s": [
          "HCl → H⁺ + Cl⁻ nên [H⁺] = 0,01 = 10⁻² M.",
          "pH = −log(10⁻²) = 2."
        ]
      },
      {
        "q": "Ở lá cây, hơi nước thoát ra ngoài chủ yếu qua",
        "o": [
          "Mạch rây",
          "Rễ",
          "Lục lạp",
          "Khí khổng"
        ],
        "a": 3,
        "e": "Thoát hơi nước ở lá diễn ra chủ yếu qua khí khổng.",
        "h": "Nghĩ xem lá có những lỗ nhỏ nào cho hơi nước và khí đi qua.",
        "s": [
          "Hơi nước từ lá thoát ra ngoài qua các lỗ nhỏ trên bề mặt lá.",
          "Các lỗ đó là khí khổng."
        ]
      },
      {
        "q": "Chất nào sau đây là alkane?",
        "o": [
          "C₂H₄",
          "CH₄",
          "C₂H₂",
          "C₆H₆"
        ],
        "a": 1,
        "e": "Alkane là hydrocarbon no, mạch hở, có công thức CₙH₂ₙ₊₂; CH₄ là alkane đơn giản nhất.",
        "h": "Alkane là hydrocarbon no, chỉ có liên kết đơn, công thức CₙH₂ₙ₊₂.",
        "s": [
          "Kiểm tra từng chất: C₂H₄ và C₂H₂ có liên kết đôi, ba; C₆H₆ là benzene.",
          "CH₄ có n = 1: CₙH₂ₙ₊₂ với n = 1 cho CH₄ = CH₄, thỏa công thức.",
          "Vậy CH₄ là alkane."
        ]
      },
      {
        "q": "Một sóng cơ có bước sóng 2 m và tần số 5 Hz. Tốc độ truyền sóng là",
        "o": [
          "2,5 m/s",
          "7 m/s",
          "10 m/s",
          "0,4 m/s"
        ],
        "a": 2,
        "e": "v = λ · f = 2 · 5 = 10 m/s.",
        "h": "Dùng công thức liên hệ tốc độ, bước sóng và tần số.",
        "s": [
          "v = λ · f.",
          "v = 2 · 5 = 10.",
          "Vậy v = 10 m/s."
        ]
      },
      {
        "q": "Hai điện tích cùng dấu đặt gần nhau thì",
        "o": [
          "Đẩy nhau",
          "Hút nhau",
          "Không tương tác",
          "Triệt tiêu nhau"
        ],
        "a": 0,
        "e": "Theo định luật Coulomb: cùng dấu thì đẩy, trái dấu thì hút.",
        "h": "Nhớ quy tắc cùng dấu, trái dấu.",
        "s": [
          "Cùng dấu thì đẩy nhau.",
          "Trái dấu thì hút nhau."
        ]
      },
      {
        "q": "Điện lượng 6 C chạy qua tiết diện dây dẫn trong 2 s. Cường độ dòng điện là",
        "o": [
          "12 A",
          "0,33 A",
          "4 A",
          "3 A"
        ],
        "a": 3,
        "e": "I = q/t = 6 : 2 = 3 A.",
        "h": "Cường độ dòng điện bằng điện lượng chia thời gian.",
        "s": [
          "I = q/t.",
          "I = 6/2.",
          "I = 3 A."
        ]
      },
      {
        "q": "Sóng âm truyền trong không khí là",
        "o": [
          "Sóng ngang",
          "Sóng điện từ",
          "Sóng dọc",
          "Sóng ngang và sóng dọc cùng lúc"
        ],
        "a": 2,
        "e": "Trong không khí, các phần tử dao động dọc theo phương truyền sóng: sóng dọc.",
        "h": "Chất khí không truyền được lực kéo ngang.",
        "s": [
          "Trong chất khí chỉ có biến dạng nén dãn.",
          "Phần tử dao động dọc theo phương truyền sóng.",
          "Đó là sóng dọc."
        ]
      },
      {
        "q": "Khí chiếm khoảng 78% thể tích không khí là",
        "o": [
          "O₂",
          "N₂",
          "CO₂",
          "Ar"
        ],
        "a": 1,
        "e": "Không khí gồm khoảng 78% N₂, 21% O₂.",
        "h": "Đây là khí chiếm nhiều nhất trong không khí, nhiều hơn cả oxygen.",
        "s": [
          "Nitrogen chiếm khoảng 78%.",
          "Oxygen khoảng 21%.",
          "Vậy là N₂."
        ]
      },
      {
        "q": "Nhóm chức đặc trưng của alcohol là",
        "o": [
          "−OH",
          "−COOH",
          "−CHO",
          "−NH₂"
        ],
        "a": 0,
        "e": "Alcohol có nhóm hydroxyl −OH gắn vào carbon no.",
        "h": "Tên \"alcohol\" gợi nhóm hydroxyl.",
        "s": [
          "−COOH là carboxylic acid, −CHO là aldehyde, −NH₂ là amine.",
          "Alcohol có −OH."
        ]
      },
      {
        "q": "Chất nào sau đây là chất điện li mạnh?",
        "o": [
          "C₂H₅OH",
          "C₆H₁₂O₆",
          "CH₃COOH",
          "NaCl"
        ],
        "a": 3,
        "e": "NaCl tan là phân li hoàn toàn; ethanol, glucose không điện li, CH₃COOH điện li yếu.",
        "h": "Muối tan phân li hoàn toàn trong nước.",
        "s": [
          "Ethanol và glucose không điện li.",
          "CH₃COOH là acid yếu.",
          "NaCl phân li hoàn toàn."
        ]
      },
      {
        "q": "Nước và ion khoáng từ đất được rễ cây hấp thụ chủ yếu nhờ",
        "o": [
          "Khí khổng",
          "Lớp cutin",
          "Tế bào lông hút",
          "Mạch rây"
        ],
        "a": 2,
        "e": "Lông hút là phần mở rộng của tế bào biểu bì rễ, hấp thụ nước và khoáng.",
        "h": "Cấu trúc này ở gần đỉnh rễ.",
        "s": [
          "Khí khổng ở lá.",
          "Cutin ở bề mặt lá.",
          "Rễ hấp thụ nhờ lông hút."
        ]
      },
      {
        "q": "Tim người có mấy ngăn?",
        "o": [
          "2",
          "4",
          "3",
          "5"
        ],
        "a": 1,
        "e": "Tim người gồm 2 tâm nhĩ và 2 tâm thất, tổng cộng 4 ngăn.",
        "h": "Đếm tâm nhĩ và tâm thất.",
        "s": [
          "2 tâm nhĩ.",
          "2 tâm thất.",
          "Tổng cộng 4 ngăn."
        ]
      },
      {
        "q": "Hô hấp hiếu khí ở tế bào diễn ra chủ yếu ở",
        "o": [
          "Ti thể",
          "Lục lạp",
          "Ribosome",
          "Nhân"
        ],
        "a": 0,
        "e": "Ti thể là nơi tạo phần lớn ATP của tế bào trong hô hấp hiếu khí.",
        "h": "Bào quan này được gọi là \"nhà máy năng lượng\".",
        "s": [
          "Lục lạp quang hợp, ribosome tổng hợp protein, nhân chứa DNA.",
          "Ti thể hô hấp tạo ATP."
        ]
      },
      {
        "q": "Đơn vị cấu tạo và chức năng của hệ thần kinh là",
        "o": [
          "Nephron",
          "Tế bào máu",
          "Sợi cơ",
          "Neuron"
        ],
        "a": 3,
        "e": "Neuron (tế bào thần kinh) là đơn vị cấu trúc và chức năng của hệ thần kinh.",
        "h": "Nephron là của thận, không phải của hệ thần kinh.",
        "s": [
          "Nephron là đơn vị của thận.",
          "Tế bào máu thuộc hệ tuần hoàn.",
          "Hệ thần kinh dùng neuron."
        ]
      }
    ]
  },
  "khoa-hoc-12": {
    "subject": "Khoa học",
    "grade": 12,
    "questions": [
      {
        "q": "Hạt nhân ⁴₂He (số khối 4, số proton 2) có bao nhiêu neutron?",
        "o": [
          "4",
          "2",
          "6",
          "1"
        ],
        "a": 1,
        "e": "Số neutron = số khối − số proton = 4 − 2 = 2.",
        "h": "Số neutron bằng số khối trừ số proton.",
        "s": [
          "Số khối A = 4, số proton Z = 2.",
          "N = A − Z = 4 − 2 = 2."
        ]
      },
      {
        "q": "Glucose thuộc loại carbohydrate nào?",
        "o": [
          "Disaccharide",
          "Polysaccharide",
          "Monosaccharide",
          "Protein"
        ],
        "a": 2,
        "e": "Glucose (C₆H₁₂O₆) là monosaccharide, không bị thủy phân thành đường đơn giản hơn.",
        "h": "Nhớ cách phân loại carbohydrate: mono, di, poly dựa vào số đơn vị đường.",
        "s": [
          "Glucose không thủy phân thành đường nhỏ hơn.",
          "Vậy glucose là monosaccharide."
        ]
      },
      {
        "q": "Đơn phân cấu tạo nên phân tử DNA là",
        "o": [
          "Nucleotide",
          "Amino acid",
          "Glucose",
          "Fatty acid"
        ],
        "a": 0,
        "e": "DNA là đại phân tử gồm nhiều nucleotide liên kết với nhau.",
        "h": "DNA cấu tạo theo nguyên tắc đa phân; mỗi đơn phân gồm đường, nhóm phosphate và một base.",
        "s": [
          "DNA gồm hai mạch, mỗi mạch có nhiều đơn vị nối tiếp nhau.",
          "Mỗi đơn vị là một nucleotide."
        ]
      },
      {
        "q": "Đơn vị của cảm ứng từ trong hệ SI là",
        "o": [
          "Weber (Wb)",
          "Henry (H)",
          "Ampere (A)",
          "Tesla (T)"
        ],
        "a": 3,
        "e": "Cảm ứng từ đo bằng tesla (T).",
        "h": "Nhớ tên đơn vị đo cảm ứng từ, gắn với một nhà phát minh người Serbia.",
        "s": [
          "Cảm ứng từ B có đơn vị tesla.",
          "Ký hiệu là T."
        ]
      },
      {
        "q": "Một chất phóng xạ có chu kì bán rã 10 ngày. Sau 30 ngày, lượng hạt nhân còn lại so với ban đầu là",
        "o": [
          "1/3",
          "1/6",
          "1/8",
          "1/9"
        ],
        "a": 2,
        "e": "30 ngày = 3 chu kì bán rã nên còn lại (1/2)³ = 1/8.",
        "h": "Mỗi chu kì bán rã, lượng chất phóng xạ giảm đi một nửa.",
        "s": [
          "Số chu kì: 30 : 10 = 3.",
          "Còn lại (1/2)³ = 1/8.",
          "Vậy còn 1/8 lượng ban đầu."
        ]
      },
      {
        "q": "Một lượng khí lý tưởng ở nhiệt độ không đổi có p = 2 atm, V = 3 L. Nén khí đến V = 1 L thì áp suất là",
        "o": [
          "0,67 atm",
          "6 atm",
          "3 atm",
          "5 atm"
        ],
        "a": 1,
        "e": "Định luật Boyle: p₁V₁ = p₂V₂ nên p₂ = 2 · 3 : 1 = 6 atm.",
        "h": "Ở nhiệt độ không đổi, tích p · V không đổi.",
        "s": [
          "p₁V₁ = 2 · 3 = 6.",
          "p₂ · 1 = 6.",
          "p₂ = 6 atm."
        ]
      },
      {
        "q": "Bên ngoài nam châm, các đường sức từ đi ra từ",
        "o": [
          "Cực Bắc",
          "Cực Nam",
          "Cả hai cực",
          "Giữa nam châm"
        ],
        "a": 0,
        "e": "Đường sức từ bên ngoài nam châm đi ra từ cực Bắc và đi vào cực Nam.",
        "h": "Quy ước chiều của đường sức từ ở bên ngoài nam châm.",
        "s": [
          "Quy ước: ra từ cực Bắc.",
          "Vào cực Nam."
        ]
      },
      {
        "q": "Phản ứng giữa carboxylic acid và alcohol tạo ester gọi là phản ứng",
        "o": [
          "Trùng hợp",
          "Xà phòng hóa",
          "Thủy phân",
          "Este hóa"
        ],
        "a": 3,
        "e": "Carboxylic acid + alcohol ⇌ ester + nước là phản ứng este hóa.",
        "h": "Tên phản ứng gắn với việc tạo ra ester.",
        "s": [
          "Nguyên liệu: acid và alcohol.",
          "Sản phẩm: ester và nước.",
          "Phản ứng este hóa."
        ]
      },
      {
        "q": "Chất nào sau đây là amine?",
        "o": [
          "CH₃COOH",
          "CH₃OH",
          "CH₃NH₂",
          "CH₄"
        ],
        "a": 2,
        "e": "Amine chứa nhóm −NH₂ liên kết với gốc hydrocarbon: CH₃NH₂ (methylamine).",
        "h": "Amine có nguyên tử nitrogen.",
        "s": [
          "CH₃COOH là acid, CH₃OH là alcohol, CH₄ là alkane.",
          "CH₃NH₂ có nhóm −NH₂."
        ]
      },
      {
        "q": "Polyethylene (PE) được tổng hợp từ monomer",
        "o": [
          "Propylene",
          "Ethylene",
          "Vinyl chloride",
          "Styrene"
        ],
        "a": 1,
        "e": "PE từ ethylene; PP từ propylene, PVC từ vinyl chloride, PS từ styrene.",
        "h": "Tên polymer gợi tên monomer.",
        "s": [
          "PE: poly + ethylene.",
          "Monomer là ethylene."
        ]
      },
      {
        "q": "Trong các kim loại Cu, Fe, Zn, Ag, kim loại có tính khử mạnh nhất là",
        "o": [
          "Zn",
          "Cu",
          "Fe",
          "Ag"
        ],
        "a": 0,
        "e": "Theo dãy điện hóa: Zn > Fe > Cu > Ag.",
        "h": "Kim loại càng đứng trước trong dãy điện hóa càng khử mạnh.",
        "s": [
          "Dãy điện hóa: Zn, Fe, Cu, Ag theo chiều tính khử giảm.",
          "Zn đứng đầu."
        ]
      },
      {
        "q": "Sản phẩm của quá trình phiên mã là",
        "o": [
          "DNA",
          "Protein",
          "Lipid",
          "RNA"
        ],
        "a": 3,
        "e": "Phiên mã tổng hợp RNA từ mạch khuôn DNA.",
        "h": "Phiên mã chuyển thông tin từ DNA sang một loại phân tử khác.",
        "s": [
          "Khuôn là DNA.",
          "Sản phẩm là RNA."
        ]
      },
      {
        "q": "Bộ ba mở đầu trên mRNA là",
        "o": [
          "UAA",
          "UAG",
          "AUG",
          "UGA"
        ],
        "a": 2,
        "e": "AUG là codon mở đầu (mã hóa methionine); UAA, UAG, UGA là các bộ ba kết thúc.",
        "h": "Nhớ bộ ba mã hóa methionine, đứng đầu mọi chuỗi polypeptide.",
        "s": [
          "UAA, UAG, UGA là bộ ba kết thúc.",
          "Bộ ba mở đầu là AUG."
        ]
      },
      {
        "q": "Nguồn nguyên liệu sơ cấp của tiến hóa là",
        "o": [
          "Chọn lọc tự nhiên",
          "Đột biến",
          "Biến dị tổ hợp",
          "Di - nhập gene"
        ],
        "a": 1,
        "e": "Đột biến tạo ra allele mới, là nguồn nguyên liệu sơ cấp; biến dị tổ hợp là thứ cấp.",
        "h": "Chọn lọc tự nhiên là nhân tố, không phải nguyên liệu.",
        "s": [
          "Đột biến tạo allele mới.",
          "Biến dị tổ hợp là nguồn thứ cấp.",
          "Vậy sơ cấp là đột biến."
        ]
      },
      {
        "q": "Trong chuỗi thức ăn cỏ → châu chấu → ếch → rắn, sinh vật tiêu thụ bậc 2 là",
        "o": [
          "Ếch",
          "Châu chấu",
          "Rắn",
          "Cỏ"
        ],
        "a": 0,
        "e": "Châu chấu là bậc 1, ếch là bậc 2, rắn là bậc 3, cỏ là sinh vật sản xuất.",
        "h": "Đếm bậc từ sinh vật sản xuất.",
        "s": [
          "Cỏ là sinh vật sản xuất.",
          "Châu chấu ăn cỏ: bậc 1.",
          "Ếch ăn châu chấu: bậc 2."
        ]
      }
    ]
  }
};
