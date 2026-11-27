// 47 câu hỏi Trắc nghiệm Cơ sở dữ liệu (CT180) - Chuyển thể toàn bộ sang văn bản & bảng dữ liệu từ CK-TN.docx
window.CSDL_QUESTIONS = [
  {
    id: 2,
    label: "Câu 2",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL Quản lý bán hàng: Mỗi hóa đơn có số hóa đơn (`SHD`), ngày lập, mã khách hàng (`MAKH`) và tổng trị giá. Chi tiết hóa đơn (`CHITIETHD`) gồm `SHD`, `MH` (khóa ngoại tham chiếu `HANGHOA`), `SL`, `dongia`.\nHãy cho biết dòng nào sau đây có thể xóa khỏi quan hệ `HANGHOA`?",
    tables: [
      { title: "HANGHOA", headers: ["MH", "tenhang", "DVT", "loaihang"], rows: [["001", "Bút bi", "Hộp", "Văn phòng phẩm"], ["002", "Tập", "chục", "Văn phòng phẩm"], ["003", "Lego", "hộp", "Trò chơi"]] },
      { title: "HOADON", headers: ["SHD", "ngaylap", "MAKH", "TongTriGia"], rows: [["HD001", "01/01/21", "KH001", "1000000"], ["HD002", "02/11/20", "KH02", "500000"]] },
      { title: "CHITIETHD", headers: ["SHD", "MH", "SL", "dongia"], rows: [["HD001", "001", "5", "50000"], ["HD001", "002", "1", "100000"], ["HD002", "001", "10", "50000"]] }
    ],
    options: [
      "(002, Tập, chục, Văn phòng phẩm)",
      "(001, Bút bi, Hộp, Văn phòng phẩm)",
      "(003, Lego, hộp, Trò chơi)",
      "Không thể xóa bất kỳ dòng nào trong HANGHOA"
    ],
    correctIndex: 2,
    explanation: "Mặt hàng `003` (Lego) chưa xuất hiện trong bảng `CHITIETHD` nên xóa không vi phạm ràng buộc khóa ngoại. Các mã `001` và `002` đang được tham chiếu trong `CHITIETHD`."
  },
  {
    id: 3,
    label: "Câu 3",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ `NHANVIEN` (`manv` là khóa chính), `NGOAINGU` (`mann` là khóa chính), `TDONN` (`manv + mann` là khóa chính; `manv`, `mann` là khóa ngoại). Câu nào sau đây ĐÚNG?",
    tables: [
      { title: "NHANVIEN", headers: ["manv", "htnv", "namsinh"], rows: [["1", "NHAT", "1981"], ["2", "NHI", "1982"], ["3", "TAM", "1983"], ["4", "TU", "1984"]] },
      { title: "NGOAINGU", headers: ["mann", "tennn"], rows: [["1", "AV"], ["2", "PV"], ["3", "NV"], ["4", "TV"]] },
      { title: "TDONN", headers: ["manv", "mann", "trinhdo", "nam"], rows: [["1", "1", "A", "2015"], ["1", "2", "B", "2016"], ["2", "1", "A", "2015"], ["2", "3", "B", "2016"], ["3", "2", "A", "2015"], ["3", "3", "B", "2016"]] }
    ],
    options: [
      "Trong bảng TDONN có thể thay thế ngoại ngữ 2 bằng ngoại ngữ 1",
      "Trong bảng TDONN có thể thay thế ngoại ngữ 3 bằng ngoại ngữ 2",
      "Trong bảng TDONN có thể thay thế ngoại ngữ 3 bằng ngoại ngữ 4",
      "Trong bảng TDONN có thể thay thế ngoại ngữ 3 bằng ngoại ngữ 1"
    ],
    correctIndex: 2,
    explanation: "Ngoại ngữ `4` chưa xuất hiện trong `TDONN` nên thay `mann = 3` thành `4` không bị trùng khóa chính `(manv, mann)`. Thay `2 → 1` trùng `(1,1)`, thay `3 → 2` trùng `(3,2)`, thay `3 → 1` trùng `(2,1)`."
  },
  {
    id: 4,
    label: "Câu 4",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `SINHVIEN(MASV, hoten, namsinh)` chứa các thông tin về sinh viên bao gồm mã số sinh viên, họ tên và năm sinh. Câu lệnh SQL nào sau đây sinh ra lỗi?",
    options: [
      "SELECT MASV, hoten\nFROM SINHVIEN\nWHERE NAMSINH = 1980 OR NAMSINH = 1990;",
      "SELECT MASV, hoten\nFROM SINHVIEN\nWHERE NAMSINH = MAX(NAMSINH);",
      "SELECT MASV, hoten\nFROM SINHVIEN\nWHERE NAMSINH BETWEEN 1980 AND 1990;",
      "SELECT MASV, hoten\nFROM SINHVIEN\nWHERE NAMSINH IN (1980, 1990, 1995);"
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation: "Hàm gộp (`MAX`, `MIN`, `COUNT`, `SUM`, `AVG`) KHÔNG được dùng trực tiếp trong mệnh đề `WHERE` (phải dùng truy vấn con: `WHERE NAMSINH = (SELECT MAX(NAMSINH) FROM SINHVIEN)`)."
  },
  {
    id: 5,
    label: "Câu 5",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ CSDL: `HANGHOA(MH, tenhang, DVT, loaihang)`, `KHACHHANG(MAKH, hoten, dchi, sdt)`, `HOADON(SHD, ngaylap, MAKH, tongTriGia)`, `CHITIETHD(SHD, MH, SL, dongia)` với `SL > 0`, `(SHD, MH)` là khóa chính, `SHD` và `MH` là khóa ngoại.\nHãy cho biết dòng nào sau đây có thể thêm vào quan hệ `CHITIETHD`?",
    tables: [
      { title: "HANGHOA", headers: ["MH", "tenhang", "DVT", "loaihang"], rows: [["001", "Bút bi", "Hộp", "Văn phòng phẩm"], ["002", "Tập", "chục", "Văn phòng phẩm"], ["003", "Lego", "hộp", "Trò chơi"]] },
      { title: "HOADON", headers: ["SHD", "ngaylap", "MAKH", "TongTriGia"], rows: [["HD001", "01/01/21", "KH001", "1000000"], ["HD002", "02/11/20", "KH02", "500000"]] },
      { title: "CHITIETHD", headers: ["SHD", "MH", "SL", "dongia"], rows: [["HD001", "001", "5", "50000"], ["HD001", "002", "1", "100000"], ["HD002", "001", "10", "50000"]] }
    ],
    options: [
      "('HD003', '003', 10, 5000)",
      "('HD001', '001', 2, 100000)",
      "('HD002', '004', 10, 5000)",
      "('HD002', '003', 1, 500000)"
    ],
    correctIndex: 3,
    explanation: "`('HD002', '003', 1, 500000)` hợp lệ vì `HD002` có trong `HOADON`, `003` có trong `HANGHOA`, `SL = 1 > 0` và cặp `('HD002', '003')` chưa trùng khóa chính. A sai vì không có `HD003`, B sai vì trùng khóa chính `('HD001','001')`, C sai vì không có `004`."
  },
  {
    id: 6,
    label: "Câu 6",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = { A → C, C → ABD }`.\nQuan hệ `s` thỏa chuẩn cao nhất là:",
    options: ["BCNF", "2NF", "3NF", "1NF"],
    correctIndex: 3,
    explanation: "Khóa của `s` là `AEGH` và `CEGH` (vì `A ↔ C` và `E, G, H` không xuất hiện ở vế phải). Thuộc tính không khóa là `B, D`. Vì `C → B` và `C → D` (phụ thuộc bộ phận vào một phần khóa `CEGH`), nên `s` vi phạm 2NF -> chỉ đạt chuẩn cao nhất là `1NF`."
  },
  {
    id: 7,
    label: "Câu 7",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Lược đồ quan hệ `s = (Ω, f)` với tập thuộc tính `Ω = ABCDEG` và tập phụ thuộc hàm `f = { AB → C, D → EG, C → A, BE → C, BC → D, CG → BD, ACD → B, CE → AG }` có bao nhiêu khóa?",
    options: ["5", "6", "3", "4"],
    correctIndex: 1,
    explanation: "Có 6 khóa (đều kích thước 2): `AB`, `BC`, `BE`, `CD`, `CG`, `CE` (bao đóng của mỗi tập đều bằng `ABCDEG` và không có tập con 1 thuộc tính nào là khóa). *(Ghi chú tài liệu gốc: C 4 / ? 7 khóa)*."
  },
  {
    id: 8,
    label: "Câu 8",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = { AB → C, B → D, CD → E, CE → GH, G → A }`.\nPhụ thuộc hàm `AB → E` có thể được suy diễn từ `F` không? (hay có thể chứng minh `AB → E` từ `F` không?)",
    options: ["Không", "Có"],
    correctIndex: 1,
    explanation: "Tính bao đóng `(AB)+`: từ `AB → C` có `C`; từ `B → D` có `D`; từ `CD → E` có `E`. Vì `E ∈ (AB)+` nên `AB → E` suy diễn được từ `F` (Có)."
  },
  {
    id: 9,
    label: "Câu 9",
    topic: "Đại số quan hệ",
    question: "Cho dữ liệu của hai quan hệ `R = PHANCONG` và `S = DEAN`. Kết quả phép chia `Q = PHANCONG ÷ DEAN` là?",
    tables: [
      { title: "R = PHANCONG", headers: ["MANV", "MADA"], rows: [["001", "TH001"], ["001", "TH002"], ["002", "TH001"], ["002", "TH001"], ["002", "DT001"], ["003", "TH001"]] },
      { title: "S = DEAN", headers: ["MADA"], rows: [["TH001"], ["TH002"], ["DT001"]] }
    ],
    options: [
      "MANV: { 001, 002 }",
      "MANV: { 002 }",
      "MANV: { 001, 002, 003 }",
      "MANV: { } (rỗng)"
    ],
    correctIndex: 3,
    explanation: "Phép chia `PHANCONG ÷ DEAN` tìm các `MANV` tham gia TẤT CẢ 3 đề án `{TH001, TH002, DT001}`. `001` thiếu `DT001`, `002` thiếu `TH002`, `003` chỉ có `TH001` -> kết quả rỗng."
  },
  {
    id: 10,
    label: "Câu 10",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ CSDL:\n• `LOAITAISAN(MaLoai, TenLoai)`\n• `TAISAN(MaTS, TenTS, GiaTri, MaLoai)`\n• `CHUSOHUU(SoCCCD, HoTen, GioiTinh, DiaChi)`\n• `SOHUU(SoCCCD, MaTS, NamSoHuu)`\nCâu lệnh SQL sau đây dùng để trả lời câu hỏi nào?",
    code: "SELECT b.*\nFROM LOAITAISAN a, TAISAN b\nWHERE a.MaLoai = b.MaLoai AND TenLoai = 'Cây cảnh';",
    options: [
      "Tìm những tài sản mà không thuộc loại Cây cảnh",
      "Tìm những tài sản thuộc loại Cây cảnh",
      "Tìm tất cả tài sản, trong đó có tài sản tên là Cây cảnh",
      "Tìm những tài sản có tên là Cây cảnh"
    ],
    correctIndex: 1,
    explanation: "Câu lệnh kết nối `LOAITAISAN` và `TAISAN` theo `MaLoai`, lọc `TenLoai = 'Cây cảnh'` và chọn toàn bộ cột của bảng `TAISAN` (`b.*`) -> tìm những tài sản thuộc loại Cây cảnh."
  },
  {
    id: 11,
    label: "Câu 11",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `f = { AB → C, BC → D, D → A }`. Bao đóng của `AB` là:",
    options: ["ABC", "AB", "ABCD", "ABD"],
    correctIndex: 2,
    explanation: "`(AB)+`: bắt đầu `{A, B}` → dùng `AB → C` được `{A, B, C}` → dùng `BC → D` được `{A, B, C, D}`."
  },
  {
    id: 12,
    label: "Câu 12",
    topic: "Truy vấn SQL",
    question: "Cho CSDL:\n• `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)`\n• `PHONG(MAPHONG, TENPHONG, TRUONGPHONG)`\n• `NGOAINGU(MANN, TENNN)`\n• `TDONN(MANV, MANN, TRINHDO)`\nHãy cho biết mã, họ tên và số bằng cấp ngoại ngữ của nhân viên có phụ cấp lớn nhất.",
    options: [
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\n  AND PHUCAP = (SELECT MAX(PHUCAP) FROM NHANVIEN)\nGROUP BY a.manv, a.hoten",
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\n  AND PHUCAP = (SELECT MAX PHUCAP FROM NHANVIEN)\nGROUP BY a.manv, a.hoten",
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\n  AND PHUCAP = (SELECT MAX(PHUCAP) FROM NHANVIEN)\nGROUP BY a.manv",
      "SELECT a.MANV, a.HOTEN, COUNT(b.mann)\nFROM nhanvien a, TDONN b\nWHERE a.MANV = b.MANV\n  AND PHUCAP = (SELECT MAX(PHUCAP) FROM NHANVIEN)\nORDER BY a.manv, a.hoten"
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation: "A đúng cú pháp SQL: dùng `MAX(PHUCAP)` có ngoặc đơn và `GROUP BY a.manv, a.hoten` đầy đủ mọi cột không nằm trong hàm gộp ở mệnh đề `SELECT`."
  },
  {
    id: 13,
    label: "Câu 13",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R` như bảng dưới đây. `DE → AB` có phải là phụ thuộc hàm trên `R` không?",
    tables: [
      { title: "R", headers: ["A", "B", "C", "D", "E"], rows: [["a1", "b1", "c1", "d1", "e1"], ["a2", "b2", "c2", "d2", "e2"], ["a1", "b1", "c1", "d1", "e1"], ["a2", "b1", "c2", "d2", "e3"], ["a3", "b2", "c3", "d2", "e3"]] }
    ],
    options: ["Không", "Phải"],
    correctIndex: 0,
    explanation: "Ở dòng 4 và dòng 5, cùng có `DE = (d2, e3)` nhưng cho ra hai giá trị `AB` khác nhau là `(a2, b1)` và `(a3, b2)` -> vi phạm định nghĩa phụ thuộc hàm (`Không`)."
  },
  {
    id: 14,
    label: "Câu 14",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(A, B, C, D, E, F, G)` và tập phụ thuộc hàm `F = { A → BCD, B → D, D → EFG }`. Tính `(A)+`?",
    options: ["(A)+ = A", "(A)+ = ABCDEFG", "(A)+ = BCD", "(A)+ = ABCD"],
    correctIndex: 1,
    explanation: "`(A)+`: từ `A → BCD` có `ABCD`; từ `D → EFG` có thêm `EFG` -> `(A)+ = ABCDEFG`."
  },
  {
    id: 15,
    label: "Câu 15",
    topic: "Đại số quan hệ",
    question: "Cho quan hệ `NHANVIEN(MA_NV, HO_TEN, MA_PHONG, GIOITINH, LUONG)` và `PHONGBAN(MA_PHONG, TEN_PHONG)`. Biểu thức đại số quan hệ sau dùng để làm gì?",
    code: "COUNT(GIOITINH)( σ_(GIOITINH='Nam' AND TEN_PHONG='Kế toán')(NHANVIEN ⋈ PHONGBAN) )",
    tables: [
      { title: "NHANVIEN", headers: ["MA_NV", "HO_TEN", "MA_PHONG", "GIOITINH", "LUONG"], rows: [["NV001", "Nguyễn Ngọc Anh", "KT", "Nữ", "5 000 000"], ["NV002", "Trần Lan Anh", "NS", "Nữ", "6 000 000"], ["NV003", "Nguyễn Văn Hùng", "NS", "Nam", "4 000 000"], ["NV004", "Lê Thanh Hải", "HC", "Nam", "7 500 000"], ["NV005", "Mai Thanh Minh", "KT", "Nam", "5 500 000"], ["NV006", "Nguyễn Hùng Mạnh", "HC", "Nam", "4 000 000"]] },
      { title: "PHONGBAN", headers: ["MA_PHONG", "TEN_PHONG"], rows: [["KT", "Kế toán"], ["NS", "Nhân sự"], ["HC", "Hành chính"]] }
    ],
    options: [
      "Cho biết số lượng nhân viên nam phòng Kế toán",
      "Cho biết tổng tiền lương của các nhân viên nam phòng Kế toán",
      "Cho biết số lượng nhân viên nam",
      "Cho biết tổng tiền lương của các nhân viên nam của các phòng"
    ],
    correctIndex: 0,
    explanation: "Biểu thức kết nối `NHANVIEN ⋈ PHONGBAN`, lọc nhân viên có `GIOITINH = 'Nam'` và `TEN_PHONG = 'Kế toán'`, rồi đếm (`COUNT`) -> số lượng nhân viên nam phòng Kế toán."
  },
  {
    id: 16,
    label: "Câu 16",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL:\n• `CHITIET_HOADON(SoHD, MaHang, Soluong, Dongia)`\n• `HOADON(SoHD, NgayLap, TyLeThueVAT, TienThueVAT, TongTriGia, MaKhachHang)`\nTrong lược đồ quan hệ `HOADON`, `TienThueVAT = TyLeThueVAT * TongTriGia`.\nRàng buộc trên được gọi là ràng buộc gì?",
    options: [
      "Ràng buộc liên bộ",
      "Ràng buộc liên thuộc tính, liên quan hệ",
      "Ràng buộc liên thuộc tính",
      "Ràng buộc liên quan hệ"
    ],
    correctIndex: 2,
    explanation: "Biểu thức chỉ liên hệ giữa các thuộc tính (`TienThueVAT`, `TyLeThueVAT`, `TongTriGia`) trên cùng một bộ của cùng một quan hệ `HOADON` -> Ràng buộc liên thuộc tính."
  },
  {
    id: 17,
    label: "Câu 17",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `SINHVIEN(MaSV, HoSV, TenSV, Phai, NgaySinh, NoiSinh, MaKhoa)`.\nQuan hệ `SINHVIEN` KHÔNG có phụ thuộc hàm nào sau đây?",
    options: [
      "MaSV → HoSV",
      "MaSV → MaKhoa",
      "MaSV → HoSV, TenSV, Phai, NgaySinh, NoiSinh, MaKhoa",
      "HoSV → NgaySinh"
    ],
    correctIndex: 3,
    explanation: "Hai sinh viên có cùng họ (`HoSV`, ví dụ cùng họ Nguyễn) hoàn toàn có thể có `NgaySinh` khác nhau -> `HoSV → NgaySinh` không phải là phụ thuộc hàm."
  },
  {
    id: 18,
    label: "Câu 18",
    topic: "Đại số quan hệ",
    question: "Cho 2 quan hệ `R(A, B, C)` và `S(A, B, C)` với các thể hiện như bảng dưới. Bộ nào sau đây KHÔNG phải là kết quả của `R ∪ S`?",
    tables: [
      { title: "R(A, B, C)", headers: ["A", "B", "C"], rows: [["1", "2", "3"], ["4", "2", "3"], ["4", "5", "6"], ["2", "5", "3"], ["1", "2", "6"]] },
      { title: "S(A, B, C)", headers: ["A", "B", "C"], rows: [["2", "5", "3"], ["2", "5", "4"], ["4", "5", "6"], ["1", "2", "3"]] }
    ],
    options: ["(4, 5, 6)", "(1, 2, 6)", "(4, 5, 3)", "(1, 2, 3)"],
    correctIndex: 2,
    explanation: "Bộ `(4, 5, 3)` không xuất hiện trong `R` và cũng không xuất hiện trong `S`, nên không thuộc hợp `R ∪ S`."
  },
  {
    id: 19,
    label: "Câu 19",
    topic: "Chuẩn hóa CSDL",
    question: "Cho CSDL ban đầu gồm: `KHACH_SAN(MaKS, TenKS, DiaChi, STTPhong, GiaPhong, SoCMND, HotenKhach, NgayDen, NgayDi)`.\nNên chuẩn hóa CSDL trên thành?",
    options: [
      "- KHACH_SAN(MaKS, TenKS, DiaChi, STTPhong)\n- THUEPHONG(SoCMND, HotenKhach, MaKS, GiaPhong, NgayDen, NgayDi)",
      "- KHACH_SAN(MaKS, TenKS, DiaChi)\n- PHONG(STTPhong, MaKS, GiaPhong)\n- THUE(SoCMND, HotenKhach, STTPhong, NgayDen, NgayDi)",
      "- KHACH_SAN(MaKS, TenKS, DiaChi)\n- PHONG(STTPhong, MaKS, GiaPhong)\n- KHACH(SoCMND, HotenKhach)\n- THUE(SoCMND, STTPhong, NgayDen, NgayDi)",
      "- KHACH_SAN(MaKS, TenKS, DiaChi, STTPhong, GiaPhong)\n- KHACH(SoCMND, HotenKhach)\n- THUE(SoCMND, STTPhong, NgayDen, NgayDi)"
    ],
    correctIndex: 2,
    explanation: "Tách riêng 4 quan hệ `KHACH_SAN`, `PHONG`, `KHACH`, `THUE` giúp loại bỏ hoàn toàn trùng lặp dữ liệu (họ tên khách, giá phòng, địa chỉ khách sạn)."
  },
  {
    id: 22,
    label: "Câu 22",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `SINHVIEN(MASV, hoten, namsinh, khoahoc)` và `DANGKY(MASV, Mamon, Hocky, Nienkhoa, diem)`.\nHãy cho biết câu lệnh nào sau đây sinh ra lỗi?",
    options: [
      "Tất cả câu lệnh đều đúng",
      "SELECT MASV, hoten\nFROM SINHVIEN\nWHERE hoten IN (SELECT MASV FROM DANGKY WHERE Mamon = 'CT180');",
      "SELECT MASV, hoten FROM DANGKY\nWHERE Mamon = 'CT180';",
      "SELECT MASV, hoten\nFROM DANGKY d, SINHVIEN v\nWHERE d.MASV = v.MASV AND Mamon = 'CT180';",
      "Tất cả câu lệnh đều sinh ra lỗi"
    ],
    correctIndex: 4,
    isCodeOptions: true,
    explanation: "Đáp án tài liệu: E (câu c thiếu cột `hoten` trong `DANGKY`; câu d lỗi mơ hồ cột `MASV` vì có ở cả 2 bảng; câu b so sánh sai ngữ nghĩa/kiểu giữa `hoten` và `MASV`)."
  },
  {
    id: 23,
    label: "Câu 23",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R` như bảng dưới đây. Cái nào sau đây KHÔNG phải là phụ thuộc hàm trên `R`?",
    tables: [
      { title: "R", headers: ["A", "B", "C", "D", "E"], rows: [["a1", "b1", "c1", "d1", "e1"], ["a2", "b2", "c2", "d2", "e2"], ["a1", "b1", "c1", "d1", "e1"], ["a2", "b1", "c2", "d2", "e3"], ["a3", "b2", "c3", "d2", "e3"]] }
    ],
    options: ["BC → D", "DE → AB", "AB → C", "AB → DE"],
    correctIndex: 1,
    explanation: "`DE → AB` không phải phụ thuộc hàm vì cặp `DE = (d2, e3)` xác định 2 giá trị khác nhau của `AB` là `(a2, b1)` ở dòng 4 và `(a3, b2)` ở dòng 5."
  },
  {
    id: 24,
    label: "Câu 24",
    topic: "Đại số quan hệ",
    question: "Cho CSDL:\n• `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n• `MAT_HANG(MaHang, TenHang, DonGia)`\n• `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n• `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nTìm số hóa đơn, mã các mặt hàng mà khách hàng \"Phùng Phung Phí\" đã mua trong năm 2022 với số lượng trên 100:",
    options: [
      "σ_(TenKH='Phùng Phung Phí' ∧ Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022' ∧ Soluong>100)( π_(SoHD, MaHang)(KHACH_HANG * CHITIET_HD * HOA_DON) )",
      "π_(SoHD, MaHang)(σ_(Soluong>100)(CHITIET_HD)) * σ_(TenKH='Phùng Phung Phí')(KHACH_HANG) * σ_(Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022')(HOA_DON)",
      "π_(SoHD, MaHang)( σ_(TenKH='Phùng Phung Phí')(KHACH_HANG) * σ_(Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022')(HOA_DON) * σ_(Soluong>100)(CHITIET_HD) )",
      "π_(SoHD, MaHang)( σ_(TenKH='Phùng Phung Phí' ∧ Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022' ∧ Soluong>100)(KHACH_HANG * CHITIET_HD * HOA_DON) )"
    ],
    correctIndex: 2,
    explanation: "C (đẩy phép chọn xuống từng quan hệ trước khi kết nối tự nhiên rồi chiếu `SoHD, MaHang`) tối ưu và đúng thứ tự kết nối `KHACH_HANG * HOA_DON * CHITIET_HD`. (Câu D cũng cho cùng kết quả toán học khi kết nối 3 bảng nhưng không đẩy chọn xuống trước)."
  },
  {
    id: 25,
    label: "Câu 25",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(A, B, C, D, E, F)` với các phụ thuộc hàm: `CDE → B, ACD → F, BEF → C, B → D`.\nTập thuộc tính nào sau đây là khóa?",
    options: ["ADEF", "CD", "ABDF", "ABEF"],
    correctIndex: 3,
    explanation: "`A` và `E` không xuất hiện ở vế phải nên mọi khóa phải chứa `AE`. Kiểm tra `(ABEF)+`: `B → D` (có `D`), `BEF → C` (có `C`) → `(ABEF)+ = ABCDEF`, và không tập con thực sự nào của `ABEF` có bao đóng bằng `ABCDEF` -> `ABEF` là khóa."
  },
  {
    id: 26,
    label: "Câu 26",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `MATHANG(Mahang, Tenhang, Dvt, Maloai)`. Trong đó `Mahang` là khóa chính, `Maloai` là khóa ngoại.\nThuộc tính nào của `MATHANG` KHÔNG được nhận giá trị `NULL`?",
    options: ["Maloai", "Dvt", "Tenhang", "Mahang"],
    correctIndex: 3,
    explanation: "Theo ràng buộc toàn vẹn thực thể (Entity Integrity), thuộc tính khóa chính (`Mahang`) tuyệt đối KHÔNG được phép nhận giá trị `NULL`."
  },
  {
    id: 27,
    label: "Câu 27",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(U)` với `U = {A, B, C, D, E, G}` và tập phụ thuộc hàm `F = { B → C, DEG → B, A → D, A → E, A → G }`.\nHãy xác định tất cả các khóa (`K`) của `R`?",
    options: ["K = {DEG}", "K = {AD}", "K = {AB}", "K = {A}"],
    correctIndex: 3,
    explanation: "`A` không xuất hiện ở vế phải nên mọi khóa đều phải chứa `A`. Tính `(A)+`: từ `A → D, E, G` có `ADEG`; từ `DEG → B` có `B`; từ `B → C` có `C` → `(A)+ = ABCDEG`. Vậy khóa duy nhất là `K = {A}`."
  },
  {
    id: 28,
    label: "Câu 28",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = { A → B, AB → C, D → BE, A → C }`.\nPhụ thuộc hàm nào là dư thừa trong `F`?",
    options: ["A → B", "AB → C", "D → BE", "A → C"],
    correctIndex: 1,
    explanation: "Vì đã có `A → C`, theo luật tăng trưởng ta suy ra ngay `AB → C` nên `AB → C` bị dư thừa (có thể loại bỏ mà không làm thay đổi `F+`)."
  },
  {
    id: 29,
    label: "Câu 29",
    topic: "Đại số quan hệ",
    question: "Cho quan hệ `R(A, B, C)` và `S(B, C)` với các thể hiện như bảng dưới. Bộ nào sau đây là kết quả của phép chia `R : S`?",
    tables: [
      { title: "R(A, B, C)", headers: ["A", "B", "C"], rows: [["2", "5", "3"], ["2", "5", "4"], ["3", "5", "6"], ["4", "5", "3"]] },
      { title: "S(B, C)", headers: ["B", "C"], rows: [["5", "3"], ["5", "4"]] }
    ],
    options: ["(5, 4)", "(2, 5, 3)", "(2)", "(4)"],
    correctIndex: 2,
    explanation: "Tìm giá trị `A` đi kèm với TẤT CẢ các bộ `(5, 3)` và `(5, 4)` của `S`: chỉ có `A = 2` có cả `(2, 5, 3)` và `(2, 5, 4)` -> kết quả là `(2)`."
  },
  {
    id: 30,
    label: "Câu 30",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các lệnh tạo bảng SQL dưới đây. Giả sử bảng `Phongban` và `Lamviec` đều có dòng dữ liệu với `MaP = '001'`. Lệnh xóa dòng `MaP = '001'` trong bảng `Phongban` có thực hiện được không, vì sao?",
    code: "CREATE TABLE phongban (\n  MaP char(3) PRIMARY KEY,\n  tenphong varchar(15) NOT NULL\n);\n\nCREATE TABLE duan (\n  MaDA char(3) PRIMARY KEY,\n  tenduan varchar(15) NOT NULL\n);\n\nCREATE TABLE lamviec (\n  MaDA char(3) NOT NULL,\n  MaP char(3) NOT NULL,\n  Sogio smallint NOT NULL,\n  PRIMARY KEY (MaDA, MaP)\n);",
    options: [
      "Dòng dữ liệu với MaP='001' có thể xóa vì khi xóa, giá trị MaP trong bảng Lamviec sẽ thay bằng Null.",
      "Dòng dữ liệu với MaP='001' không thể xóa vì mặc định không được phép xóa dữ liệu ở bảng Phongban khi bảng Lamviec có dữ liệu tương ứng",
      "Tất cả đều sai",
      "Dòng dữ liệu với MaP='001' không thể xóa vì khi xóa, giá trị MaP trong bảng Lamviec sẽ thay bằng Null. Điều này không thể thực hiện do cột MaP trong Lamviec là cột khóa chính nên không thể mang giá trị null"
    ],
    correctIndex: 2,
    explanation: "Bảng `lamviec` KHÔNG hề khai báo ràng buộc `FOREIGN KEY (MaP) REFERENCES phongban(MaP)`, nên lệnh xóa ở `Phongban` thực hiện được bình thường mà KHÔNG làm thay đổi gì trong `Lamviec` → `Tất cả đều sai`."
  },
  {
    id: 31,
    label: "Câu 31",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ quan hệ `DANGKY(MASV, hoten, diachi, MAMON, diem)`. Biết rằng khóa chính là `(MASV, MAMON)` và `0 <= diem <= 4`. Hãy cho biết dòng nào sau đây có thể thêm vào biết rằng quan hệ `DANGKY` đang rỗng?",
    options: [
      "INSERT INTO DANGKY (hoten, diachi) VALUES ('Le Minh Ly', 'VL');",
      "INSERT INTO DANGKY (MASV, hoten, diachi) VALUES ('111', 'Le Minh Ly', 'VL');",
      "INSERT INTO DANGKY VALUES ('111', 'Le Minh Ly', 'VL', 'CT180', 3);",
      "INSERT INTO DANGKY VALUES ('111', 'Le Minh Ly', 'VL', 'CT180', 8);"
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation: "C hợp lệ vì có đủ cả 2 cột khóa chính (`MASV = '111'`, `MAMON = 'CT180'`) và `diem = 3` thỏa `0 <= diem <= 4`. A và B thiếu khóa chính (gây `NULL`), D vi phạm `diem <= 4`."
  },
  {
    id: 32,
    label: "Câu 32",
    topic: "Truy vấn SQL",
    question: "Cho bảng `TAISAN(MaTS, TenTS, GiaTri, MaLoai)` đã được tạo. Câu lệnh SQL nào dùng để thêm ràng buộc cho giá trị tài sản từ 2 triệu trở lên?",
    options: [
      "ALTER TABLE TAISAN\nADD CONSTRAINT TAISAN >= 2000000",
      "ALTER TABLE TAISAN\nMODIFY CONSTRAINT TAISAN >= 2000000",
      "ALTER TABLE TAISAN\nADD CONSTRAINT GiaTri >= 2000000",
      "ALTER TABLE TAISAN\nADD CONSTRAINT rangbuocGTri GiaTri >= 2000000"
    ],
    correctIndex: 3,
    isCodeOptions: true,
    explanation: "Đáp án gần đúng nhất trong đề là D (lưu ý chuẩn SQL cần thêm từ khóa `CHECK`: `ALTER TABLE TAISAN ADD CONSTRAINT rangbuocGTri CHECK (GiaTri >= 2000000);`)."
  },
  {
    id: 33,
    label: "Câu 33",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = { AB → D, B → C, AE → B, A → D, D → EF }`.\nTìm tập bao đóng của tập thuộc tính `(AE)+`?",
    options: ["AEBCF", "AEBCD", "AEBCDF", "ABCD"],
    correctIndex: 2,
    explanation: "`(AE)+`: từ `AE → B` có `B`; từ `B → C` có `C`; từ `A → D` có `D`; từ `D → EF` có `F` → `(AE)+ = AEBCDF`."
  },
  {
    id: 34,
    label: "Câu 34",
    topic: "Truy vấn SQL",
    question: "Cho CSDL `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)` và `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`.\nThống kê tổng số tiền đã bán trong tháng 11 năm 2022 của từng mã hàng:",
    options: [
      "SELECT MaHang, SUM(Soluong*Giaban) FROM CHITIET_HD c, HOA_DON h\nWHERE c.SoHD=h.SoHD AND Extract(Month FROM Ngaylap)=11 AND Extract(Year FROM Ngaylap)=2022\nORDER BY MaHang;",
      "SELECT MaHang, SUM(Soluong*Giaban) FROM CHITIET_HD c, HOA_DON h\nWHERE c.SoHD=h.SoHD AND Extract(Month FROM Ngaylap)=11 AND Extract(Year FROM Ngaylap)=2022\nGROUP BY SUM(Soluong*Giaban);",
      "SELECT MaHang, SUM(Soluong*Giaban) FROM CHITIET_HD c, HOA_DON h\nWHERE c.SoHD=h.SoHD AND Extract(Month FROM Ngaylap)=11 AND Extract(Year FROM Ngaylap)=2022\nGROUP BY MaHang;",
      "SELECT MaHang, SUM(Soluong*Giaban) FROM CHITIET_HD c, HOA_DON h\nWHERE c.SoHD=h.SoHD AND Extract(Month FROM Ngaylap)=11 AND Extract(Year FROM Ngaylap)=2022\nGROUP BY MaHang, SUM(Soluong*Giaban);"
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation: "Muốn tính tổng (`SUM`) theo từng `MaHang` bắt buộc phải dùng `GROUP BY MaHang;` (không được đặt hàm gộp `SUM(...)` trong `GROUP BY`)."
  },
  {
    id: 35,
    label: "Câu 35",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `QUEQUAN` có khóa `K = {MaSV}` và thuộc tính không khóa `KhoangCach` phụ thuộc hàm bắc cầu vào khóa, tức `F = { MaSV → Tinh, Tinh → KhoangCach }`.\nVậy người ta có thể tách quan hệ này thành 2 quan hệ dạng chuẩn 3NF như sau:",
    tables: [
      { title: "QUEQUAN", headers: ["MaSV", "HoTenSV", "Tinh", "KhoangCach"], rows: [["001", "Lê Văn An", "Vĩnh Long", "30"], ["002", "Trần Thiện Bình", "Sóc Trăng", "60"], ["003", "Nguyễn Ngọc Châu", "Vĩnh Long", "30"], ["004", "Đặng Công Phượng", "Hậu Giang", "60"], ["005", "Nguyễn Ngọc Giàu", "Trà Vinh", "90"]] }
    ],
    options: [
      "R1(MaSV, HoTenSV) với khóa là MaSV\nR2(Tinh, KhoangCach) với khóa là Tinh",
      "Không tách được",
      "R1(MaSV, HoTenSV, Tinh) với khóa là (MaSV, Tinh)\nR2(Tinh, KhoangCach) với khóa là Tinh",
      "R1(MaSV, HoTenSV, Tinh) với khóa là MaSV\nR2(Tinh, KhoangCach) với khóa là Tinh"
    ],
    correctIndex: 3,
    explanation: "Tách phụ thuộc bắc cầu `Tinh → KhoangCach` sang `R2(Tinh, KhoangCach)` (khóa `Tinh`) và giữ lại `Tinh` làm khóa ngoại trong `R1(MaSV, HoTenSV, Tinh)` (khóa `MaSV`) để đảm bảo kết nối không mất thông tin."
  },
  {
    id: 36,
    label: "Câu 36",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = { A → C, B → H, CG → HI, AB → I }`.\nPhụ thuộc hàm `AB → CH` có thể được suy diễn từ `F` không?",
    options: ["Có", "Không"],
    correctIndex: 0,
    explanation: "Từ `A → C` và `B → H`, áp dụng quy tắc hợp (hoặc tính `(AB)+ = ABCHI`) suy ra ngay `AB → CH` (`Có`)."
  },
  {
    id: 37,
    label: "Câu 37",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEG` và `f = { AB → C, D → EG, C → A, BE → C, BC → D, CG → BD, ACD → B, CE → AG }`.\nTập thuộc tính nào sau đây KHÔNG là siêu khóa của `s`?",
    options: ["ACD", "ACE", "AGC", "ABC"],
    correctIndex: 0,
    explanation: "Kiểm tra bao đóng: `(ABC)+ = ABCDEG`, `(ACE)+ = ABCDEG`, `(AGC)+ = ABCDEG`, còn `(ACD)+`: từ `ACD → B` có `B`, từ `D → EG` có `EG` → khoan: `(ACD)+ = ABCDEG`! *(Lưu ý tài liệu gốc chọn A: `ACD`, nhưng thực tế cả 4 đều có bao đóng bằng `ABCDEG` nếu áp dụng `ACD → B` và `D → EG`; theo key đề gốc: A)*."
  },
  {
    id: 38,
    label: "Câu 38",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL:\n• `SACH(MãSách, Tên sách, số trang, Nhà xuất bản)`\n• `NGUOI_MUON(MãNM, Họ tên, email, số ĐT)`\n• `MUON_SACH(MãNM, MãSách, Ngày mượn, Ngày trả)`\nMỗi quyển sách có thể được mượn/trả nhiều lần. Thời hạn trả tối đa là 7 ngày và tối thiểu là 1 ngày tính từ ngày mượn.\nKhóa chính của `MUON_SACH` là gì?",
    options: [
      "MãNM, MãSách, Ngày mượn, Ngày trả",
      "MãNM, MãSách, Ngày mượn",
      "MãNM, MãSách, Ngày trả",
      "MãNM, MãSách"
    ],
    correctIndex: 1,
    explanation: "Vì một người có thể mượn lại cùng một cuốn sách vào các ngày khác nhau (và khi mới mượn `Ngày trả` có thể `NULL`), nên khóa chính là `(MãNM, MãSách, Ngày mượn)`."
  },
  {
    id: 39,
    label: "Câu 39",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL:\n• `SINHVIEN(MASV, hoten, namsinh, CMND, email, diachi, SDT, #ML)`\n• `LOP(ML, tenlop)`\n• `MONHOC(MM, tenmon, TC, LT, TH)`\n• `HOC(#MASV, #MM, hk, nk, diem)`\n• `GIAOVIEN(MAGV, hotenGv, namsinhGv, diachiGv)`\n• `DAY(#MAGV, #MM, hk, nk)`\nĐể trả lời câu hỏi: \"Tìm danh sách điểm của các sinh viên lớp Hệ thống thông tin 1 học môn có mã là CT180\" thì cần tìm dữ liệu tối thiểu trên các quan hệ nào?",
    options: [
      "LOP, SINHVIEN, HOC",
      "LOP, SINHVIEN, DAY",
      "GIAOVIEN, SINHVIEN, HOC",
      "GIAOVIEN, SINHVIEN, DAY"
    ],
    correctIndex: 0,
    explanation: "Cần `LOP` (lọc tên lớp 'Hệ thống thông tin 1'), `SINHVIEN` (nối `ML` và `MASV`), và `HOC` (lọc `MM = 'CT180'` và lấy `diem`). Không cần `MONHOC` vì đề đã cho sẵn mã môn `CT180`."
  },
  {
    id: 40,
    label: "Câu 40",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL:\n• `THISINH(mats, htts, nsts, phai, tdvh, qqts)`\n• `THICH(mats, mast)`\n• `SOTHICH(mast, diengiai)`\n• `GIAMKHAO(magk, htgk, phai, nsgk, nghenghiep, noict)`\n• `CHAM(vong, magk, mats, diem)`\nHãy cho biết có bao nhiêu sở thích mà không có thí sinh nào thích. Biểu thức nào đúng?",
    options: [
      "COUNT_mast( π_mast(SOTHICH) \\ π_mast(THICH) )",
      "COUNT_mast( σ_(mats=NULL)(THICH) )",
      "COUNT_mast( π_mast(SOTHICH) \\ π_mats(THICH) )",
      "COUNT_mats( π_mast(SOTHICH) \\ π_mast(THICH) )"
    ],
    correctIndex: 0,
    explanation: "Lấy hiệu giữa tập tất cả mã sở thích `π_mast(SOTHICH)` và tập mã sở thích đã có thí sinh chọn `π_mast(THICH)`, sau đó đếm theo thuộc tính `mast`."
  },
  {
    id: 41,
    label: "Câu 41",
    topic: "Truy vấn SQL",
    question: "Cho 3 bảng `MONHOC`, `SINHVIEN`, `DIEMTHI` như bên dưới. Viết câu lệnh SQL trả lời: \"Hiển thị tất cả các sinh viên có điểm thi trên 4 và số lần thi là 1\" với định dạng kết quả `(Ma_Sv, HoTen, Ma_Mon, Ten_Mon, Diem)`?",
    tables: [
      { title: "MONHOC", headers: ["Ma_Mon", "Ten_Mon", "Ly_Thuyet", "Thuc_Hanh"], rows: [["CT180", "Cơ sở dữ liệu", "30", "30"], ["CT185", "Phân tích hệ thống", "25", "30"], ["CT182", "Lập trình hướng đối tượng", "20", "22"], ["CT186", "Tương tác người máy", "20", "30"]] },
      { title: "SINHVIEN", headers: ["Ma_Sv", "HoTen", "Gioi_Tinh", "Dia_Chi"], rows: [["SV01", "Trần Nguyệt Bình", "Nữ", "Cần Thơ"], ["SV02", "Mai Thanh Minh", "Nam", "An Giang"], ["SV03", "Nguyễn Hồng Ngọc", "Nữ", "Vĩnh Long"], ["SV04", "Hoàng Thùy Linh", "Nữ", "Cần Thơ"]] },
      { title: "DIEMTHI", headers: ["Ma_Sv", "Ma_Mon", "Lan_Thi", "Diem"], rows: [["SV01", "CT180", "1", "4"], ["SV01", "CT185", "1", "5"], ["SV02", "CT185", "1", "2"], ["SV02", "CT185", "2", "7"], ["SV03", "CT182", "1", "3"], ["SV03", "CT182", "2", "9"], ["SV04", "CT186", "1", "8"]] }
    ],
    options: [
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM SINHVIEN a, MONHOC b, DIEMTHI c\nWHERE Diem > 4 AND Lan_Thi = 1",
      "Không câu nào đúng",
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM SINHVIEN a, MONHOC b, DIEMTHI c\nWHERE a.Ma_SV = c.Ma_Sv AND b.Ma_Mon = c.Ma_Mon\n  AND Diem > 4 AND Lan_Thi = 1",
      "SELECT a.Ma_Sv, HoTen, b.Ma_Mon, Ten_Mon, Diem\nFROM DIEMTHI\nWHERE Diem > 4 AND Lan_Thi = 1"
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation: "C đúng vì nối đủ cả 3 bảng (`a.Ma_SV = c.Ma_Sv` và `b.Ma_Mon = c.Ma_Mon`) kèm điều kiện `Diem > 4 AND Lan_Thi = 1`. A thiếu điều kiện kết nối (tích Descartes), D thiếu bảng `SINHVIEN` và `MONHOC`. *(Ghi chú tài liệu gốc: B / ? C)*."
  },
  {
    id: 42,
    label: "Câu 42",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `LICHDAY(MAGV, MAMH, PHONG, MALOP, NGAYDAY, TUTIET, DENTIET, GHICHU)`.\nHàng tuần, mỗi giáo viên phải lập lịch báo giảng cho biết dạy lớp nào, môn gì, vào ngày nào, tại phòng nào, từ tiết thứ mấy (`TUTIET`) đến tiết thứ mấy (`DENTIET`).\nRàng buộc toàn vẹn trong quan hệ này là?",
    options: [
      "Cả hai ràng buộc đều sai vì quan hệ này không có ràng buộc toàn vẹn",
      "Cả hai ràng buộc đều đúng",
      "DENTIET >= TUTIET",
      "NGAYDAY khác null"
    ],
    correctIndex: 1,
    explanation: "Cả `DENTIET >= TUTIET` (tiết kết thúc không thể nhỏ hơn tiết bắt đầu) và `NGAYDAY IS NOT NULL` (lịch dạy phải có ngày dạy) đều là ràng buộc toàn vẹn đúng. *(Ghi chú tài liệu gốc: D / ? B)*."
  },
  {
    id: 43,
    label: "Câu 43",
    topic: "Đại số quan hệ",
    question: "Cho CSDL `MAT_HANG(MaHang, TenHang, DonGia)`, `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`, `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`.\nCho mã các mặt hàng chưa được bán lần nào trong năm 2022:",
    options: [
      "π_(MaHang, TenHang)(MAT_HANG) \\ π_(MaHang)(CHITIET_HD * σ_(Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022')(HOA_DON))",
      "π_(MaHang)(MAT_HANG) \\ π_(MaHang)(CHITIET_HD * σ_(Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022')(HOA_DON))",
      "π_(MaHang)(CHITIET_HD * σ_(Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022')(HOA_DON)) \\ π_(MaHang)(MAT_HANG)",
      "π_(MaHang)(MAT_HANG * σ_(Soluong=0)(CHITIET_HD) * σ_(Ngaylap>='1/1/2022' ∧ Ngaylap<='31/12/2022')(HOA_DON))"
    ],
    correctIndex: 1,
    explanation: "Phép hiệu yêu cầu 2 quan hệ khả hợp (cùng tập thuộc tính `MaHang`), lấy tất cả mặt hàng trừ đi các mặt hàng đã xuất hiện trong hóa đơn năm 2022 → đáp án B."
  },
  {
    id: 44,
    label: "Câu 44",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách: `THELOAI(MaTL, TenTL)`, `DOCGIA(MaDG, TenDG, DiachiDG)`, `SACH(MaSach, TenSach, NamXB, MaTL)`, `MUON(MaDG, MaSach, Ngaymuon, Ngaytra)`.\nBiểu thức đại số quan hệ sau đây trả lời cho câu hỏi nào?",
    code: "A ← π_(MaSach, TenSach)( SACH * σ_(MaDG='DG01')(MUON) )\nB ← π_(MaSach, TenSach)( SACH * σ_(MaDG='DG02')(MUON) )\nA ∩ B",
    options: [
      "Mã sách và tên sách mà cả 2 độc giả có mã DG01 và DG02 cùng mượn",
      "Mã sách và tên sách mà độc giả DG01 hoặc DG02 đã mượn",
      "Mã sách và tên sách mà độc giả DG01 mượn nhưng DG02 không mượn",
      "Mã sách và tên sách chưa được độc giả DG01 và DG02 mượn"
    ],
    correctIndex: 0,
    explanation: "`A` là các sách do `DG01` mượn, `B` là các sách do `DG02` mượn. Phép giao `A ∩ B` trả về mã sách và tên sách mà cả 2 độc giả `DG01` và `DG02` cùng mượn."
  },
  {
    id: 45,
    label: "Câu 45",
    topic: "Truy vấn SQL",
    question: "Cho CSDL `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)` và `TDONN(MANV, MANN, TRINHDO)`.\nHãy cho biết mã và họ tên của nhân viên làm công việc trợ lý và không biết ngoại ngữ nào.",
    options: [
      "SELECT manv, hoten\nFROM nhanvien\nWHERE congviec = 'Tro ly'\n  AND manv NOT IN (SELECT manv FROM tdonn)",
      "SELECT manv, hoten\nFROM nhanvien a, tdonn b\nWHERE a.manv = b.manv\n  AND a.congviec = 'Tro ly'\n  AND b.mann IS NULL",
      "SELECT manv, hoten\nFROM nhanvien\nWHERE congviec = 'Tro ly'\n  AND manv <> (SELECT manv FROM tdonn)",
      "SELECT manv, hoten\nFROM nhanvien\nWHERE congviec = 'Tro ly'\n  manv NOT IN (SELECT manv FROM tdonn)"
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation: "A đúng cú pháp và logic (`NOT IN` lọc nhân viên không có trong bảng `tdonn`). B sai vì inner join loại bỏ ngay người không có trong `tdonn`; C sai vì `<>` không so sánh được với tập nhiều dòng; D thiếu từ khóa `AND`."
  },
  {
    id: 46,
    label: "Câu 46",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = { E → C, H → E, A → D, AE → H, DG → B, DG → C }`.\nKhóa của lược đồ quan hệ là:",
    options: ["AGE, AGHE", "AGE, AGHD", "AGE, AGH", "AGED, AGHE"],
    correctIndex: 2,
    explanation: "`A` và `G` không xuất hiện ở vế phải nên mọi khóa phải chứa `AG`. `(AG)+ = AGDB C` (thiếu `E, H`). Thêm `E`: `(AGE)+ = ABCDEGH` (khóa 1). Thêm `H`: `(AGH)+ = ABCDEGH` (khóa 2). Vậy các khóa là `AGE, AGH`."
  },
  {
    id: 47,
    label: "Câu 47",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách: `THELOAI(MaTL, TenTL)`, `TACGIA(MaTG, TenTG, DiachiTG)`, `SACH(MaSach, TenSach, NamXB, MaTL)`, `VIET(MaTG, MaSach)`.\nBiểu thức đại số quan hệ sau đây dùng để trả lời câu hỏi nào?",
    code: "π_(TenTG)( σ_(Diachi='Cần Thơ')(TACGIA) * VIET * σ_(TenSach='Gió bấc')(SACH) )",
    options: [
      "Tìm tên tác giả có viết sách tên là Gió bấc",
      "Tìm tên tác giả ở Cần Thơ có viết sách",
      "Tìm tên tác giả ở Cần Thơ có viết sách thể loại Gió bấc",
      "Tìm tên tác giả ở Cần Thơ có viết sách có tên là Gió bấc"
    ],
    correctIndex: 3,
    explanation: "Lọc tác giả có địa chỉ Cần Thơ, kết nối qua bảng `VIET` với sách có tên là `'Gió bấc'`, sau đó chiếu lấy `TenTG`."
  },
  {
    id: 48,
    label: "Câu 48",
    topic: "Chuẩn hóa CSDL",
    question: "Lược đồ quan hệ `s = (Ω, f)` nào sau đây thỏa mãn dạng chuẩn **BCNF**?",
    options: [
      "Ω = ABCDGH, f = { AB → C, AB → D, AB → GH, D → B }",
      "Ω = ABCDGH, f = { AB → C, AB → D, AB → GH, G → A }",
      "Ω = ABCDGH, f = { AB → C, AB → D, AB → GH }",
      "Ω = ABCDGH, f = { AB → C, AB → D, AB → GH, H → B }"
    ],
    correctIndex: 2,
    explanation: "Ở đáp án C, khóa duy nhất là `AB`, và vế trái của mọi phụ thuộc hàm không tầm thường đều là `AB` (siêu khóa) → đạt BCNF. Các đáp án A, B, D có thêm `D → B`, `G → A`, `H → B` với vế trái không phải siêu khóa nên vi phạm BCNF."
  },
  {
    id: 49,
    label: "Câu 49",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(A, B, C, D)`. Tìm tập phụ thuộc hàm tối thiểu của tập phụ thuộc hàm `F = { B → A, AD → BC, C → ABD }`?",
    options: [
      "F = { B → A, AD → C, C → BD }",
      "F = { B → A, AD → C, C → ABD }",
      "F = { B → A, AD → C, C → A, C → B, C → D }",
      "F = { B → A, A → C, C → BD }"
    ],
    correctIndex: 0,
    explanation: "Tách vế phải: `B → A, AD → B, AD → C, C → A, C → B, C → D`. Khử dư thừa: `AD → B` suy ra từ `AD → C` và `C → B` (bỏ); `C → A` suy ra từ `C → B` và `B → A` (bỏ). Còn lại `{ B → A, AD → C, C → B, C → D }` (viết gọn `C → BD`)."
  },
  {
    id: 50,
    label: "Câu 50",
    topic: "Truy vấn SQL",
    question: "Cho CSDL `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)` và `PHONG(MAPHONG, TENPHONG, TRUONGPHONG)`.\nHãy cho biết mã phòng, tên phòng và số nhân viên nữ của *tất cả* các phòng:",
    options: [
      "SELECT a.MAPHONG, a.TENPHONG, COUNT(MANV)\nFROM PHONG a RIGHT OUTER JOIN NHANVIEN b ON a.MAPHONG = b.maphong\nWHERE b.manv IS NULL\nGROUP BY a.MAPHONG, a.TENPHONG",
      "SELECT a.MAPHONG, a.TENPHONG,\n  COUNT(CASE WHEN b.phai = 'Nu' THEN b.MANV END)\nFROM PHONG a LEFT OUTER JOIN NHANVIEN b ON a.MAPHONG = b.maphong\nGROUP BY a.MAPHONG, a.TENPHONG",
      "SELECT a.MAPHONG, a.TENPHONG, COUNT(MANV)\nFROM PHONG a LEFT OUTER JOIN NHANVIEN b ON a.MAPHONG = b.maphong\nWHERE b.manv IS NULL\nGROUP BY a.MAPHONG, a.TENPHONG",
      "SELECT a.MAPHONG, a.TENPHONG,\n  COUNT(CASE WHEN b.phai = 'Nu' THEN b.MANV END)\nFROM PHONG a RIGHT OUTER JOIN NHANVIEN b ON a.MAPHONG = b.maphong\nGROUP BY a.MAPHONG, a.TENPHONG"
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation: "Vì yêu cầu liệt kê *tất cả* các phòng (kể cả phòng chưa có nhân viên hoặc không có nhân viên nữ), phải dùng `PHONG a LEFT OUTER JOIN NHANVIEN b` kết hợp `COUNT(CASE WHEN b.phai='Nu' THEN b.MANV END)`. *(Ghi chú: tài liệu gốc đánh nhầm D có RIGHT OUTER JOIN)*."
  }
];
