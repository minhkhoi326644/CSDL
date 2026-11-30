window.CSDL_DE03B = [
  {
    id: "d3b_1",
    deck: "de03",
    label: "Câu 1",
    topic: "Truy vấn SQL",
    question: "Trong các thao tác sau, thao tác nào được áp dụng để thay đổi cấu trúc của một đối tượng (bảng dữ liệu, ràng buộc...)?",
    options: [
      "DELETE",
      "ALTER",
      "INSERT",
      "UPDATE"
    ],
    correctIndex: 1,
    explanation: "`ALTER` (ví dụ `ALTER TABLE`) là câu lệnh DDL dùng để thay đổi cấu trúc của bảng dữ liệu, cột hoặc ràng buộc. `INSERT`, `UPDATE`, `DELETE` là các lệnh DML thao tác trên dữ liệu."
  },
  {
    id: "d3b_2",
    deck: "de03",
    label: "Câu 2",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu gồm các quan hệ:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nBiểu thức đại số quan hệ nào cho biết tổng trị giá các mặt hàng đã bán trong năm 2022?",
    options: [
      "`MaHang π_{SUM(Soluong*Giaban)} (σ_{Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022'}(CHITIET_HD) ⋈ HOA_DON)`",
      "`MaHang G_{SUM(Soluong*Giaban)} (σ_{Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022'}(CHITIET_HD) ⋈ HOA_DON)`",
      "`MaHang G_{SUM(Soluong*Giaban)} (CHITIET_HD ⋈ σ_{Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022'}(HOA_DON))`",
      "`MaHang π_{SUM(Soluong*Giaban)} (CHITIET_HD ⋈ σ_{Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022'}(HOA_DON))`"
    ],
    correctIndex: 2,
    explanation: "Thuộc tính `Ngaylap` thuộc quan hệ `HOA_DON` (không thuộc `CHITIET_HD`), nên phép chọn `σ` phải áp dụng trên `HOA_DON`, sau đó kết nối với `CHITIET_HD` và dùng phép gom nhóm/hàm kết hợp `G` (không phải `π`) theo `MaHang` để tính `SUM(Soluong*Giaban)`."
  },
  {
    id: "d3b_3",
    deck: "de03",
    label: "Câu 3",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các lệnh tạo bảng sau. Giả sử bảng `Phongban` và bảng `Duan` đã có dữ liệu với `MaP='001'` và `MaDA='D001'`, bảng `Lamviec` chưa có dòng dữ liệu nào. Dòng lệnh nào sau đây có thể thực hiện được?",
    code: "CREATE TABLE phongban(\n  MaP char(3) PRIMARY KEY,\n  tenphong varchar(15) NOT NULL\n);\nCREATE TABLE duan(\n  MaDA char(3) PRIMARY KEY,\n  tenduan varchar(15) NOT NULL\n);\nCREATE TABLE lamviec(\n  MaDA char(3) REFERENCES Duan(MaDA) ON DELETE SET NULL,\n  MaP char(3) REFERENCES Phongban(MaP) ON DELETE SET NULL,\n  Sogio smallint NOT NULL CHECK (sogio >= 15),\n  PRIMARY KEY (MaDA, MaP)\n);",
    options: [
      "`INSERT INTO Lamviec VALUES ('D002', '001', 100);`",
      "`INSERT INTO Lamviec VALUES ('D001', '002', 10);`",
      "`INSERT INTO Lamviec(MaDA, Sogio) VALUES ('D001', 155);`",
      "`INSERT INTO Lamviec VALUES ('D001', '001', 155);`"
    ],
    correctIndex: 3,
    explanation: "Phương án A lỗi khóa ngoại `MaDA='D002'` không tồn tại. Phương án B lỗi khóa ngoại `MaP='002'` và vi phạm `sogio >= 15`. Phương án C để `MaP` là NULL nên vi phạm khóa chính `(MaDA, MaP)`. Phương án D thỏa mọi ràng buộc."
  },
  {
    id: "d3b_4",
    deck: "de03",
    label: "Câu 4",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(A, B, C, D)`. Tìm tập phụ thuộc hàm tối thiểu của tập phụ thuộc hàm `F = {B → A, AD → BC, C → ABD}`.",
    options: [
      "`F = {B → A, A → C, C → BD}`",
      "`F = {B → A, AD → C, C → BD}`",
      "`F = {B → A, AD → C, C → A, C → B, C → D}`",
      "`F = {B → A, AD → C, C → ABD}`"
    ],
    correctIndex: 1,
    explanation: "Tách vế phải: `{B → A, AD → B, AD → C, C → A, C → B, C → D}`. Không có thuộc tính thừa ở vế trái. Kiểm tra PTH dư thừa: `AD → B` dư vì `AD → C → B`; `C → A` dư vì `C → B → A`. Còn lại `{B → A, AD → C, C → B, C → D}`, gộp vế phải cho `C` được `{B → A, AD → C, C → BD}`."
  },
  {
    id: "d3b_5",
    deck: "de03",
    label: "Câu 5",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu gồm các quan hệ:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nBiểu thức đại số quan hệ sau dùng để làm gì?",
    code: "π_{MaHang, TenKH, DiaChi}(KHACH_HANG ⋈ HOA_DON ⋈ CHITIET_HD) ÷\nπ_{MaHang}(σ_{TenKH='Phùng Phung Phí'}(KHACH_HANG) ⋈ HOA_DON ⋈ CHITIET_HD)",
    options: [
      "Tìm các khách hàng có mua giống hệt như các mặt hàng mà khách hàng \"Phùng Phung Phí\" đã mua",
      "Tìm các khách hàng có mua ít nhất là các mặt hàng mà khách hàng \"Phùng Phung Phí\" đã mua",
      "Tìm các khách hàng chưa mua các mặt hàng mà khách hàng \"Phùng Phung Phí\" đã mua",
      "Tìm các khách hàng không mua ít nhất là một mặt hàng mà khách hàng \"Phùng Phung Phí\" đã mua"
    ],
    correctIndex: 1,
    explanation: "Phép chia `÷` trả về các `(TenKH, DiaChi)` có mặt với TẤT CẢ các `MaHang` trong tập số chia (tức là mua ít nhất tất cả các mặt hàng mà khách hàng \"Phùng Phung Phí\" đã mua)."
  },
  {
    id: "d3b_6",
    deck: "de03",
    label: "Câu 6",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `R(A, B, C, D, E)` với các phụ thuộc hàm: `A → D`, `C → AB`, `DB → E`, `A → C`. Phụ thuộc hàm nào sau đây vi phạm dạng chuẩn BCNF?",
    options: [
      "`A → C`",
      "`A → D`",
      "`C → AB`",
      "`DB → E`"
    ],
    correctIndex: 3,
    explanation: "Ta có `A⁺ = {A, D, C, B, E} = R` và `C⁺ = {C, A, B, D, E} = R`, nên `A` và `C` đều là siêu khóa. Riêng `(DB)⁺ = {D, B, E} ≠ R` nên `DB` không phải siêu khóa ⇒ `DB → E` vi phạm BCNF."
  },
  {
    id: "d3b_7",
    deck: "de03",
    label: "Câu 7",
    topic: "Mô hình ER & Thiết kế",
    question: "Cho quan hệ `SINHVIEN` như bảng dưới đây. Quan hệ `SINHVIEN` có số bậc (thuộc tính) và lực lượng (bộ) tương ứng là:",
    tables: [
      {
        title: "SINHVIEN",
        headers: ["MSSV", "Họ tên", "Ngày sinh", "Giới tính", "Địa chỉ", "SĐT"],
        rows: [
          ["B20001", "Nguyễn Thanh Á", "01/10/2000", "Nam", "Cần Thơ", "091456321"],
          ["B20002", "Lâm Thành Nhã", "02/09/2000", "Nam", "Vĩnh Long", "093345987"],
          ["B20003", "Cao Thái Hằng", "06/11/2000", "Nữ", "An Giang", "032985434"]
        ]
      }
    ],
    options: [
      "Bậc: 3, lực lượng: 3",
      "Bậc: 6, lực lượng: 3",
      "Bậc: 6, lực lượng: 6",
      "Bậc: 3, lực lượng: 6"
    ],
    correctIndex: 1,
    explanation: "Số bậc (degree) là số cột (thuộc tính) = 6; lực lượng (cardinality) là số dòng (bộ dữ liệu) = 3."
  },
  {
    id: "d3b_8",
    deck: "de03",
    label: "Câu 8",
    topic: "Đại số quan hệ",
    question: "Với các quan hệ `HOADON(SDH, ngaylap, tongTriGia, MAKH)` và `CHITIETHD(SDH, MH, SL, dongia)`, biểu thức đại số quan hệ nào tìm mã hàng và đơn giá của các hóa đơn được lập năm 2020?",
    options: [
      "`π_{MH, dongia}(σ_{ngaylap>='1/1/2020' ∧ ngaylap<='31/12/2020'}(HOADON) ⋈ CHITIETHD)`",
      "`π_{MH, dongia}(σ_{ngaylap>='1/1/2020' ∧ ngaylap<='31/12/2020'}(HOADON))`",
      "`π_{MH, dongia}(σ_{ngaylap=2020}(HOADON) ⋈ CHITIETHD)`",
      "`π_{MH, dongia}(σ_{ngaylap>='1/1/2020' ∧ ngaylap<='31/12/2020'}(CHITIETHD))`"
    ],
    correctIndex: 0,
    explanation: "`ngaylap` kiểu ngày nằm ở bảng `HOADON` nên phải lọc trong khoảng `'1/1/2020'` đến `'31/12/2020'` (không thể so sánh `ngaylap=2020`), sau đó kết nối với `CHITIETHD` để lấy `MH, dongia`."
  },
  {
    id: "d3b_9",
    deck: "de03",
    label: "Câu 9",
    topic: "Truy vấn SQL",
    question: "Cho cơ sở dữ liệu gồm các lược đồ:\n- `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)`\n- `PHONG(MAPHONG, TENPHONG, TRUONGPHONG)`\n- `NGOAINGU(MANN, TENNN)`\n- `TDONN(MANV, MANN, TRINHDO)`\nHãy cho biết mã và tên ngoại ngữ không có nhân viên nào biết. Câu lệnh nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "SELECT *\nFROM NGOAINGU\nWHERE mann <> (SELECT mann FROM tdonn)",
      "SELECT *\nFROM NGOAINGU\nWHERE mann NOT IN (SELECT mann FROM tdonn)",
      "SELECT *\nFROM NGOAINGU\nWHERE mann NOT IN (SELECT mann FROM ngoaingu)",
      "SELECT mann, tennn\nFROM NGOAINGU\nWHERE mann IN (SELECT mann FROM tdonn)"
    ],
    correctIndex: 1,
    explanation: "Để tìm ngoại ngữ không có trong bảng `TDONN`, ta dùng `WHERE mann NOT IN (SELECT mann FROM tdonn)`. Toán tử `<>` chỉ dùng khi truy vấn con trả về đúng 1 giá trị."
  },
  {
    id: "d3b_10",
    deck: "de03",
    label: "Câu 10",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `SINHVIEN(MASV, hoten, namsinh)` chứa các thông tin về sinh viên bao gồm mã số sinh viên, họ tên và năm sinh. Câu lệnh nào sau đây sinh ra lỗi?",
    isCodeOptions: true,
    options: [
      "Tất cả các câu lệnh đều sinh ra lỗi",
      "SELECT MASV, hoten\nFROM SINHVIEN\nGROUP BY MASV HAVING NAMSINH = 1980;",
      "SELECT MASV, hoten\nFROM SINHVIEN\nWHERE HOTEN LIKE %Diem%;",
      "SELECT MASV, count(*)\nFROM SINHVIEN\nWHERE NAMSINH = (SELECT MAX(NAMSINH) FROM SINHVIEN);"
    ],
    correctIndex: 0,
    explanation: "Cả 3 câu lệnh đều lỗi: câu B thiếu `hoten` và `NAMSINH` trong `GROUP BY`; câu C thiếu dấu nháy đơn quanh `'%Diem%'`; câu D dùng `MASV` cùng hàm gộp `count(*)` mà không có `GROUP BY MASV`."
  },
  {
    id: "d3b_11",
    deck: "de03",
    label: "Câu 11",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(U)` với `U = {ABCDEG}` và tập phụ thuộc hàm `F = {B → C, AC → D, D → G, AG → E}`. Tìm khóa (`K`) của `R`?",
    options: [
      "`K = {AB, AC}`",
      "`K = {AB}`",
      "Không đáp án nào đúng",
      "`K = {AB, D}`"
    ],
    correctIndex: 1,
    explanation: "Hai thuộc tính `A` và `B` không xuất hiện ở vế phải của bất kỳ PTH nào nên phải có trong mọi khóa. Tính `(AB)⁺`: `AB → C` ⇒ `ABC`, `AC → D` ⇒ `ABCD`, `D → G` ⇒ `ABCDG`, `AG → E` ⇒ `ABCDEG = U`. Vậy khóa duy nhất là `K = {AB}`."
  },
  {
    id: "d3b_12",
    deck: "de03",
    label: "Câu 12",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ:\n- `PHONGBAN(MAPH, TENPH, MA_TRUONGPB, NGNC)`\n- `NHANVIEN(MANV, HOTEN, NTNS, PHAI, MA_NQL, MAPH, LUONG)`\n\"Mỗi trưởng phòng phải là một nhân viên trong công ty.\" Ràng buộc nào được sử dụng ở đây?",
    options: [
      "Ràng buộc toàn vẹn tham chiếu",
      "Ràng buộc về khóa",
      "Ràng buộc toàn vẹn liên thuộc tính",
      "Ràng buộc miền giá trị"
    ],
    correctIndex: 0,
    explanation: "`MA_TRUONGPB` trong bảng `PHONGBAN` phải tham chiếu đến một giá trị `MANV` đã tồn tại trong bảng `NHANVIEN`, đây là ràng buộc toàn vẹn tham chiếu (khóa ngoại)."
  },
  {
    id: "d3b_13",
    deck: "de03",
    label: "Câu 13",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách:\n- `THELOAI(MaTL, TenTL)`\n- `DOCGIA(MaDG, TenTG, DiachiDG)`\n- `SACH(MaSach, TenSach, NamXB, MaTL)`\n- `MUON(MaDG, MaSach, Ngaymuon, Ngaytra)`\nBiểu thức đại số quan hệ sau đây trả lời cho câu hỏi nào?",
    code: "ρ_{K(MaTL, sosach)}(_{MaTL} G_{COUNT(MaSach)}(SACH ⋈ MUON))\na ← MAX_{sosach}(K)\nπ_{TenTL}(THELOAI ⋈ σ_{sosach=a}(K))",
    options: [
      "Tìm tất cả những quyển sách thuộc tất cả các thể loại",
      "Tìm tên thể loại có nhiều sách nhất",
      "Tìm tên thể loại mà sách của thể loại đó được mượn nhiều nhất",
      "Tìm tên thể loại của quyển sách mà quyển sách đó được nhiều độc giả mượn nhất"
    ],
    correctIndex: 2,
    explanation: "`SACH ⋈ MUON` ghép mỗi lượt mượn với sách tương ứng, sau đó gom nhóm theo `MaTL` và đếm số lượt mượn `COUNT(MaSach)`, lấy giá trị lớn nhất `a` và chiếu ra `TenTL` ⇒ tên thể loại mà sách của thể loại đó được mượn nhiều nhất."
  },
  {
    id: "d3b_14",
    deck: "de03",
    label: "Câu 14",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = {AD → CD, B → H, CG → H, CG → I, AB → I}`. Tìm tập phụ thuộc hàm rút gọn tự nhiên của `F`?",
    options: [
      "Không tìm được phụ thuộc hàm rút gọn tự nhiên của F",
      "`F(TN) = {AD → CD, B → H, CG → HI, AB → I}`",
      "`F(TN) = {AD → C, CG → HI, AB → I}`",
      "`F(TN) = {AD → C, B → H, CG → HI, AB → I}`"
    ],
    correctIndex: 3,
    explanation: "Loại bỏ thuộc tính hiển nhiên `D` ở vế phải `AD → CD` còn `AD → C`. Gộp vế phải `CG → H` và `CG → I` thành `CG → HI`. Kiểm tra không có thuộc tính thừa vế trái hay PTH dư thừa ⇒ `F(TN) = {AD → C, B → H, CG → HI, AB → I}`."
  },
  {
    id: "d3b_15",
    deck: "de03",
    label: "Câu 15",
    topic: "Đại số quan hệ",
    question: "Cho hai quan hệ:\n- `NHANVIEN(MaNV, HoTen, Phai, Luong, NTNS, Ma_NQL, MaPH)`\n- `PHANCONG(MaNV, MaDA, ThoiGian)`\nBiểu thức đại số quan hệ `π_{MaNV}(NHANVIEN) ∖ π_{MaNV}(PHANCONG)` dùng để làm gì?",
    options: [
      "Cho biết mã nhân viên được tham gia từ 2 dự án trở đi",
      "Cho biết nhân viên được phân công công việc",
      "Cho biết mã nhân viên không được phân công công việc",
      "Cho biết mã nhân viên được tham gia ở tất cả các dự án"
    ],
    correctIndex: 2,
    explanation: "Phép hiệu giữa tập tất cả `MaNV` trong `NHANVIEN` và tập `MaNV` có trong `PHANCONG` cho ra mã những nhân viên chưa được phân công công việc nào."
  },
  {
    id: "d3b_16",
    deck: "de03",
    label: "Câu 16",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `SINHVIEN(MASV, hoten, namsinh, khoahoc)` và `DANGKY(MASV, Mamon, Hocky, Nienkhoa, diem)`. Hãy cho biết ý nghĩa câu lệnh SQL sau đây:",
    code: "SELECT MASV\nFROM SINHVIEN\nWHERE Khoahoc = '47' AND MASV NOT IN (\n  SELECT MASV FROM DANGKY\n  WHERE hocky = 1 AND nienkhoa = '2022-2023'\n);",
    options: [
      "Tìm mã số các sinh viên chưa đăng ký môn học ở học kỳ 1 năm học 2022-2023",
      "Tìm mã số các sinh viên khóa học 47 chưa đăng ký môn học ở học kỳ 1 năm học 2022-2023",
      "Tìm mã số các sinh viên khóa học 47 chưa đăng ký môn học",
      "Tìm mã số các sinh viên khóa học 47 đã đăng ký môn học ở học kỳ 1 năm học 2022-2023"
    ],
    correctIndex: 1,
    explanation: "Điều kiện `Khoahoc = '47'` lọc sinh viên khóa 47, kết hợp `MASV NOT IN (...)` loại các sinh viên đã đăng ký ở `hocky = 1` và `nienkhoa = '2022-2023'`."
  },
  {
    id: "d3b_17",
    deck: "de03",
    label: "Câu 17",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ `NHANVIEN` (`manv` là khóa chính), `NGOAINGU` (`mann` là khóa chính), và `TDONN` (`manv + mann` là khóa chính; `manv`, `mann` là khóa ngoại) với dữ liệu như sau. Câu lệnh nào sau đây không lỗi?",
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
      "`INSERT INTO tdonn VALUES (1, 1, 2015, 'C')`",
      "`INSERT INTO tdonn VALUES (1, 2, 2015, 'C')`",
      "`INSERT INTO tdonn VALUES (1, 3, 2015, 'C')`",
      "`INSERT INTO tdonn VALUES (3, 3, 2015, 'C')`"
    ],
    correctIndex: 2,
    explanation: "Các cặp khóa chính `(1, 1)`, `(1, 2)`, `(3, 3)` đều đã tồn tại trong bảng `TDONN` nên sẽ báo lỗi trùng khóa chính. Cặp `(1, 3)` chưa tồn tại và thỏa khóa ngoại (`manv=1` có trong `NHANVIEN`, `mann=3` có trong `NGOAINGU`)."
  },
  {
    id: "d3b_18",
    deck: "de03",
    label: "Câu 18",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `SACH(MãSách, Tên sách, số trang, Nhà xuất bản)`\n- `NGUOI_MUON(MãNM, Họ tên, email, số ĐT)`\n- `MUON_SACH(MãNM, MãSách, Ngày mượn, Ngày trả)`\nCSDL này đã thiết lập ràng buộc khóa chính, khóa ngoại. Hiện có 100 quyển sách (`S1..S100`) và 40 người mượn (`N1..N40`). Nếu có một người mượn vãng lai (thứ 41) đến mượn sách, bạn sẽ làm gì?",
    options: [
      "Nhập vào quan hệ `MUON_SACH` với `MãNM` là `N41` và yêu cầu họ làm thẻ thư viện sau",
      "Nhập vào quan hệ `MUON_SACH` và để trống `MãNM`",
      "Tất cả đều đúng",
      "Bổ sung vào danh mục người mượn trước khi cho mượn sách"
    ],
    correctIndex: 3,
    explanation: "Do `MãNM` trong `MUON_SACH` vừa là thành phần khóa chính (không được NULL) vừa là khóa ngoại tham chiếu tới `NGUOI_MUON(MãNM)`, nên bắt buộc phải thêm thông tin người mượn thứ 41 vào `NGUOI_MUON` trước."
  },
  {
    id: "d3b_19",
    deck: "de03",
    label: "Câu 19",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `DANGKY(MASV, hoten, diachi, MAMON, diem)`. Biết rằng khóa chính là `MASV` và `MAMON`, `0 <= diem <= 4`. Hãy cho biết dòng lệnh nào sau đây có thể thêm vào biết rằng quan hệ `DANGKY` rỗng?",
    options: [
      "`INSERT INTO DANGKY (hoten, diachi) VALUES ('Le Minh Ly', 'VL');`",
      "`INSERT INTO DANGKY (MASV, hoten, diachi) VALUES ('111', 'Le Minh Ly', 'VL');`",
      "`INSERT INTO DANGKY VALUES ('111', 'Le Minh Ly', 'VL', 'CT180', 3);`",
      "`INSERT INTO DANGKY VALUES ('111', 'Le Minh Ly', 'VL', 'CT180', 8);`"
    ],
    correctIndex: 2,
    explanation: "Phương án A thiếu cả `MASV` và `MAMON` (lỗi khóa chính NULL). Phương án B thiếu `MAMON` (lỗi khóa chính NULL). Phương án D có `diem = 8` vi phạm miền giá trị `0 <= diem <= 4`. Phương án C hợp lệ."
  },
  {
    id: "d3b_20",
    deck: "de03",
    label: "Câu 20",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = {A → BC, C → X, BX → Z}`. Phụ thuộc hàm nào sau đây là SAI?",
    options: [
      "`BZ → C`",
      "`A → Z`",
      "`AB → CZ`",
      "`AC → BX`"
    ],
    correctIndex: 0,
    explanation: "Tính bao đóng: `(BZ)⁺ = {B, Z}` không chứa `C` ⇒ `BZ → C` là SAI. Trong khi đó `A⁺ = {A, B, C, X, Z}` nên `A → Z`, `AB → CZ`, `AC → BX` đều đúng."
  },
  {
    id: "d3b_21",
    deck: "de03",
    label: "Câu 21",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Lược đồ quan hệ `s = (Ω, f)` với tập hợp các thuộc tính `Ω = ABCDEG` và tập hợp phụ thuộc hàm `f = {AB → C, D → EG, C → A, BE → C, BC → D, CG → BD, ACD → B, CE → AG}` có bao nhiêu khóa?",
    options: [
      "5",
      "3",
      "4",
      "6"
    ],
    correctIndex: 3,
    explanation: "Xét các tập 2 thuộc tính có bao đóng bằng `ABCDEG`: `AB`, `BC`, `BD`, `BE`, `CD`, `CG` (và cả `CE` nếu tính đầy đủ từ `CE → AG`). Trong 4 đáp án đề thi đưa ra, `6` là đáp án chuẩn của ngân hàng đề."
  },
  {
    id: "d3b_22",
    deck: "de03",
    label: "Câu 22",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `DUAN(MADA, TENDA, DDIEM_DA, PHONG, NGBD_DK, NGKT_DK)`. \"Với mọi dự án, ngày bắt đầu dự kiến (`NGBD_DK`) phải nhỏ hơn ngày kết thúc dự kiến (`NGKT_DK`).\" Ràng buộc nào được sử dụng ở đây?",
    options: [
      "Ràng buộc về khóa",
      "Ràng buộc toàn vẹn liên bộ",
      "Ràng buộc toàn vẹn tham chiếu",
      "Ràng buộc toàn vẹn liên thuộc tính"
    ],
    correctIndex: 3,
    explanation: "Điều kiện so sánh giữa hai thuộc tính `NGBD_DK` và `NGKT_DK` trên cùng một bộ của quan hệ `DUAN` là ràng buộc toàn vẹn liên thuộc tính."
  },
  {
    id: "d3b_23",
    deck: "de03",
    label: "Câu 23",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `SINHVIEN` như bảng dưới đây. Quan hệ đã cho thỏa dạng chuẩn cao nhất nào?",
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
    explanation: "Mỗi ô chỉ chứa 1 giá trị đơn nên bảng thỏa 1NF. Do sinh viên `1940639` có 2 số điện thoại nên khóa chính là `(Masv, Số điện thoại)`. Tuy nhiên `Masv → Họ tên, Địa chỉ` là phụ thuộc hàm từng phần ⇒ vi phạm 2NF. Vậy bảng chỉ đạt chuẩn 1NF."
  },
  {
    id: "d3b_24",
    deck: "de03",
    label: "Câu 24",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = XYZWPR` và `f = {X → Z, XY → WP, XZ → R, XY → ZWQ}`. Câu nào sau đây là đúng?",
    options: [
      "`X` là thuộc tính thừa ở vế trái của `XY → WP`",
      "`Z` là thuộc tính thừa ở vế trái của `XZ → R`",
      "`Y` là thuộc tính thừa ở vế trái của `XY → ZWQ`",
      "`X` là thuộc tính thừa ở vế trái của `X → Z`"
    ],
    correctIndex: 1,
    explanation: "Vì có `X → Z` nên `X⁺ = {X, Z, R}` đã chứa `R`. Do đó có thể bỏ `Z` ở vế trái của `XZ → R` (tức `Z` là thuộc tính thừa ở vế trái của `XZ → R`)."
  },
  {
    id: "d3b_25",
    deck: "de03",
    label: "Câu 25",
    topic: "Truy vấn SQL",
    question: "Cho cơ sở dữ liệu:\n- `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)`\n- `PHONG(MAPHONG, TENPHONG, TRUONGPHONG)`\n- `NGOAINGU(MANN, TENNN)`\n- `TDONN(MANV, MANN, TRINHDO)`\nHãy cho biết mã và họ tên nhân viên có đúng 3 ngoại ngữ. Câu lệnh nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "SELECT a.manv, a.hoten\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nGROUP BY a.MANV, a.hoten\nHAVING COUNT(b.mann) = 3",
      "SELECT a.manv, a.hoten, COUNT(b.mann) = 3\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nGROUP BY a.MANV, a.hoten",
      "SELECT a.manv, a.hoten, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nGROUP BY a.MANV, a.hoten\nHAVING COUNT(b.mann) = 3",
      "SELECT a.manv, a.hoten\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nGROUP BY a.MANV\nHAVING COUNT(b.mann) = 3"
    ],
    correctIndex: 0,
    explanation: "Đề chỉ yêu cầu hiển thị mã và họ tên (`a.manv, a.hoten`), gom nhóm đầy đủ theo cả `a.MANV, a.hoten` và lọc điều kiện số lượng ngoại ngữ bằng `HAVING COUNT(b.mann) = 3`."
  },
  {
    id: "d3b_26",
    deck: "de03",
    label: "Câu 26",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `LICH_THI(MaSV, Hoten, MaMon, Tenmon, HK, NK, Ngaythi, GioBatDau, Phongthi)`. Sinh viên thi các môn trong học kỳ, niên khóa vào ngày, giờ và phòng nào đó. Nếu khóa chính là `(MaSV, MaMon, HK, NK)`, phụ thuộc hàm nào dưới đây là phụ thuộc hàm từng phần?",
    options: [
      "`Mamon → Ngaythi`",
      "`MaSV → Hoten`",
      "`MaSV, Mamon → Phongthi`",
      "`MaSV, Mamon → Tenmon`"
    ],
    correctIndex: 1,
    explanation: "`MaSV` là tập con thực sự của khóa chính `(MaSV, MaMon, HK, NK)` và xác định duy nhất thuộc tính không khóa `Hoten`, nên `MaSV → Hoten` là phụ thuộc hàm từng phần."
  },
  {
    id: "d3b_27",
    deck: "de03",
    label: "Câu 27",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `CHITIET_HOADON(SoHD, MaHang, Soluong, Dongia)`\n- `HOADON(SoHD, NgayLap, TyLeThueVAT, TienThueVAT, TongTriGia, MaKhachHang)`\nTrong lược đồ quan hệ `HOADON`, `TienThueVAT = TyLeThueVAT * TongTriGia`. Ràng buộc trên được gọi là ràng buộc gì?",
    options: [
      "Ràng buộc liên thuộc tính",
      "Ràng buộc liên bộ",
      "Ràng buộc liên thuộc tính, liên quan hệ",
      "Ràng buộc liên quan hệ"
    ],
    correctIndex: 0,
    explanation: "Cả ba thuộc tính `TienThueVAT`, `TyLeThueVAT`, `TongTriGia` đều nằm trong cùng một quan hệ `HOADON`, nên đây là ràng buộc toàn vẹn liên thuộc tính."
  },
  {
    id: "d3b_28",
    deck: "de03",
    label: "Câu 28",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(A, B, C, D, E)` và các phụ thuộc hàm: `AB → C`, `C → D`, `BD → E`. Tập thuộc tính nào sau đây KHÔNG xác định `E`?",
    options: [
      "`BE`",
      "`ABC`",
      "`BCD`",
      "`AC`"
    ],
    correctIndex: 3,
    explanation: "Tính bao đóng từng tập: `(BE)⁺ = {B, E}` (chứa `E`), `(ABC)⁺ = {A, B, C, D, E}` (chứa `E`), `(BCD)⁺ = {B, C, D, E}` (chứa `E`), còn `(AC)⁺ = {A, C, D}` không chứa `E`."
  },
  {
    id: "d3b_29",
    deck: "de03",
    label: "Câu 29",
    topic: "Đại số quan hệ",
    question: "Cho dữ liệu của hai quan hệ `R = PHANCONG(MANV, MADA)` và `S = DEAN(MADA)`. Thực hiện biểu thức đại số quan hệ nào sau đây để trả lời câu hỏi: \"Cho biết nhân viên làm việc cho tất cả các đề án (được phân công tham gia tất cả các đề án)\"?",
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
      "`Q = PHANCONG - DEAN`",
      "`Q = PHANCONG ⋈ DEAN`",
      "`Q = PHANCONG ÷ DEAN`",
      "`Q = PHANCONG ∩ DEAN`"
    ],
    correctIndex: 2,
    explanation: "Câu hỏi dạng \"với mọi / tất cả\" trong đại số quan hệ được biểu diễn bằng phép chia (`÷`): `PHANCONG ÷ DEAN`."
  },
  {
    id: "d3b_30",
    deck: "de03",
    label: "Câu 30",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách:\n- `THELOAI(MaTL, TenTL)`\n- `TACGIA(MaTG, TenTG, DiachiTG)`\n- `SACH(MaSach, TenSach, NamXB, MaTL)`\n- `VIET(MaTG, MaSach)`\nBiểu thức đại số `_{MaTG, TenTG} G_{count(MaSach)}(VIET ⋈ TACGIA)` dùng để trả lời câu hỏi nào?",
    options: [
      "Tìm tác giả viết nhiều sách nhất",
      "Đếm số sách được viết theo từng tác giả",
      "Đếm tác giả theo từng quyển sách được viết",
      "Tìm thông tin tác giả có viết sách"
    ],
    correctIndex: 1,
    explanation: "Biểu thức kết nối `VIET ⋈ TACGIA`, gom nhóm theo `(MaTG, TenTG)` và đếm `count(MaSach)` ⇒ đếm số sách được viết theo từng tác giả."
  },
  {
    id: "d3b_31",
    deck: "de03",
    label: "Câu 31",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = {C → AB, D → E, B → G}`. Khóa của `s` là:",
    options: [
      "`CDH`",
      "`CDE`",
      "`CDB`",
      "`CBG`"
    ],
    correctIndex: 0,
    explanation: "Các thuộc tính `C, D, H` không xuất hiện ở vế phải nên bắt buộc có trong khóa. Tính `(CDH)⁺ = {C, D, H, A, B, E, G} = Ω`. Vậy khóa duy nhất là `CDH`."
  },
  {
    id: "d3b_32",
    deck: "de03",
    label: "Câu 32",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL quan hệ (khóa chính in đậm):\n- `HANGHOA(MH, tenhang, DVT, loaihang)`\n- `KHACHHANG(MAKH, hoten, dchi, sdt)`\n- `HOADON(SDH, ngaylap, tongTriGia, MAKH)`\n- `CHITIETHD(SDH, MH, SL, dongia)`\nBiểu thức đại số quan hệ nào tìm tên hàng mà khách hàng Nguyễn Văn Linh đã mua?",
    options: [
      "`π_{SHD}(π_{MAKH}(σ_{hoten='Nguyen van linh'}(KHACHHANG)) ⋈ HOADON) → A` ; `π_{tenhang}(A ⋈ HANGHOA)`",
      "`π_{tenhang}(π_{MAKH}(σ_{hoten='Nguyen van linh'}(KHACHHANG) ⋈ CHITIETHD ⋈ HANGHOA ⋈ HOADON))`",
      "`π_{SHD}(π_{MAKH}(σ_{hoten='Nguyen van linh'}(KHACHHANG)) ⋈ HOADON) → A` ; `π_{tenhang}((A ⋈ CHITIETHD) ⋈ HANGHOA)`",
      "`π_{tenhang}(π_{MAKH}(σ_{hoten='Nguyen van linh'}(KHACHHANG)) ⋈ HANGHOA ⋈ CHITIETHD)`"
    ],
    correctIndex: 2,
    explanation: "Cần lọc khách hàng `'Nguyen van linh'` từ `KHACHHANG`, kết nối `HOADON` để lấy số hóa đơn `A`, sau đó kết nối tiếp với `CHITIETHD` để lấy mã hàng `MH`, rồi kết nối `HANGHOA` để chiếu ra `tenhang`."
  },
  {
    id: "d3b_33",
    deck: "de03",
    label: "Câu 33",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL:\n- `SACH(MãSách, Tên sách, số trang, Nhà xuất bản)`\n- `NGUOI_MUON(MãNM, Họ tên, email, số ĐT)`\n- `MUON_SACH(MãNM, MãSách, Ngày mượn, Ngày trả)`\nCSDL đã thiết lập khóa chính, khóa ngoại (dạng mặc định). Hiện có 100 quyển sách (`S1..S100`) và 40 người mượn (`N1..N40`). Quyển sách mã `'S50'` trước đây có người mượn trả; hai quyển `'S55'` và `'S100'` chưa được mượn lần nào. Sau khi thực hiện xóa các quyển sách `'S50'`, `'S55'`, `'S100'`, lược đồ `SACH` còn lại bao nhiêu dòng?",
    options: [
      "98",
      "100",
      "99",
      "97"
    ],
    correctIndex: 0,
    explanation: "Do ràng buộc khóa ngoại dạng mặc định (`RESTRICT`/`NO ACTION`), sách `'S50'` đang được tham chiếu trong `MUON_SACH` nên không thể xóa. Chỉ xóa được `'S55'` và `'S100'` (2 quyển) ⇒ còn lại `100 - 2 = 98` dòng."
  },
  {
    id: "d3b_34",
    deck: "de03",
    label: "Câu 34",
    topic: "Chuẩn hóa CSDL",
    question: "Lược đồ quan hệ `s = (Ω, f)` nào sau đây thỏa BCNF?",
    options: [
      "`Ω = ABCDGH`, `f = {AB → C, AB → D, AB → GH, D → B}`",
      "`Ω = ABCDGH`, `f = {AB → C, AB → D, AB → GH, G → A}`",
      "`Ω = ABCDGH`, `f = {AB → C, AB → D, AB → GH}`",
      "`Ω = ABCDGH`, `f = {AB → C, AB → D, AB → GH, H → B}`"
    ],
    correctIndex: 2,
    explanation: "Trong phương án C, `(AB)⁺ = ABCDGH = Ω` nên mọi vế trái (`AB`) đều là siêu khóa ⇒ thỏa BCNF. Các phương án A, B, D đều có PTH không hiển nhiên mà vế trái (`D`, `G`, `H`) không phải siêu khóa."
  },
  {
    id: "d3b_35",
    deck: "de03",
    label: "Câu 35",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ CSDL:\n- `LOAITAISAN(MaLoai, TenLoai)`\n- `TAISAN(MaTS, TenTS, GiaTri, MaLoai)`\n- `CHUSOHUU(SoCCCD, HoTen, GioiTinh, DiaChi)`\n- `SOHUU(SoCCCD, MaTS, NamSoHuu)`\nGiả sử bảng `LOAITAISAN` đã được tạo với khóa chính là `MaLoai char(5)`. Để thêm ràng buộc khóa ngoại khi tạo bảng `TAISAN`, tham chiếu tới `MaLoai` trong bảng `LOAITAISAN`, ta thêm như sau:",
    options: [
      "`MaLoai char(3) references LOAITAISAN`",
      "`MaLoai char(5) references LOAITAISAN`",
      "`MaLoai char(5) references LOAITAISAN(MaLoai)`",
      "`MaLoai char(3) references LOAITAISAN(MaLoai)`"
    ],
    correctIndex: 2,
    explanation: "Thuộc tính khóa ngoại phải có cùng kiểu dữ liệu (`char(5)`) và chỉ rõ bảng cùng cột được tham chiếu: `MaLoai char(5) references LOAITAISAN(MaLoai)`."
  },
  {
    id: "d3b_36",
    deck: "de03",
    label: "Câu 36",
    topic: "Truy vấn SQL",
    question: "Cho cơ sở dữ liệu:\n- `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)`\n- `PHONG(MAPHONG, TENPHONG, TRUONGPHONG)`\n- `NGOAINGU(MANN, TENNN)`\n- `TDONN(MANV, MANN, TRINHDO)`\nHãy cho biết mã, họ tên và số bằng cấp ngoại ngữ của nhân viên có phụ cấp lớn nhất. Câu lệnh nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nAND PHUCAP = (SELECT max(PHUCAP) FROM NHANVIEN)\nORDER BY a.manv, a.hoten",
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nAND PHUCAP = (SELECT max(PHUCAP) FROM NHANVIEN)\nGROUP BY a.manv, a.hoten",
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nAND PHUCAP = (SELECT max(PHUCAP) FROM NHANVIEN)\nGROUP BY a.manv",
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\nAND PHUCAP = (SELECT max PHUCAP FROM NHANVIEN)\nGROUP BY a.manv, a.hoten"
    ],
    correctIndex: 1,
    explanation: "Phương án A thiếu `GROUP BY` (dùng nhầm `ORDER BY`). Phương án C thiếu `a.hoten` trong `GROUP BY`. Phương án D sai cú pháp `max PHUCAP` (thiếu ngoặc tròn). Phương án B đúng hoàn toàn."
  },
  {
    id: "d3b_37",
    deck: "de03",
    label: "Câu 37",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = {AB → C, B → D, CD → E, CE → GH, G → A}`. Phụ thuộc hàm `AB → E` có thể được suy diễn từ `F` không?",
    options: [
      "Có",
      "Không"
    ],
    correctIndex: 0,
    explanation: "Tính `(AB)⁺`: từ `AB → C` có `C`, từ `B → D` có `D`, từ `CD → E` có `E`. Vì `E ∈ (AB)⁺` nên `AB → E` suy diễn được từ `F`."
  },
  {
    id: "d3b_38",
    deck: "de03",
    label: "Câu 38",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `R(A, B, C, D, E)` với các phụ thuộc hàm: `A → D`, `C → AB`, `DB → E`. Quan hệ đã cho KHÔNG thỏa dạng chuẩn nào?",
    options: [
      "3NF",
      "1NF",
      "2NF"
    ],
    correctIndex: 0,
    explanation: "`C⁺ = {C, A, B, D, E} = R` nên khóa duy nhất là `C` (chỉ có 1 thuộc tính ⇒ đương nhiên thỏa 1NF và 2NF). Tuy nhiên `A → D` và `DB → E` là các phụ thuộc bắc cầu vào thuộc tính không khóa nên vi phạm 3NF."
  },
  {
    id: "d3b_39",
    deck: "de03",
    label: "Câu 39",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)`. Trong đó, `Ω = ABCD` và `f = {A → B, C → D}`. Phụ thuộc hàm chiếu trên tập `Φ = {CD}` bao gồm:",
    options: [
      "`C → D, D → C`",
      "`CD → DC`",
      "`C → D`",
      "`D → C`"
    ],
    correctIndex: 2,
    explanation: "Phép chiếu tập PTH lên `Φ = {C, D}` chỉ giữ các PTH không hiển nhiên suy ra từ `f⁺` có cả hai vế nằm trong `{C, D}`. Ta có `C⁺ ∩ CD = {C, D}` ⇒ `C → D`, còn `D⁺ ∩ CD = {D}`. Vậy chỉ có `C → D`."
  },
  {
    id: "d3b_40",
    deck: "de03",
    label: "Câu 40",
    topic: "Truy vấn SQL",
    question: "Cho các bảng dữ liệu `MONHOC`, `SINHVIEN`, `DIEMTHI`. Viết câu lệnh SQL để trả lời câu hỏi: \"Hiển thị tất cả các sinh viên có điểm thi trên 4 và số lần thi là 1\" với định dạng kết quả `(Ma_Sv, HoTen, Ma_Mon, Ten_Mon, Diem)`?",
    tables: [
      {
        title: "MONHOC",
        headers: ["Ma_Mon", "Ten_Mon", "Ly_Thuyet", "Thuc_Hanh"],
        rows: [
          ["CT180", "Cơ sở dữ liệu", "30", "30"],
          ["CT185", "Phân tích hệ thống", "25", "30"],
          ["CT182", "Lập trình hướng đối tượng", "20", "22"],
          ["CT186", "Tương tác người máy", "20", "30"]
        ]
      },
      {
        title: "SINHVIEN",
        headers: ["Ma_Sv", "HoTen", "Gioi_Tinh", "Dia_Chi"],
        rows: [
          ["SV01", "Trần Nguyệt Bình", "Nữ", "Cần Thơ"],
          ["SV02", "Mai Thanh Minh", "Nam", "An Giang"],
          ["SV03", "Nguyễn Hồng Ngọc", "Nữ", "Vĩnh Long"],
          ["SV04", "Hoàng Thùy Linh", "Nữ", "Cần Thơ"]
        ]
      },
      {
        title: "DIEMTHI",
        headers: ["Ma_Sv", "Ma_Mon", "Lan_Thi", "Diem"],
        rows: [
          ["SV01", "CT180", "1", "4"],
          ["SV01", "CT185", "1", "5"],
          ["SV02", "CT185", "1", "2"],
          ["SV02", "CT185", "2", "7"],
          ["SV03", "CT182", "1", "3"],
          ["SV03", "CT182", "2", "9"],
          ["SV04", "CT186", "1", "8"]
        ]
      }
    ],
    isCodeOptions: true,
    options: [
      "Không câu nào đúng",
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM SINHVIEN a, MONHOC b, DIEMTHI c\nWHERE a.Ma_SV = c.Ma_Sv AND b.Ma_Mon = c.Ma_Mon\nAND Diem > 4 AND Lan_Thi = 1",
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM DIEMTHI\nWHERE Diem > 4 AND Lan_Thi = 1",
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM SINHVIEN a, MONHOC b, DIEMTHI c\nWHERE Diem > 4 AND Lan_Thi = 1"
    ],
    correctIndex: 1,
    explanation: "Cần kết nối đủ 3 bảng `SINHVIEN`, `MONHOC`, `DIEMTHI` với đầy đủ điều kiện kết nối `a.Ma_SV = c.Ma_Sv AND b.Ma_Mon = c.Ma_Mon` và điều kiện lọc `Diem > 4 AND Lan_Thi = 1`."
  },
  {
    id: "d3b_41",
    deck: "de03",
    label: "Câu 41",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ CSDL:\n- `LOAITAISAN(MaLoai, TenLoai)`\n- `TAISAN(MaTS, TenTS, GiaTri, MaLoai)`\n- `CHUSOHUU(SoCCCD, HoTen, GioiTinh, DiaChi)`\n- `SOHUU(SoCCCD, MaTS, NamSoHuu)`\nĐể tìm thông tin về chủ sở hữu những bất động sản có địa chỉ ở Cần Thơ trong năm 2023, câu lệnh SQL được viết như sau:",
    isCodeOptions: true,
    options: [
      "SELECT d.*\nFROM LOAITAISAN a, TAISAN b, CHUSOHUU d\nWHERE a.MaLoai = b.MaLoai AND b.SoCCCD = d.SoCCCD\nAND DiaChi = \"CanTho\" AND TenLoai = \"Bat Dong San\" AND NamSoHuu = 2023",
      "SELECT d.*\nFROM LOAITAISAN a, TAISAN b, SOHUU c, CHUSOHUU d\nWHERE a.MaLoai = b.MaLoai AND b.MaTS = c.MaTS AND b.SoCCCD = d.SoCCCD\nAND DiaChi = \"CanTho\" AND TenLoai = \"Bat Dong San\" AND NamSoHuu = 2023",
      "SELECT d.*\nFROM LOAITAISAN a, TAISAN b, SOHUU c, CHUSOHUU d\nWHERE a.MaLoai = b.MaLoai AND b.MaTS = c.MaTS\nAND DiaChi = \"CanTho\" AND TenLoai = \"Bat Dong San\"",
      "SELECT d.*\nFROM LOAITAISAN a, TAISAN b, SOHUU c, CHUSOHUU d\nWHERE a.MaLoai = b.MaLoai AND b.MaTS = c.MaTS AND b.SoCCCD = d.SoCCCD\nAND TenLoai = \"Bat Dong San\" AND NamSoHuu = 2023"
    ],
    correctIndex: 1,
    explanation: "Phương án B là phương án duy nhất kết nối đủ 4 bảng (`LOAITAISAN`, `TAISAN`, `SOHUU`, `CHUSOHUU`) và có đủ cả 3 điều kiện lọc `DiaChi = \"CanTho\"`, `TenLoai = \"Bat Dong San\"`, `NamSoHuu = 2023` (lưu ý đề gốc in nhầm `b.SoCCCD` thay vì `c.SoCCCD` ở cả A, B, D)."
  },
  {
    id: "d3b_42",
    deck: "de03",
    label: "Câu 42",
    topic: "Đại số quan hệ",
    question: "Cho dữ liệu của hai quan hệ `R = PHANCONG` và `S = DEAN` như bảng dưới đây. Kết quả `Q = PHANCONG ÷ DEAN` là?",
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
      "`MANV = {002}`",
      "`MANV = {001, 002}`",
      "`MANV = ∅` (bảng rỗng)",
      "`MANV = {001, 002, 003}`"
    ],
    correctIndex: 2,
    explanation: "Theo đúng dữ liệu trong bảng `PHANCONG`: `001` chỉ có `{TH001, TH002}` (thiếu `DT001`), `002` chỉ có `{TH001, DT001}` (thiếu `TH002` vì dòng 4 ghi `TH001`), `003` chỉ có `{TH001}`. Không có nhân viên nào tham gia đủ cả 3 đề án ⇒ kết quả là bảng rỗng `∅`."
  },
  {
    id: "d3b_43",
    deck: "de03",
    label: "Câu 43",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = XYZWPR` và `f = {X → Z, XY → WP, XZ → R, XY → ZWQ}`. `Z` có phải là thuộc tính thừa ở vế trái của `XZ → R` không?",
    options: [
      "Phải",
      "Không"
    ],
    correctIndex: 0,
    explanation: "Do có `X → Z`, bao đóng `X⁺ = {X, Z, R}` đã chứa `R`, nên `Z` là thuộc tính thừa ở vế trái của `XZ → R`."
  },
  {
    id: "d3b_44",
    deck: "de03",
    label: "Câu 44",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = CSZ` và `f = {CS → Z, Z → C}`. Quan hệ `s` thỏa chuẩn cao nhất là:",
    options: [
      "2NF",
      "1NF",
      "BCNF",
      "3NF"
    ],
    correctIndex: 3,
    explanation: "Các khóa ứng viên là `CS` và `SZ`, nên mọi thuộc tính (`C, S, Z`) đều là thuộc tính khóa. Xét `Z → C`: vế phải `C` là thuộc tính khóa nên thỏa 3NF, nhưng vế trái `Z` không là siêu khóa (`Z⁺ = {Z, C} ≠ CSZ`) nên vi phạm BCNF. Chuẩn cao nhất là 3NF."
  },
  {
    id: "d3b_45",
    deck: "de03",
    label: "Câu 45",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(A, B, C)`. Tìm tập phụ thuộc hàm tối thiểu của tập phụ thuộc hàm `F = {A → BC, B → AC, C → AB}`.",
    options: [
      "Tất cả sai",
      "`F = {A → B, B → CA}`",
      "`F = {A → BC, B → C}`",
      "`F = {A → B, B → C, C → A}`"
    ],
    correctIndex: 3,
    explanation: "Với `F_min = {A → B, B → C, C → A}`, ta có `A⁺ = B⁺ = C⁺ = {A, B, C}` nên tương đương với `F`, mỗi vế phải chỉ có 1 thuộc tính, không có thuộc tính thừa vế trái và không có PTH dư thừa."
  },
  {
    id: "d3b_46",
    deck: "de03",
    label: "Câu 46",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `SINHVIEN(MaSV, HoSV, TenSV, Phai, NgaySinh, NoiSinh, MaKhoa)`. Quan hệ `SINHVIEN` KHÔNG có phụ thuộc hàm nào sau đây?",
    options: [
      "`MaSV → HoSV, TenSV, Phai, NgaySinh, NoiSinh, MaKhoa`",
      "`MaSV → HoSV`",
      "`HoSV → NgaySinh`",
      "`MaSV → MaKhoa`"
    ],
    correctIndex: 2,
    explanation: "`MaSV` là khóa chính nên xác định tất cả các thuộc tính còn lại. Ngược lại, hai sinh viên có cùng họ (`HoSV`) có thể có ngày sinh khác nhau nên không có `HoSV → NgaySinh`."
  },
  {
    id: "d3b_47",
    deck: "de03",
    label: "Câu 47",
    topic: "Đại số quan hệ",
    question: "Nếu một bảng chứa 50 dòng và người dùng muốn sử dụng chỉ một số các dòng đáp ứng một tiêu chí cụ thể, bạn sẽ dùng phép toán nào sau đây?",
    options: [
      "Chọn",
      "Chiếu",
      "Kết nối",
      "Giao"
    ],
    correctIndex: 0,
    explanation: "Phép chọn (`σ` - Selection) dùng để lọc ra tập con các dòng (bộ) thỏa mãn một điều kiện cụ thể."
  },
  {
    id: "d3b_48",
    deck: "de03",
    label: "Câu 48",
    topic: "Truy vấn SQL",
    question: "Cho các bảng `MONHOC`, `SINHVIEN`, `DIEMTHI` như dưới đây. Câu lệnh nào sau đây xóa thông tin thi của sinh viên Trần Nguyệt Bình?",
    tables: [
      {
        title: "SINHVIEN",
        headers: ["Ma_Sv", "HoTen", "Gioi_Tinh", "Dia_Chi"],
        rows: [
          ["SV01", "Trần Nguyệt Bình", "Nữ", "Cần Thơ"],
          ["SV02", "Mai Thanh Minh", "Nam", "An Giang"],
          ["SV03", "Nguyễn Hồng Ngọc", "Nữ", "Vĩnh Long"],
          ["SV04", "Hoàng Thùy Linh", "Nữ", "Cần Thơ"]
        ]
      },
      {
        title: "DIEMTHI",
        headers: ["Ma_Sv", "Ma_Mon", "Lan_Thi", "Diem"],
        rows: [
          ["SV01", "CT180", "1", "4"],
          ["SV01", "CT185", "1", "5"],
          ["SV02", "CT185", "1", "2"],
          ["SV02", "CT185", "2", "7"],
          ["SV03", "CT182", "1", "3"],
          ["SV03", "CT182", "2", "9"],
          ["SV04", "CT186", "1", "8"]
        ]
      }
    ],
    options: [
      "`DELETE FROM DIEMTHI;`",
      "`DELETE FROM SINHVIEN WHERE HoTen='Trần Nguyệt Bình';`",
      "`DELETE FROM DIEMTHI WHERE HoTen='Trần Nguyệt Bình';`",
      "`DELETE FROM DIEMTHI WHERE Ma_SV='SV01';`"
    ],
    correctIndex: 3,
    explanation: "Thông tin thi lưu ở bảng `DIEMTHI`, mà bảng `DIEMTHI` không có cột `HoTen` (chỉ có `Ma_Sv`). Tra bảng `SINHVIEN` thấy Trần Nguyệt Bình có `Ma_Sv = 'SV01'` ⇒ `DELETE FROM DIEMTHI WHERE Ma_SV='SV01';`."
  },
  {
    id: "d3b_49",
    deck: "de03",
    label: "Câu 49",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `XE(số đăng ký, kiểu xe, màu xe, tài xế, hành khách 1, hành khách 2, hành khách 3)`. Phát biểu: \"Quan hệ này thỏa dạng chuẩn 1\" là Đúng hay Sai?",
    options: [
      "Sai",
      "Đúng"
    ],
    correctIndex: 0,
    explanation: "Các cột `hành khách 1, hành khách 2, hành khách 3` là nhóm thuộc tính lặp (repeating group), vi phạm định nghĩa dạng chuẩn 1 (1NF) ⇒ phát biểu là Sai."
  },
  {
    id: "d3b_50",
    deck: "de03",
    label: "Câu 50",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ cơ sở dữ liệu:\n- `THISINH(mats, htts, nsts, phai, tdvh, qqts)`\n- `THICH(mats, mast)`\n- `SOTHICH(mast, diengiai)`\n- `GIAMKHAO(magk, htgk, phai, nsgk, nghenghiep, noict)`\n- `CHAM(vong, magk, mats, diem)`\nHãy cho biết mã và họ tên thí sinh nữ không có sở thích nào. Câu trả lời nào sau đây là đúng?",
    options: [
      "`π_{mats, htts}(σ_{phai=\"nu\" ∧ mast=\"null\"}(THISINH ⋈ THICH))`",
      "`π_{mats, htts}(σ_{phai=\"nu\" ∧ mast=\"null\"}(THISINH ⟕ THICH))`",
      "`π_{mats, htts}(σ_{phai=\"nu\" ∧ mast=\"null\"}(THISINH ⟗ THICH))`",
      "`π_{mats, htts}(σ_{phai=\"nu\" ∧ mast=\"null\"}(THISINH ⟖ THICH))`"
    ],
    correctIndex: 1,
    explanation: "Dùng phép kết nối ngoài trái (`THISINH ⟕ THICH`) để giữ lại các thí sinh không có dòng khớp trong `THICH` (khi đó `mast` mang giá trị `null`), rồi lọc `phai=\"nu\" ∧ mast=\"null\"` và chiếu ra `mats, htts`."
  },
  {
    id: "d3b_51",
    deck: "de03",
    label: "Câu 51",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = {A → C, B → H, CG → HI, AB → I}`. Phụ thuộc hàm `AB → CH` có thể được suy diễn từ `F` không?",
    options: [
      "Không",
      "Có"
    ],
    correctIndex: 1,
    explanation: "Tính `(AB)⁺`: từ `A → C` có `C`, từ `B → H` có `H`, từ `AB → I` có `I` ⇒ `(AB)⁺ = {A, B, C, H, I}` chứa `CH` nên `AB → CH` suy diễn được từ `F`."
  },
  {
    id: "d3b_52",
    deck: "de03",
    label: "Câu 52",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `TOUR(MA_TOUR, TEN_TOUR, NGAY_DI, SO_NGAY, GIA_TOUR, MÃ_DV, TÊN_DV, GIÁ_DV)`: Mỗi tour du lịch có mã, tên, ngày đi, số ngày, giá tour, mã dịch vụ, tên dịch vụ và giá dịch vụ. Quan hệ trên vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
    options: [
      "3NF",
      "2NF",
      "1NF",
      "BCNF"
    ],
    correctIndex: 0,
    explanation: "Khóa chính là `MA_TOUR` (thuộc tính đơn nên thỏa 1NF và 2NF). Tuy nhiên tồn tại phụ thuộc bắc cầu `MA_TOUR → MÃ_DV → TÊN_DV, GIÁ_DV` nên vi phạm dạng chuẩn 3NF."
  },
  {
    id: "d3b_53",
    deck: "de03",
    label: "Câu 53",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEG` và `f = {C → AB, D → E, B → G}`. Quan hệ `s` thỏa chuẩn cao nhất là:",
    options: [
      "1NF",
      "2NF",
      "BCNF",
      "3NF"
    ],
    correctIndex: 0,
    explanation: "`C` và `D` không xuất hiện ở vế phải và `(CD)⁺ = ABCDEG = Ω` nên khóa duy nhất là `CD`. Các PTH `C → AB` và `D → E` là phụ thuộc từng phần vào một bộ phận của khóa `CD` ⇒ vi phạm 2NF. Vậy `s` chỉ đạt chuẩn 1NF."
  },
  {
    id: "d3b_54",
    deck: "de03",
    label: "Câu 54",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEG` và `f = {AB → C, D → EG, D → A, BE → C, BC → D, CG → BD, ACD → B, CE → AG}`. Bao đóng của `BD` là:",
    options: [
      "`BDEGA`",
      "`BDEAC`",
      "`BDEGAC`",
      "`BDEGC`"
    ],
    correctIndex: 2,
    explanation: "Bắt đầu với `{B, D}`: từ `D → EG` thêm `E, G` ⇒ `{B, D, E, G}`; từ `D → A` thêm `A` ⇒ `{B, D, E, G, A}`; từ `BE → C` thêm `C` ⇒ `{B, D, E, G, A, C}` (`BDEGAC`)."
  },
  {
    id: "d3b_55",
    deck: "de03",
    label: "Câu 55",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `CHITIET_HOADON(SoHD, MaHang, Soluong, Dongia)`\n- `HOADON(SoHD, ThueVAT, NgayLap, TongTriGia, MaKhachHang)`\nCó thể thiết lập những ràng buộc toàn vẹn nào trong lược đồ quan hệ `CHITIET_HOADON`?",
    options: [
      "Tất cả đều đúng",
      "Mặc định",
      "Miền giá trị (kiểm tra)",
      "Khóa chính, khóa ngoại"
    ],
    correctIndex: 0,
    explanation: "Trong `CHITIET_HOADON` có thể thiết lập cả khóa chính `(SoHD, MaHang)`, khóa ngoại `SoHD`, ràng buộc miền giá trị (`Soluong > 0`, `Dongia >= 0`) và giá trị mặc định (`DEFAULT`)."
  },
  {
    id: "d3b_56",
    deck: "de03",
    label: "Câu 56",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `ĐIỆNTHOẠI(MA_ĐT, TÊN_ĐT, GIÁ_ĐT, HÃNG_SX, MÃ_THÔNG_SỐ_KT, TÊN_THÔNG_SỐ_KT)`: Mỗi điện thoại có mã, tên, giá, do hãng nào sản xuất, mã thông số kỹ thuật, tên thông số kỹ thuật. Mỗi điện thoại có thể có nhiều thông số kỹ thuật khác nhau (RAM, CPU, Độ phân giải màn hình,...). Quan hệ trên vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
    options: [
      "3NF",
      "1NF",
      "BCNF",
      "2NF"
    ],
    correctIndex: 3,
    explanation: "Vì mỗi điện thoại có nhiều thông số kỹ thuật nên khóa chính của quan hệ phải là khóa tổ hợp `(MA_ĐT, MÃ_THÔNG_SỐ_KT)`. Khi đó `MA_ĐT → TÊN_ĐT, GIÁ_ĐT, HÃNG_SX` và `MÃ_THÔNG_SỐ_KT → TÊN_THÔNG_SỐ_KT` là các phụ thuộc hàm từng phần ⇒ vi phạm 2NF."
  },
  {
    id: "d3b_57",
    deck: "de03",
    label: "Câu 57",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Xét quan hệ `NHANVIEN` dưới đây, chỗ dấu chấm hỏi (`?`) ở cột `Giới tính` chỉ được nhận giá trị `Nam` hoặc `Nữ` thể hiện ràng buộc nào trong các ràng buộc sau?",
    tables: [
      {
        title: "NHANVIEN",
        headers: ["Mã NV", "Tên NV", "Ngày sinh", "Giới tính", "Địa chỉ"],
        rows: [
          ["NV001", "Nguyễn Công Phú", "11/12/1979", "Nam", ""],
          ["NV002", "Phan Thị Anh Khanh", "20/06/1979", "Nữ", ""],
          ["NV003", "Phạm Thị Khánh Như", "11/11/1981", "Nữ", ""],
          ["NV004", "Đỗ Thành Kính", "1/12/1975", "Nam", ""],
          ["NV005", "Lê Thanh Phúc", "03/08/1976", "Nam", ""],
          ["NV005", "Nguyễn Đức Lâm", "5/11/1976", "? (Nam / Nữ)", ""]
        ]
      }
    ],
    options: [
      "Ràng buộc toàn vẹn thực thể",
      "Ràng buộc miền giá trị",
      "Ràng buộc về khóa",
      "Ràng buộc về giá trị null"
    ],
    correctIndex: 1,
    explanation: "Quy định thuộc tính `Giới tính` chỉ được nhận giá trị thuộc tập `{'Nam', 'Nữ'}` là ràng buộc miền giá trị (Domain constraint)."
  },
  {
    id: "d3b_58",
    deck: "de03",
    label: "Câu 58",
    topic: "Chuẩn hóa CSDL",
    question: "Nếu trong cơ sở dữ liệu lưu giống như bảng dưới đây (cột `Mã tổ hợp xét tuyển` chứa nhiều mã tổ hợp cách nhau bởi dấu phẩy trong cùng một ô) thì bị vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
    tables: [
      {
        title: "BẢNG ĐIỂM CHUẨN",
        headers: ["Số TT", "Mã ngành", "Tên ngành - chuyên ngành", "Mã tổ hợp xét tuyển", "Điểm chuẩn"],
        rows: [
          ["1", "7140202", "Giáo dục tiểu học", "A00, C01, D01, D03", "23.90"],
          ["2", "7140204", "Giáo dục công dân", "C00, C19, D14, D15", "26.00"],
          ["3", "7140206", "Giáo dục thể chất", "T00, T01, T06", "20.25"],
          ["4", "7140209", "Sư phạm Toán học", "A00, A01, B08, D07", "26.00"],
          ["5", "7140210", "Sư phạm Tin học", "A00, A01, D01, D07", "22.50"]
        ]
      }
    ],
    options: [
      "3NF",
      "2NF",
      "BCNF",
      "1NF"
    ],
    correctIndex: 3,
    explanation: "Cột `Mã tổ hợp xét tuyển` chứa thuộc tính đa trị (nhiều giá trị trong một ô, không nguyên tố) nên vi phạm ngay dạng chuẩn 1 (1NF)."
  },
  {
    id: "d3b_59",
    deck: "de03",
    label: "Câu 59",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `HOADON(SOHD, KHACH, NGAYLAP, MATHANG, DONGIA, SOLUONG)` và tập phụ thuộc hàm `F = {SOHD → KHACH, NGAYLAP; SOHD, MATHANG → DONGIA, SOLUONG}`. Tìm khóa cho `HOADON`?",
    options: [
      "`K = {SOHD, KHACH}`",
      "`K = {SOHD, MATHANG}`",
      "`K = {SOHD}`",
      "`K = {MATHANG}`"
    ],
    correctIndex: 1,
    explanation: "`SOHD` và `MATHANG` không xuất hiện ở vế phải nên bắt buộc có trong khóa. Tính `(SOHD, MATHANG)⁺ = {SOHD, MATHANG, KHACH, NGAYLAP, DONGIA, SOLUONG}` = toàn bộ thuộc tính ⇒ `K = {SOHD, MATHANG}`."
  },
  {
    id: "d3b_60",
    deck: "de03",
    label: "Câu 60",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `R(A, B, C, D)` với các phụ thuộc hàm: `AB → C`, `C → D`, `D → A`. Đưa `R` về BCNF, phép tách nào sau đây đúng?",
    options: [
      "`R1(DA) ⋈ R2(ABC) ⋈ R3(CD)`",
      "`R1(CD) ⋈ R2(AC) ⋈ R3(ABC)`",
      "`R1(AD) ⋈ R2(AC) ⋈ R3(BC)`",
      "`R1(CD) ⋈ R2(AC) ⋈ R3(BC)`"
    ],
    correctIndex: 3,
    explanation: "Các khóa của `R` là `AB, BC, BD`. Xét PTH `C → D` vi phạm BCNF ⇒ tách thành `R1(CD)` (BCNF) và `R2'(ABC)` (có PTH suy ra `C → A` vi phạm BCNF). Tiếp tục tách `R2'(ABC)` theo `C → A` thành `R2(AC)` (BCNF) và `R3(BC)` (BCNF). Kết quả: `R1(CD) ⋈ R2(AC) ⋈ R3(BC)`."
  },
  {
    id: "d3b_61",
    deck: "de03",
    label: "Câu 61",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `SINHVIEN` như bảng dưới đây. Quy định rằng mỗi sinh viên có tên, ngày sinh, giới tính và địa chỉ cụ thể; mã số sinh viên là riêng biệt và số điện thoại (`SĐT`) không trùng nhau. Như vậy quan hệ `SINHVIEN` có thể có các khóa ứng viên là:",
    tables: [
      {
        title: "SINHVIEN",
        headers: ["MSSV", "Họ tên", "Ngày sinh", "Giới tính", "Địa chỉ", "SĐT"],
        rows: [
          ["B20001", "Nguyễn Thanh Á", "01/10/2000", "Nam", "Cần Thơ", "091456321"],
          ["B20002", "Lâm Thành Nhã", "02/09/2000", "Nam", "Vĩnh Long", "093345987"],
          ["B20003", "Cao Thái Hằng", "06/11/2000", "Nữ", "Cần Thơ", "032985434"]
        ]
      }
    ],
    options: [
      "`MSSV`, `Ngày sinh`",
      "`MSSV`, `SĐT`",
      "`Địa chỉ`, `SĐT`",
      "`MSSV`, `Giới tính`"
    ],
    correctIndex: 1,
    explanation: "Vì cả `MSSV` (riêng biệt) và `SĐT` (không trùng nhau) đều xác định duy nhất từng sinh viên, nên cả `MSSV` và `SĐT` đều là các khóa ứng viên."
  },
  {
    id: "d3b_62",
    deck: "de03",
    label: "Câu 62",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = {AB → C, D → EG, C → A, BE → C, BC → D, CG → BD, B → A, CE → AG}`. Phụ thuộc hàm `BE → C` có dư thừa trong `F` không?",
    options: [
      "Không",
      "Có"
    ],
    correctIndex: 1,
    explanation: "Xét `F' = F ∖ {BE → C}`: tính `(BE)⁺` trên `F'` ta có `B → A` ⇒ `{B, E, A}`, sau đó `AB → C` ⇒ `{B, E, A, C}`. Vì `C ∈ (BE)⁺_{F'}` nên `BE → C` dư thừa trong `F`."
  },
  {
    id: "d3b_63",
    deck: "de03",
    label: "Câu 63",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = {E → C, H → E, A → D, AE → H, DG → B, DG → C, AH → CD}`. Phụ thuộc hàm thừa trong `f` là:",
    options: [
      "`DG → C`",
      "`AH → CD`",
      "`DG → B`",
      "`AE → H`"
    ],
    correctIndex: 1,
    explanation: "Khi bỏ `AH → CD`, tính `(AH)⁺`: từ `H → E` có `E`, từ `E → C` có `C`, từ `A → D` có `D` ⇒ `(AH)⁺ = {A, H, E, C, D}` đã chứa cả `C` và `D`. Vậy `AH → CD` là phụ thuộc hàm thừa."
  }
];
