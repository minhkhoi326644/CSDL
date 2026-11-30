window.CSDL_DE01 = [
  {
    id: "d1_1",
    deck: "de01",
    label: "Câu 1",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm sau: `F = {A → BC, C → X, BX → Z}`. Phụ thuộc hàm nào sau đây là SAI?",
    options: [
      "AB → CZ",
      "AC → BX",
      "BZ → C",
      "A → Z"
    ],
    correctIndex: 2,
    explanation: "Tính bao đóng các vế trái: `(A)+ = {A, B, C, X, Z}` nên `A → Z`, `AB → CZ`, `AC → BX` đều đúng. Riêng `(BZ)+ = {B, Z}` không chứa `C`, nên `BZ → C` là SAI."
  },
  {
    id: "d1_2",
    deck: "de01",
    label: "Câu 2",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ gồm 02 quan hệ như sau:\n- `LOAIXE (MaLoai, TenLoai)`: Thông tin loại xe gồm mã và tên. Ví dụ: xe 2 bánh, xe 04 bánh...\n- `XE (MaXe, TenXe, MauXe, MaNSX, TenNSX, MaLoai)`: Thông tin xe gồm mã xe, tên xe, màu xe, mã và tên nhà sản xuất. Mỗi xe thuộc một loại và do một nhà sản xuất làm ra.\nLược đồ trên tồn tại phụ thuộc hàm nào?",
    options: [
      "Phụ thuộc hàm không khóa",
      "Phụ thuộc hàm truyền",
      "Phụ thuộc hàm từng phần",
      "Phụ thuộc hàm đa trị"
    ],
    correctIndex: 1,
    explanation: "Trong quan hệ `XE`, khóa chính là `MaXe`. Ta có `MaXe → MaNSX` và `MaNSX → TenNSX` (với `MaNSX`, `TenNSX` đều là thuộc tính không khóa), đây là phụ thuộc hàm truyền (bắc cầu)."
  },
  {
    id: "d1_3",
    deck: "de01",
    label: "Câu 3",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `STUDENT` có thể hiện như bên dưới. Biết rằng khóa của quan hệ này là `(StudentName, StudentAge)`. Giá trị `X` của `StudentAge` là giá trị nào sau đây?",
    tables: [
      {
        title: "STUDENT",
        headers: ["StudentID", "StudentName", "StudentEmail", "StudentAge", "CPI"],
        rows: [
          ["2345", "Shankar", "shankar@math", "X", "9.4"],
          ["1287", "Swati", "swati@ee", "19", "9.5"],
          ["7853", "Shankar", "shankar@cse", "19", "9.4"],
          ["9876", "Swati", "swati@mech", "18", "9.3"],
          ["8765", "Ganesh", "ganesh@civil", "19", "8.7"]
        ]
      }
    ],
    options: [
      "19",
      "18"
    ],
    correctIndex: 1,
    explanation: "Vì `(StudentName, StudentAge)` là khóa nên không được có 2 bộ trùng cặp giá trị này. Dòng 3 đã có `('Shankar', 19)` nên ở dòng 1, `X` không thể là `19`, do đó `X = 18`."
  },
  {
    id: "d1_4",
    deck: "de01",
    label: "Câu 4",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `LICH_THI(MaSV, Hoten, MaMon, Tenmon, HK, NK, Ngaythi, GioBatDau, Phongthi)`. Sinh viên thi các môn trong học kỳ, niên khoá vào ngày, giờ và phòng nào đó. Nếu khoá chính là `(MaSV, MaMon, HK, NK)`, phụ thuộc hàm nào dưới đây là phụ thuộc hàm từng phần?",
    options: [
      "MaSV, MaMon → Phongthi",
      "MaSV → Hoten",
      "MaMon → Ngaythi",
      "MaSV, MaMon → Tenmon"
    ],
    correctIndex: 1,
    explanation: "`MaSV` là tập con thực sự của khóa chính `(MaSV, MaMon, HK, NK)` và trực tiếp xác định thuộc tính không khóa `Hoten`, do đó `MaSV → Hoten` là phụ thuộc hàm từng phần."
  },
  {
    id: "d1_5",
    deck: "de01",
    label: "Câu 5",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R` như sau. `DE → AB` có phải là phụ thuộc hàm trên `R` không?",
    tables: [
      {
        title: "R",
        headers: ["A", "B", "C", "D", "E"],
        rows: [
          ["a1", "b1", "c1", "d1", "e1"],
          ["a2", "b2", "c2", "d2", "e2"],
          ["a1", "b1", "c1", "d1", "e1"],
          ["a2", "b1", "c2", "d2", "e3"],
          ["a3", "b2", "c3", "d2", "e3"]
        ]
      }
    ],
    options: [
      "Không",
      "Phải"
    ],
    correctIndex: 0,
    explanation: "Dòng 4 và dòng 5 có cùng giá trị `DE = (d2, e3)` nhưng giá trị `AB` khác nhau: `(a2, b1) ≠ (a3, b2)`. Do đó `DE → AB` không thỏa trên `R`."
  },
  {
    id: "d1_6",
    deck: "de01",
    label: "Câu 6",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = {E → C, H → E, A → D, AE → H, DG → B, DG → C, AH → CD}`. Phụ thuộc hàm thừa trong `f` là:",
    options: [
      "DG → B",
      "DG → C",
      "AE → H",
      "AH → CD"
    ],
    correctIndex: 3,
    explanation: "Khi bỏ `AH → CD`, tính `(AH)+` với các PTH còn lại: `A → D` cho `D`, `H → E` cho `E`, `E → C` cho `C`. Do `CD ⊆ (AH)+` nên `AH → CD` là phụ thuộc hàm thừa."
  },
  {
    id: "d1_7",
    deck: "de01",
    label: "Câu 7",
    topic: "Chuẩn hóa CSDL",
    question: "Cho `R(A, B, C, D, E)` là quan hệ ở dạng chuẩn `BCNF`. Biết rằng `ABC` là khoá duy nhất của `R`. Phụ thuộc hàm nào sau đây thỏa `R`?",
    options: [
      "ABDE → C",
      "ABE → D",
      "ABCD → E",
      "BCDE → A"
    ],
    correctIndex: 2,
    explanation: "Trong `BCNF`, mọi phụ thuộc hàm không hiển nhiên `X → Y` phải có vế trái `X` là siêu khóa. Vì `ABC` là khóa duy nhất nên siêu khóa bắt buộc phải chứa `ABC`. Chỉ có `ABCD` chứa `ABC`."
  },
  {
    id: "d1_8",
    deck: "de01",
    label: "Câu 8",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `MATHANG (Mahang, Tenhang, Dvt, Maloai)`: thông tin mặt hàng cần lưu gồm mã hàng, tên hàng, đơn vị tính và mỗi mặt hàng thuộc vào một mã loại nhất định. Trong đó `Mahang` là khóa chính, `Maloai` là khóa ngoại. Thuộc tính nào của `MATHANG` KHÔNG được nhận giá trị `NULL`?",
    options: [
      "Tenhang",
      "Maloai",
      "Mahang",
      "Dvt"
    ],
    correctIndex: 2,
    explanation: "Theo ràng buộc toàn vẹn thực thể, thuộc tính thuộc khóa chính (`Mahang`) tuyệt đối không được nhận giá trị `NULL`. Khóa ngoại (`Maloai`) vẫn có thể nhận giá trị `NULL` nếu không khai báo `NOT NULL`."
  },
  {
    id: "d1_9",
    deck: "de01",
    label: "Câu 9",
    topic: "Truy vấn SQL",
    question: "Cho câu truy vấn sử dụng truy vấn con và toán tử `IN` sau. Câu truy vấn trên là đúng hay sai?",
    code: "SELECT * FROM CHITIET_NHANVIEN\nWHERE IN (SELECT MA_TRUONGPHONG FROM PHONG WHERE TEN_PHONG = 'Nhân Sự')",
    options: [
      "Đúng",
      "Sai"
    ],
    correctIndex: 1,
    explanation: "Câu truy vấn bị lỗi cú pháp vì thiếu tên thuộc tính/biểu thức so sánh ngay trước toán tử `IN` (ví dụ phải là `WHERE MA_NV IN (...)`)."
  },
  {
    id: "d1_10",
    deck: "de01",
    label: "Câu 10",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(U)` với `U = {ABCDEG}` và tập phụ thuộc hàm `F = {B → C, AC → D, D → G, AG → E}`. Tìm khóa `(K)` của `R`?",
    options: [
      "K = {AB}",
      "Không đáp án nào đúng",
      "K = {AB, D}",
      "K = {AB, AC}"
    ],
    correctIndex: 0,
    explanation: "Các thuộc tính không xuất hiện ở vế phải của bất kỳ PTH nào là `A, B`, nên mọi khóa đều phải chứa `AB`. Ta có `(AB)+ = {A, B} → C → D → G → E = U`. Vậy `AB` là khóa duy nhất."
  },
  {
    id: "d1_11",
    deck: "de01",
    label: "Câu 11",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Lược đồ quan hệ `s = (Ω, f)` với tập hợp các thuộc tính `Ω = ABCDEG` và tập hợp phụ thuộc hàm `f = {AB → C, D → EG, C → A, BE → C, BC → D, CG → BD, ACD → B, CE → AG}` có bao nhiêu khóa?",
    options: [
      "5",
      "3",
      "6",
      "4"
    ],
    correctIndex: 2,
    explanation: "Theo đáp án chuẩn của ngân hàng đề CT180 là `6` khóa. (Lưu ý toán học: nếu tính đầy đủ các bao đóng 2 thuộc tính, có tới 7 khóa là `AB, BC, BD, BE, CD, CE, CG` do `BD → EG → BE → C → A`; đáp án gần nhất trong đề là `6`)."
  },
  {
    id: "d1_12",
    deck: "de01",
    label: "Câu 12",
    topic: "Đại số quan hệ",
    question: "Cho 2 quan hệ `R` và `S`. `A` là một thuộc tính của `R`. Biểu thức đại số quan hệ `σ_{A='a'}(R ⋈ S)` tương đương biểu thức nào sau đây? Biết rằng `R ⋈ S` là `R` nối kết theta với `S` theo 1 điều kiện nào đó.",
    options: [
      "σ_{A='a'}(S)",
      "σ_{A='a'}(R) ⋈ S",
      "σ_{A='a'}(R)",
      "R"
    ],
    correctIndex: 1,
    explanation: "Theo quy tắc đẩy phép chọn xuống trước phép nối kết trong tối ưu hóa truy vấn: vì điều kiện `A='a'` chỉ liên quan đến thuộc tính của `R` nên `σ_{A='a'}(R ⋈ S) ≡ σ_{A='a'}(R) ⋈ S`."
  },
  {
    id: "d1_13",
    deck: "de01",
    label: "Câu 13",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách:\n- `THELOAI (MaTL, TenTL)`\n- `DOCGIA (MaDG, TenTG, DiachiDG)`\n- `SACH (MaSach, TenSach, NamXB, MaTL)`\n- `MUON (MaDG, MaSach, Ngaymuon, Ngaytra)`\nBiểu thức đại số sau đây trả lời cho câu hỏi nào?",
    code: "π_{MaSach, TenSach}(SACH) ∖ π_{MaSach, TenSach}(SACH * MUON)",
    options: [
      "Tìm tất cả mã sách, tên sách chưa từng được mượn bởi độc giả nào",
      "Tìm tất cả mã sách, tên sách được mượn và chưa từng được mượn",
      "Tìm mã sách, tên đã từng được mượn bởi độc giả",
      "Tìm mã sách, tên sách có trong cơ sở dữ liệu"
    ],
    correctIndex: 0,
    explanation: "`π_{MaSach, TenSach}(SACH)` là tất cả các sách; `π_{MaSach, TenSach}(SACH * MUON)` là các sách đã từng được mượn. Phép hiệu `∖` cho kết quả là các sách chưa từng được mượn."
  },
  {
    id: "d1_14",
    deck: "de01",
    label: "Câu 14",
    topic: "Chuẩn hóa CSDL",
    question: "Lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = {A → BC, D → E, H → G}` có thỏa dạng chuẩn `BCNF` không?",
    options: [
      "Không",
      "Có"
    ],
    correctIndex: 0,
    explanation: "Khóa duy nhất của `s` là `ADH`. Các vế trái `A`, `D`, `H` đều không phải là siêu khóa nên `s` vi phạm `BCNF` (thậm chí vi phạm cả `2NF`)."
  },
  {
    id: "d1_15",
    deck: "de01",
    label: "Câu 15",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `XEBUS (MaXe, kieuXe, namSX, nhaSX, soghe, nuocSX)` chứa các thông tin gồm mã xe, kiểu xe, năm sản xuất, nhà sản xuất, số ghế ngồi và nước sản xuất. Phụ thuộc hàm nào sau đây vi phạm dạng chuẩn 3 (`3NF`), biết rằng khóa chính của `XEBUS` là `MaXe`?",
    options: [
      "MaXe → nhaSX",
      "nhaSX → nuocSX",
      "MaXe → nhaSX, nuocSX",
      "MaXe → kieuXe, namSX, nhaSX, soghe, nuocSX"
    ],
    correctIndex: 1,
    explanation: "`nhaSX → nuocSX` vi phạm `3NF` vì `nhaSX` không phải là siêu khóa và `nuocSX` không phải là thuộc tính khóa (đây là phụ thuộc hàm bắc cầu từ khóa `MaXe → nhaSX → nuocSX`)."
  },
  {
    id: "d1_16",
    deck: "de01",
    label: "Câu 16",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu gồm các quan hệ:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nTìm tên, địa chỉ và số điện thoại của các khách hàng có mua cả hai mặt hàng `'Mì cay'` và `'Trà sữa'`.",
    options: [
      "π_{TenKH, DiaChi, SoDT}(σ_{TenHang='Mì cay' ∧ TenHang='Trà sữa'}(MAT_HANG * CHITIET_HD * HOA_DON * KHACH_HANG))",
      "π_{TenKH, DiaChi, SoDT}(σ_{TenHang='Mì cay'}(MAT_HANG) * CHITIET_HD * HOA_DON * KHACH_HANG) ∩ π_{TenKH, DiaChi, SoDT}(σ_{TenHang='Trà sữa'}(MAT_HANG) * CHITIET_HD * HOA_DON * KHACH_HANG)",
      "π_{TenKH, DiaChi, SoDT}(KHACH_HANG * σ_{TenHang='Mì cay'}(MAT_HANG) * CHITIET_HD * HOA_DON) ∩ π_{TenKH, DiaChi, SoDT}(KHACH_HANG * σ_{TenHang='Trà sữa'}(MAT_HANG) * CHITIET_HD * HOA_DON)",
      "π_{TenKH, DiaChi, SoDT}(σ_{TenHang='Mì cay'}(MAT_HANG) * CHITIET_HD * HOA_DON * KHACH_HANG) ∪ π_{TenKH, DiaChi, SoDT}(σ_{TenHang='Trà sữa'}(MAT_HANG) * CHITIET_HD * HOA_DON * KHACH_HANG)"
    ],
    correctIndex: 1,
    explanation: "Một dòng chi tiết hóa đơn không thể đồng thời có `TenHang = 'Mì cay'` và `'Trà sữa'` (loại A), và yêu cầu 'cả hai' nên dùng phép giao `∩` (loại D). Phương án B thực hiện nối kết tự nhiên đúng thứ tự các khóa chung `MAT_HANG * CHITIET_HD * HOA_DON * KHACH_HANG` không gây tích Descartes như C."
  },
  {
    id: "d1_17",
    deck: "de01",
    label: "Câu 17",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ cơ sở dữ liệu gồm các lược đồ:\n- `THISINH (mats, htts, nsts, phai, tdvh, qqts)`\n- `THICH (mats, mast)`\n- `SOTHICH (mast, diengiai)`\n- `GIAMKHAO (magk, htgk, phai, nsgk, nghenghiep, noict)`\n- `CHAM (vong, magk, mats, diem)`\nHãy cho biết cặp gồm họ tên thí sinh và họ tên giám khảo mà họ có cùng tuổi. Câu trả lời nào sau đây là đúng?",
    options: [
      "π_{htts, htgk}(THISINH *_{tuoits=tuoigk} GIAMKHAO)",
      "π_{htts, htgk}(THISINH ⋈_{tuoits=tuoigk} GIAMKHAO)",
      "π_{htts, htgk}(THISINH *_{nsts=nsgk} GIAMKHAO))",
      "π_{htts, htgk}(THISINH ⋈_{nsts=nsgk} GIAMKHAO)"
    ],
    correctIndex: 3,
    explanation: "Trong lược đồ không có thuộc tính `tuoits`, `tuoigk` mà lưu năm sinh là `nsts`, `nsgk`. Phép nối kết theo điều kiện `nsts = nsgk` là nối kết theta (`⋈`), do đó phương án D đúng."
  },
  {
    id: "d1_18",
    deck: "de01",
    label: "Câu 18",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(U)` với `U = {ABCDEG}` và tập phụ thuộc hàm `F = {B → C, DEG → B, A → D, A → E, A → G}`. Hãy xác định tất cả các khóa `(K)` của `R`?",
    options: [
      "K = {A}",
      "K = {AB}",
      "K = {AD}",
      "K = {DEG}"
    ],
    correctIndex: 0,
    explanation: "Thuộc tính `A` không xuất hiện ở vế phải của PTH nào nên mọi khóa phải chứa `A`. Tính `(A)+ = {A} → {D, E, G} → B → C = ABCDEG = U`. Do đó `A` là khóa duy nhất."
  },
  {
    id: "d1_19",
    deck: "de01",
    label: "Câu 19",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEFG` và `f = {A → C, AB → DE, AB → CDF, AC → G}`. Phủ tối thiểu của `f` là:",
    options: [
      "{A → C, AB → D, AB → E, AB → F, AC → G}",
      "{A → C, AB → D, AB → E, AB → F, A → G}",
      "{A → C, AB → D, AB → E, AB → DF, C → G}",
      "{A → C, AB → DE, AB → E, AB → F, A → G}"
    ],
    correctIndex: 1,
    explanation: "Tách vế phải thành từng thuộc tính đơn: `A → C, AB → D, AB → E, AB → C, AB → F, AC → G`. Bỏ `AB → C` (do đã có `A → C`). Trong `AC → G`, vì `A → C` nên `C` thừa ở vế trái, rút gọn thành `A → G`. Kết quả phủ tối thiểu: `{A → C, AB → D, AB → E, AB → F, A → G}`."
  },
  {
    id: "d1_20",
    deck: "de01",
    label: "Câu 20",
    topic: "Mô hình ER & Thiết kế",
    question: "Cho lược đồ quan hệ `QL_NHÀ_TRỌ(MãNT, Địa chỉ, Số điện thoại chủ nhà, SốCMND Khách, Họ tên khách, Số điện thoại khách, Ngày đến, Ngày đi)`. Khách có thể tạm trú ở nhiều nhà trọ ở các thời điểm khác nhau. Không loại trừ khả năng khách quay lại nhà trọ từng ở trước đây. Khóa chính của quan hệ này là gì?",
    options: [
      "MãNT, SốCMND Khách, Ngày đến",
      "Số điện thoại chủ nhà, Số điện thoại khách",
      "MãNT, SốCMND Khách, Ngày đến, Ngày đi",
      "Số điện thoại chủ nhà, SốCMND Khách, Số điện thoại khách"
    ],
    correctIndex: 0,
    explanation: "Vì khách có thể quay lại cùng một nhà trọ vào các thời điểm khác nhau nên cần thêm `Ngày đến` vào khóa `(MãNT, SốCMND Khách, Ngày đến)`. Không đưa `Ngày đi` vào khóa chính vì khi khách mới đến ở thì `Ngày đi` có thể là `NULL`."
  },
  {
    id: "d1_21",
    deck: "de01",
    label: "Câu 21",
    topic: "Đại số quan hệ",
    question: "Cho quan hệ `R(A)` có `r` bộ phân biệt và quan hệ `S(A)` có `s` bộ phân biệt. Gọi `t` là số bộ của kết quả `R - S`. Bộ nào sau đây có thể là giá trị của `(r, s, t)`?",
    options: [
      "(5, 10, -5)",
      "(5, 10, 10)",
      "(10, 13, 8)",
      "(5, 3, 1)"
    ],
    correctIndex: 2,
    explanation: "Với phép hiệu `R - S`, số bộ `t` luôn thỏa mãn `max(0, r - s) ≤ t ≤ r`. Kiểm tra từng phương án: `(5, 10, -5)` sai vì `t < 0`; `(5, 10, 10)` sai vì `t > r`; `(5, 3, 1)` sai vì `t < r - s = 2`; chỉ có `(10, 13, 8)` thỏa `0 ≤ 8 ≤ 10`."
  },
  {
    id: "d1_22",
    deck: "de01",
    label: "Câu 22",
    topic: "Mô hình ER & Thiết kế",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `SÁCH(MãSách, Tên sách, số trang, Nhà xuất bản)`\n- `NGUOI_MUON(MãNM, Họ tên, email, số ĐT)`\n- `MUON_SACH(MãNM, MãSách, Ngày mượn, Ngày trả)`\nMỗi quyển sách có thể được mượn/trả nhiều lần. Thời hạn trả tối đa là 7 ngày và tối thiểu là 1 ngày tính từ ngày mượn. Khóa chính của `MUON_SACH` là gì?",
    options: [
      "MãNM, MãSách",
      "MãNM, MãSách, Ngày mượn, Ngày trả",
      "MãNM, MãSách, Ngày trả",
      "MãNM, MãSách, Ngày mượn"
    ],
    correctIndex: 3,
    explanation: "Vì một người có thể mượn lại cùng một quyển sách vào các ngày khác nhau (tối thiểu 1 ngày sau), nên cần `Ngày mượn` để phân biệt. `Ngày trả` có thể `NULL` khi sách chưa trả nên không thuộc khóa chính. Khóa chính là `(MãNM, MãSách, Ngày mượn)`."
  },
  {
    id: "d1_23",
    deck: "de01",
    label: "Câu 23",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `DUAN (MADA, TENDA, DDIEM_DA, PHONG, NGBD_DK, NGKT_DK)`. Với mọi dự án, ngày bắt đầu dự kiến (`NGBD_DK`) phải nhỏ hơn ngày kết thúc dự kiến (`NGKT_DK`). Ràng buộc nào được sử dụng ở đây?",
    options: [
      "Ràng buộc toàn vẹn liên bộ",
      "Ràng buộc toàn vẹn liên thuộc tính",
      "Ràng buộc toàn vẹn tham chiếu",
      "Ràng buộc về khóa"
    ],
    correctIndex: 1,
    explanation: "Điều kiện `NGBD_DK < NGKT_DK` so sánh mối quan hệ giữa 2 thuộc tính trên cùng một bộ của cùng một quan hệ `DUAN`, do đó là ràng buộc toàn vẹn liên thuộc tính."
  },
  {
    id: "d1_24",
    deck: "de01",
    label: "Câu 24",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = {AB → D, B → C, AE → B, A → D, D → EF}`. Tìm tập bao đóng của tập thuộc tính `AB+`?",
    options: [
      "ABCD",
      "ABDEF",
      "ABCEF",
      "ABCDEF"
    ],
    correctIndex: 3,
    explanation: "Xuất phát từ `{A, B}`: dùng `B → C` có `{A, B, C}`; dùng `A → D` có `{A, B, C, D}`; dùng `D → EF` có `{A, B, C, D, E, F}`. Vậy `AB+ = ABCDEF`."
  },
  {
    id: "d1_25",
    deck: "de01",
    label: "Câu 25",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(A, B, C, D)`. Tìm tập phụ thuộc hàm tối thiểu của tập phụ thuộc hàm `F = {B → A, AD → BC, C → ABD}`.",
    options: [
      "F = {B → A, AD → C, C → BD}",
      "F = {B → A, A → C, C → BD}",
      "F = {B → A, AD → C, C → A, C → B, C → D}",
      "F = {B → A, AD → C, C → ABD}"
    ],
    correctIndex: 0,
    explanation: "Tách vế phải: `B → A, AD → B, AD → C, C → A, C → B, C → D`. Bỏ `AD → B` (vì `AD → C → B`) và bỏ `C → A` (vì `C → B → A`). Gom vế phải lại được `{B → A, AD → C, C → BD}`."
  },
  {
    id: "d1_26",
    deck: "de01",
    label: "Câu 26",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `SÁCH(MãSách, Tên sách, số trang, Nhà xuất bản)`\n- `NGUOI_MUON(MãNM, Họ tên, email, số ĐT)`\n- `MUON_SACH(MãNM, MãSách, Ngày mượn, Ngày trả)`\nCSDL đã thiết lập ràng buộc khóa chính, khóa ngoại. Hiện có 100 quyển sách (`S1..S100`) và 40 người mượn (`N1..N40`). Hiện tại `MUON_SACH` có 20 bộ. Sau khi bổ sung các bộ sau thì kết quả là bao nhiêu bộ?",
    code: "('N11', 'S35', '30/09/2022', null)\n('N42', 'S35', '30/09/2022', '02/10/2022')\n('N15', 'S200', '30/09/2022', null)\n('N21', 'S37', null, null)",
    options: [
      "23",
      "22",
      "21",
      "20"
    ],
    correctIndex: 2,
    explanation: "Kiểm tra 4 bộ thêm vào: bộ 1 hợp lệ (`N11`, `S35` tồn tại, `Ngày mượn` khác NULL); bộ 2 lỗi khóa ngoại `N42`; bộ 3 lỗi khóa ngoại `S200`; bộ 4 lỗi khóa chính vì `Ngày mượn` là `NULL`. Chỉ thêm được 1 bộ nên tổng cộng là `20 + 1 = 21` bộ."
  },
  {
    id: "d1_27",
    deck: "de01",
    label: "Câu 27",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `DANGKY(MASV, hoten, diachi, MAMON, diem)`. Biết rằng khoá chính là `MASV` và `MAMON`, `0 <= diem <= 4`. Hãy cho biết dòng nào sau đây có thể thêm vào biết rằng quan hệ `DANGKY` rỗng?",
    options: [
      "INSERT INTO DANGKY VALUES ('111', 'Le Minh Ly', 'VL', 'CT180', 8);",
      "INSERT INTO DANGKY (hoten, diachi) VALUES ('Le Minh Ly', 'VL');",
      "INSERT INTO DANGKY (MASV, hoten, diachi) VALUES ('111', 'Le Minh Ly', 'VL');",
      "INSERT INTO DANGKY VALUES ('111', 'Le Minh Ly', 'VL', 'CT180', 3);"
    ],
    correctIndex: 3,
    explanation: "A vi phạm miền giá trị `diem = 8 > 4`. B và C vi phạm toàn vẹn thực thể vì bỏ trống thuộc tính khóa chính (`MASV`, `MAMON`). Chỉ có D đầy đủ khóa chính và thỏa `0 <= 3 <= 4`."
  },
  {
    id: "d1_28",
    deck: "de01",
    label: "Câu 28",
    topic: "Chuẩn hóa CSDL",
    question: "Xét quan hệ `SINHVIEN (MaSV, HoSV, TenSV, BangCap, TrinhDo)` có thể hiện như bảng sau. Quan hệ `SINHVIEN` vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
    tables: [
      {
        title: "SINHVIEN",
        headers: ["MaSV", "HoSV", "TenSV", "BangCap", "TrinhDo"],
        rows: [
          ["A01", "Nguyễn", "Văn An", "Anh Văn, Tin học", "A, A"],
          ["A02", "Phan", "Trường Phát", "Tin học", "B"]
        ]
      }
    ],
    options: [
      "BCNF",
      "3NF",
      "1NF",
      "2NF"
    ],
    correctIndex: 2,
    explanation: "Tại dòng `A01`, các thuộc tính `BangCap` và `TrinhDo` chứa nhiều giá trị (thuộc tính đa trị, không nguyên tố), do đó vi phạm dạng chuẩn `1NF`."
  },
  {
    id: "d1_29",
    deck: "de01",
    label: "Câu 29",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL: `THISINH (mats, htts, nsts, phai, tdvh, qqts)`, `THICH (mats, mast)`, `SOTHICH (mast, diengiai)`, `GIAMKHAO (magk, htgk, phai, nsgk, nghenghiep, noict)`, `CHAM (vong, magk, mats, diem)`. Hãy cho biết mã và họ tên của các thí sinh có sở thích về đọc sách và cả âm nhạc. Câu trả lời nào sau đây là đúng?",
    options: [
      "π_{mats, htts}(σ_{diengiai=\"doc sach\"}(THISINH * THICH * SOTHICH)) ∩ π_{mats, htts}(σ_{diengiai=\"am nhac\"}(THISINH * THICH * SOTHICH))",
      "π_{mats, htts}(σ_{diengiai=\"doc sach\" ∧ diengiai=\"am nhac\"}(THISINH * THICH * SOTHICH))",
      "π_{mats, htts}(σ_{diengiai=\"doc sach\" ∧ \"am nhac\"}(THISINH * THICH * SOTHICH))",
      "Tất cả câu trả lời đều đúng"
    ],
    correctIndex: 0,
    explanation: "Mỗi dòng trong `SOTHICH` chỉ lưu một `diengiai`, không thể đồng thời vừa bằng `\"doc sach\"` vừa bằng `\"am nhac\"`. Phải lọc riêng 2 tập thí sinh rồi lấy phép giao `∩`."
  },
  {
    id: "d1_30",
    deck: "de01",
    label: "Câu 30",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `XE_MAY(MaXe, TenXe, MauXe, Gia, MaHãng, TenHãng)` gồm mã xe là khóa chính, tên xe, màu xe, giá, mã hãng sản xuất, tên hãng. Mỗi xe thuộc một hãng sản xuất. Lược đồ quan hệ trên vi phạm dạng chuẩn nào?",
    options: [
      "BCNF",
      "3NF",
      "1NF",
      "2NF"
    ],
    correctIndex: 1,
    explanation: "Khóa chính chỉ gồm 1 thuộc tính `MaXe` nên đã đạt `2NF`. Tuy nhiên tồn tại phụ thuộc bắc cầu `MaXe → MaHãng → TenHãng` nên vi phạm `3NF`."
  },
  {
    id: "d1_31",
    deck: "de01",
    label: "Câu 31",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ `NHANVIEN` (`manv` là khóa chính), `NGOAINGU` (`mann` là khóa chính) và `TDONN` (`manv + mann` là khóa chính; `manv, mann` là khóa ngoại). Câu lệnh nào sau đây không lỗi?",
    tables: [
      {
        title: "NHANVIEN",
        headers: ["manv", "htnv", "namsinh"],
        rows: [
          ["1", "NHAT", "1981"],
          ["2", "NHI", "1982"],
          ["3", "TAM", "1983"],
          ["4", "TU", "1984"]
        ]
      },
      {
        title: "NGOAINGU",
        headers: ["mann", "tennn"],
        rows: [
          ["1", "AV"],
          ["2", "PV"],
          ["3", "NV"],
          ["4", "TV"]
        ]
      },
      {
        title: "TDONN",
        headers: ["manv", "mann", "trinhdo", "nam"],
        rows: [
          ["1", "1", "A", "2015"],
          ["1", "2", "B", "2016"],
          ["2", "1", "A", "2015"],
          ["2", "3", "B", "2016"],
          ["3", "2", "A", "2015"],
          ["3", "3", "B", "2016"]
        ]
      }
    ],
    options: [
      "UPDATE tdonn SET mann=1 WHERE mann=2",
      "UPDATE tdonn SET mann=3 WHERE mann=1",
      "UPDATE tdonn SET mann=4 WHERE mann=3",
      "UPDATE tdonn SET mann=2 WHERE mann=3"
    ],
    correctIndex: 2,
    explanation: "A lỗi trùng khóa chính `(1, 1)`; B lỗi trùng khóa chính `(2, 3)`; D lỗi trùng khóa chính `(3, 2)`. Chỉ có C đổi `(2, 3) → (2, 4)` và `(3, 3) → (3, 4)`: `mann = 4` có trong `NGOAINGU` và không trùng khóa chính."
  },
  {
    id: "d1_32",
    deck: "de01",
    label: "Câu 32",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL: `THISINH (mats, htts, nsts, phai, tdvh, qqts)`, `THICH (mats, mast)`, `SOTHICH (mast, diengiai)`, `GIAMKHAO (magk, htgk, phai, nsgk, nghenghiep, noict)`, `CHAM (vong, magk, mats, diem)`. Hãy cho biết điểm trung bình của thí sinh nam theo mỗi vòng. Câu trả lời nào sau đây là đúng?",
    options: [
      "_{htts, vong} G_{AVG(diem)}(σ_{phai=\"nam\"}(THISINH * CHAM))",
      "_{mats, vong} G_{AVG(diem)}(σ_{phai=\"nam\"}(THISINH * CHAM))",
      "_{mats} G_{AVG(diem)}(σ_{phai=\"nam\"}(THISINH * CHAM))",
      "_{vong} G_{AVG(diem)}(σ_{phai=\"nam\"}(THISINH * CHAM))"
    ],
    correctIndex: 3,
    explanation: "Yêu cầu tính điểm trung bình của thí sinh nam theo **mỗi vòng**, nên chỉ gom nhóm theo thuộc tính `vong`: `_{vong} G_{AVG(diem)}(σ_{phai=\"nam\"}(THISINH * CHAM))`."
  },
  {
    id: "d1_33",
    deck: "de01",
    label: "Câu 33",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = CSZ` và `f = {CS → Z, Z → C}`. Quan hệ `s` thỏa chuẩn cao nhất là:",
    options: [
      "BCNF",
      "2NF",
      "1NF",
      "3NF"
    ],
    correctIndex: 3,
    explanation: "Các khóa của `s` là `CS` và `SZ` nên mọi thuộc tính `C, S, Z` đều là thuộc tính khóa. Với `Z → C`, vế phải `C` là thuộc tính khóa nên đạt `3NF`, nhưng vế trái `Z` không phải siêu khóa nên không đạt `BCNF`. Chuẩn cao nhất là `3NF`."
  },
  {
    id: "d1_34",
    deck: "de01",
    label: "Câu 34",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = {A → C, C → ABD}`. Quan hệ `s` thỏa chuẩn cao nhất là:",
    options: [
      "2NF",
      "BCNF",
      "1NF",
      "3NF"
    ],
    correctIndex: 2,
    explanation: "Các khóa của `s` là `AEGH` và `CEGH`. Trong `C → ABD`, `C` là tập con thực sự của khóa `CEGH`, còn `B, D` là các thuộc tính không khóa nên tồn tại phụ thuộc từng phần, vi phạm `2NF`. Vậy chuẩn cao nhất là `1NF`."
  },
  {
    id: "d1_35",
    deck: "de01",
    label: "Câu 35",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `SINHVIEN(MASV, hoten, namsinh)` chứa các thông tin về sinh viên bao gồm mã số sinh viên, họ tên và năm sinh. Câu lệnh nào sau đây sinh ra lỗi?",
    isCodeOptions: true,
    options: [
      "Tất cả các câu lệnh đều sinh ra lỗi",
      "SELECT MASV, hoten\nFROM SINHVIEN\nGROUP BY MASV HAVING NAMSINH = 1980;",
      "SELECT MASV, hoten\nFROM SINHVIEN\nWHERE HOTEN LIKE %Diem%;",
      "SELECT MASV, count(*)\nFROM SINHVIEN\nWHERE NAMSINH = (Select MAX(NAMSINH) from SINHVIEN);"
    ],
    correctIndex: 0,
    explanation: "Cả 3 câu lệnh SQL đều lỗi: (B) `hoten` và `NAMSINH` không có trong `GROUP BY`; (C) chuỗi mẫu sau `LIKE` thiếu dấu nháy đơn `'%Diem%'`; (D) dùng cột `MASV` cùng hàm gộp `count(*)` mà thiếu mệnh đề `GROUP BY MASV`."
  },
  {
    id: "d1_36",
    deck: "de01",
    label: "Câu 36",
    topic: "Truy vấn SQL",
    question: "Trong các thao tác sau, thao tác nào được áp dụng để thay đổi cấu trúc của một đối tượng (bảng dữ liệu, ràng buộc...)?",
    options: [
      "DELETE",
      "ALTER",
      "INSERT",
      "UPDATE"
    ],
    correctIndex: 1,
    explanation: "`ALTER` là lệnh thuộc nhóm DDL dùng để sửa đổi cấu trúc bảng hoặc ràng buộc. `INSERT`, `UPDATE`, `DELETE` thuộc nhóm DML dùng để thao tác trên dữ liệu."
  },
  {
    id: "d1_37",
    deck: "de01",
    label: "Câu 37",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu gồm các quan hệ:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nCho biết tổng trị giá các mặt hàng đã bán trong năm 2022.",
    options: [
      "_{MaHang} π_{SUM(Soluong*Giaban)}(σ_{Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022'}(CHITIET_HD) * HOA_DON)",
      "_{MaHang} G_{SUM(Soluong*Giaban)}(σ_{Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022'}(CHITIET_HD) * HOA_DON)",
      "_{MaHang} G_{SUM(Soluong*Giaban)}(CHITIET_HD * σ_{Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022'}(HOA_DON))",
      "_{MaHang} π_{SUM(Soluong*Giaban)}(CHITIET_HD * σ_{Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022'}(HOA_DON))"
    ],
    correctIndex: 2,
    explanation: "Thuộc tính `Ngaylap` thuộc bảng `HOA_DON` (không phải `CHITIET_HD`), và phép gom nhóm tính tổng dùng ký hiệu `G` (không phải `π`). Do đó chỉ có phương án C đúng."
  },
  {
    id: "d1_38",
    deck: "de01",
    label: "Câu 38",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các lệnh tạo bảng như sau. Giả sử bảng `Phongban` và `Duan` đã có dữ liệu với `MaP = '001'` và `MaDA = 'D001'`, bảng `Lamviec` chưa có dòng dữ liệu nào. Dòng lệnh nào sau đây có thể thực hiện được?",
    code: "CREATE TABLE phongban (\n  MaP char(3) PRIMARY KEY,\n  tenphong varchar(15) NOT NULL\n);\nCREATE TABLE duan (\n  MaDA char(3) PRIMARY KEY,\n  tenduan varchar(15) NOT NULL\n);\nCREATE TABLE lamviec (\n  MaDA char(3) REFERENCES Duan(MaDA) ON DELETE SET NULL,\n  MaP char(3) REFERENCES Phongban(MaP) ON DELETE SET NULL,\n  Sogio smallint NOT NULL CHECK (sogio >= 15),\n  PRIMARY KEY (MaDA, MaP)\n);",
    options: [
      "INSERT INTO Lamviec VALUES ('D002', '001', 100);",
      "INSERT INTO Lamviec VALUES ('D001', '002', 10);",
      "INSERT INTO Lamviec(MaDA, Sogio) VALUES ('D001', 155);",
      "INSERT INTO Lamviec VALUES ('D001', '001', 155);"
    ],
    correctIndex: 3,
    explanation: "A lỗi khóa ngoại `D002`; B lỗi khóa ngoại `002` và `sogio = 10 < 15`; C lỗi thiếu khóa chính `MaP` (bị `NULL`). D thỏa tất cả ràng buộc khóa chính, khóa ngoại và `CHECK (155 >= 15)`."
  },
  {
    id: "d1_39",
    deck: "de01",
    label: "Câu 39",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu gồm `KHACH_HANG`, `MAT_HANG`, `HOA_DON`, `CHITIET_HD`. Biểu thức đại số quan hệ sau dùng để làm gì?",
    code: "π_{MaHang, TenKH, DiaChi}(KHACH_HANG * HOA_DON * CHITIET_HD) ÷\nπ_{MaHang}(σ_{TenKH='Phùng Phung Phí'}(KHACH_HANG) * HOA_DON * CHITIET_HD)",
    options: [
      "Tìm các khách hàng có mua giống hệt như các mặt hàng mà khách hàng \"Phùng Phung Phí\" đã mua",
      "Tìm các khách hàng có mua ít nhất là các mặt hàng mà khách hàng \"Phùng Phung Phí\" đã mua",
      "Tìm các khách hàng chưa mua các mặt hàng mà khách hàng \"Phùng Phung Phí\" đã mua",
      "Tìm các khách hàng không mua ít nhất là một mặt hàng mà khách hàng \"Phùng Phung Phí\" đã mua"
    ],
    correctIndex: 1,
    explanation: "Phép chia đại số quan hệ `R ÷ S` trả về các khách hàng có liên kết với **tất cả** (tức mua ít nhất là tất cả) các mặt hàng mà khách hàng \"Phùng Phung Phí\" đã mua."
  },
  {
    id: "d1_40",
    deck: "de01",
    label: "Câu 40",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `R(A, B, C, D, E)` với các phụ thuộc hàm: `A → D`, `C → AB`, `DB → E`, `A → C`. Phụ thuộc hàm nào sau đây vi phạm dạng chuẩn `BCNF`?",
    options: [
      "A → C",
      "A → D",
      "C → AB",
      "DB → E"
    ],
    correctIndex: 3,
    explanation: "Ta có `(A)+ = ABCDE` và `(C)+ = ABCDE` nên `A` và `C` đều là khóa. Còn `(DB)+ = DBE ≠ ABCDE` nên `DB` không phải siêu khóa. Vậy `DB → E` vi phạm `BCNF`."
  },
  {
    id: "d1_41",
    deck: "de01",
    label: "Câu 41",
    topic: "Truy vấn SQL",
    question: "Cho CSDL gồm các lược đồ:\n- `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)`\n- `PHONG(MAPHONG, TENPHONG, TRUONGPHONG)`\n- `NGOAINGU(MANN, TENNN)`\n- `TDONN(MANV, MANN, TRINHDO)`\nHãy cho biết mã và tên ngoại ngữ không có nhân viên nào biết. Câu nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "SELECT *\nFROM NGOAINGU\nWHERE mann <> (SELECT mann FROM tdonn)",
      "SELECT *\nFROM NGOAINGU\nWHERE mann NOT IN (SELECT mann FROM tdonn)",
      "SELECT *\nFROM NGOAINGU\nWHERE mann NOT IN (SELECT mann FROM ngoaingu)",
      "SELECT mann, tennn\nFROM NGOAINGU\nWHERE mann IN (SELECT mann FROM tdonn)"
    ],
    correctIndex: 1,
    explanation: "Để tìm ngoại ngữ chưa có nhân viên nào biết, cần chọn các `mann` thuộc `NGOAINGU` nhưng `NOT IN (SELECT mann FROM tdonn)`. Phương án A lỗi vì dùng `<>` với truy vấn con nhiều dòng."
  },
  {
    id: "d1_42",
    deck: "de01",
    label: "Câu 42",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ:\n- `PHONGBAN (MAPH, TENPH, MA_TRUONGPB, NGNC)`\n- `NHANVIEN (MANV, HOTEN, NTNS, PHAI, MA_NQL, MAPH, LUONG)`\nMỗi trưởng phòng phải là một nhân viên trong công ty. Ràng buộc nào được sử dụng ở đây?",
    options: [
      "Ràng buộc toàn vẹn tham chiếu",
      "Ràng buộc về khóa",
      "Ràng buộc toàn vẹn liên thuộc tính",
      "Ràng buộc miền giá trị"
    ],
    correctIndex: 0,
    explanation: "Giá trị `MA_TRUONGPB` trong bảng `PHONGBAN` phải tồn tại trong cột khóa chính `MANV` của bảng `NHANVIEN` — đây là ràng buộc toàn vẹn tham chiếu (khóa ngoại)."
  },
  {
    id: "d1_43",
    deck: "de01",
    label: "Câu 43",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách `THELOAI`, `DOCGIA`, `SACH`, `MUON`. Biểu thức đại số sau đây trả lời cho câu hỏi nào?",
    code: "ρ_{K(MaTL, sosach)}(_{MaTL} G_{COUNT(MaSach)}(SACH * MUON))\na ← MAX_{sosach}(K)\nπ_{TenTL}(THELOAI * σ_{sosach=a}(K))",
    options: [
      "Tìm tất cả những quyển sách thuộc tất cả các thể loại",
      "Tìm tên thể loại có nhiều sách nhất",
      "Tìm tên thể loại mà sách của thể loại đó được mượn nhiều nhất",
      "Tìm tên thể loại của quyển sách mà quyển sách đó được nhiều độc giả mượn nhất"
    ],
    correctIndex: 2,
    explanation: "Biểu thức nối `SACH * MUON`, đếm số lượt mượn sách theo từng `MaTL`, tìm giá trị lớn nhất `a`, rồi nối với `THELOAI` để lấy `TenTL` — tức tìm tên thể loại mà sách của thể loại đó được mượn nhiều nhất."
  },
  {
    id: "d1_44",
    deck: "de01",
    label: "Câu 44",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = {AD → CD, B → H, CG → H, CG → I, AB → I}`. Tìm tập phụ thuộc hàm rút gọn tự nhiên của `F`?",
    options: [
      "Không tìm được phụ thuộc hàm rút gọn tự nhiên của F",
      "F(TN) = {AD → CD, B → H, CG → HI, AB → I}",
      "F(TN) = {AD → C, CG → HI, AB → I}",
      "F(TN) = {AD → C, B → H, CG → HI, AB → I}"
    ],
    correctIndex: 3,
    explanation: "Trong `AD → CD`, bỏ `D` hiển nhiên ở vế phải được `AD → C`. Gom `CG → H` và `CG → I` có cùng vế trái thành `CG → HI`. Không có PTH nào thừa hay thuộc tính thừa ở vế trái nên kết quả là `{AD → C, B → H, CG → HI, AB → I}`."
  },
  {
    id: "d1_45",
    deck: "de01",
    label: "Câu 45",
    topic: "Đại số quan hệ",
    question: "Cho quan hệ `NHANVIEN (MaNV, HoTen, Phai, Luong, NTNS, Ma_NQL, MaPH)` và `PHANCONG (MaNV, MaDA, ThoiGian)`. Biểu thức đại số quan hệ `π_{MaNV}(NHANVIEN) - π_{MaNV}(PHANCONG)` dùng để làm gì?",
    options: [
      "Cho biết mã nhân viên được tham gia từ 2 dự án trở đi",
      "Cho biết nhân viên được phân công công việc",
      "Cho biết mã nhân viên không được phân công công việc",
      "Cho biết mã nhân viên được tham gia ở tất cả các dự án"
    ],
    correctIndex: 2,
    explanation: "Lấy tập tất cả mã nhân viên trong `NHANVIEN` trừ đi tập mã nhân viên đã có trong bảng `PHANCONG` sẽ ra mã các nhân viên không được phân công công việc."
  },
  {
    id: "d1_46",
    deck: "de01",
    label: "Câu 46",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `SINHVIEN(MASV, hoten, namsinh, khoahoc)` và `DANGKY(MASV, Mamon, Hocky, Nienkhoa, diem)`. Hãy cho biết ý nghĩa câu lệnh SQL sau đây:",
    code: "SELECT MASV\nFROM SINHVIEN\nWHERE Khoahoc = '47' AND MASV NOT IN (\n  SELECT MASV FROM DANGKY WHERE hocky = 1 AND nienkhoa = '2022-2023'\n);",
    options: [
      "Tìm mã số các sinh viên chưa đăng ký môn học ở học kỳ 1 năm học 2022-2023",
      "Tìm mã số các sinh viên khóa học 47 chưa đăng ký môn học ở học kỳ 1 năm học 2022-2023",
      "Tìm mã số các sinh viên khóa học 47 chưa đăng ký môn học",
      "Tìm mã số các sinh viên khóa học 47 đã đăng ký môn học ở học kỳ 1 năm học 2022-2023"
    ],
    correctIndex: 1,
    explanation: "Điều kiện `Khoahoc = '47'` lọc sinh viên khóa 47; `MASV NOT IN (...)` loại đi các sinh viên đã đăng ký ở học kỳ 1 năm học `2022-2023`."
  },
  {
    id: "d1_47",
    deck: "de01",
    label: "Câu 47",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ `NHANVIEN` (`manv` là khóa chính), `NGOAINGU` (`mann` là khóa chính) và `TDONN` (`manv + mann` là khóa chính; `manv, mann` là khóa ngoại) với dữ liệu hiện tại trong `TDONN` gồm các cặp `(manv, mann)`: `(1,1), (1,2), (2,1), (2,3), (3,2), (3,3)`. Câu lệnh nào sau đây không vi phạm khóa chính/khóa ngoại?",
    options: [
      "INSERT INTO tdonn VALUES (1, 1, 2015, 'C')",
      "INSERT INTO tdonn VALUES (1, 2, 2015, 'C')",
      "INSERT INTO tdonn VALUES (1, 3, 2015, 'C')",
      "INSERT INTO tdonn VALUES (3, 3, 2015, 'C')"
    ],
    correctIndex: 2,
    explanation: "Các cặp khóa chính `(1, 1)`, `(1, 2)`, `(3, 3)` đều đã tồn tại trong `TDONN` nên gây lỗi trùng khóa chính. Chỉ có `(1, 3)` chưa tồn tại và cả `manv = 1`, `mann = 3` đều hợp lệ."
  },
  {
    id: "d1_48",
    deck: "de01",
    label: "Câu 48",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL thư viện `SÁCH`, `NGUOI_MUON`, `MUON_SACH` đã thiết lập ràng buộc khóa chính, khóa ngoại. Hiện có 100 quyển sách (`S1..S100`) và 40 người mượn (`N1..N40`). Nếu có một người mượn vãng lai (thứ 41) đến mượn sách, bạn sẽ làm gì?",
    options: [
      "Nhập vào quan hệ MUON_SACH với MãNM là N41 và yêu cầu họ làm thẻ thư viện sau",
      "Nhập vào quan hệ MUON_SACH và để trống MãNM",
      "Tất cả đều đúng",
      "Bổ sung vào danh mục người mượn trước khi cho mượn sách"
    ],
    correctIndex: 3,
    explanation: "Do ràng buộc khóa ngoại `MUON_SACH(MãNM)` tham chiếu `NGUOI_MUON(MãNM)` và `MãNM` thuộc khóa chính (không được `NULL`), bắt buộc phải thêm người mượn mới vào `NGUOI_MUON` trước khi ghi nhận vào `MUON_SACH`."
  },
  {
    id: "d1_49",
    deck: "de01",
    label: "Câu 49",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `SINHVIEN` như bảng sau. Quan hệ đã cho thoả dạng chuẩn cao nhất nào?",
    tables: [
      {
        title: "SINHVIEN",
        headers: ["Masv", "Họ tên", "Địa chỉ", "Số điện thoại"],
        rows: [
          ["1940636", "Trần Văn An", "Cần Thơ", "0943256565"],
          ["1940639", "Huỳnh Anh Thi", "Cà Mau", "0901236565"],
          ["1940639", "Huỳnh Anh Thi", "Cà Mau", "0987099878"],
          ["1940678", "Nguyễn Ánh Minh", "Vĩnh Long", "0918632142"]
        ]
      }
    ],
    options: [
      "2NF",
      "BCNF",
      "3NF",
      "1NF"
    ],
    correctIndex: 3,
    explanation: "Mọi ô đều chứa giá trị đơn (nguyên tố) nên đạt `1NF`. Vì sinh viên `1940639` có 2 số điện thoại nên khóa chính là `(Masv, Số điện thoại)`. Khi đó `Masv → Họ tên, Địa chỉ` là phụ thuộc từng phần, vi phạm `2NF`. Vậy chuẩn cao nhất là `1NF`."
  },
  {
    id: "d1_50",
    deck: "de01",
    label: "Câu 50",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = XYZWPR` và `f = {X → Z, XY → WP, XZ → R, XY → ZWQ}`. Câu nào sau đây là đúng?",
    options: [
      "X là thuộc tính thừa ở vế trái của XY → WP",
      "Z là thuộc tính thừa ở vế trái của XZ → R",
      "Y là thuộc tính thừa ở vế trái của XY → ZWQ",
      "X là thuộc tính thừa ở vế trái của X → Z"
    ],
    correctIndex: 1,
    explanation: "Vì đã có `X → Z`, nên từ `X` suy ra được `XZ`, rồi theo `XZ → R` suy ra `R`. Do đó `Z` là thuộc tính thừa ở vế trái của `XZ → R`."
  },
  {
    id: "d1_51",
    deck: "de01",
    label: "Câu 51",
    topic: "Truy vấn SQL",
    question: "Cho CSDL `NHANVIEN(MANV, HOTEN, ...)`, `PHONG`, `NGOAINGU`, `TDONN(MANV, MANN, TRINHDO)`. Hãy cho biết mã và họ tên nhân viên có đúng 3 ngoại ngữ. Câu nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "SELECT a.manv, a.hoten\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nGROUP BY a.MANV, a.hoten\nHAVING COUNT(b.mann) = 3",
      "SELECT a.manv, a.hoten, COUNT(b.mann) = 3\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nGROUP BY a.MANV, a.hoten",
      "SELECT a.manv, a.hoten, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nGROUP BY a.MANV, a.hoten\nHAVING COUNT(b.mann) = 3",
      "SELECT a.manv, a.hoten\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nGROUP BY a.MANV\nHAVING COUNT(b.mann) = 3"
    ],
    correctIndex: 0,
    explanation: "Đề chỉ yêu cầu hiển thị mã và họ tên (`a.manv, a.hoten`), lọc nhóm bằng `HAVING COUNT(b.mann) = 3` và phải liệt kê đủ cả `a.MANV, a.hoten` trong `GROUP BY`. Do đó A đúng."
  },
  {
    id: "d1_52",
    deck: "de01",
    label: "Câu 52",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `CHITIET_HOADON(SoHD, MaHang, Soluong, Dongia)`\n- `HOADON(SoHD, NgayLap, TyLeThueVAT, TienThueVAT, TongTriGia, MaKhachHang)`\nTrong lược đồ quan hệ `HOADON`, `TienThueVAT = TyLeThueVAT * TongTriGia`. Ràng buộc trên được gọi là ràng buộc gì?",
    options: [
      "Ràng buộc liên thuộc tính",
      "Ràng buộc liên bộ",
      "Ràng buộc liên thuộc tính, liên quan hệ",
      "Ràng buộc liên quan hệ"
    ],
    correctIndex: 0,
    explanation: "Công thức chỉ liên quan đến 3 thuộc tính (`TienThueVAT`, `TyLeThueVAT`, `TongTriGia`) trên cùng một bộ của cùng một quan hệ `HOADON`, nên là ràng buộc liên thuộc tính."
  },
  {
    id: "d1_53",
    deck: "de01",
    label: "Câu 53",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(A, B, C, D, E)` và các phụ thuộc hàm: `AB → C`, `C → D`, `BD → E`. Tập thuộc tính nào sau đây KHÔNG xác định `E`?",
    options: [
      "BE",
      "ABC",
      "BCD",
      "AC"
    ],
    correctIndex: 3,
    explanation: "Tính bao đóng: `(BE)+ = BE` (chứa `E`); `(ABC)+ = ABCDE` (chứa `E`); `(BCD)+ = BCDE` (chứa `E`); còn `(AC)+ = ACD` không chứa `E`."
  },
  {
    id: "d1_54",
    deck: "de01",
    label: "Câu 54",
    topic: "Đại số quan hệ",
    question: "Cho dữ liệu của hai quan hệ `R = PHANCONG(MANV, MADA)` và `S = DEAN(MADA)`. Thực hiện biểu thức đại số quan hệ nào sau đây để trả lời câu hỏi: \"Cho biết nhân viên làm việc cho tất cả các đề án (được phân công tham gia tất cả các đề án)\"?",
    options: [
      "Q = PHANCONG - DEAN",
      "Q = PHANCONG * DEAN",
      "Q = PHANCONG / DEAN",
      "Q = PHANCONG ∩ DEAN"
    ],
    correctIndex: 2,
    explanation: "Để tìm các thực thể có quan hệ với **tất cả** các bộ của một quan hệ khác trong đại số quan hệ, ta dùng phép chia (`/`): `Q = PHANCONG / DEAN`."
  },
  {
    id: "d1_55",
    deck: "de01",
    label: "Câu 55",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách: `THELOAI(MaTL, TenTL)`, `TACGIA(MaTG, TenTG, DiachiTG)`, `SACH(MaSach, TenSach, NamXB, MaTL)`, `VIET(MaTG, MaSach)`. Biểu thức đại số sau đây dùng để trả lời câu hỏi nào?",
    code: "_{MaTG, TenTG} G_{count(MaSach)}(VIET * TACGIA)",
    options: [
      "Tìm tác giả viết nhiều sách nhất",
      "Đếm số sách được viết theo từng tác giả",
      "Đếm tác giả theo từng quyển sách được viết",
      "Tìm thông tin tác giả có viết sách"
    ],
    correctIndex: 1,
    explanation: "Biểu thức nối `VIET * TACGIA`, gom nhóm theo `(MaTG, TenTG)` và tính `count(MaSach)`, tương ứng với yêu cầu đếm số sách được viết theo từng tác giả."
  },
  {
    id: "d1_56",
    deck: "de01",
    label: "Câu 56",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = {C → AB, D → E, B → G}`. Khóa của `s` là:",
    options: [
      "CDH",
      "CDE",
      "CDB",
      "CBG"
    ],
    correctIndex: 0,
    explanation: "Các thuộc tính không xuất hiện ở vế phải là `C, D, H`. Tính `(CDH)+ = {C, D, H} → {A, B} → E → G = ABCDEGH = Ω`. Vậy `CDH` là khóa duy nhất."
  },
  {
    id: "d1_57",
    deck: "de01",
    label: "Câu 57",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL thư viện `SÁCH`, `NGUOI_MUON`, `MUON_SACH` đã thiết lập ràng buộc khóa chính, khóa ngoại (ràng buộc khóa ngoại dạng mặc định). Hiện có 100 quyển sách (`S1..S100`) và 40 người mượn (`N1..N40`). Quyển sách mã `'S50'` trước đây có người mượn trả, nay bị xóa khỏi danh mục Sách. Hai quyển `'S55'` và `'S100'` không được mượn lần nào nên cũng bị xóa. Sau khi thực hiện xóa 3 quyển `'S50'`, `'S55'`, `'S100'`, lược đồ quan hệ `SÁCH` còn lại bao nhiêu dòng?",
    options: [
      "98",
      "100",
      "99",
      "97"
    ],
    correctIndex: 0,
    explanation: "Với ràng buộc khóa ngoại mặc định (`RESTRICT` / `NO ACTION`), không thể xóa `'S50'` vì mã này đang được tham chiếu trong bảng `MUON_SACH`. Chỉ xóa được `'S55'` và `'S100'`, nên còn lại `100 - 2 = 98` dòng."
  },
  {
    id: "d1_58",
    deck: "de01",
    label: "Câu 58",
    topic: "Chuẩn hóa CSDL",
    question: "Lược đồ quan hệ `s = (Ω, f)` nào sau đây thỏa dạng chuẩn `BCNF`?",
    options: [
      "Ω = ABCDGH, f = {AB → C, AB → D, AB → GH, D → B}",
      "Ω = ABCDGH, f = {AB → C, AB → D, AB → GH, G → A}",
      "Ω = ABCDGH, f = {AB → C, AB → D, AB → GH}",
      "Ω = ABCDGH, f = {AB → C, AB → D, AB → GH, H → B}"
    ],
    correctIndex: 2,
    explanation: "Ở phương án C, `AB` là khóa duy nhất và mọi phụ thuộc hàm đều có vế trái là `AB` (siêu khóa) nên thỏa `BCNF`. Các phương án A, B, D lần lượt vi phạm `BCNF` do `D → B`, `G → A`, `H → B` có vế trái không phải siêu khóa."
  },
  {
    id: "d1_59",
    deck: "de01",
    label: "Câu 59",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ CSDL:\n- `LOAITAISAN (MaLoai, TenLoai)`\n- `TAISAN (MaTS, TenTS, GiaTri, MaLoai)`\n- `CHUSOHUU (SoCCCD, HoTen, GioiTinh, DiaChi)`\n- `SOHUU (SoCCCD, MaTS, NamSoHuu)`\nGiả sử bảng `LOAITAISAN` đã được tạo với khóa chính là `MaLoai char(5)`. Để thêm ràng buộc khóa ngoại khi tạo bảng `TAISAN`, tham chiếu tới `MaLoai` trong bảng `LOAITAISAN`, ta thêm như sau:",
    options: [
      "MaLoai char(3) references LOAITAISAN",
      "MaLoai char(5) references LOAITAISAN",
      "MaLoai char(5) references LOAITAISAN(MaLoai)",
      "MaLoai char(3) references LOAITAISAN(MaLoai)"
    ],
    correctIndex: 2,
    explanation: "Khóa ngoại phải cùng kiểu dữ liệu và độ dài `char(5)` với khóa chính được tham chiếu, và cú pháp SQL chuẩn chỉ rõ bảng cùng cột tham chiếu: `MaLoai char(5) references LOAITAISAN(MaLoai)`."
  },
  {
    id: "d1_60",
    deck: "de01",
    label: "Câu 60",
    topic: "Truy vấn SQL",
    question: "Cho CSDL `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)`, `PHONG`, `NGOAINGU`, `TDONN(MANV, MANN, TRINHDO)`. Hãy cho biết mã, họ tên và số bằng cấp ngoại ngữ của nhân viên có phụ cấp lớn nhất. Câu nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\n  AND PHUCAP = (SELECT max(PHUCAP) FROM NHANVIEN)\nORDER BY a.manv, a.hoten",
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\n  AND PHUCAP = (SELECT max(PHUCAP) FROM NHANVIEN)\nGROUP BY a.manv, a.hoten",
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\n  AND PHUCAP = (SELECT max(PHUCAP) FROM NHANVIEN)\nGROUP BY a.manv",
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\n  AND PHUCAP = (SELECT max PHUCAP FROM NHANVIEN)\nGROUP BY a.manv, a.hoten"
    ],
    correctIndex: 1,
    explanation: "A thiếu `GROUP BY` (dùng nhầm `ORDER BY`); C thiếu `a.hoten` trong `GROUP BY`; D sai cú pháp hàm `max PHUCAP` (thiếu ngoặc đơn). Chỉ có B đúng hoàn toàn."
  },
  {
    id: "d1_61",
    deck: "de01",
    label: "Câu 61",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = {AB → C, B → D, CD → E, CE → GH, G → A}`. Phụ thuộc hàm `AB → E` có thể được suy diễn từ `F` không?",
    options: [
      "Có",
      "Không"
    ],
    correctIndex: 0,
    explanation: "Tính `(AB)+`: từ `AB → C` có `C`; từ `B → D` có `D`; từ `CD → E` có `E`. Vì `E ∈ (AB)+` nên `AB → E` suy diễn được từ `F`."
  },
  {
    id: "d1_62",
    deck: "de01",
    label: "Câu 62",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `R(A, B, C, D, E)` với các phụ thuộc hàm: `A → D`, `C → AB`, `DB → E`. Quan hệ đã cho KHÔNG thoả dạng chuẩn nào?",
    options: [
      "3NF",
      "1NF",
      "2NF"
    ],
    correctIndex: 0,
    explanation: "`C` là khóa duy nhất (vì `(C)+ = ABCDE` và `C` không ở vế phải). Do khóa chỉ có 1 thuộc tính nên `R` đương nhiên đạt `2NF`. Tuy nhiên `A → D` và `DB → E` có vế trái không phải siêu khóa và vế phải không phải thuộc tính khóa, nên vi phạm `3NF`."
  },
  {
    id: "d1_63",
    deck: "de01",
    label: "Câu 63",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)`. Trong đó, `Ω = ABCD` và `f = {A → B, C → D}`. Phụ thuộc hàm chiếu trên tập `Φ = {CD}` bao gồm:",
    options: [
      "C → D, D → C",
      "CD → DC",
      "C → D",
      "D → C"
    ],
    correctIndex: 2,
    explanation: "Chiếu `f` lên `Φ = {CD}`: `(C)+ ∩ CD = CD` cho `C → D`; `(D)+ ∩ CD = D` (hiển nhiên). Vậy chỉ có phụ thuộc hàm không hiển nhiên `C → D`."
  },
  {
    id: "d1_64",
    deck: "de01",
    label: "Câu 64",
    topic: "Truy vấn SQL",
    question: "Cho các bảng `MONHOC(Ma_Mon, Ten_Mon, Ly_Thuyet, Thuc_Hanh)`, `SINHVIEN(Ma_Sv, HoTen, Gioi_Tinh, Dia_Chi)` và `DIEMTHI(Ma_Sv, Ma_Mon, Lan_Thi, Diem)`. Viết câu lệnh SQL để trả lời câu hỏi: \"Hiển thị tất cả các sinh viên có điểm thi trên 4 và số lần thi là 1\" với định dạng kết quả `(Ma_Sv, HoTen, Ma_Mon, Ten_Mon, Diem)`?",
    isCodeOptions: true,
    options: [
      "Không câu nào đúng",
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM SINHVIEN a, MONHOC b, DIEMTHI c\nWHERE a.Ma_Sv = c.Ma_Sv AND b.Ma_Mon = c.Ma_Mon\n  AND Diem > 4 AND Lan_Thi = 1",
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM DIEMTHI\nWHERE Diem > 4 AND Lan_Thi = 1",
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM SINHVIEN a, MONHOC b, DIEMTHI c\nWHERE Diem > 4 AND Lan_Thi = 1"
    ],
    correctIndex: 1,
    explanation: "Cần lấy dữ liệu từ cả 3 bảng `SINHVIEN`, `MONHOC`, `DIEMTHI` (loại C) và phải có đầy đủ 2 điều kiện kết nối `a.Ma_Sv = c.Ma_Sv` và `b.Ma_Mon = c.Ma_Mon` (loại D). Vậy B đúng."
  },
  {
    id: "d1_65",
    deck: "de01",
    label: "Câu 65",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ CSDL: `LOAITAISAN (MaLoai, TenLoai)`, `TAISAN (MaTS, TenTS, GiaTri, MaLoai)`, `CHUSOHUU (SoCCCD, HoTen, GioiTinh, DiaChi)`, `SOHUU (SoCCCD, MaTS, NamSoHuu)`. Để tìm thông tin về chủ sở hữu những bất động sản có địa chỉ ở Cần Thơ trong năm 2023, câu lệnh SQL được viết như sau:",
    isCodeOptions: true,
    options: [
      "SELECT d.*\nFROM LOAITAISAN a, TAISAN b, CHUSOHUU d\nWHERE a.MaLoai = b.MaLoai AND b.SoCCCD = d.SoCCCD\n  AND DiaChi = \"CanTho\" AND TenLoai = \"Bat Dong San\" AND NamSoHuu = 2023",
      "SELECT d.*\nFROM LOAITAISAN a, TAISAN b, SOHUU c, CHUSOHUU d\nWHERE a.MaLoai = b.MaLoai AND b.MaTS = c.MaTS AND b.SoCCCD = d.SoCCCD\n  AND DiaChi = \"CanTho\" AND TenLoai = \"Bat Dong San\" AND NamSoHuu = 2023",
      "SELECT d.*\nFROM LOAITAISAN a, TAISAN b, SOHUU c, CHUSOHUU d\nWHERE a.MaLoai = b.MaLoai AND b.MaTS = c.MaTS\n  AND DiaChi = \"CanTho\" AND TenLoai = \"Bat Dong San\"",
      "SELECT d.*\nFROM LOAITAISAN a, TAISAN b, SOHUU c, CHUSOHUU d\nWHERE a.MaLoai = b.MaLoai AND b.MaTS = c.MaTS AND b.SoCCCD = d.SoCCCD\n  AND TenLoai = \"Bat Dong San\" AND NamSoHuu = 2023"
    ],
    correctIndex: 1,
    explanation: "Phương án B nối đủ cả 4 bảng và có đủ 3 điều kiện lọc `DiaChi = \"CanTho\"`, `TenLoai = \"Bat Dong San\"`, `NamSoHuu = 2023`. (A thiếu bảng `SOHUU`, C thiếu điều kiện nối `SoCCCD` và `NamSoHuu`, D thiếu `DiaChi`. Lưu ý đề gốc gõ nhầm bí danh `b.SoCCCD` thay vì `c.SoCCCD` ở cả A, B, D)."
  },
  {
    id: "d1_66",
    deck: "de01",
    label: "Câu 66",
    topic: "Đại số quan hệ",
    question: "Cho dữ liệu của hai quan hệ `R = PHANCONG` và `S = DEAN` như bảng bên dưới. Kết quả `Q = PHANCONG / DEAN` là?",
    tables: [
      {
        title: "PHANCONG",
        headers: ["MANV", "MADA"],
        rows: [
          ["001", "TH001"],
          ["001", "TH002"],
          ["002", "TH001"],
          ["002", "TH001"],
          ["002", "DT001"],
          ["003", "TH001"]
        ]
      },
      {
        title: "DEAN",
        headers: ["MADA"],
        rows: [
          ["TH001"],
          ["TH002"],
          ["DT001"]
        ]
      }
    ],
    options: [
      "MANV = {002}",
      "MANV = {001, 002}",
      "MANV = ∅ (rỗng)",
      "MANV = {001, 002, 003}"
    ],
    correctIndex: 2,
    explanation: "Xét chính xác theo dữ liệu bảng trong đề: `001` thiếu `DT001`, `002` thiếu `TH002` (bảng in trùng 2 dòng `TH001`), `003` thiếu `TH002` và `DT001`, nên kết quả toán học là rỗng `∅`. (Lưu ý: nếu dòng 4 là lỗi in nhầm từ `TH002` thành `TH001` như slide gốc thì kết quả dự kiến của đề là `{002}`)."
  },
  {
    id: "d1_67",
    deck: "de01",
    label: "Câu 67",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = XYZWPR` và `f = {X → Z, XY → WP, XZ → R, XY → ZWQ}`. `Z` có phải là thuộc tính thừa ở vế trái của `XZ → R` không?",
    options: [
      "Phải",
      "Không"
    ],
    correctIndex: 0,
    explanation: "Vì `X → Z ∈ f`, nên `(X)+` đã chứa `Z`, từ đó theo `XZ → R` suy ra `R ∈ (X)+`. Vậy `Z` là thuộc tính thừa ở vế trái của `XZ → R`."
  },
  {
    id: "d1_68",
    deck: "de01",
    label: "Câu 68",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(A, B, C)`. Tìm tập phụ thuộc hàm tối thiểu của tập phụ thuộc hàm `F = {A → BC, B → AC, C → AB}`.",
    options: [
      "Tất cả sai",
      "F = {A → B, B → CA}",
      "F = {A → BC, B → C}",
      "F = {A → B, B → C, C → A}"
    ],
    correctIndex: 3,
    explanation: "Với `{A → B, B → C, C → A}`, ta có `(A)+ = (B)+ = (C)+ = ABC` (tương đương với `F`), vế phải đều là 1 thuộc tính và không có PTH hay thuộc tính nào thừa."
  },
  {
    id: "d1_69",
    deck: "de01",
    label: "Câu 69",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `SINHVIEN (MaSV, HoSV, TenSV, Phai, NgaySinh, NoiSinh, MaKhoa)`. Quan hệ `SINHVIEN` KHÔNG có phụ thuộc hàm nào sau đây?",
    options: [
      "MaSV → HoSV, TenSV, Phai, NgaySinh, NoiSinh, MaKhoa",
      "MaSV → HoSV",
      "HoSV → NgaySinh",
      "MaSV → MaKhoa"
    ],
    correctIndex: 2,
    explanation: "Nhiều sinh viên có thể có cùng họ (`HoSV`, ví dụ \"Nguyễn\") nhưng có ngày sinh (`NgaySinh`) hoàn toàn khác nhau, nên `HoSV → NgaySinh` không tồn tại."
  },
  {
    id: "d1_70",
    deck: "de01",
    label: "Câu 70",
    topic: "Đại số quan hệ",
    question: "Nếu một bảng chứa 50 dòng và người dùng muốn sử dụng chỉ một số các dòng đáp ứng một tiêu chí cụ thể, bạn sẽ dùng phép toán nào sau đây?",
    options: [
      "Chọn",
      "Chiếu",
      "Kết nối",
      "Giao"
    ],
    correctIndex: 0,
    explanation: "Phép Chọn (`σ`) dùng để lọc các dòng (bộ) thỏa mãn một điều kiện/tiêu chí cụ thể. Phép Chiếu (`π`) dùng để lọc theo cột (thuộc tính)."
  },
  {
    id: "d1_71",
    deck: "de01",
    label: "Câu 71",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `TOUR(MA_TOUR, TEN_TOUR, NGAY_DI, SO_NGAY, GIA_TOUR, MÃ_DV, TÊN_DV, GIÁ_DV)`: Mỗi tour du lịch có mã, tên, ngày đi, số ngày, giá tour, mã dịch vụ, tên dịch vụ và giá dịch vụ. Quan hệ trên vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
    options: [
      "3NF",
      "2NF",
      "1NF",
      "BCNF"
    ],
    correctIndex: 1,
    explanation: "Một tour du lịch có thể gồm nhiều dịch vụ nên khóa chính của quan hệ là `(MA_TOUR, MÃ_DV)`. Khi đó `MA_TOUR → TEN_TOUR, NGAY_DI, SO_NGAY, GIA_TOUR` và `MÃ_DV → TÊN_DV, GIÁ_DV` là các phụ thuộc từng phần, vi phạm `2NF`."
  },
  {
    id: "d1_72",
    deck: "de01",
    label: "Câu 72",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `s = (Ω, f)`. Trong đó, `Ω = ABCDEG` và `f = {C → AB, D → E, B → G}`. Quan hệ `s` thỏa chuẩn cao nhất là:",
    options: [
      "1NF",
      "2NF",
      "BCNF",
      "3NF"
    ],
    correctIndex: 0,
    explanation: "Khóa duy nhất của `s` là `CD` (vì `C, D` không ở vế phải và `(CD)+ = ABCDEG`). Các phụ thuộc `C → AB` và `D → E` có vế trái là tập con thực sự của khóa `CD`, vế phải là thuộc tính không khóa nên vi phạm `2NF`. Chuẩn cao nhất là `1NF`."
  },
  {
    id: "d1_73",
    deck: "de01",
    label: "Câu 73",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEG` và `f = {AB → C, D → EG, D → A, BE → C, BC → D, CG → BD, ACD → B, CE → AG}`. Bao đóng của `BD` là:",
    options: [
      "BDEGA",
      "BDEAC",
      "BDEGAC",
      "BDEGC"
    ],
    correctIndex: 2,
    explanation: "Xuất phát từ `{B, D}`: dùng `D → EG` có `{B, D, E, G}`; dùng `D → A` có `{B, D, E, G, A}`; dùng `BE → C` (hoặc `AB → C`) có `{B, D, E, G, A, C}`. Vậy `(BD)+ = BDEGAC`."
  }
];
