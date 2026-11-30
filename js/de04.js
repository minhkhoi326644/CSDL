window.CSDL_DE04 = [
  {
    id: "d4_1",
    deck: "de04",
    label: "Câu 1",
    topic: "Đại số quan hệ",
    question: "Cho quan hệ `R(A)` có `r` bộ phân biệt và quan hệ `S(A)` có `s` bộ phân biệt. Gọi `t` là số bộ của kết quả `R - S`. Bộ nào sau đây có thể là giá trị của `(r, s, t)`?",
    options: [
      "(5, 10, 10)",
      "(5, 3, 1)",
      "(10, 13, 8)",
      "(5, 10, -5)"
    ],
    correctIndex: 2,
    explanation: "Với phép hiệu `R - S`, số bộ kết quả `t` luôn thỏa mãn `max(0, r - s) ≤ t ≤ r`. Kiểm tra từng phương án: `(5, 10, 10)` sai vì `t > r`; `(5, 3, 1)` sai vì `t < r - s = 2`; `(5, 10, -5)` sai vì `t < 0`; chỉ có `(10, 13, 8)` thỏa `0 ≤ 8 ≤ 10` (khi `R` và `S` có 2 bộ chung)."
  },
  {
    id: "d4_2",
    deck: "de04",
    label: "Câu 2",
    topic: "Đại số quan hệ",
    question: "Cho quan hệ `R(MaTB, TB, SDT, DChi)` (khóa chính `MaTB`). Thông tin `R` lưu trữ mã thuê bao khách hàng, tên thuê bao, số điện thoại và địa chỉ. Chọn câu đúng sau đây khi in các thuê bao có cùng tên là Nguyễn Thị Ánh, biểu diễn bằng đại số quan hệ.",
    options: [
      "π_TB(σ_{TB='Nguyễn Thị Ánh'}(R))",
      "σ_{TB='Nguyễn Thị Ánh'}(R)",
      "π_SDT(σ_{TB='Nguyễn Thị Ánh'}(R))",
      "π_{COUNT(*)}(σ_{TB='Nguyễn Thị Ánh'}(R))"
    ],
    correctIndex: 1,
    explanation: "Để lấy đầy đủ thông tin các thuê bao có tên `Nguyễn Thị Ánh`, ta chỉ cần dùng phép chọn `σ_{TB='Nguyễn Thị Ánh'}(R)`. Nếu chiếu lên `TB` sẽ chỉ còn mỗi cột tên, chiếu lên `SDT` chỉ còn số điện thoại."
  },
  {
    id: "d4_3",
    deck: "de04",
    label: "Câu 3",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL gồm các lược đồ quan hệ sau:\n- `SACH(MaSach, TenSach, SoTrang, NhaXuatBan)` (khóa chính `MaSach`)\n- `NGUOI_MUON(MaNM, HoTen, Email, SoDT)` (khóa chính `MaNM`)\n- `MUON_SACH(MaNM, MaSach, NgayMuon, NgayTra)` (khóa chính `(MaNM, MaSach, NgayMuon)`, khóa ngoại `MaNM`, `MaSach`)\n\nCSDL này đã được thiết lập ràng buộc khóa chính, khóa ngoại. Trong thư viện hiện có 100 quyển sách, đánh mã từ `S1, S2, ...` đến `S100`; và hiện có 40 người mượn đánh mã từ `N1, N2, ...` đến `N40`.\nHiện tại lược đồ quan hệ `MUON_SACH` có 20 bộ. Sau khi bổ sung các bộ sau thì kết quả là bao nhiêu bộ?",
    code: "('N11', 'S35', '30/09/2022', null)\n('N42', 'S35', '30/09/2022', '02/10/2022')\n('N15', 'S200', '30/09/2022', null)\n('N21', 'S37', null, null)",
    options: [
      "21",
      "22",
      "20",
      "23"
    ],
    correctIndex: 0,
    explanation: "Bộ 1 hợp lệ (`N11` và `S35` tồn tại, `NgayMuon` khác null, `NgayTra` không thuộc khóa chính nên được phép null). Bộ 2 vi phạm khóa ngoại (`N42` không có trong `N1..N40`). Bộ 3 vi phạm khóa ngoại (`S200` không có trong `S1..S100`). Bộ 4 vi phạm khóa chính (`NgayMuon` là `null`). Vậy chỉ thêm được 1 bộ: `20 + 1 = 21` bộ."
  },
  {
    id: "d4_4",
    deck: "de04",
    label: "Câu 4",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ CSDL:\n- `LOAITAISAN(MaLoai, TenLoai)`: Thông tin về loại tài sản.\n- `TAISAN(MaTS, TenTS, GiaTri, MaLoai)`: Thông tin cụ thể về tài sản.\n- `CHUSOHUU(SoCCCD, HoTen, GioiTinh, DiaChi)`: Thông tin về chủ sở hữu.\n- `SOHUU(SoCCCD, MaTS, NamSoHuu)`: Cho biết người nào sở hữu tài sản nào và năm sở hữu.\n\nCâu lệnh SQL sau dùng để trả lời câu hỏi nào?",
    code: "SELECT a.* FROM TAISAN a WHERE GiaTri > 1000000 and a.MaTS NOT IN\n(SELECT b.MaTS FROM SOHUU b WHERE a.MaTS = b.MaTS and NamSoHuu = 2023)",
    options: [
      "Tìm những tài sản có giá trị trên 01 triệu đồng được sở hữu trong năm 2023",
      "Tìm những tài sản có giá trị trên 01 triệu đồng mà chưa từng được ai sở hữu từ năm 2023 trở về trước",
      "Tìm những tài sản có giá trị 01 triệu đồng được ai sở hữu trong năm 2023",
      "Tìm những tài sản có giá trị trên 01 triệu đồng mà chưa được ai sở hữu trong năm 2023"
    ],
    correctIndex: 3,
    explanation: "Điều kiện `GiaTri > 1000000` lọc các tài sản có giá trị trên 1 triệu đồng, và `a.MaTS NOT IN (... NamSoHuu = 2023)` loại bỏ các tài sản đã được sở hữu trong năm 2023."
  },
  {
    id: "d4_5",
    deck: "de04",
    label: "Câu 5",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(A, B, C, D, E, F)` với các phụ thuộc hàm sau: `CDE → B`, `ACD → F`, `BEF → C`, `B → D`. Tập thuộc tính nào sau đây là khoá?",
    options: [
      "ABEF",
      "ABDF",
      "CD",
      "ADEF"
    ],
    correctIndex: 0,
    explanation: "`A` và `E` không xuất hiện ở vế phải nên mọi khóa đều phải chứa `AE` (loại `ABDF`, `CD`). Tính bao đóng: `(ABEF)+ = {A, B, E, F}` → `{A, B, C, E, F}` (nhờ `BEF → C`) → `{A, B, C, D, E, F} = R` (nhờ `B → D`), và không có tập con thực sự nào của `ABEF` có bao đóng bằng `R`. Trong khi `(ADEF)+ = {A, D, E, F} ≠ R`."
  },
  {
    id: "d4_6",
    deck: "de04",
    label: "Câu 6",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `MAY_TINH(MA_MAY_TINH, MA_LINH_KIEN, TEN_LINH_KIEN, GIA_LINH_KIEN, GIA_MAY)`: Mỗi máy tính có thể có nhiều linh kiện, kèm theo giá linh kiện và giá của máy tính đó. Quan hệ trên vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
    options: [
      "1NF",
      "2NF",
      "BCNF",
      "3NF"
    ],
    correctIndex: 1,
    explanation: "Khóa chính là `(MA_MAY_TINH, MA_LINH_KIEN)`. Các thuộc tính đều nguyên tố nên đạt 1NF. Tuy nhiên tồn tại phụ thuộc hàm từng phần vào khóa: `MA_MAY_TINH → GIA_MAY` và `MA_LINH_KIEN → TEN_LINH_KIEN, GIA_LINH_KIEN`, nên vi phạm 2NF."
  },
  {
    id: "d4_7",
    deck: "de04",
    label: "Câu 7",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `SINHVIEN(MaSV, HoSV, TenSV, Phai, NgaySinh, NoiSinh, MaKhoa)`. Quan hệ `SINHVIEN` không có phụ thuộc hàm nào sau đây?",
    options: [
      "MaSV → HoSV, TenSV, Phai, NgaySinh, NoiSinh, MaKhoa",
      "MaSV → MaKhoa",
      "HoSV → NgaySinh",
      "MaSV → HoSV"
    ],
    correctIndex: 2,
    explanation: "`MaSV` là khóa chính nên xác định tất cả các thuộc tính còn lại. Ngược lại, nhiều sinh viên có thể cùng họ (`HoSV`) nhưng khác ngày sinh (`NgaySinh`), do đó không có phụ thuộc hàm `HoSV → NgaySinh`."
  },
  {
    id: "d4_8",
    deck: "de04",
    label: "Câu 8",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ cơ sở dữ liệu:\n- `THISINH(mats, htts, nsts, phai, tdvh, qqts)`\n- `THICH(mats, mast)`\n- `SOTHICH(mast, diengiai)`\n- `GIAMKHAO(magk, htgk, phai, nsgk, nghenghiep, noict)`\n- `CHAM(vong, magk, mats, diem)`\n\nHãy cho biết mã và họ tên của các thí sinh có sở thích về đọc sách và cả âm nhạc. Câu trả lời nào sau đây là đúng?",
    options: [
      "π_{mats, htts}(σ_{diengiai=\"doc sach\" ∧ diengiai=\"am nhac\"}(THISINH * THICH * SOTHICH))",
      "Tất cả câu trả lời đều đúng",
      "π_{mats, htts}(σ_{diengiai=\"doc sach\"}(THISINH * THICH * SOTHICH)) ∩ π_{mats, htts}(σ_{diengiai=\"am nhac\"}(THISINH * THICH * SOTHICH))",
      "π_{mats, htts}(σ_{diengiai=\"doc sach\" ∧ \"am nhac\"}(THISINH * THICH * SOTHICH))"
    ],
    correctIndex: 2,
    explanation: "Một dòng đơn lẻ sau khi kết nối không thể có `diengiai` đồng thời bằng cả `\"doc sach\"` và `\"am nhac\"`. Do đó phải tìm tập thí sinh thích đọc sách, tìm tập thí sinh thích âm nhạc, rồi lấy phép giao (`∩`) hai tập kết quả đó."
  },
  {
    id: "d4_9",
    deck: "de04",
    label: "Câu 9",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Lược đồ quan hệ `s = (Ω, f)` với tập hợp các thuộc tính `Ω = ABCDEG` và tập hợp phụ thuộc hàm `f = {AB → C, D → EG, C → A, BE → C, BC → D, CG → BD, ACD → B, CE → AG}` có bao nhiêu khóa?",
    options: [
      "4",
      "5",
      "3",
      "6"
    ],
    correctIndex: 3,
    explanation: "Tính bao đóng các cặp thuộc tính: `(AB)+`, `(BC)+`, `(BD)+`, `(BE)+`, `(CD)+`, `(CE)+`, `(CG)+` đều bằng `ABCDEG` (toán học chính xác có 7 khóa: `AB, BC, BD, BE, CD, CE, CG`). Trong 4 phương án ngân hàng đề cho (`3, 4, 5, 6`), đáp án gần đúng/được chọn theo đề thi là `6`."
  },
  {
    id: "d4_10",
    deck: "de04",
    label: "Câu 10",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho quan hệ `EMPLOYEE` (khóa chính `Ssn`) và quan hệ `DEPARTMENT` (khóa chính `Dnumber`) như bên dưới. Ràng buộc về khóa ngoại và khóa chính giữa hai quan hệ trên có thể là:",
    tables: [
      {
        title: "EMPLOYEE",
        headers: ["Fname", "Minit", "Lname", "Ssn", "Bdate", "Address", "Sex", "Salary", "Super_ssn", "Dno"],
        rows: [
          ["John", "B", "Smith", "123456789", "1965-01-09", "731 Fondren, Houston, TX", "M", "30000", "333445555", "5"],
          ["Franklin", "T", "Wong", "333445555", "1955-12-08", "638 Voss, Houston, TX", "M", "40000", "888665555", "5"],
          ["Alicia", "J", "Zelaya", "999887777", "1968-01-19", "3321 Castle, Spring, TX", "F", "25000", "987654321", "4"],
          ["Jennifer", "S", "Wallace", "987654321", "1941-06-20", "291 Berry, Bellaire, TX", "F", "43000", "888665555", "4"],
          ["Ramesh", "K", "Narayan", "666884444", "1962-09-15", "975 Fire Oak, Humble, TX", "M", "38000", "333445555", "5"],
          ["Joyce", "A", "English", "453453453", "1972-07-31", "5631 Rice, Houston, TX", "F", "25000", "333445555", "5"],
          ["Ahmad", "V", "Jabbar", "987987987", "1969-03-29", "980 Dallas, Houston, TX", "M", "25000", "987654321", "4"],
          ["James", "E", "Borg", "888665555", "1937-11-10", "450 Stone, Houston, TX", "M", "55000", "NULL", "1"]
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
      "Thuộc tính ssn trong quan hệ EMPLOYEE là khóa ngoại tham chiếu đến khóa chính Dnumber của quan hệ DEPARTMENT",
      "Thuộc tính Dnumber trong quan hệ DEPARTMENT là khóa ngoại tham chiếu đến khóa chính Dno của quan hệ EMPLOYEE",
      "Thuộc tính Mgr_ssn trong quan hệ DEPARTMENT là khóa ngoại tham chiếu đến khóa chính ssn của quan hệ EMPLOYEE"
    ],
    correctIndex: 0,
    explanation: "Giá trị `Dno` (`5, 4, 1`) trong `EMPLOYEE` đều tồn tại trong khóa chính `Dnumber` của `DEPARTMENT`, nên `EMPLOYEE.Dno` là khóa ngoại tham chiếu `DEPARTMENT.Dnumber` (lưu ý: trong CSDL COMPANY, `DEPARTMENT.Mgr_ssn` tham chiếu `EMPLOYEE.Ssn` cũng đúng về mặt dữ liệu, nhưng đáp án chuẩn của câu hỏi này thường chọn phương án A)."
  },
  {
    id: "d4_11",
    deck: "de04",
    label: "Câu 11",
    topic: "Truy vấn SQL",
    question: "Cho cơ sở dữ liệu gồm các lược đồ:\n- `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)`\n- `PHONG(MAPHONG, TENPHONG, TRUONGPHONG)`\n- `NGOAINGU(MANN, TENNN)`\n- `TDONN(MANV, MANN, TRINHDO)`\n\nHãy cho biết mã, họ tên và số ngoại ngữ có được của trưởng phòng là nam. Câu nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "select a.manv, a.hoten, count(b.mann)\nfrom nhanvien a, tdonn b\nwhere a.manv=b.manv\nand a.phai='Nam'\nand a.manv in (select truongphong from phong)\ngroup by a.manv",
      "select a.manv, a.hoten, count(b.mann)\nfrom nhanvien a, tdonn b\nwhere a.manv=b.manv\nand a.phai='Nam'\nand a.manv = (select truongphong from phong)\ngroup by a.manv, a.hoten",
      "select a.manv, a.hoten, count(b.mann)\nfrom nhanvien a, tdonn b\nwhere a.manv=b.manv\nand a.phai='Nam'\nand a.manv in (select truongphong from phong)\ngroup by a.hoten",
      "select a.manv, a.hoten, count(b.mann)\nfrom nhanvien a, tdonn b\nwhere a.manv=b.manv\nand a.phai='Nam'\nand a.manv in (select truongphong from phong)\ngroup by a.manv, a.hoten"
    ],
    correctIndex: 3,
    explanation: "Truy vấn con `(select truongphong from phong)` có thể trả về nhiều dòng nên phải dùng `IN` (loại B). Mệnh đề `SELECT` có cả `a.manv` và `a.hoten` cùng hàm gộp `count(b.mann)` nên `GROUP BY` phải liệt kê đầy đủ `a.manv, a.hoten` (loại A và C)."
  },
  {
    id: "d4_12",
    deck: "de04",
    label: "Câu 12",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `XE_OTO(Bienso, SoMay, SoKhung, NamSanXuat, HangXe, DongXe, SoGhe, SoCMND)`. Mỗi xe ô tô có biển số là duy nhất, số máy và số khung là duy nhất, năm sản xuất, hãng xe, dòng xe, số ghế ngồi, số chứng minh nhân dân của chủ xe hiện tại. Phát biểu nào dưới đây là đúng?",
    options: [
      "Mỗi biển số xe có thể xác định các chủ xe qua các đời chủ khác nhau",
      "Mỗi biển số xe xác định duy nhất một chủ xe",
      "Mỗi hãng xe xác định được năm sản xuất và số ghế",
      "Mỗi số máy và số khung có thể xác định các chủ xe qua các đời chủ khác nhau"
    ],
    correctIndex: 1,
    explanation: "Vì `Bienso` là duy nhất và quan hệ chỉ lưu `SoCMND` của chủ xe hiện tại, nên tồn tại phụ thuộc hàm `Bienso → SoCMND`, tức mỗi biển số xe xác định duy nhất một chủ xe hiện tại."
  },
  {
    id: "d4_13",
    deck: "de04",
    label: "Câu 13",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = {E → C, H → E, A → D, AE → H, DG → B, DG → C, AH → CD}`. Phụ thuộc hàm thừa trong `f` là:",
    options: [
      "DG → C",
      "AE → H",
      "DG → B",
      "AH → CD"
    ],
    correctIndex: 3,
    explanation: "Khi bỏ `AH → CD`, tính bao đóng `(AH)+` với các phụ thuộc hàm còn lại: từ `A → D` có `D`; từ `H → E` có `E`; từ `E → C` có `C`. Suy ra `(AH)+ = {A, C, D, E, H}` chứa cả `CD`, nên `AH → CD` là phụ thuộc hàm dư thừa."
  },
  {
    id: "d4_14",
    deck: "de04",
    label: "Câu 14",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `HOADON(SOHD, KHACH, NGAYLAP, MATHANG, DONGIA, SOLUONG)` và tập các phụ thuộc hàm `F = { SOHD → KHACH, NGAYLAP; SOHD, MATHANG → DONGIA, SOLUONG }`. Tìm khóa cho `HOADON`?",
    options: [
      "K = { SOHD, MATHANG }",
      "K = { SOHD }",
      "K = { SOHD, KHACH }",
      "K = { MATHANG }"
    ],
    correctIndex: 0,
    explanation: "`SOHD` và `MATHANG` không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào nên mọi khóa đều phải chứa `{SOHD, MATHANG}`. Ta có `(SOHD, MATHANG)+ = {SOHD, MATHANG, KHACH, NGAYLAP, DONGIA, SOLUONG}` bằng toàn bộ thuộc tính của `HOADON`."
  },
  {
    id: "d4_15",
    deck: "de04",
    label: "Câu 15",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ CSDL `LOAITAISAN(MaLoai, TenLoai)`, `TAISAN(MaTS, TenTS, GiaTri, MaLoai)`, `CHUSOHUU(SoCCCD, HoTen, GioiTinh, DiaChi)`, `SOHUU(SoCCCD, MaTS, NamSoHuu)`. Câu lệnh SQL sau đây hiển thị kết quả gì?",
    code: "SELECT d.* FROM TAISAN a, SOHUU b, LOAITAISAN c, CHUSOHUU d\nWHERE a.MaTS = b.MaTS and a.MaLoai = c.MaLoai and b.SoCCCD = d.SoCCCD\nand TenLoai = \"Xe cộ\" and b.SoCCCD IN\n(SELECT SoCCCD FROM TAISAN e, SOHUU f, LOAITAISAN g\nWHERE e.MaTS = f.MaTS and f.MaLoai = g.MaLoai and TenLoai = \"Bất động sản\")",
    options: [
      "Tìm chủ sở hữu sở hữu xe cộ nhưng không sở hữu bất động sản",
      "Tìm chủ sở hữu sở hữu bất động sản nhưng không sở hữu xe cộ",
      "Tìm chủ sở hữu có sở hữu tài sản xe cộ hoặc bất động sản",
      "Tìm chủ sở hữu có sở hữu những tài sản thuộc loại xe cộ, đồng thời cũng sở hữu loại bất động sản"
    ],
    correctIndex: 3,
    explanation: "Truy vấn ngoài tìm các chủ sở hữu có tài sản loại `\"Xe cộ\"`, kết hợp điều kiện `AND b.SoCCCD IN (...)` với truy vấn con tìm các chủ sở hữu có tài sản loại `\"Bất động sản\"`, tức thỏa mãn đồng thời cả hai loại."
  },
  {
    id: "d4_16",
    deck: "de04",
    label: "Câu 16",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(A, B, C, D)`. Tìm tập phụ thuộc hàm tối thiểu của tập phụ thuộc hàm `F = { B → A, AD → BC, C → ABD }`.",
    options: [
      "F = { B → A, AD → C, C → ABD }",
      "F = { B → A, AD → C, C → BD }",
      "F = { B → A, AD → C, C → A, C → B, C → D }",
      "F = { B → A, A → C, C → BD }"
    ],
    correctIndex: 1,
    explanation: "Tách vế phải: `{B → A, AD → B, AD → C, C → A, C → B, C → D}`. Không loại được thuộc tính thừa ở vế trái. Xét phụ thuộc hàm thừa: `AD → B` thừa (vì `AD → C` và `C → B`); `C → A` thừa (vì `C → B` và `B → A`). Còn lại `{B → A, AD → C, C → B, C → D}`, gom vế phải được `{B → A, AD → C, C → BD}`."
  },
  {
    id: "d4_17",
    deck: "de04",
    label: "Câu 17",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\n\nBiểu thức đại số quan hệ sau để làm gì?",
    code: "π_{SoHD, MaHang}(CHITIET_HD) ∩ π_{MaHang}(σ_{TenHang = \"Mì cay\"}(MAT_HANG))",
    options: [
      "Tìm các hóa đơn không có mua các mặt hàng Mì cay",
      "Tất cả đều sai",
      "Tìm các hóa đơn có mua tất cả các mặt hàng Mì cay",
      "Tìm các hóa đơn chỉ mua các mặt hàng Mì cay"
    ],
    correctIndex: 1,
    explanation: "Phép giao (`∩`) yêu cầu hai quan hệ phải khả hợp (cùng số thuộc tính và tương thích miền giá trị). Ở đây vế trái có 2 thuộc tính `(SoHD, MaHang)` còn vế phải chỉ có 1 thuộc tính `(MaHang)` nên biểu thức không hợp lệ (muốn tìm hóa đơn mua tất cả mặt hàng Mì cay phải dùng phép chia `÷`)."
  },
  {
    id: "d4_18",
    deck: "de04",
    label: "Câu 18",
    topic: "Đại số quan hệ",
    question: "Phép toán đại số quan hệ nào có thể được sử dụng để loại bỏ các dòng trùng lặp hoặc lọc ra các cột không cần thiết?",
    options: [
      "Chọn",
      "Chiếu",
      "Kết nối",
      "Distinct"
    ],
    correctIndex: 1,
    explanation: "Trong đại số quan hệ, phép chiếu (`π`) dùng để chọn ra các cột cần thiết (lọc bỏ cột không cần thiết) và tự động loại bỏ các bộ trùng lặp trong kết quả (vì kết quả đại số quan hệ là một tập hợp). `Distinct` là từ khóa của SQL chứ không phải phép toán đại số quan hệ."
  },
  {
    id: "d4_19",
    deck: "de04",
    label: "Câu 19",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ sau (`NHANVIEN` có khóa chính `manv`; `NGOAINGU` có khóa chính `mann`; `TDONN` có khóa chính `(manv, mann)` và khóa ngoại `manv`, `mann`). Câu lệnh nào sau đây không lỗi?",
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
      "INSERT INTO tdonn VALUES (1,1,2015,'C')",
      "INSERT INTO tdonn VALUES (1,2,2015,'C')",
      "INSERT INTO tdonn VALUES (1,3,2015,'C')",
      "INSERT INTO tdonn VALUES (3,3,2015,'C')"
    ],
    correctIndex: 2,
    explanation: "Các cặp khóa chính `(1,1)`, `(1,2)`, `(3,3)` đều đã tồn tại trong bảng `TDONN` nên sẽ gây lỗi trùng khóa chính. Chỉ có `(1,3)` chưa tồn tại trong `TDONN` và thỏa khóa ngoại (`manv=1` có trong `NHANVIEN`, `mann=3` có trong `NGOAINGU`)."
  },
  {
    id: "d4_20",
    deck: "de04",
    label: "Câu 20",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ CSDL `LOAITAISAN`, `TAISAN`, `CHUSOHUU`, `SOHUU`. Câu lệnh SQL sau dùng để trả lời câu hỏi nào?",
    code: "SELECT a.* FROM CHUSOHUU a WHERE SoCCCD IN\n(SELECT b.SoCCCD FROM SOHUU b WHERE a.SoCCCD = b.SoCCCD AND (NamSoHuu = 2022 OR NamSoHuu = 2023))",
    options: [
      "Tìm những chủ sở hữu có sở hữu tài sản trong năm 2022 và cũng sở hữu tài sản đó trong 2023",
      "Tìm những chủ sở hữu có sở hữu những tài sản trong năm 2022 và trong năm 2023",
      "Tìm những chủ sở hữu có sở hữu tài sản trong năm 2022 mà không sở hữu tài sản năm 2023",
      "Tìm những chủ sở hữu có sở hữu tài sản trong năm 2022 hoặc trong năm 2023"
    ],
    correctIndex: 3,
    explanation: "Toán tử `OR` trong điều kiện `(NamSoHuu = 2022 OR NamSoHuu = 2023)` lọc ra các chủ sở hữu có sở hữu tài sản trong năm 2022 hoặc trong năm 2023."
  },
  {
    id: "d4_21",
    deck: "de04",
    label: "Câu 21",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `DANGKY(MASV, hoten, diachi, MAMON, diem)`. Biết rằng khoá chính là `MASV` và `MAMON`, `0 <= diem <= 4`. Hãy cho biết dòng nào sau đây có thể thêm vào biết rằng quan hệ `DANGKY` rỗng?",
    options: [
      "INSERT INTO DANGKY (MASV, hoten, diachi) VALUES ('111', 'Le Minh Ly', 'VL');",
      "INSERT INTO DANGKY VALUES ('111', 'Le Minh Ly', 'VL', 'CT180', 3);",
      "INSERT INTO DANGKY VALUES ('111', 'Le Minh Ly', 'VL', 'CT180', 8);",
      "INSERT INTO DANGKY (hoten, diachi) VALUES ('Le Minh Ly', 'VL');"
    ],
    correctIndex: 1,
    explanation: "Phương án A thiếu `MAMON` (null khóa chính); phương án C có `diem = 8` vi phạm `0 <= diem <= 4`; phương án D thiếu cả `MASV` và `MAMON`. Chỉ phương án B thỏa đầy đủ khóa chính và miền giá trị điểm."
  },
  {
    id: "d4_22",
    deck: "de04",
    label: "Câu 22",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `KETQUA(MaSV, HoSV, TenSV, MaMH, LanThi, Diem)` với thể hiện bên dưới. Quan hệ `KETQUA` không thỏa dạng chuẩn nào (ở mức thấp nhất) sau đây?",
    tables: [
      {
        title: "KETQUA",
        headers: ["MaSV", "HoSV", "TenSV", "MaMH", "LanThi", "Diem"],
        rows: [
          ["A01", "Nguyễn", "Văn An", "01", "1", "5"],
          ["A01", "Phan", "Trường Phát", "04", "1", "6"],
          ["A02", "Nguyễn", "Văn An", "01", "1", "2"],
          ["A02", "Phan", "Trường Phát", "01", "2", "5"]
        ]
      }
    ],
    options: [
      "3NF",
      "1NF",
      "BCNF",
      "2NF"
    ],
    correctIndex: 3,
    explanation: "Các giá trị trong bảng đều nguyên tố nên đạt 1NF. Khóa chính là `(MaSV, MaMH, LanThi)`, trong khi `HoSV, TenSV` chỉ phụ thuộc vào một phần khóa là `MaSV` (`MaSV → HoSV, TenSV`), gây phụ thuộc hàm từng phần và vi phạm 2NF."
  },
  {
    id: "d4_23",
    deck: "de04",
    label: "Câu 23",
    topic: "Truy vấn SQL",
    question: "Bảng `CHITIET_HOADON(SoHD, MaHang, Soluong, Giaban)` có khóa chính là `SoHD` và `MaHang`. Để bổ sung khóa chính cho bảng này dùng câu lệnh nào dưới đây?",
    options: [
      "ALTER TABLE CHITIET_HOADON ADD PRIMARY KEY SoHD, ADD PRIMARY KEY MaHang;",
      "ALTER TABLE CHITIET_HOADON ADD CONSTRAINT PK (SoHD, MaHang);",
      "ALTER TABLE CHITIET_HOADON ADD PRIMARY KEY SoHD; ALTER TABLE CHITIET_HOADON ADD PRIMARY KEY Mahang;",
      "ALTER TABLE CHITIET_HOADON ADD CONSTRAINT pk_cthd PRIMARY KEY (SoHD, MaHang);"
    ],
    correctIndex: 3,
    explanation: "Mỗi bảng chỉ có một khóa chính (có thể gồm nhiều cột trong ngoặc tròn). Cú pháp chuẩn SQL để thêm khóa chính gồm 2 cột là `ALTER TABLE <tên_bảng> ADD CONSTRAINT <tên_ràng_buộc> PRIMARY KEY (SoHD, MaHang);`."
  },
  {
    id: "d4_24",
    deck: "de04",
    label: "Câu 24",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(A, B, C, D, E)` với các phụ thuộc hàm: `D → C`, `CE → A`, `D → A`, `AE → D`. Phụ thuộc hàm nào sau đây là phụ thuộc hàm từng phần?",
    options: [
      "CE → A",
      "AE → D",
      "D → AC"
    ],
    correctIndex: 2,
    explanation: "Các khóa ứng viên của `R` là `ABE`, `BCE`, `BDE`. Từ `D → A` và `D → C` suy ra `D → AC`, trong đó `D` là tập con thực sự của khóa `BDE` xác định các thuộc tính `A, C` nằm ngoài khóa `BDE`."
  },
  {
    id: "d4_25",
    deck: "de04",
    label: "Câu 25",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(U)` với `U = {ABCDEG}` và tập phụ thuộc hàm `F = { B → C; DEG → B; A → D; A → E; A → G }`. Hãy xác định tất cả các khóa `(K)` của `R`?",
    options: [
      "K = {AB}",
      "K = {DEG}",
      "K = {A}",
      "K = {AD}"
    ],
    correctIndex: 2,
    explanation: "`A` không xuất hiện ở vế phải nên mọi khóa đều phải chứa `A`. Tính bao đóng `(A)+`: từ `A → D, E, G` có `{A, D, E, G}`; từ `DEG → B` có `B`; từ `B → C` có `C`. Vậy `(A)+ = {A, B, C, D, E, G} = U`, nên `K = {A}` là khóa duy nhất."
  },
  {
    id: "d4_26",
    deck: "de04",
    label: "Câu 26",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm sau: `F = { A → B, C → X, BX → Z }`. Phát biểu nào sau đây là đúng?",
    options: [
      "(A)+ = ABXZ",
      "(AX)+ = AXBCZ",
      "(AC)+ = ACBXZ",
      "(BC)+ = BCXZA"
    ],
    correctIndex: 2,
    explanation: "Tính bao đóng từng tập: `(A)+ = AB`; `(AX)+ = ABXZ` (không có `C`); `(AC)+`: từ `A → B` có `B`, từ `C → X` có `X`, từ `BX → Z` có `Z` ⇒ `(AC)+ = ACBXZ` (đúng); `(BC)+ = BCXZ` (không có `A`)."
  },
  {
    id: "d4_27",
    deck: "de04",
    label: "Câu 27",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = { AB → C, D → EG, C → A, BE → C, BC → D, CG → BD, ACD → B, CE → AG }`. Bao đóng của tập thuộc tính `BE`: `(BE)+` là:",
    options: [
      "BECADG",
      "BECAD",
      "ABCDE",
      "BEC"
    ],
    correctIndex: 0,
    explanation: "Khởi tạo `{B, E}` → dùng `BE → C` được `{B, E, C}` → dùng `C → A` được `{B, E, C, A}` → dùng `BC → D` được `{B, E, C, A, D}` → dùng `D → EG` được `{B, E, C, A, D, G}` (`BECADG`)."
  },
  {
    id: "d4_28",
    deck: "de04",
    label: "Câu 28",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách:\n- `THELOAI(MaTL, TenTL)`: Gồm mã thể loại, tên thể loại (truyện ngắn, cổ tích, tiểu thuyết...).\n- `TACGIA(MaTG, TenTG, DiachiTG)`: Thông tin tác giả.\n- `SACH(MaSach, TenSach, NamXB, MaTL)`: Thông tin sách, mỗi sách thuộc một thể loại.\n- `VIET(MaTG, MaSach)`: Tác giả viết sách.\n\nBiểu thức đại số nào sau đây dùng để trả lời cho câu hỏi \"Tìm những quyển sách tiểu thuyết\"?",
    options: [
      "π_{MaTL}(σ_{TenTL=\"Tiểu thuyết\"}(THELOAI)) * SACH",
      "σ_{MaTL=\"Tiểu thuyết\"}(THELOAI) * SACH",
      "π_{TenTL=\"Tiểu thuyết\"}(THELOAI) * SACH",
      "σ_{MaTL=\"Tiểu thuyết\"}(SACH)"
    ],
    correctIndex: 0,
    explanation: "`\"Tiểu thuyết\"` là giá trị của `TenTL` trong bảng `THELOAI` (không phải `MaTL`), nên ta chọn `σ_{TenTL=\"Tiểu thuyết\"}(THELOAI)`, chiếu lên `MaTL`, rồi kết nối tự nhiên (`*`) với `SACH`."
  },
  {
    id: "d4_29",
    deck: "de04",
    label: "Câu 29",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ CSDL `LOAITAISAN`, `TAISAN`, `CHUSOHUU`, `SOHUU`. Câu lệnh SQL sau dùng để trả lời câu hỏi nào?",
    code: "SELECT a.* FROM CHUSOHUU a, SOHUU b\nWHERE a.SoCCCD = b.SoCCCD and (Gioitinh = \"Nam\" and DiaChi = \"Vĩnh Long\" or NamSoHuu = 2023)",
    options: [
      "Tìm những chủ sở hữu tài sản có giới tính là Nam và sở hữu tài sản trong năm 2023 hoặc chủ sở hữu ở Vĩnh Long",
      "Tìm những chủ sở hữu tài sản có giới tính là Nam ở Vĩnh Long và sở hữu tài sản trong năm 2023",
      "Tìm những chủ sở hữu tài sản có giới tính là Nam ở Vĩnh Long hoặc những chủ sở hữu tài sản trong năm 2023",
      "Tìm những chủ sở hữu tài sản có giới tính là Nam hoặc chủ sở hữu ở Vĩnh Long và sở hữu tài sản trong năm 2023"
    ],
    correctIndex: 2,
    explanation: "Trong SQL, toán tử `AND` có độ ưu tiên cao hơn `OR`, nên `(Gioitinh = \"Nam\" and DiaChi = \"Vĩnh Long\" or NamSoHuu = 2023)` tương đương `((Gioitinh = \"Nam\" AND DiaChi = \"Vĩnh Long\") OR NamSoHuu = 2023)`."
  },
  {
    id: "d4_30",
    deck: "de04",
    label: "Câu 30",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `PHIEUTHU(SOPT, MAHV, MALOP, NGAYLAPPHIEU, THANHTIEN)`. Câu lệnh SQL nào sau đây thực hiện \"Giảm giá trị cột thành tiền của tất cả các phiếu thu xuống 10%\"?",
    options: [
      "update phieuthu set thanhtien = thanhtien*0.1",
      "update phieuthu set thanhtien = thanhtien*0.9 where sopt = '001'",
      "update phieuthu set thanhtien = 0.9",
      "update phieuthu set thanhtien = thanhtien*0.9"
    ],
    correctIndex: 3,
    explanation: "Giảm giá trị xuống 10% nghĩa là giá trị mới bằng `90%` (`thanhtien * 0.9`). Vì áp dụng cho tất cả các phiếu thu nên không dùng mệnh đề `WHERE`."
  },
  {
    id: "d4_31",
    deck: "de04",
    label: "Câu 31",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ cơ sở dữ liệu:\n- `THISINH(mats, htts, nsts, phai, tdvh, qqts)`\n- `THICH(mats, mast)`\n- `SOTHICH(mast, diengiai)`\n- `GIAMKHAO(magk, htgk, phai, nsgk, nghenghiep, noict)`\n- `CHAM(vong, magk, mats, diem)`\n\nHãy cho biết cặp gồm họ tên thí sinh và họ tên giám khảo mà họ có cùng tuổi. Câu trả lời nào sau đây là đúng?",
    options: [
      "π_{htts, htgk}(THISINH *_{nsts=nsgk} GIAMKHAO))",
      "π_{htts, htgk}(THISINH ⋈_{tuoits=tuoigk} GIAMKHAO)",
      "π_{htts, htgk}(THISINH ⋈_{nsts=nsgk} GIAMKHAO)",
      "π_{htts, htgk}(THISINH *_{tuoits=tuoigk} GIAMKHAO)"
    ],
    correctIndex: 2,
    explanation: "Hai bảng không có thuộc tính `tuoits`/`tuoigk` mà dùng năm sinh `nsts` và `nsgk`. Phép kết nối có điều kiện (theta-join) sử dụng ký hiệu `⋈_{nsts=nsgk}` rồi chiếu lên `htts, htgk`."
  },
  {
    id: "d4_32",
    deck: "de04",
    label: "Câu 32",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ thuốc `THUOC(MT, tenthuoc, nhaSX, chidinh, solo, ngaySX, ngayHH)`. Quan hệ này lưu các thông tin về các loại thuốc bao gồm mã số thuốc, tên thuốc, nhà sản xuất, chỉ định dùng thuốc, số lô sản xuất. Biết rằng cùng một loại thuốc nhưng sản xuất vào các ngày khác nhau sẽ có số lô khác nhau và tương ứng với mỗi lô sản xuất sẽ có duy nhất một ngày sản xuất và ngày hết hạn. Phụ thuộc hàm nào sau đây thỏa quan hệ đã cho?",
    options: [
      "MT, solo → ngaySX",
      "tenthuoc → solo",
      "MT → solo",
      "nhaSX → chidinh"
    ],
    correctIndex: 0,
    explanation: "Một loại thuốc (`MT`) có thể có nhiều lô (`solo`) khác nhau nên loại B và C; một nhà sản xuất làm nhiều thuốc có chỉ định khác nhau nên loại D. Với mỗi thuốc và số lô cụ thể sẽ xác định duy nhất ngày sản xuất: `MT, solo → ngaySX`."
  },
  {
    id: "d4_33",
    deck: "de04",
    label: "Câu 33",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Giả sử bảng `LOAITAISAN` đã được tạo với khóa chính là `MaLoai char(5)`. Để thêm ràng buộc khóa ngoại khi tạo bảng `TAISAN`, tham chiếu tới `MaLoai` trong bảng `LOAITAISAN`, ta thêm như sau:",
    options: [
      "MaLoai char(5) references LOAITAISAN",
      "MaLoai char(3) references LOAITAISAN",
      "MaLoai char(5) references LOAITAISAN(MaLoai)",
      "MaLoai char(3) references LOAITAISAN(MaLoai)"
    ],
    correctIndex: 2,
    explanation: "Cột khóa ngoại phải có cùng kiểu dữ liệu và kích thước với khóa chính được tham chiếu (`char(5)`), và cú pháp đầy đủ chuẩn SQL là `MaLoai char(5) references LOAITAISAN(MaLoai)`."
  },
  {
    id: "d4_34",
    deck: "de04",
    label: "Câu 34",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEFG` và `f = {A → C, AB → DE, AB → CDF, AC → G}`. Phủ tối thiểu của `f` là:",
    options: [
      "{A → C, AB → D, AB → E, AB → F, A → G}",
      "{A → C, AB → D, AB → E, AB → F, AC → G}",
      "{A → C, AB → DE, AB → E, AB → F, A → G}",
      "{A → C, AB → D, AB → E, AB → DF, C → G}"
    ],
    correctIndex: 0,
    explanation: "Tách vế phải: `{A → C, AB → D, AB → E, AB → C, AB → F, AC → G}`. Vì `A → C` nên `AB → C` dư thừa và `C` trong `AC → G` dư thừa (rút gọn thành `A → G`). Kết quả phủ tối thiểu là `{A → C, AB → D, AB → E, AB → F, A → G}`."
  },
  {
    id: "d4_35",
    deck: "de04",
    label: "Câu 35",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `LICH_THI(MaSV, Hoten, MaMon, Tenmon, HK, NK, Ngaythi, GioBatDau, Phongthi)`. Sinh viên thi các môn trong học kỳ, niên khoá vào ngày, giờ và phòng nào đó. Nếu khoá chính là `(MaSV, MaMon, HK, NK)`, phụ thuộc hàm nào dưới đây là phụ thuộc hàm từng phần?",
    options: [
      "MaSV, Mamon → Tenmon",
      "MaSV → Hoten",
      "MaSV, Mamon → Phongthi",
      "Mamon → Ngaythi"
    ],
    correctIndex: 1,
    explanation: "`MaSV` là tập con thực sự của khóa chính `(MaSV, MaMon, HK, NK)` và trực tiếp xác định thuộc tính không khóa `Hoten`, do đó `MaSV → Hoten` là phụ thuộc hàm từng phần (phương án A có vế trái dư `MaSV`, còn C và D không đúng vì phòng thi/ngày thi còn phụ thuộc vào `HK, NK`)."
  },
  {
    id: "d4_36",
    deck: "de04",
    label: "Câu 36",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ sau (`NHANVIEN` có khóa chính `manv` gồm các giá trị `1, 2, 3, 4`). Câu lệnh nào sau đây không lỗi?",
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
      }
    ],
    options: [
      "INSERT INTO nhanvien VALUES (5,'TVT',1981)",
      "INSERT INTO nhanvien VALUES (4,'TVT',1981)",
      "INSERT INTO nhanvien VALUES (3,'TVT',1981)",
      "INSERT INTO nhanvien VALUES (2,'TVT',1981)"
    ],
    correctIndex: 0,
    explanation: "Các mã nhân viên `2, 3, 4` đều đã tồn tại trong bảng `NHANVIEN` nên sẽ gây lỗi trùng khóa chính `manv`. Chỉ có `manv = 5` chưa tồn tại nên chèn thành công."
  },
  {
    id: "d4_37",
    deck: "de04",
    label: "Câu 37",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các lệnh tạo bảng bên dưới. Giả sử rằng bảng `Phongban` và `Lamviec` đều có dòng dữ liệu có mã `MaP='001'`. Lệnh xóa dòng dữ liệu với `maP='001'` trong bảng `Phongban` có thực hiện được không, vì sao?",
    code: "Create table phongban(\n  MaP char(3) primary key,\n  tenphong varchar (15) not null );\n\nCreate table duan(\n  MaDA char(3) primary key,\n  tenduan varchar (15) not null);\n\nCreate table lamviec(\n  MaDA char(3) not null,\n  MaP char(3) not null,\n  Sogio smallint not null,\n  Primary key (MaDA, MaP) );",
    options: [
      "Dòng dữ liệu với maP='001' không thể xóa vì khi xóa, giá trị MaP trong bảng Lamviec sẽ thay bằng Null. Điều này không thể thực hiện do cột MaP trong Lamviec là cột khóa chính nên không thể mang giá trị null",
      "Dòng dữ liệu với maP='001' không thể xóa vì mặc định không được phép xóa dữ liệu ở bảng Phongban khi bảng Lamviec có dữ liệu tương ứng",
      "Tất cả đều sai",
      "Dòng dữ liệu với maP='001' có thể xóa vì khi xóa, giá trị MaP trong bảng Lamviec sẽ thay bằng Null."
    ],
    correctIndex: 2,
    explanation: "Trong câu lệnh tạo bảng `lamviec` KHÔNG có khai báo ràng buộc khóa ngoại (`REFERENCES`) tham chiếu đến `phongban`. Do đó dòng `MaP='001'` trong `Phongban` vẫn xóa được bình thường mà không làm thay đổi dữ liệu trong `Lamviec`, nên cả A, B, D đều sai."
  },
  {
    id: "d4_38",
    deck: "de04",
    label: "Câu 38",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ gồm 02 quan hệ:\n- `LOAIXE(MaLoai, TenLoai)`: Thông tin loại xe gồm mã và tên.\n- `XE(MaXe, TenXe, Mauxe, MaNSX, TenNSX, MaLoai)`: Thông tin xe gồm mã xe, tên xe, màu xe, mã và tên nhà sản xuất. Mỗi xe thuộc một loại và do một nhà sản xuất làm ra.\n\nLược đồ trên tồn tại phụ thuộc hàm nào?",
    options: [
      "Phụ thuộc hàm từng phần",
      "Phụ thuộc hàm đa trị",
      "Phụ thuộc hàm truyền",
      "Phụ thuộc hàm không khóa"
    ],
    correctIndex: 2,
    explanation: "Trong quan hệ `XE` có khóa chính đơn là `MaXe`, ta có `MaXe → MaNSX` và `MaNSX → TenNSX` (với `MaNSX`, `TenNSX` đều là thuộc tính không khóa). Đây là phụ thuộc hàm truyền (bắc cầu), làm vi phạm dạng chuẩn 3NF."
  },
  {
    id: "d4_39",
    deck: "de04",
    label: "Câu 39",
    topic: "Truy vấn SQL",
    question: "Cho cơ sở dữ liệu gồm các lược đồ `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)`, `PHONG`, `NGOAINGU(MANN, TENNN)`, `TDONN(MANV, MANN, TRINHDO)`. Hãy cho biết mã và họ tên của nhân viên họ Nguyen biết Anh van. Câu nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "select a.MANV, a.HOTEN\nfrom NHANVIEN a, TDONN b, NGOAINGU c\nwhere a.MANV=b.MANV and b.mann=c.mann\nand c.tennn='Anh van'\nand a.HOTEN like '% Nguyen'",
      "select a.MANV, a.HOTEN\nfrom NHANVIEN a, TDONN b, NGOAINGU c\nwhere a.MANV=b.MANV and b.mann=c.mann\nand c.tennn='Anh van'\nand a.HOTEN like '% Nguyen %'",
      "select a.MANV, a.HOTEN\nfrom NHANVIEN a, TDONN b, NGOAINGU c\nwhere a.MANV=b.MANV and b.mann=c.mann\nand c.tennn='Anh van'\nand a.HOTEN like 'Nguyen %'",
      "select a.MANV, a.HOTEN\nfrom NHANVIEN a, TDONN b, NGOAINGU c\nwhere a.MANV=b.MANV and b.mann=c.mann\nand c.tennn='Anh van'\nand a.HOTEN like 'Nguyen%'"
    ],
    correctIndex: 2,
    explanation: "Họ nằm ở đầu chuỗi `HOTEN` và theo sau bởi khoảng trắng, nên mẫu `like 'Nguyen %'` khớp chính xác nhân viên có họ là `Nguyen` (còn `'% Nguyen'` là tên Nguyen, `'% Nguyen %'` là tên đệm Nguyen)."
  },
  {
    id: "d4_40",
    deck: "de04",
    label: "Câu 40",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ CSDL:\n- `SINHVIEN(MASV, hoten, namsinh, CMND, email, diachi, SDT, #ML)`\n- `LOP(ML, tenlop)`\n- `MONHOC(MM, tenmon, TC, LT, TH)`\n- `HOC(#MASV, #MM, hk, nk, diem)`\n- `GIAOVIEN(MAGV, hotenGv, namsinhGv, diachiGv)`\n- `DAY(#MAGV, #MM, hk, nk)`\n\nĐể trả lời câu hỏi: \"Tìm danh sách điểm của các sinh viên lớp Hệ thống thông tin 1 học môn có mã là CT180\" thì cần tìm dữ liệu tối thiểu trên các quan hệ nào?",
    options: [
      "GIAOVIEN, SINHVIEN, HOC",
      "GIAOVIEN, SINHVIEN, DAY",
      "LOP, SINHVIEN, HOC",
      "LOP, SINHVIEN, DAY"
    ],
    correctIndex: 2,
    explanation: "Cần bảng `LOP` để lọc theo tên lớp `Hệ thống thông tin 1`, bảng `SINHVIEN` để liên kết lớp với sinh viên (`ML` → `MASV`), và bảng `HOC` để lấy điểm (`diem`) theo mã môn `MM = 'CT180'` (không cần `MONHOC` vì đã biết mã môn)."
  },
  {
    id: "d4_41",
    deck: "de04",
    label: "Câu 41",
    topic: "Đại số quan hệ",
    question: "Cho 2 quan hệ `R(A, B, C)` và `S(A, B, C)` với các thể hiện bên dưới. Bộ nào sau đây không phải là kết quả của `R ∪ S`?",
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
      "(4,5,6)",
      "(4,5,3)",
      "(1,2,3)",
      "(1,2,6)"
    ],
    correctIndex: 1,
    explanation: "Phép hợp `R ∪ S` gồm tất cả các bộ xuất hiện trong `R` hoặc `S`. Các bộ `(4,5,6)`, `(1,2,3)`, `(1,2,6)` đều có trong `R` (hoặc `S`), còn `(4,5,3)` không tồn tại trong cả hai quan hệ."
  },
  {
    id: "d4_42",
    deck: "de04",
    label: "Câu 42",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các lệnh tạo bảng bên dưới. Giả sử rằng bảng `Phongban` và `Lamviec` đều có dòng dữ liệu có mã `MaP='001'`. Lệnh xóa dòng dữ liệu với `maP='001'` trong bảng `Phongban` có thực hiện được không? Vì sao?",
    code: "Create table phongban(\n  MaP char(3) primary key,\n  tenphong varchar (15) not null);\n\nCreate table duan(\n  MaDA char(3) primary key,\n  tenduan varchar (15) not null);\n\nCreate table lamviec(\n  MaDA char(3) references Duan(MaDA) on delete set null,\n  MaP char(3) references Phongban(MaP) on delete set null,\n  Sogio smallint not null,\n  Primary key (MaDA, MaP) );",
    options: [
      "Dòng dữ liệu với maP='001' có thể xóa vì khi xóa, dòng tương ứng có maP='001' trong Lamviec cũng sẽ được xóa theo",
      "Dòng dữ liệu với maP='001' không thể xóa vì khi xóa, giá trị MaP trong bảng Lamviec sẽ thay bằng Null. Điều này không thể thực hiện do cột MaP trong Lamviec là cột khóa chính nên không thể mang giá trị null",
      "Dòng dữ liệu với maP='001' trong bảng Phongban có thể xóa vì khi xóa dòng này, giá trị MaP='001' trong Lamviec sẽ thay bằng Null",
      "Dòng dữ liệu với maP='001' không thể xóa vì mặc định không được phép xóa dữ liệu ở bảng Phongban khi bảng Lamviec có dữ liệu tương ứng"
    ],
    correctIndex: 1,
    explanation: "Vì khóa ngoại `MaP` trong `lamviec` khai báo `on delete set null`, khi xóa `MaP='001'` ở `Phongban`, hệ quản trị sẽ cố đặt `Lamviec.MaP = NULL`. Tuy nhiên `MaP` là một phần của `Primary key (MaDA, MaP)` nên không được phép nhận giá trị `NULL`, dẫn đến lệnh xóa bị từ chối."
  },
  {
    id: "d4_43",
    deck: "de04",
    label: "Câu 43",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ quan hệ:\n- `TAIXE(MaTX, HoTen, NgaySinh, GioiTinh, DiaChi)`\n- `CHUYENDI(SoCD, MaXe, MaTX, NgayDi, NgayVe, ChieuDai, SoNguoi)`\n\nBiểu thức đại số quan hệ sau dùng để làm gì?",
    code: "Q ← σ_{ChieuDai>=300 ∧ SoNguoi>=12}(CHUYENDI)\nπ_{HoTen, NgayDi, NgayVe}(Q ⋈ TAIXE)",
    options: [
      "Cho biết họ tên tài xế của những chuyến đi có chiều dài >300km, chở từ 12 người trở lên trong mỗi chuyến?",
      "Cho biết họ tên tài xế, ngày đi, ngày về của những chuyến đi có chiều dài >=300km, chở từ 12 người trở lên trong mỗi chuyến?",
      "Cho biết họ tên tài xế, ngày đi, ngày về của những tài xế chạy xe?",
      "Cho biết họ tên tài xế, ngày đi, ngày về của những chuyến đi có chiều dài >=300km?"
    ],
    correctIndex: 1,
    explanation: "`Q` lọc các chuyến đi có `ChieuDai >= 300` và `SoNguoi >= 12`, sau đó kết nối với `TAIXE` và chiếu lấy `HoTen, NgayDi, NgayVe`."
  },
  {
    id: "d4_44",
    deck: "de04",
    label: "Câu 44",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ quản lý điểm `THI(MaSV, Hoten, MaMon, TenMon, SoTC, HK, NK, Diem)`, trong đó khóa chính là `(MaSV, MaMon, HK, NK)`. Lược đồ quan hệ trên vi phạm dạng chuẩn nào?",
    options: [
      "2NF",
      "BCNF",
      "1NF",
      "3NF"
    ],
    correctIndex: 0,
    explanation: "Tồn tại các phụ thuộc hàm từng phần vào khóa chính `(MaSV, MaMon, HK, NK)`: `MaSV → Hoten` và `MaMon → TenMon, SoTC`. Do đó lược đồ vi phạm dạng chuẩn 2NF."
  },
  {
    id: "d4_45",
    deck: "de04",
    label: "Câu 45",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `DUAN(MADA, TENDA, DDIEM_DA, PHONG, NGBD_DK, NGKT_DK)`. Với mọi dự án, ngày bắt đầu dự kiến (`NGBD_DK`) phải nhỏ hơn ngày kết thúc dự kiến (`NGKT_DK`). Ràng buộc nào được sử dụng ở đây?",
    options: [
      "Ràng buộc về khóa",
      "Ràng buộc toàn vẹn liên bộ",
      "Ràng buộc toàn vẹn liên thuộc tính",
      "Ràng buộc toàn vẹn tham chiếu"
    ],
    correctIndex: 2,
    explanation: "Điều kiện `NGBD_DK < NGKT_DK` so sánh giá trị giữa hai thuộc tính trên cùng một bộ của một quan hệ, đây là ràng buộc toàn vẹn liên thuộc tính."
  },
  {
    id: "d4_46",
    deck: "de04",
    label: "Câu 46",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`, `MAT_HANG(MaHang, TenHang, DonGia)`, `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`, `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`. Biểu thức đại số quan hệ nào cho biết tổng trị giá các mặt hàng đã bán trong năm 2022?",
    options: [
      "_{MaHang}G_{SUM(Soluong*Giaban)}(σ_{Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\"}(CHITIET_HD) * HOA_DON)",
      "_{MaHang}π_{SUM(Soluong*Giaban)}(CHITIET_HD * σ_{Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\"}(HOA_DON))",
      "_{MaHang}G_{SUM(Soluong*Giaban)}(CHITIET_HD * σ_{Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\"}(HOA_DON))",
      "_{MaHang}π_{SUM(Soluong*Giaban)}(σ_{Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\"}(CHITIET_HD) * HOA_DON)"
    ],
    correctIndex: 2,
    explanation: "Thuộc tính `Ngaylap` nằm trong bảng `HOA_DON` (không phải `CHITIET_HD`, loại A và D), và phép gom nhóm tính tổng dùng toán tử `G` (không phải phép chiếu `π`, loại B)."
  },
  {
    id: "d4_47",
    deck: "de04",
    label: "Câu 47",
    topic: "Truy vấn SQL",
    question: "Cho cơ sở dữ liệu `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)`, `PHONG(MAPHONG, TENPHONG, TRUONGPHONG)`, `NGOAINGU`, `TDONN`. Hãy cho biết mã phòng, tên phòng và số nhân viên nữ của *tất cả* các phòng. Câu nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "select a.MAPHONG, a.TENPHONG,\nCOUNT(case when b.phai='Nu' then b.MANV end)\nfrom PHONG a left outer join NHANVIEN b\non a.MAPHONG=b.maphong\ngroup by a.MAPHONG, a.TENPHONG",
      "select a.MAPHONG, a.TENPHONG, COUNT(MANV)\nfrom PHONG a right outer join NHANVIEN b\non a.MAPHONG=b.maphong\nwhere b.manv is null\ngroup by a.MAPHONG, a.TENPHONG",
      "select a.MAPHONG, a.TENPHONG, COUNT(MANV)\nfrom PHONG a left outer join NHANVIEN b\non a.MAPHONG=b.maphong\nwhere b.manv is null\ngroup by a.MAPHONG, a.TENPHONG",
      "select a.MAPHONG, a.TENPHONG,\nCOUNT(case when b.phai='Nu' then b.MANV end)\nfrom PHONG a right outer join NHANVIEN b\non a.MAPHONG=b.maphong\ngroup by a.MAPHONG, a.TENPHONG"
    ],
    correctIndex: 0,
    explanation: "Để hiển thị *tất cả* các phòng (kể cả phòng không có nhân viên nữ nào), ta dùng `PHONG left outer join NHANVIEN`, và đếm có điều kiện `COUNT(case when b.phai='Nu' then b.MANV end)` (những phòng không có nhân viên nữ sẽ trả về 0)."
  }
];
