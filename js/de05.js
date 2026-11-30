window.CSDL_DE05 = [
  {
    id: "d5_1",
    deck: "de05",
    label: "Câu 1",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL quan hệ (khóa chính in đậm):\n- `HANGHOA(MH, tenhang, DVT, loaihang)`\n- `KHACHHANG(MAKH, hoten, dchi, sdt)`\n- `HOADON(SDH, ngaylap, tongTriGia, MAKH)`\n- `CHITIETHD(SDH, MH, SL, dongia)`\n\nTìm thông tin của các hóa đơn có tổng trị giá hơn 1 triệu đồng được lập trong tháng 3 năm 2021. Câu trả lời nào sau đây **không đúng**?",
    options: [
      "(σ_{tongTriGia>1000000}(HOADON)) ∪ (σ_{ngaylap>='1/3/2021' ∧ ngaylap<='31/3/2021'}(HOADON))",
      "σ_{tongTriGia>1000000 ∧ ngaylap>='1/3/2021' ∧ ngaylap<='31/3/2021'}(HOADON)",
      "(σ_{tongTriGia>1000000}(HOADON)) ∩ (σ_{ngaylap>='1/3/2021' ∧ ngaylap<='31/3/2021'}(HOADON))",
      "π_{SHD}(σ_{tongTriGia>1000000}(HOADON)) * (σ_{ngaylap>='1/3/2021' ∧ ngaylap<='31/3/2021'}(HOADON))"
    ],
    correctIndex: 0,
    explanation: "Phép hội (`∪`) mang ý nghĩa HOẶC (tổng trị giá > 1 triệu HOẶC lập trong tháng 3/2021), không phải đồng thời cả hai điều kiện (VÀ). Các phương án còn lại đều dùng phép hội tụ điều kiện (`∧`), phép giao (`∩`), hoặc kết nối tự nhiên trên khóa chính nên đều đúng."
  },
  {
    id: "d5_2",
    deck: "de05",
    label: "Câu 2",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Với `r`, `s` lần lượt là một quan hệ của `DATHANG`, `KHACH`:\n- `DATHANG(SOHD, MAHANG, SLDAT, NGAYDH, MAKH)`\n- `KHACH(MAKH, TENKH, DCKH, DT)`\n\n`R` là ràng buộc toàn vẹn thỏa điều kiện: `r[MAKH] ⊆ s[MAKH]`.\nVậy `R` là ràng buộc nào trong các ràng buộc sau?",
    options: [
      "R là ràng buộc khóa chính",
      "R là ràng buộc khóa ngoại",
      "R là ràng buộc miền giá trị",
      "Tất cả đều sai"
    ],
    correctIndex: 1,
    explanation: "Điều kiện `r[MAKH] ⊆ s[MAKH]` yêu cầu mọi giá trị `MAKH` trong `DATHANG` đều phải tồn tại trong khóa chính `MAKH` của bảng `KHACH`, đây chính là định nghĩa của ràng buộc khóa ngoại (toàn vẹn tham chiếu)."
  },
  {
    id: "d5_3",
    deck: "de05",
    label: "Câu 3",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho định nghĩa của bảng người dẫn chương trình `NGUOI_DAN` như sau. Thêm 1 dòng mới vào bảng `NGUOI_DAN` thì những ràng buộc nào sau đây cần được kiểm tra?",
    code: "CREATE TABLE NGUOI_DAN (\n  MA_ND CHAR(2) PRIMARY KEY,\n  hoten VARCHAR(20) NOT NULL,\n  phai CHAR(1) CHECK (PHAI IN ('F', 'M'))\n);",
    options: [
      "Khóa chính, Miền giá trị, Ràng buộc toàn vẹn tham chiếu",
      "Khóa chính, Miền giá trị",
      "Miền giá trị, Ràng buộc toàn vẹn tham chiếu",
      "Khóa chính, Ràng buộc toàn vẹn tham chiếu"
    ],
    correctIndex: 1,
    explanation: "Bảng `NGUOI_DAN` có khóa chính (`PRIMARY KEY`), ràng buộc miền giá trị (`CHAR`, `VARCHAR`, `NOT NULL`, `CHECK (PHAI IN ('F', 'M'))`) và không có bất kỳ khóa ngoại nào, nên không cần kiểm tra toàn vẹn tham chiếu."
  },
  {
    id: "d5_4",
    deck: "de05",
    label: "Câu 4",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = CSZ` và `f = {CS → Z, Z → C}`. Quan hệ `s` thỏa chuẩn cao nhất là:",
    options: [
      "BCNF",
      "2NF",
      "1NF",
      "3NF"
    ],
    correctIndex: 3,
    explanation: "Các khóa ứng viên của `s` là `CS` và `ZS`, nên mọi thuộc tính `C, S, Z` đều là thuộc tính khóa. Do đó `s` đạt chuẩn 3NF. Tuy nhiên `Z → C` có vế trái `Z` không phải siêu khóa nên vi phạm BCNF. Chuẩn cao nhất là 3NF."
  },
  {
    id: "d5_5",
    deck: "de05",
    label: "Câu 5",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = {A → C, B → H, CG → HI, AB → I}`.\nPhụ thuộc hàm `AB → CH` có thể được suy diễn từ `F` không? (hay nói cách khác, có thể chứng minh `AB → CH` từ `F` không?)",
    options: [
      "Không",
      "Có"
    ],
    correctIndex: 1,
    explanation: "Tính bao đóng `(AB)+`: từ `A → C` thêm `C`, từ `B → H` thêm `H`, từ `AB → I` thêm `I`, suy ra `(AB)+ = {A, B, C, H, I}` chứa `CH`. Vậy `AB → CH` suy diễn được từ `F`."
  },
  {
    id: "d5_6",
    deck: "de05",
    label: "Câu 6",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các lệnh tạo bảng dưới đây. Giả sử rằng bảng `Phongban` và `Lamviec` đều có dòng dữ liệu có mã `MaP = '001'`. Lệnh xóa dòng dữ liệu với `MaP = '001'` trong bảng `Phongban` có thực hiện được không? Vì sao?",
    code: "CREATE TABLE phongban (\n  MaP CHAR(3) PRIMARY KEY,\n  tenphong VARCHAR(15) NOT NULL\n);\n\nCREATE TABLE duan (\n  MaDA CHAR(3) PRIMARY KEY,\n  tenduan VARCHAR(15) NOT NULL\n);\n\nCREATE TABLE lamviec (\n  MaDA CHAR(3) REFERENCES Duan(MaDA) ON DELETE SET NULL,\n  MaP CHAR(3) REFERENCES Phongban(MaP) ON DELETE SET NULL,\n  Sogio SMALLINT NOT NULL,\n  PRIMARY KEY (MaDA, MaP)\n);",
    options: [
      "Dòng dữ liệu với MaP='001' có thể xóa vì khi xóa, dòng tương ứng có MaP='001' trong Lamviec cũng sẽ được xóa theo",
      "Dòng dữ liệu với MaP='001' trong bảng Phongban có thể xóa vì khi xóa dòng này, giá trị MaP='001' trong Lamviec sẽ thay bằng Null",
      "Dòng dữ liệu với MaP='001' không thể xóa vì khi xóa, giá trị MaP trong bảng Lamviec sẽ thay bằng Null. Điều này không thể thực hiện do cột MaP trong Lamviec là cột khóa chính nên không thể mang giá trị null",
      "Dòng dữ liệu với MaP='001' không thể xóa vì mặc định không được phép xóa dữ liệu ở bảng Phongban khi bảng Lamviec có dữ liệu tương ứng"
    ],
    correctIndex: 2,
    explanation: "Khi xóa `MaP = '001'` ở `Phongban`, hành động `ON DELETE SET NULL` sẽ gán `MaP = NULL` ở `Lamviec`. Tuy nhiên `MaP` là một phần của khóa chính `(MaDA, MaP)` nên không được phép nhận giá trị `NULL` (vi phạm toàn vẹn thực thể) → lệnh xóa bị từ chối."
  },
  {
    id: "d5_7",
    deck: "de05",
    label: "Câu 7",
    topic: "Truy vấn SQL",
    question: "Cho các dữ liệu trong các bảng `MONHOC`, `SINHVIEN`, `DIEMTHI` như bên dưới. Câu lệnh SQL sau có ý nghĩa gì?",
    code: "SELECT a.Ma_Sv, HoTen, COUNT(*) AS 'ABC'\nFROM SINHVIEN a, DIEMTHI b\nWHERE a.Ma_Sv = b.Ma_Sv\nGROUP BY a.Ma_Sv, HoTen",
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
    options: [
      "Chi tiết thông tin sinh viên",
      "Tổng số điểm thi của mỗi sinh viên",
      "Tổng số lần thi của mỗi sinh viên",
      "Tổng số sinh viên"
    ],
    correctIndex: 2,
    explanation: "Mỗi dòng trong bảng `DIEMTHI` ứng với một lần thi của sinh viên. Khi kết nối `SINHVIEN` với `DIEMTHI` theo `Ma_Sv` rồi gom nhóm theo `(a.Ma_Sv, HoTen)`, `COUNT(*)` sẽ đếm tổng số lần thi của mỗi sinh viên."
  },
  {
    id: "d5_8",
    deck: "de05",
    label: "Câu 8",
    topic: "Truy vấn SQL",
    question: "Ngôn ngữ thao tác dữ liệu (DML) chứa lệnh nào sau đây?",
    options: [
      "MODIFY, CASCADE, UNION, INTERSECT",
      "SELECT, INSERT, UPDATE, DELETE",
      "GRANT, REVOKE",
      "CREATE, ALTER, DROP"
    ],
    correctIndex: 1,
    explanation: "DML (Data Manipulation Language) gồm các lệnh thao tác dữ liệu `SELECT`, `INSERT`, `UPDATE`, `DELETE`. (`CREATE, ALTER, DROP` là DDL; `GRANT, REVOKE` là DCL)."
  },
  {
    id: "d5_9",
    deck: "de05",
    label: "Câu 9",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = {E → C, H → E, A → D, AE → H, DG → B, DG → C, AH → CD}`. Phụ thuộc hàm thừa trong `f` là:",
    options: [
      "DG → B",
      "AE → H",
      "AH → CD",
      "DG → C"
    ],
    correctIndex: 2,
    explanation: "Xét tập `f' = f ∖ {AH → CD}`: tính bao đóng `(AH)+` theo `f'`, ta có `A → D` và `H → E → C`, suy ra `(AH)+ = {A, H, D, E, C}` chứa `CD`. Do đó `AH → CD` là phụ thuộc hàm thừa."
  },
  {
    id: "d5_10",
    deck: "de05",
    label: "Câu 10",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `MÔN(mã môn, tên môn, số tín chỉ, họ tên giáo viên, địa chỉ giáo viên)`. Tập thuộc tính nào sau đây làm cho quan hệ `MÔN` không thỏa chuẩn 2?",
    options: [
      "Họ tên giáo viên, địa chỉ giáo viên",
      "mã môn",
      "số tín chỉ",
      "tên môn"
    ],
    correctIndex: 0,
    explanation: "Các thuộc tính `tên môn`, `số tín chỉ` phụ thuộc vào `mã môn`, còn nhóm thuộc tính `họ tên giáo viên, địa chỉ giáo viên` thuộc về thực thể giáo viên (gây phụ thuộc không đầy đủ/bắc cầu khi gộp chung vào quan hệ `MÔN`). Đây cũng là tập thuộc tính duy nhất gây vi phạm chuẩn hóa trong quan hệ."
  },
  {
    id: "d5_11",
    deck: "de05",
    label: "Câu 11",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `DIEMTHI(Ma_Sv, Ma_Mon, Lan_Thi, Diem)` như bảng bên dưới. Quan hệ có phụ thuộc hàm nào sau đây?",
    tables: [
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
      "Không câu nào đúng",
      "Diem → Lan_Thi",
      "Ma_Sv, Ma_Mon → Diem",
      "Ma_Sv, Ma_Mon, Lan_Thi → Diem"
    ],
    correctIndex: 3,
    explanation: "Cặp `(SV02, CT185)` có 2 giá trị điểm khác nhau (`2` ở lần 1 và `7` ở lần 2) nên `Ma_Sv, Ma_Mon → Diem` sai. Về ngữ nghĩa, mỗi sinh viên thi một môn ở một lần thi cụ thể chỉ có duy nhất một điểm số nên `Ma_Sv, Ma_Mon, Lan_Thi → Diem` là phụ thuộc hàm đúng."
  },
  {
    id: "d5_12",
    deck: "de05",
    label: "Câu 12",
    topic: "Truy vấn SQL",
    question: "Cho định nghĩa của bảng người dẫn chương trình `NGUOI_DAN` như sau. Lệnh nào sau đây đúng?",
    code: "CREATE TABLE NGUOI_DAN (\n  MA_ND CHAR(2) PRIMARY KEY,\n  hoten VARCHAR(20) NOT NULL,\n  phai CHAR(1) CHECK (PHAI IN ('F', 'M'))\n);",
    options: [
      "INSERT INTO NGUOI_DAN VALUES ('01', 'Nguyễn Ánh', '0');",
      "INSERT INTO NGUOI_DAN VALUES ('01', 'Nguyễn Ánh');",
      "INSERT INTO NGUOI_DAN(MA_ND, hoten) VALUES ('01', 'Nguyễn Ánh');",
      "INSERT INTO NGUOI_DAN(MA_ND, phai) VALUES ('01', 'M');"
    ],
    correctIndex: 2,
    explanation: "Phương án A vi phạm `CHECK (PHAI IN ('F', 'M'))` vì giá trị `'0'`. Phương án B thiếu cột thứ 3 khi không liệt kê tên cột. Phương án D thiếu `hoten` vốn có ràng buộc `NOT NULL`. Phương án C hợp lệ vì cột `phai` được phép `NULL`."
  },
  {
    id: "d5_13",
    deck: "de05",
    label: "Câu 13",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `SINHVIEN(MASV, hoten, namsinh)` chứa các thông tin về sinh viên bao gồm mã số sinh viên, họ tên và năm sinh. Câu lệnh nào sau đây sinh ra lỗi?",
    isCodeOptions: true,
    options: [
      "SELECT MASV, hoten\nFROM SINHVIEN\nGROUP BY MASV HAVING NAMSINH = 1980;",
      "SELECT MASV, hoten\nFROM SINHVIEN\nWHERE HOTEN LIKE %Diem%;",
      "SELECT MASV, count(*)\nFROM SINHVIEN\nWHERE NAMSINH = (SELECT MAX(NAMSINH) FROM SINHVIEN);",
      "Tất cả các câu lệnh đều sinh ra lỗi"
    ],
    correctIndex: 3,
    explanation: "Cả 3 câu lệnh đều sai cú pháp SQL chuẩn: (A) `hoten` và `NAMSINH` không nằm trong `GROUP BY` hay hàm tổng hợp; (B) chuỗi `%Diem%` thiếu dấu nháy đơn `'...'`; (C) chọn `MASV` cùng hàm tổng hợp `count(*)` nhưng không có `GROUP BY`."
  },
  {
    id: "d5_14",
    deck: "de05",
    label: "Câu 14",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách:\n- `THELOAI(MaTL, TenTL)`\n- `DOCGIA(MaDG, TenTG, DiachiDG)`\n- `SACH(MaSach, TenSach, NamXB, MaTL)`\n- `MUON(MaDG, MaSach, Ngaymuon, Ngaytra)`\n\nBiểu thức đại số sau đây trả lời cho câu hỏi nào?",
    code: "ρ_{K(MaTL, sosach)}( _{MaTL}G_{COUNT(MaSach)}(SACH * MUON) )\na ← MAX_{sosach}(K)\nπ_{TenTL}(THELOAI * σ_{sosach=a}(K))",
    options: [
      "Tìm tên thể loại của quyển sách mà quyển sách đó được nhiều độc giả mượn nhất",
      "Tìm tên thể loại có nhiều sách nhất",
      "Tìm tất cả những quyển sách thuộc tất cả các thể loại",
      "Tìm tên thể loại mà sách của thể loại đó được mượn nhiều nhất"
    ],
    correctIndex: 3,
    explanation: "`SACH * MUON` nối thông tin sách với các lượt mượn, sau đó gom nhóm theo `MaTL` và đếm `COUNT(MaSach)` để tính tổng lượt mượn theo từng thể loại, rồi lấy `MAX` và chiếu ra `TenTL` → tìm tên thể loại có sách được mượn nhiều nhất."
  },
  {
    id: "d5_15",
    deck: "de05",
    label: "Câu 15",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEFG` và `f = {A → C, AB → DE, AB → CDF, AC → G}`. Phủ tối thiểu của `f` là:",
    options: [
      "{A → C, AB → D, AB → E, AB → F, A → G}",
      "{A → C, AB → D, AB → E, AB → F, AC → G}",
      "{A → C, AB → D, AB → E, AB → DF, C → G}",
      "{A → C, AB → DE, AB → E, AB → F, A → G}"
    ],
    correctIndex: 0,
    explanation: "Tách vế phải: `{A → C, AB → D, AB → E, AB → C, AB → F, AC → G}`. Bỏ `AB → C` vì thừa (suy ra từ `A → C`). Trong `AC → G`, vì `A → C` nên `C` thừa ở vế trái, rút gọn thành `A → G`. Không còn thuộc tính/PTH thừa → phủ tối thiểu là `{A → C, AB → D, AB → E, AB → F, A → G}`."
  },
  {
    id: "d5_16",
    deck: "de05",
    label: "Câu 16",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Xét bảng quan hệ nhân viên bên dưới, tại ô có dấu chấm hỏi (`?`) thuộc cột `Giới tính` có hai mũi tên chỉ ra hai giá trị hợp lệ là `Nam` hoặc `Nữ`. Chỗ dấu chấm hỏi (`?`) thể hiện ràng buộc nào trong các ràng buộc sau?",
    tables: [
      {
        title: "NHANVIEN",
        headers: ["MS NV", "Tên NV", "Ngày sinh", "Giới tính", "Địa chỉ"],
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
      "Ràng buộc về giá trị null",
      "Ràng buộc miền giá trị",
      "Ràng buộc toàn vẹn thực thể",
      "Ràng buộc về khóa"
    ],
    correctIndex: 1,
    explanation: "Dấu `?` ở cột `Giới tính` cùng hai nhánh giá trị `Nam` và `Nữ` biểu diễn tập giá trị hợp lệ mà thuộc tính `Giới tính` được phép nhận, tức là **ràng buộc miền giá trị** (Domain Constraint)."
  },
  {
    id: "d5_17",
    deck: "de05",
    label: "Câu 17",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(A, B, C, D, E)` và các phụ thuộc hàm: `AB → C, C → D, BD → E`.\nTập thuộc tính nào sau đây **không** xác định `E`?",
    options: [
      "BE",
      "ABC",
      "BCD",
      "AC"
    ],
    correctIndex: 3,
    explanation: "Tính bao đóng từng tập:\n- `(BE)+ = {B, E}` (chứa `E`).\n- `(ABC)+ = {A, B, C, D, E}` (chứa `E`).\n- `(BCD)+ = {B, C, D, E}` (chứa `E`).\n- `(AC)+ = {A, C, D}` (không chứa `E`). Vậy `AC` không xác định `E`."
  },
  {
    id: "d5_18",
    deck: "de05",
    label: "Câu 18",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ gồm 02 quan hệ:\n- `LOAIXE(MaLoai, TenLoai)`: Thông tin loại xe gồm mã và tên (ví dụ: xe 2 bánh, xe 04 bánh...).\n- `XE(MaXe, TenXe, Mauxe, MaNSX, TenNSX, MaLoai)`: Thông tin xe gồm mã xe, tên xe, màu xe, mã và tên nhà sản xuất (ví dụ: Honda, Toyota...). Mỗi xe thuộc một loại và do một nhà sản xuất làm ra.\n\nLược đồ trên tồn tại phụ thuộc hàm nào?",
    options: [
      "Phụ thuộc hàm không khóa",
      "Phụ thuộc hàm từng phần",
      "Phụ thuộc hàm đa trị",
      "Phụ thuộc hàm truyền"
    ],
    correctIndex: 3,
    explanation: "Trong quan hệ `XE`, khóa chính là `MaXe`, ta có `MaXe → MaNSX` và `MaNSX → TenNSX` (với `MaNSX` không phải khóa), suy ra tồn tại **phụ thuộc hàm truyền (bắc cầu)** `MaXe → TenNSX`."
  },
  {
    id: "d5_19",
    deck: "de05",
    label: "Câu 19",
    topic: "Mô hình ER & Thiết kế",
    question: "Trong quan hệ `EMPLOYEE`, có một nhân viên mã 120 không có số điện thoại, do đó thuộc tính `PHONE` của nhân viên này sẽ được gán giá trị?",
    options: [
      "Chuỗi rỗng",
      "NULL",
      "0",
      "Unknow"
    ],
    correctIndex: 1,
    explanation: "Trong mô hình CSDL quan hệ, giá trị `NULL` dùng để biểu diễn trường hợp không có giá trị (not applicable) hoặc chưa biết giá trị của một thuộc tính."
  },
  {
    id: "d5_20",
    deck: "de05",
    label: "Câu 20",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = {AB → D, B → C, AE → B, A → D, D → EF}`.\nPhụ thuộc hàm nào sau đây là phụ thuộc hàm thừa trong tập `F` đã cho?",
    options: [
      "AB → D",
      "AE → B",
      "B → C",
      "A → D"
    ],
    correctIndex: 0,
    explanation: "Vì đã có `A → D` trong `F`, theo luật tăng trưởng suy ra ngay `AB → D`. Do đó `AB → D` là phụ thuộc hàm thừa."
  },
  {
    id: "d5_21",
    deck: "de05",
    label: "Câu 21",
    topic: "Chuẩn hóa CSDL",
    question: "Lược đồ quan hệ `s = (Ω, f)` nào sau đây thỏa **3NF**?",
    options: [
      "Ω = TUVXYZ, f = {TU → R, V → Z, UZ → T, TX → V, UV → X}",
      "Ω = ABCDEG, f = {A → D, A → E, A → G, B → C, DEG → B}",
      "Ω = ABCDEG, f = {AB → C, AC → D, D → EG, G → B, A → D, CG → A}",
      "Ω = ABCDEGH, f = {H → E, AE → H, DG → B, DG → C, A → D, E → C}"
    ],
    correctIndex: 0,
    explanation: "Kiểm tra từng lược đồ:\n- (A): Các khóa ứng viên là `UYV`, `UYTX`, `UYXZ` → mọi thuộc tính `T, U, V, X, Y, Z` đều là thuộc tính khóa, nên mọi PTH trên `Ω` đều thỏa 3NF.\n- (B): Khóa duy nhất là `A`, `B → C` vi phạm 3NF (`B` không là siêu khóa, `C` không là thuộc tính khóa).\n- (C): Khóa là `A` và `CG`, `E` không xuất hiện ở vế trái nên không phải thuộc tính khóa; `D → EG` có `D+ = DEGB` không là siêu khóa → vi phạm 3NF.\n- (D): Khóa là `AGH` và `AGE`, `DG → B` vi phạm 3NF."
  },
  {
    id: "d5_22",
    deck: "de05",
    label: "Câu 22",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(A, B, C, D, E, F, G, H)` với các PTH sau:\n`A → B, CH → A, B → E, BD → C, EG → H, DE → F`.\nPTH nào sau đây được suy diễn từ `F`?",
    options: [
      "CEG → AB",
      "ADE → CH",
      "CDE → AF",
      "BCD → FH"
    ],
    correctIndex: 0,
    explanation: "Tính bao đóng `(CEG)+`: từ `EG → H` thêm `H`; có `CH` nên từ `CH → A` thêm `A`; từ `A → B` thêm `B` → `(CEG)+ = {C, E, G, H, A, B}` chứa `AB`. Các phương án còn lại đều không suy ra được vế phải."
  },
  {
    id: "d5_23",
    deck: "de05",
    label: "Câu 23",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `THUOC(ma_thuoc, ten_thuoc, nha_san_xuat, chi_dinh, loai, solo, ngaysx, hansudung)`.\nBiết rằng mỗi thuốc có một mã, tên, do một nhà sản xuất sản xuất, chỉ định dùng thuốc, loại thuốc. Mỗi thuốc sẽ được sản xuất theo các lô khác nhau. Mỗi lô thuốc có số lô, ngày sản xuất và ngày hết hạn.\nQuan hệ này thỏa dạng chuẩn cao nhất nào?",
    options: [
      "Dạng 3NF",
      "Dạng 2NF",
      "Dạng BCNF",
      "Dạng 1NF"
    ],
    correctIndex: 3,
    explanation: "Khóa chính của `THUOC` là `(ma_thuoc, solo)`. Các thuộc tính `ten_thuoc, nha_san_xuat, chi_dinh, loai` chỉ phụ thuộc vào một phần khóa là `ma_thuoc` (phụ thuộc hàm từng phần) → vi phạm 2NF. Do đó chuẩn cao nhất là 1NF."
  },
  {
    id: "d5_24",
    deck: "de05",
    label: "Câu 24",
    topic: "Chuẩn hóa CSDL",
    question: "Xem xét `Bảng 1` với các phụ thuộc hàm `F = {Mã thành viên → Họ Tên, Địa chỉ; Họ Tên → Xưng danh}` và Khóa `{Mã thành viên}`.\nKết quả phân chia bảng nào sau đây để `Bảng 1` thỏa dạng chuẩn **3NF**?",
    tables: [
      {
        title: "Bảng 1",
        headers: ["Mã thành viên", "Họ Tên", "Địa chỉ", "Xưng danh"],
        rows: [
          ["1", "Janet Jones", "First Street Plot No 4", "Ms."],
          ["2", "Robert Phil", "3rd Street 34", "Mr."],
          ["3", "Robert Phil", "5rd Avenue", "Mr."]
        ]
      }
    ],
    options: [
      "R1(Mã thành viên, Họ Tên, Địa chỉ) và R2(Mã thành viên, Xưng danh)",
      "Không thể phân chia bảng",
      "R1(Mã thành viên, Họ Tên) và R2(Họ Tên, Địa chỉ, Xưng danh)",
      "R1(Mã thành viên, Họ Tên, Địa chỉ) và R2(Họ Tên, Xưng danh)"
    ],
    correctIndex: 3,
    explanation: "Vì có phụ thuộc bắc cầu `Mã thành viên → Họ Tên → Xưng danh`, ta tách PTH vi phạm `Họ Tên → Xưng danh` thành `R2(Họ Tên, Xưng danh)` và giữ lại `R1(Mã thành viên, Họ Tên, Địa chỉ)`. Phép tách bảo toàn thông tin và bảo toàn phụ thuộc hàm, cả hai bảng đạt 3NF."
  },
  {
    id: "d5_25",
    deck: "de05",
    label: "Câu 25",
    topic: "Đại số quan hệ",
    question: "Cho 2 quan hệ `R` và `S`. `A` là một thuộc tính của `R`. Biểu thức đại số quan hệ `σ_{A='a'}(R ⋈ S)` tương đương biểu thức nào sau đây? Biết rằng `R ⋈ S` tương đương `R` nối kết theta với `S` theo 1 điều kiện nào đó.",
    options: [
      "σ_{A='a'}(R)",
      "σ_{A='a'}(R) ⋈ S",
      "R",
      "σ_{A='a'}(S)"
    ],
    correctIndex: 1,
    explanation: "Theo quy tắc tối ưu hóa biểu thức đại số quan hệ, phép chọn chỉ liên quan đến thuộc tính của `R` (`A ∈ R`) có thể đẩy xuống thực hiện trực tiếp trên `R` trước khi nối kết với `S`: `σ_{A='a'}(R ⋈ S) ≡ σ_{A='a'}(R) ⋈ S`."
  },
  {
    id: "d5_26",
    deck: "de05",
    label: "Câu 26",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ gồm 02 quan hệ như sau:\n- `LOAIHANG(MaLoai, TenLoai)`: Thông tin loại hàng hóa gồm mã loại, tên loại.\n- `MATHANG(MaHang, TenHang, DVT, MaNSX, TenNSX, MaLoai)`: Mỗi mặt hàng có mã hàng, tên hàng, đơn vị tính, do một nhà sản xuất tạo ra gồm mã nhà sản xuất, tên nhà sản xuất, và thuộc một loại hàng nhất định.\n\nLược đồ trên tồn tại phụ thuộc hàm nào?",
    options: [
      "Phụ thuộc hàm truyền (bắc cầu)",
      "Lược đồ đã thỏa các chuẩn",
      "Phụ thuộc hàm từng phần",
      "Phụ thuộc hàm đa trị"
    ],
    correctIndex: 0,
    explanation: "Trong `MATHANG`, khóa chính là `MaHang` và có `MaHang → MaNSX → TenNSX` (`MaNSX` là thuộc tính không khóa), nên tồn tại phụ thuộc hàm truyền (bắc cầu)."
  },
  {
    id: "d5_27",
    deck: "de05",
    label: "Câu 27",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = XYCWQ` và `f = {X → C, Y → Q, CQ → W}`.\nCho `Φ = XYW`. Tập phụ thuộc hàm chiếu trên `Φ` bao gồm các phụ thuộc hàm nào?",
    options: [
      "XY → W, XY → XW, XY → YW",
      "XY → W, XY → YW",
      "XY → W, XY → XW",
      "XY → W"
    ],
    correctIndex: 3,
    explanation: "Xét bao đóng các tập con của `Φ = XYW`:\n- `X+ ∩ Φ = X`, `Y+ ∩ Φ = Y`, `W+ ∩ Φ = W` (chỉ có PTH tầm thường).\n- `(XY)+ = {X, Y, C, Q, W}`, suy ra `(XY)+ ∩ Φ = XYW` → loại bỏ các thuộc tính vế trái được PTH không tầm thường duy nhất là `XY → W`."
  },
  {
    id: "d5_28",
    deck: "de05",
    label: "Câu 28",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(A, B, C, D, E, F, G, H)` với các phụ thuộc hàm: `CH → G, A → BC, B → CFH, E → A, F → EG`. `R` có bao nhiêu khóa ứng viên?",
    options: [
      "4",
      "6",
      "3",
      "5"
    ],
    correctIndex: 0,
    explanation: "Thuộc tính `D` không xuất hiện ở vế phải nên mọi khóa phải chứa `D`. Kiểm tra bao đóng:\n- `(DA)+ = D → A → BC → FH → EG` (tất cả)\n- `(DB)+ = D → B → CFH → EG → A` (tất cả)\n- `(DE)+ = D → E → A → BC → FH → G` (tất cả)\n- `(DF)+ = D → F → EG → A → BC → H` (tất cả)\nCòn `(DCHG)+ = DCHG ≠ R`. Vậy `R` có đúng 4 khóa ứng viên: `AD, BD, ED, FD`."
  },
  {
    id: "d5_29",
    deck: "de05",
    label: "Câu 29",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `TOUR_DULICH(MaTour, TenTour, NgayDi, NgayVe, Gia, MaCongTy, TenCongTy, DiaChiCongTy, SoDT)`.\nMỗi tour du lịch có mã tour là duy nhất, tên tour, ngày đi, ngày về, giá vé cho 1 người, mã công ty cung cấp tour, tên công ty, địa chỉ, số điện thoại.\nPhụ thuộc hàm nào dưới đây là phụ thuộc hàm truyền (bắc cầu)?",
    options: [
      "MaTour → TenTour",
      "MaTour → TenCongTy, DiaChiCongTy, SoDT",
      "MaCongTy → TenCongTy, DiaChiCongTy, SoDT",
      "MaCongTy → TenTour"
    ],
    correctIndex: 1,
    explanation: "Vì `MaTour → MaCongTy` và `MaCongTy → TenCongTy, DiaChiCongTy, SoDT` (với `MaCongTy` không phải siêu khóa và không là tập con của khóa), nên `MaTour → TenCongTy, DiaChiCongTy, SoDT` là phụ thuộc hàm truyền (bắc cầu)."
  },
  {
    id: "d5_30",
    deck: "de05",
    label: "Câu 30",
    topic: "Đại số quan hệ",
    question: "Cho 2 quan hệ `R(A, B, C)` và `S(A, B, C)` với các thể hiện như sau. Bộ nào sau đây là kết quả của `(R - S) ∪ (S - R)`?",
    tables: [
      {
        title: "R(A, B, C)",
        headers: ["A", "B", "C"],
        rows: [
          ["1", "2", "3"],
          ["4", "2", "3"],
          ["4", "5", "6"],
          ["2", "5", "3"],
          ["1", "2", "6"]
        ]
      },
      {
        title: "S(A, B, C)",
        headers: ["A", "B", "C"],
        rows: [
          ["2", "5", "3"],
          ["2", "5", "4"],
          ["4", "5", "6"],
          ["1", "2", "3"]
        ]
      }
    ],
    options: [
      "(2, 5, 3)",
      "(1, 2, 3)",
      "(1, 2, 6)",
      "(2, 2, 3)"
    ],
    correctIndex: 2,
    explanation: "Ta có `R - S = {(4, 2, 3), (1, 2, 6)}` và `S - R = {(2, 5, 4)}`. Suy ra `(R - S) ∪ (S - R) = {(4, 2, 3), (1, 2, 6), (2, 5, 4)}`. Bộ `(1, 2, 6)` thuộc kết quả."
  },
  {
    id: "d5_31",
    deck: "de05",
    label: "Câu 31",
    topic: "Đại số quan hệ",
    question: "Cho 2 quan hệ `R(A, C)` và `S(B, C, D)` với các thể hiện như sau. Bộ nào sau đây là một bộ trong quan hệ kết quả của `R * S`?",
    tables: [
      {
        title: "R(A, C)",
        headers: ["A", "C"],
        rows: [
          ["3", "3"],
          ["6", "4"],
          ["2", "3"],
          ["3", "5"],
          ["7", "1"]
        ]
      },
      {
        title: "S(B, C, D)",
        headers: ["B", "C", "D"],
        rows: [
          ["5", "1", "6"],
          ["1", "5", "8"],
          ["4", "3", "9"]
        ]
      }
    ],
    options: [
      "(3, 1, 5, 8)",
      "(7, 1, 5, 8)",
      "(3, 5, 1, 6)",
      "(2, 3, 1, 6)"
    ],
    correctIndex: 0,
    explanation: "Phép kết tự nhiên `R * S` nối trên thuộc tính chung `C` cho kết quả trên lược đồ `(A, B, C, D)` gồm: `(3, 4, 3, 9)`, `(2, 4, 3, 9)`, `(3, 1, 5, 8)` (từ `R(3,5)` và `S(1,5,8)`), `(7, 5, 1, 6)`. Vậy `(3, 1, 5, 8)` là đáp án đúng."
  },
  {
    id: "d5_32",
    deck: "de05",
    label: "Câu 32",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho quan hệ `LOP` và danh sách học viên (các học viên hiện đều thuộc lớp `K11`). Quan hệ `LOP` định nghĩa ràng buộc \"xóa cascade\" (`ON DELETE CASCADE`) cho thao tác `DELETE` thì dòng `MaLop = 'K13'` có xóa được không?",
    tables: [
      {
        title: "LOP",
        headers: ["MaLop", "TenLop", "SiSo", "MaGVCN"],
        rows: [
          ["K11", "Lớp 1 khóa 1", "11", "GV07"],
          ["K12", "Lớp 2 khóa 1", "12", "GV09"],
          ["K13", "Lớp 3 khóa 1", "13", "GV14"]
        ]
      }
    ],
    options: [
      "Xóa được",
      "Không xóa được"
    ],
    correctIndex: 0,
    explanation: "Dòng `MaLop = 'K13'` vừa không có học viên nào tham chiếu đến, vừa có quy tắc `ON DELETE CASCADE` (tự động xóa các dòng con nếu có), nên hoàn toàn xóa được."
  },
  {
    id: "d5_33",
    deck: "de05",
    label: "Câu 33",
    topic: "Đại số quan hệ",
    question: "Giả sử rằng `R(A, B)` và `S(A, B)` lần lượt là hai lược đồ quan hệ với số bộ là `r` và `s`. Nếu `m` là số bộ dữ liệu trong kết quả của biểu thức `R ∩ S`, khi đó điều kiện nào sau đây là điều kiện đúng với giá trị của `m`?",
    options: [
      "0 ≤ m ≤ min(r, s)",
      "m = min(r, s)",
      "0 ≤ m ≤ r + s",
      "min(r, s) ≤ m ≤ max(r, s)"
    ],
    correctIndex: 0,
    explanation: "Phép giao `R ∩ S` chỉ chứa các bộ xuất hiện đồng thời ở cả `R` và `S`. Ít nhất không có bộ chung nào (`m = 0`) và nhiều nhất mọi bộ của tập nhỏ hơn đều nằm trong tập lớn hơn (`m = min(r, s)`). Vậy `0 ≤ m ≤ min(r, s)`."
  },
  {
    id: "d5_34",
    deck: "de05",
    label: "Câu 34",
    topic: "Đại số quan hệ",
    question: "Cho CSDL gồm các quan hệ:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\n\nTìm các `SoHD` có bán mặt hàng \"Mì cay\" nhưng không có bán mặt hàng \"Trà sữa\":",
    options: [
      "π_{SoHD}(σ_{TenHang='Mì cay' ∧ TenHang!='Trà sữa'}(MAT_HANG * CHITIET_HD))",
      "π_{SoHD}(σ_{TenHang='Mì cay'}(MAT_HANG * CHITIET_HD)) ∖ π_{SoHD}(σ_{TenHang!='Trà sữa'}(MAT_HANG * CHITIET_HD))",
      "π_{SoHD}(σ_{TenHang='Mì cay'}(MAT_HANG * CHITIET_HD)) ∖ π_{SoHD}(σ_{TenHang='Trà sữa'}(MAT_HANG * CHITIET_HD))",
      "π_{SoHD}((σ_{TenHang='Mì cay'}(MAT_HANG) ∖ σ_{TenHang='Trà sữa'}(MAT_HANG)) * CHITIET_HD)"
    ],
    correctIndex: 2,
    explanation: "Lấy tập `SoHD` có mua \"Mì cay\" trừ đi (`∖`) tập `SoHD` có mua \"Trà sữa\". Nếu chỉ lọc `TenHang != 'Trà sữa'` trên từng dòng chi tiết thì hóa đơn mua cả 2 món vẫn không bị loại."
  },
  {
    id: "d5_35",
    deck: "de05",
    label: "Câu 35",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `R(A, B, C, D, E)` với các phụ thuộc hàm: `A → D, C → AB, DB → E`. Phụ thuộc hàm nào sau đây vi phạm dạng chuẩn **3NF**?",
    options: [
      "AC → D",
      "C → AB",
      "C → E",
      "DB → E"
    ],
    correctIndex: 3,
    explanation: "Thuộc tính `C` không ở vế phải và `C+ = {C, A, B, D, E} = R`, nên `C` là khóa ứng viên duy nhất (thuộc tính khóa duy nhất là `C`). Các PTH `AC → D`, `C → AB`, `C → E` đều có vế trái là siêu khóa nên đạt 3NF. Riêng `DB → E` có `DB` không là siêu khóa và `E` không phải thuộc tính khóa → vi phạm 3NF."
  },
  {
    id: "d5_36",
    deck: "de05",
    label: "Câu 36",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `XE(Sokhung, mausac, trong luong, maNSX, tenquocgia)`: Mỗi xe có số khung, màu sắc, trọng lượng, mã nhà sản xuất và tên quốc gia sản xuất ra xe đó.\nBiết rằng khóa chính là `Sokhung` và mỗi nhà sản xuất đều ở tại duy nhất một quốc gia. Quan hệ trên thỏa chuẩn nào là cao nhất?",
    options: [
      "Chuẩn 2NF",
      "Chuẩn 3NF",
      "Chuẩn 1NF",
      "Chuẩn BCNF"
    ],
    correctIndex: 0,
    explanation: "Khóa chính chỉ gồm 1 thuộc tính `Sokhung` nên không có phụ thuộc từng phần → đạt 2NF. Tuy nhiên có phụ thuộc bắc cầu `Sokhung → maNSX → tenquocgia` → vi phạm 3NF. Vậy chuẩn cao nhất là **2NF**."
  },
  {
    id: "d5_37",
    deck: "de05",
    label: "Câu 37",
    topic: "Đại số quan hệ",
    question: "Một trong bốn biểu thức đại số quan hệ sau đây **không tương đương** với ba biểu thức còn lại. Tất cả đều dựa trên các quan hệ `R(A, B)` và `S(B, C)`. Cho biết biểu thức nào không tương đương với những biểu thức khác:",
    options: [
      "π_{A,B}(R ⋈ S)",
      "R ⋈ π_B(S)",
      "R ∩ (π_A(R) × π_B(S))",
      "π_{A, R.B}(R × S)"
    ],
    correctIndex: 3,
    explanation: "Ba biểu thức (A), (B), (C) đều trả về các bộ `(a, b) ∈ R` mà giá trị `b` có xuất hiện trong cột `B` của `S` (phép bán kết `R ⋉ S`). Riêng (D) dùng tích Descartes `R × S` không có điều kiện bằng trên `B`, nên nếu `S` khác rỗng sẽ trả về toàn bộ `R`."
  },
  {
    id: "d5_38",
    deck: "de05",
    label: "Câu 38",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `TOUR(MA_TOUR, TEN_TOUR, NGAY_DI, SO_NGAY, GIA_TOUR, MÃ_DV, TÊN_DV, GIÁ_DV)`: Mỗi tour du lịch có mã, tên, ngày đi, số ngày, giá tour, mã dịch vụ, tên dịch vụ và giá dịch vụ.\nQuan hệ trên vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
    options: [
      "BCNF",
      "1NF",
      "2NF",
      "3NF"
    ],
    correctIndex: 2,
    explanation: "Các thuộc tính đều đơn trị nên đạt 1NF. Do một tour gồm nhiều dịch vụ nên khóa chính là `(MA_TOUR, MÃ_DV)`, dẫn đến các phụ thuộc hàm từng phần `MA_TOUR → TEN_TOUR, NGAY_DI, SO_NGAY, GIA_TOUR` và `MÃ_DV → TÊN_DV, GIÁ_DV`. Do đó quan hệ vi phạm **2NF** ở mức thấp nhất."
  },
  {
    id: "d5_39",
    deck: "de05",
    label: "Câu 39",
    topic: "Truy vấn SQL",
    question: "Cho các dữ liệu `MONHOC`, `SINHVIEN`, `DIEMTHI` như bảng bên dưới. Sinh viên **Hoàng Thùy Linh** vừa mới thi lần 2 ở môn **Tương tác người máy** với số điểm là **7**, câu lệnh thêm dữ liệu nào sau đây đúng?",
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
    options: [
      "Insert into DIEMTHI(Ma_SV, Ma_Mon) values('SV04', 'CT186', 7);",
      "Insert into DIEMTHI values('SV04', 'CT186', 2, 7);",
      "Insert into DIEMTHI values('Hoàng Thùy Linh', 'Tương tác người máy', 2, 7);",
      "Insert into DIEMTHI(Ma_SV, Ma_Mon, Lan_Thi, Diem) value('SV04', 'CT186', 2, 7);"
    ],
    correctIndex: 1,
    explanation: "Hoàng Thùy Linh có `Ma_Sv = 'SV04'`, môn Tương tác người máy có `Ma_Mon = 'CT186'`. (A) sai vì liệt kê 2 cột nhưng truyền 3 giá trị; (C) sai vì truyền tên thay vì mã; (D) sai từ khóa chuẩn SQL (`value` thay vì `values`). Vậy (B) đúng."
  },
  {
    id: "d5_40",
    deck: "de05",
    label: "Câu 40",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `QL_NHÀ_TRỌ(MãNT, Địa chỉ, Số điện thoại chủ nhà, SốCMND Khách, Họ tên khách, Số điện thoại khách, Ngày đến, Ngày đi)`.\nNếu ngày đến phải từ ngày hiện tại trở về sau, nên đặt ràng buộc gì trên thuộc tính `Ngày đến`?",
    options: [
      "Không rỗng",
      "Default (mặc định)",
      "Miền giá trị",
      "Kiểm tra / Tham chiếu"
    ],
    correctIndex: 2,
    explanation: "Điều kiện giới hạn khoảng giá trị hợp lệ trên một thuộc tính đơn lẻ (`Ngày đến >= ngày hiện tại`) là ràng buộc **miền giá trị** (Domain Constraint)."
  },
  {
    id: "d5_41",
    deck: "de05",
    label: "Câu 41",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `R(U)` với `U = {ABCD}`, khóa là `AB` và tập phụ thuộc hàm `F = {AB → C, AB → D, B → DC}`.\n`R` là quan hệ không đạt chuẩn 2NF vì có phụ thuộc hàm `B → DC` là phụ thuộc hàm từng phần. Khi đó ta có thể đưa về dạng chuẩn 2NF như đáp án nào sau đây?",
    options: [
      "R1(B, C, D) với khóa là B và R2(A, B) với khóa là A",
      "Không câu nào đúng",
      "R1(B, C, D) với khóa là B và R2(A, B) với khóa là AB",
      "R1(A, C, D) với khóa là AC và R2(A, B, C) với khóa là A"
    ],
    correctIndex: 2,
    explanation: "Tách phụ thuộc hàm từng phần `B → DC` ra thành `R1(B, C, D)` có khóa là `B`; phần còn lại giữ khóa gốc là `R2(A, B)` với khóa chính `AB` (vì không có PTH `A → B`)."
  },
  {
    id: "d5_42",
    deck: "de05",
    label: "Câu 42",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `PHIEUTHU(SOPT, MAHV, MALOP, NGAYLAPPHIEU, THANHTIEN)`.\nCâu lệnh SQL nào sau đây thực hiện \"Giảm giá trị cột thành tiền của tất cả các phiếu thu xuống 10%\"?",
    options: [
      "update phieuthu set thanhtien = thanhtien*0.9 where sopt = '001'",
      "update phieuthu set thanhtien = thanhtien*0.9",
      "update phieuthu set thanhtien = thanhtien*0.1",
      "update phieuthu set thanhtien = 0.9"
    ],
    correctIndex: 1,
    explanation: "Giảm xuống 10% tức là còn lại 90% (`thanhtien * 0.9`), và áp dụng cho tất cả các phiếu thu nên không có mệnh đề `WHERE`."
  },
  {
    id: "d5_43",
    deck: "de05",
    label: "Câu 43",
    topic: "Truy vấn SQL",
    question: "Cho CSDL gồm các bảng:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\n\nTìm mã hàng do khách hàng tên \"Phùng Phung Phí\" và \"Tào Túng Thiếu\" cùng mua:",
    isCodeOptions: true,
    options: [
      "SELECT MaHang FROM CHITIET_HD c, HOA_DON h, KHACH_HANG k\nWHERE c.SoHD=h.SoHD AND h.MaKH=k.MaKH\n  AND TenKH='Phùng Phung Phí' AND TenKH='Tào Túng Thiếu';",
      "SELECT MaHang FROM CHITIET_HD c, HOA_DON h, KHACH_HANG k\nWHERE c.SoHD=h.SoHD AND h.MaKH=k.MaKH\n  AND TenKH='Phùng Phung Phí' OR TenKH='Tào Túng Thiếu';",
      "SELECT MaHang FROM CHITIET_HD c, HOA_DON h, KHACH_HANG k\nWHERE c.SoHD=h.SoHD AND h.MaKH=k.MaKH AND TenKH='Phùng Phung Phí'\nINTERSECT\nSELECT MaHang FROM CHITIET_HD c, HOA_DON h, KHACH_HANG k\nWHERE c.SoHD=h.SoHD AND h.MaKH=k.MaKH AND TenKH='Tào Túng Thiếu';",
      "SELECT MaHang FROM CHITIET_HD c, HOA_DON h, KHACH_HANG k\nWHERE c.SoHD=h.SoHD AND h.MaKH=k.MaKH AND TenKH='Phùng Phung Phí' IN (\n  SELECT MaHang FROM CHITIET_HD c, HOA_DON h, KHACH_HANG k\n  WHERE c.SoHD=h.SoHD AND h.MaKH=k.MaKH AND TenKH='Tào Túng Thiếu'\n);"
    ],
    correctIndex: 2,
    explanation: "Một dòng không thể đồng thời có `TenKH` bằng hai giá trị khác nhau (A sai); `OR` trả về phép hội chứ không phải cùng mua (B sai); (D) sai cú pháp `TenKH='...' IN (...)`. Dùng `INTERSECT` lấy giao của 2 tập mã hàng là chính xác."
  },
  {
    id: "d5_44",
    deck: "de05",
    label: "Câu 44",
    topic: "Đại số quan hệ",
    question: "Cho quan hệ `R(A)` có `r` bộ phân biệt và quan hệ `S(A)` có `s` bộ phân biệt. Gọi `t` là số bộ của kết quả `R - S`. Bộ nào sau đây có thể là giá trị của `(r, s, t)`?",
    options: [
      "(5, 10, -5)",
      "(10, 13, 6)",
      "(5, 10, 10)",
      "(5, 3, 1)"
    ],
    correctIndex: 1,
    explanation: "Số bộ của hiệu `R - S` luôn thỏa `max(0, r - s) ≤ t ≤ r`.\n- (A): `t = -5 < 0` (sai).\n- (B): `max(0, 10 - 13) = 0 ≤ 6 ≤ 10` (đúng).\n- (C): `t = 10 > r = 5` (sai).\n- (D): `r - s = 2 > t = 1` (sai)."
  },
  {
    id: "d5_45",
    deck: "de05",
    label: "Câu 45",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ CSDL về các thiên tai:\n`THIÊN_TAI(Mã_Thiên_Tai, Tên, ngayBD, ngayKT, Mã_Loại, Tên_Loại, Mã_Tỉnh, Tên_Tỉnh, số_Tiền_Thiệt_Hại)`.\nBiết rằng mỗi thiên tai có mã, tên, ngày bắt đầu, ngày kết thúc và thuộc một loại thiên tai duy nhất. Mỗi loại có mã loại, tên loại. Mỗi thiên tai có thể ảnh hưởng đến nhiều tỉnh thành, tương ứng mỗi tỉnh thành gây ra một số tiền thiệt hại. Mỗi tỉnh có mã tỉnh và tên tỉnh.\n\nPhụ thuộc hàm nào là **Phụ thuộc hàm từng phần**?",
    options: [
      "Mã_Thiên_Tai → Mã_Loại",
      "Tất cả là Phụ thuộc hàm từng phần",
      "Mã_Tỉnh → Tên_Tỉnh",
      "Mã_Thiên_Tai → Tên, ngayBD, ngayKT"
    ],
    correctIndex: 1,
    explanation: "Khóa chính của `THIÊN_TAI` là `(Mã_Thiên_Tai, Mã_Tỉnh)`. Cả ba phụ thuộc hàm ở (A), (C), (D) đều có vế trái là tập con thực sự của khóa và vế phải là thuộc tính không khóa, nên tất cả đều là phụ thuộc hàm từng phần."
  },
  {
    id: "d5_46",
    deck: "de05",
    label: "Câu 46",
    topic: "Đại số quan hệ",
    question: "Cho CSDL gồm các quan hệ:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\n\nBiểu thức đại số quan hệ sau dùng để làm gì?",
    code: "π_{SoHD, Ngaylap}( σ_{TongSoTien>20.000.000}(HOA_DON) * σ_{SoDT='0918999888'}(KHACH_HANG) )",
    options: [
      "Tìm số hóa đơn, ngày lập của khách hàng có số điện thoại '0918999888' hoặc các hóa đơn có tổng số tiền trên 20 triệu",
      "Tìm số hóa đơn, ngày lập của khách hàng có số điện thoại '0918999888' và các hóa đơn có tổng số tiền trên 20 triệu",
      "Tìm số hóa đơn, ngày lập của khách hàng có số điện thoại '0918999888' đã có mua hàng với tổng số tiền trên 20 triệu",
      "Tìm số hóa đơn trên 20 triệu của khách hàng có số điện thoại '0918999888'"
    ],
    correctIndex: 2,
    explanation: "Biểu thức chọn hóa đơn có `TongSoTien > 20.000.000`, chọn khách hàng có `SoDT = '0918999888'`, kết nối tự nhiên (`*`) theo `MaKH` rồi chiếu ra `SoHD, Ngaylap`. Vậy kết quả là số hóa đơn và ngày lập của khách hàng có SĐT `'0918999888'` đã mua hàng với tổng số tiền trên 20 triệu."
  },
  {
    id: "d5_47",
    deck: "de05",
    label: "Câu 47",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL gồm các lược đồ:\n- `THISINH(mats, htts, nsts, phai, tdvh, qqts)`\n- `THICH(mats, mast)`\n- `SOTHICH(mast, diengiai)`\n- `GIAMKHAO(magk, htgk, phai, nsgk, nghenghiep, noict)`\n- `CHAM(vong, magk, mats, diem)`\n\nHãy cho biết mã và họ tên của thí sinh nữ có mặt ở tất cả các vòng. Câu trả lời nào sau đây là đúng?",
    options: [
      "(π_{mats, htts, vong}(σ_{phai='nu'}(THISINH * CHAM))) / (π_{vong, mats}(CHAM))",
      "(π_{mats, htts, vong}(σ_{phai='nu'}(THISINH * CHAM))) / (π_{vong}(CHAM))",
      "(π_{mats, htts, vong}(σ_{phai='nu'}(THISINH * CHAM))) / (π_{vong, htts}(CHAM))",
      "(π_{mats, htts}(σ_{phai='nu'}(THISINH * CHAM))) / (π_{vong}(CHAM))"
    ],
    correctIndex: 1,
    explanation: "Phép chia `R(X, Y) / S(Y)` cho ra các bộ `X` liên kết với mọi bộ `Y` trong `S`. Ở đây `X = (mats, htts)` và `Y = (vong)`, nên số bị chia phải chiếu trên `(mats, htts, vong)` và số chia là `π_{vong}(CHAM)`."
  },
  {
    id: "d5_48",
    deck: "de05",
    label: "Câu 48",
    topic: "Truy vấn SQL",
    question: "Cho CSDL gồm các bảng:\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HOADON(SoHD, MaHang, Soluong, Giaban)`\n\nTìm các số hóa đơn có trị giá bán từ `1000000` trở lên:",
    isCodeOptions: true,
    options: [
      "SELECT SoHD, SUM(Soluong*Giaban)\nFROM CHITIET_HOADON\nWHERE SUM(Soluong*Giaban) >= 1000000\nGROUP BY SoHD;",
      "SELECT SoHD, SUM(Soluong*Giaban)\nFROM CHITIET_HOADON\nGROUP BY SoHD\nHAVING SUM(Soluong*Giaban) >= 1000000;",
      "SELECT SoHD, SUM(Soluong*Giaban)\nFROM CHITIET_HOADON\nGROUP BY (SoHD) >= 1000000;",
      "SELECT SoHD, SUM(Soluong*Giaban)\nFROM CHITIET_HOADON\nGROUP BY MaHang\nHAVING SUM(Soluong*Giaban) >= 1000000;"
    ],
    correctIndex: 1,
    explanation: "Để lọc điều kiện trên hàm tổng hợp `SUM(...)`, phải gom nhóm theo `SoHD` bằng `GROUP BY SoHD` và đặt điều kiện trong mệnh đề `HAVING` (không được đặt trong `WHERE`)."
  },
  {
    id: "d5_49",
    deck: "de05",
    label: "Câu 49",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `SÁCH(MãSách, Tên sách, số trang, Nhà xuất bản)`\n- `NGUOI_MUON(MãNM, Họ tên, email, số ĐT)`\n- `MUON_SACH(MãNM, MãSách, Ngày mượn, Ngày trả)`\n\nCSDL này đã được thiết lập ràng buộc khóa chính, khóa ngoại. Trong thư viện hiện có 100 quyển sách (S1..S100) và 40 người mượn (N1..N40). Nếu có một người mượn vãng lai (thứ 41) đến mượn sách, bạn sẽ làm gì?",
    options: [
      "Bổ sung vào danh mục người mượn trước khi cho mượn sách",
      "Nhập vào quan hệ MUON_SACH và để trống MãNM",
      "Tất cả đều đúng",
      "Nhập vào quan hệ MUON_SACH với MãNM là N41 và yêu cầu họ làm thẻ thư viện sau"
    ],
    correctIndex: 0,
    explanation: "Trong `MUON_SACH`, `MãNM` vừa là thành phần của khóa chính (không được để trống/`NULL` → B sai) vừa là khóa ngoại tham chiếu đến `NGUOI_MUON` (phải tồn tại trong `NGUOI_MUON` trước → D sai). Do đó bắt buộc phải bổ sung người mượn vào `NGUOI_MUON` trước."
  },
  {
    id: "d5_50",
    deck: "de05",
    label: "Câu 50",
    topic: "Truy vấn SQL",
    question: "Cho các bảng `MONHOC`, `SINHVIEN`, `DIEMTHI` như bên dưới. Viết câu lệnh SQL để trả lời câu hỏi: \"Hiển thị tất cả các sinh viên có điểm thi trên 4 và số lần thi là 1\" với định dạng kết quả `(Ma_Sv, HoTen, Ma_Mon, Ten_Mon, Diem)`?",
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
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM SINHVIEN a, MONHOC b, DIEMTHI c\nWHERE Diem>4 AND Lan_Thi=1",
      "Không câu nào đúng",
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM SINHVIEN a, MONHOC b, DIEMTHI c\nWHERE a.Ma_SV=c.Ma_Sv AND b.Ma_Mon=c.Ma_Mon\n  AND Diem>4 AND Lan_Thi=1",
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM DIEMTHI\nWHERE Diem>4 AND Lan_Thi=1"
    ],
    correctIndex: 2,
    explanation: "Cần kết nối đủ 3 bảng `SINHVIEN a`, `MONHOC b`, `DIEMTHI c` với điều kiện nối `a.Ma_SV = c.Ma_Sv AND b.Ma_Mon = c.Ma_Mon` rồi lọc `Diem > 4 AND Lan_Thi = 1`. (A) thiếu điều kiện nối (tích Descartes); (D) thiếu bảng `SINHVIEN`, `MONHOC`."
  },
  {
    id: "d5_51",
    deck: "de05",
    label: "Câu 51",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho quan hệ `EMPLOYEE` và `DEPARTMENT` (với `Dnumber` được gạch chân làm khóa chính của `DEPARTMENT`). Ràng buộc về khóa ngoại và khóa chính giữa hai quan hệ trên có thể là:",
    tables: [
      {
        title: "EMPLOYEE",
        headers: ["Fname", "Lname", "Ssn", "Sex", "Salary", "Super_ssn", "Dno"],
        rows: [
          ["John", "Smith", "123456789", "M", "30000", "333445555", "5"],
          ["Franklin", "Wong", "333445555", "M", "40000", "888665555", "5"],
          ["Alicia", "Zelaya", "999887777", "F", "25000", "987654321", "4"],
          ["Jennifer", "Wallace", "987654321", "F", "43000", "888665555", "4"],
          ["James", "Borg", "888665555", "M", "55000", "NULL", "1"]
        ]
      },
      {
        title: "DEPARTMENT",
        headers: ["Dname", "Dnumber", "Mgr_ssn", "Mgr_start_date"],
        rows: [
          ["Research", "5", "333445555", "1988-05-22"],
          ["Administration", "4", "987654321", "1995-01-01"],
          ["Headquarters", "1", "888665555", "1981-06-19"]
        ]
      }
    ],
    options: [
      "Thuộc tính Dno trong quan hệ EMPLOYEE là khóa ngoại tham chiếu đến khóa chính Dnumber của quan hệ DEPARTMENT",
      "Thuộc tính Mgr_ssn trong quan hệ DEPARTMENT là khóa ngoại tham chiếu đến khóa chính ssn của quan hệ EMPLOYEE",
      "Thuộc tính Dnumber trong quan hệ DEPARTMENT là khóa ngoại tham chiếu đến khóa chính Dno của quan hệ EMPLOYEE",
      "Thuộc tính ssn trong quan hệ EMPLOYEE là khóa ngoại tham chiếu đến khóa chính Dnumber của quan hệ DEPARTMENT"
    ],
    correctIndex: 0,
    explanation: "Mọi giá trị `Dno` (`5, 4, 1`) trong `EMPLOYEE` đều tham chiếu đến khóa chính `Dnumber` (được gạch chân) của `DEPARTMENT`. (Lưu ý: trong lược đồ chuẩn Elmasri, `Mgr_ssn → Ssn` cũng là một khóa ngoại, nhưng trong câu này chỉ `Dnumber` được gạch chân rõ ràng làm khóa chính)."
  },
  {
    id: "d5_52",
    deck: "de05",
    label: "Câu 52",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ `NHANVIEN` (`manv` là khóa chính), `NGOAINGU` (`mann` là khóa chính), `TDONN` (`manv + mann` là khóa chính; `manv`, `mann` là khóa ngoại). Câu lệnh nào sau đây **không lỗi**?",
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
      "UPDATE tdonn SET mann=4 WHERE mann=3",
      "UPDATE tdonn SET mann=2 WHERE mann=3",
      "UPDATE tdonn SET mann=1 WHERE mann=2",
      "UPDATE tdonn SET mann=3 WHERE mann=1"
    ],
    correctIndex: 0,
    explanation: "- (A): đổi `(2,3)→(2,4)` và `(3,3)→(3,4)`, đều hợp lệ khóa ngoại (`4 ∈ NGOAINGU`) và không trùng khóa chính `(manv, mann)` → **không lỗi**.\n- (B): `(3,3)→(3,2)` trùng dòng `(3,2)`.\n- (C): `(1,2)→(1,1)` trùng dòng `(1,1)`.\n- (D): `(2,1)→(2,3)` trùng dòng `(2,3)`."
  },
  {
    id: "d5_53",
    deck: "de05",
    label: "Câu 53",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL:\n- `THISINH(mats, htts, nsts, phai, tdvh, qqts)`\n- `THICH(mats, mast)`\n- `SOTHICH(mast, diengiai)`\n- `GIAMKHAO(magk, htgk, phai, nsgk, nghenghiep, noict)`\n- `CHAM(vong, magk, mats, diem)`\n\nHãy cho biết mã và họ tên thí sinh nữ không có sở thích nào. Câu trả lời nào sau đây là đúng?",
    options: [
      "π_{mats, htts}(σ_{phai='nu' ∧ mast='null'}(THISINH ⟕ THICH))",
      "π_{mats, htts}(σ_{phai='nu' ∧ mast='null'}(THISINH ⟗ THICH))",
      "π_{mats, htts}(σ_{phai='nu' ∧ mast='null'}(THISINH * THICH))",
      "π_{mats, htts}(σ_{phai='nu' ∧ mast='null'}(THISINH ⟖ THICH))"
    ],
    correctIndex: 0,
    explanation: "Để giữ lại các thí sinh không có dòng tương ứng trong bảng `THICH` (khi đó `mast` sẽ là `NULL`), cần dùng **phép kết ngoài trái** (`THISINH ⟕ THICH`), sau đó chọn `phai='nu' ∧ mast='null'` và chiếu ra `mats, htts`."
  },
  {
    id: "d5_54",
    deck: "de05",
    label: "Câu 54",
    topic: "Truy vấn SQL",
    question: "Cho CSDL gồm các lược đồ:\n- `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)`\n- `PHONG(MAPHONG, TENPHONG, TRUONGPHONG)`\n- `NGOAINGU(MANN, TENNN)`\n- `TDONN(MANV, MANN, TRINHDO)`\n\nHãy cho biết mã, họ tên và số ngoại ngữ có được của trưởng phòng là nam. Câu nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "SELECT a.manv, a.hoten, COUNT(b.mann)\nFROM nhanvien a, tdonn b\nWHERE a.manv=b.manv\n  AND a.phai='Nam'\n  AND a.manv IN (SELECT truongphong FROM phong)\nGROUP BY a.manv, a.hoten",
      "SELECT a.manv, a.hoten, COUNT(b.mann)\nFROM nhanvien a, tdonn b\nWHERE a.manv=b.manv\n  AND a.phai='Nam'\n  AND a.manv IN (SELECT truongphong FROM phong)\nGROUP BY a.manv",
      "SELECT a.manv, a.hoten, COUNT(b.mann)\nFROM nhanvien a, tdonn b\nWHERE a.manv=b.manv\n  AND a.phai='Nam'\n  AND a.manv IN (SELECT truongphong FROM phong)\nGROUP BY a.hoten",
      "SELECT a.manv, a.hoten, COUNT(b.mann)\nFROM nhanvien a, tdonn b\nWHERE a.manv=b.manv\n  AND a.phai='Nam'\n  AND a.manv = (SELECT truongphong FROM phong)\nGROUP BY a.manv, a.hoten"
    ],
    correctIndex: 0,
    explanation: "Mọi thuộc tính không nằm trong hàm tổng hợp ở `SELECT` (`a.manv, a.hoten`) đều phải xuất hiện trong `GROUP BY` (loại B, C). Đồng thời phải dùng `IN` thay vì `=` vì truy vấn con `(SELECT truongphong FROM phong)` trả về nhiều dòng (loại D). Vậy (A) đúng."
  },
  {
    id: "d5_55",
    deck: "de05",
    label: "Câu 55",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ `NHANVIEN` (`manv` là khóa chính), `NGOAINGU` (`mann` là khóa chính), `TDONN` (`manv + mann` là khóa chính; `manv`, `mann` là khóa ngoại). Câu nào sau đây đúng?",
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
      "Có thể xóa ngoại ngữ PV trong bảng ngoại ngữ",
      "Có thể xóa ngoại ngữ AV trong bảng ngoại ngữ",
      "Có thể xóa ngoại ngữ NV trong bảng ngoại ngữ",
      "Có thể xóa ngoại ngữ TV trong bảng ngoại ngữ"
    ],
    correctIndex: 3,
    explanation: "Các ngoại ngữ `AV (1)`, `PV (2)`, `NV (3)` đều đang được tham chiếu trong bảng `TDONN` nên không thể xóa trực tiếp. Riêng `TV (mann = 4)` chưa xuất hiện trong `TDONN` nên có thể xóa mà không vi phạm khóa ngoại."
  },
  {
    id: "d5_56",
    deck: "de05",
    label: "Câu 56",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `XE(số đăng ký, kiểu xe, màu xe, tài xế, hành khách 1, hành khách 2, hành khách 3)`. Quan hệ này thỏa dạng chuẩn 1.",
    options: [
      "Sai",
      "Đúng"
    ],
    correctIndex: 0,
    explanation: "Quan hệ chứa nhóm thuộc tính lặp (`hành khách 1, hành khách 2, hành khách 3`), vi phạm nguyên tắc không có nhóm lặp của dạng chuẩn 1 (1NF). Do đó khẳng định trên là **Sai**."
  }
];
