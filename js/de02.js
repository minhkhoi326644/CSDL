window.CSDL_DE02 = [
  {
    id: "d2_1",
    deck: "de02",
    label: "Câu 1",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `SINHVIEN` như sau. Quan hệ đã cho thỏa dạng chuẩn nào?",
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
      "1NF",
      "2NF",
      "BCNF",
      "3NF"
    ],
    correctIndex: 0,
    explanation: "Mọi thuộc tính đều mang giá trị đơn (nguyên tố) nên quan hệ đạt 1NF. Do một sinh viên (`1940639`) có nhiều số điện thoại nên khóa chính là `(Masv, Số điện thoại)`. Khi đó `Masv → Họ tên, Địa chỉ` là phụ thuộc bộ phận vào một phần khóa chính nên vi phạm 2NF. Vậy chuẩn cao nhất là 1NF."
  },
  {
    id: "d2_2",
    deck: "de02",
    label: "Câu 2",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu gồm các quan hệ:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\n\nTìm các `SoHD` có bán mặt hàng \"Mì cay\" nhưng không có bán mặt hàng \"Trà sữa\":",
    options: [
      "π_SoHD(σ_{TenHang=\"Mì cay\"}(MAT_HANG * CHITIET_HD)) ∖ π_SoHD(σ_{TenHang=\"Trà sữa\"}(MAT_HANG * CHITIET_HD))",
      "π_SoHD(σ_{TenHang=\"Mì cay\"}(MAT_HANG * CHITIET_HD)) ∖ π_SoHD(σ_{TenHang!=\"Trà sữa\"}(MAT_HANG * CHITIET_HD))",
      "π_SoHD(σ_{TenHang=\"Mì cay\" ∧ TenHang!=\"Trà sữa\"}(MAT_HANG * CHITIET_HD))",
      "π_SoHD((σ_{TenHang=\"Mì cay\"}(MAT_HANG) ∖ σ_{TenHang=\"Trà sữa\"}(MAT_HANG)) * CHITIET_HD)"
    ],
    correctIndex: 0,
    explanation: "Cần lấy tập các `SoHD` có chứa mặt hàng \"Mì cay\" rồi thực hiện phép hiệu (`∖`) với tập các `SoHD` có chứa mặt hàng \"Trà sữa\". Điều kiện `TenHang=\"Mì cay\" ∧ TenHang!=\"Trà sữa\"` sai vì mỗi dòng chi tiết chỉ ghi một mặt hàng nên hóa đơn bán cả hai vẫn lọt qua."
  },
  {
    id: "d2_3",
    deck: "de02",
    label: "Câu 3",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R` như bảng dưới đây. `DE → AB` có phải là phụ thuộc hàm trên `R` không?",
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
    explanation: "Xét dòng 4 `(a2, b1, c2, d2, e3)` và dòng 5 `(a3, b2, c3, d2, e3)`: cùng giá trị `DE = (d2, e3)` nhưng `AB` khác nhau (`(a2, b1) ≠ (a3, b2)`). Do đó `DE → AB` không phải là phụ thuộc hàm trên `R`."
  },
  {
    id: "d2_4",
    deck: "de02",
    label: "Câu 4",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ CSDL:\n- `LOAITAISAN(MaLoai, TenLoai)`\n- `TAISAN(MaTS, TenTS, GiaTri, MaLoai)`\n- `CHUSOHUU(SoCCCD, HoTen, GioiTinh, DiaChi)`\n- `SOHUU(SoCCCD, MaTS, NamSoHuu)`\n\nGiả sử bảng `TAISAN` đã được tạo. Câu lệnh SQL nào đúng dùng để thêm ràng buộc cho giá trị tài sản từ 2 triệu trở lên?",
    options: [
      "ALTER TABLE TAISAN\nAdd CONSTRAINT TAISAN >= 2000000",
      "ALTER TABLE TAISAN\nAdd CONSTRAINT GiaTri >= 2000000",
      "ALTER TABLE TAISAN\nAdd CONSTRAINT rangbuocGTri GiaTri >= 2000000",
      "ALTER TABLE TAISAN\nModify CONSTRAINT TAISAN >= 2000000"
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation: "Cú pháp thêm ràng buộc cho bảng đã tồn tại là `ALTER TABLE <tên_bảng> ADD CONSTRAINT <tên_ràng_buộc> ...` với đúng tên thuộc tính `GiaTri >= 2000000` (trong chuẩn SQL đầy đủ có thêm từ khóa `CHECK (GiaTri >= 2000000)`). Phương án A và D sai tên cột (`TAISAN`), phương án B thiếu tên ràng buộc sau `CONSTRAINT`, phương án D sai từ khóa `Modify`."
  },
  {
    id: "d2_5",
    deck: "de02",
    label: "Câu 5",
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
      "MSSV, Ngày sinh",
      "MSSV, SĐT",
      "Địa chỉ, SĐT",
      "MSSV, Giới tính"
    ],
    correctIndex: 1,
    explanation: "Do `MSSV` là riêng biệt và `SĐT` không trùng nhau nên mỗi thuộc tính này đều xác định duy nhất một sinh viên. Vì vậy cả `MSSV` và `SĐT` đều là khóa ứng viên của `SINHVIEN`."
  },
  {
    id: "d2_6",
    deck: "de02",
    label: "Câu 6",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(A, B, C, D, E)` và các phụ thuộc hàm: `AB → C`, `C → D`, `BD → E`. Tập thuộc tính nào sau đây **không** xác định `E`?",
    options: [
      "AC",
      "BCD",
      "BE",
      "ABC"
    ],
    correctIndex: 0,
    explanation: "Tính bao đóng của từng tập thuộc tính:\n- `(AC)+ = ACD` (không chứa `E`).\n- `(BCD)+ = BCDE` (chứa `E` nhờ `BD → E`).\n- `(BE)+ = BE` (chứa `E` theo tính phản xạ).\n- `(ABC)+ = ABCDE` (chứa `E`).\nVậy `AC` không xác định `E`."
  },
  {
    id: "d2_7",
    deck: "de02",
    label: "Câu 7",
    topic: "Chuẩn hóa CSDL",
    question: "Nếu trong cơ sở dữ liệu lưu giống như bảng điểm chuẩn dưới đây thì bị vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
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
    explanation: "Cột `Mã tổ hợp xét tuyển` chứa nhiều giá trị trong cùng một ô (thuộc tính đa trị như `A00, C01, D01, D03`), không phải giá trị nguyên tố, nên vi phạm ngay dạng chuẩn 1NF."
  },
  {
    id: "d2_8",
    deck: "de02",
    label: "Câu 8",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `XE(số đăng ký, kiểu xe, màu xe, tài xế, hành khách 1, hành khách 2, hành khách 3)`. Quan hệ này thỏa dạng chuẩn 1.",
    options: [
      "Sai",
      "Đúng"
    ],
    correctIndex: 0,
    explanation: "Quan hệ có nhóm thuộc tính lặp (`hành khách 1`, `hành khách 2`, `hành khách 3`), vi phạm điều kiện của dạng chuẩn 1NF. Do đó phát biểu trên là Sai."
  },
  {
    id: "d2_9",
    deck: "de02",
    label: "Câu 9",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `R(A, B, C, D)` với các phụ thuộc hàm: `AB → C`, `C → D`, `D → A`. Đưa `R` về BCNF, phép tách nào sau đây đúng?",
    options: [
      "R1(DA) * R2(ABC) * R3(CD)",
      "R1(CD) * R2(AC) * R3(ABC)",
      "R1(AD) * R2(AC) * R3(BC)",
      "R1(CD) * R2(AC) * R3(BC)"
    ],
    correctIndex: 3,
    explanation: "Các khóa ứng viên của `R` là `AB`, `BC`, `BD`. Phụ thuộc hàm `C → D` vi phạm BCNF → tách thành `R1(CD)` và `R'(ABC)`. Trong `R'(ABC)` vẫn có `C → A` (từ `C → D → A`) vi phạm BCNF → tách tiếp thành `R2(AC)` và `R3(BC)`. Kết quả `R1(CD) * R2(AC) * R3(BC)` vừa đạt BCNF vừa bảo toàn thông tin (kết nối không mất mát)."
  },
  {
    id: "d2_10",
    deck: "de02",
    label: "Câu 10",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `CHITIET_HOADON(SoHD, MaHang, Soluong, Dongia)`\n- `HOADON(SoHD, NgayLap, TyLeThueVAT, TienThueVAT, TongTriGia, MaKhachHang)`\n\nTrong lược đồ quan hệ `HOADON`, `TienThueVAT = TyLeThueVAT * TongTriGia`. Ràng buộc trên được gọi là ràng buộc gì?",
    options: [
      "Ràng buộc liên bộ",
      "Ràng buộc liên thuộc tính",
      "Ràng buộc liên quan hệ",
      "Ràng buộc liên thuộc tính, liên quan hệ"
    ],
    correctIndex: 1,
    explanation: "Công thức `TienThueVAT = TyLeThueVAT * TongTriGia` thể hiện mối liên hệ giữa các thuộc tính khác nhau trên cùng một bộ của quan hệ `HOADON`, nên gọi là ràng buộc liên thuộc tính."
  },
  {
    id: "d2_11",
    deck: "de02",
    label: "Câu 11",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = CSZ` và `f = { CS → Z, Z → C }`. Quan hệ `s` thỏa chuẩn cao nhất là:",
    options: [
      "BCNF",
      "3NF",
      "1NF",
      "2NF"
    ],
    correctIndex: 1,
    explanation: "Các khóa ứng viên là `CS` và `ZS`, nên mọi thuộc tính (`C, S, Z`) đều là thuộc tính khóa. Với `Z → C`, vế phải `C` là thuộc tính khóa nên thỏa 3NF; nhưng vế trái `Z` không phải siêu khóa (`(Z)+ = ZC ≠ CSZ`) nên vi phạm BCNF. Vậy chuẩn cao nhất là 3NF."
  },
  {
    id: "d2_12",
    deck: "de02",
    label: "Câu 12",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = { A → B, C → X, BX → Z }`. Phát biểu nào sau đây là đúng?",
    options: [
      "(BC)+ = BCXZA",
      "(AX)+ = AXBCZ",
      "(AC)+ = ACBXZ",
      "(A)+ = ABXZ"
    ],
    correctIndex: 2,
    explanation: "Tính bao đóng `(AC)+`: từ `AC`, áp dụng `A → B` được `ACB`, áp dụng `C → X` được `ACBX`, áp dụng `BX → Z` được `ACBXZ`. Các phương án khác đều sai: `(BC)+ = BCXZ`, `(AX)+ = AXBZ`, `(A)+ = AB`."
  },
  {
    id: "d2_13",
    deck: "de02",
    label: "Câu 13",
    topic: "Mô hình ER & Thiết kế",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `SACH(MãSách, Tên sách, số trang, Nhà xuất bản)`\n- `NGUOI_MUON(MãNM, Họ tên, email, số ĐT)`\n- `MUON_SACH(MãNM, MãSách, Ngày mượn, Ngày trả)`\n\nMỗi quyển sách có thể được mượn/trả nhiều lần. Thời hạn trả tối đa là 7 ngày và tối thiểu là 1 ngày tính từ ngày mượn. Khóa chính của `MUON_SACH` là gì?",
    options: [
      "MãNM, MãSách, Ngày mượn",
      "MãNM, MãSách",
      "MãNM, MãSách, Ngày trả",
      "MãNM, MãSách, Ngày mượn, Ngày trả"
    ],
    correctIndex: 0,
    explanation: "Một người có thể mượn cùng một quyển sách nhiều lần vào các ngày khác nhau (và do thời hạn trả tối thiểu 1 ngày nên không thể mượn lại cùng quyển sách trong cùng một ngày). Ngoài ra `Ngày trả` có thể `NULL` khi chưa trả nên không thể nằm trong khóa chính. Do đó khóa chính là `(MãNM, MãSách, Ngày mượn)`."
  },
  {
    id: "d2_14",
    deck: "de02",
    label: "Câu 14",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL quan hệ (khóa chính in đậm):\n- `HANGHOA(MH, tenhang, DVT, loaihang)`\n- `KHACHHANG(MAKH, hoten, dchi, sdt)`\n- `HOADON(SDH, ngaylap, tongTriGia, MAKH)`\n- `CHITIETHD(SDH, MH, SL, dongia)`\n\nTìm mã hàng và đơn giá của các hóa đơn được lập năm 2020?",
    options: [
      "π_{MH, dongia}(σ_{ngaylap>='1/1/2020' ∧ ngaylap<='31/12/2020'}(HOADON) * CHITIETHD)",
      "π_{MH, dongia}(σ_{ngaylap>='1/1/2020' ∧ ngaylap<='31/12/2020'}(HOADON))",
      "π_{MH, dongia}(σ_{ngaylap=2020}(HOADON) * CHITIETHD)",
      "π_{MH, dongia}(σ_{ngaylap>='1/1/2020' ∧ ngaylap<='31/12/2020'}(CHITIETHD))"
    ],
    correctIndex: 0,
    explanation: "`ngaylap` nằm trong `HOADON` và là kiểu ngày nên phải lọc theo khoảng `'1/1/2020'` đến `'31/12/2020'`, sau đó kết nối tự nhiên (`*`) với `CHITIETHD` để lấy `MH` và `dongia`."
  },
  {
    id: "d2_15",
    deck: "de02",
    label: "Câu 15",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL gồm các quan hệ:\n- `THISINH(mats, htts, nsts, phai, tdvh, qqts)`\n- `THICH(mats, mast)`\n- `SOTHICH(mast, diengiai)`\n- `GIAMKHAO(magk, htgk, phai, nsgk, nghenghiep, noict)`\n- `CHAM(vong, magk, mats, diem)`\n\nHãy cho biết mã và họ tên thí sinh nữ không có sở thích nào. Câu trả lời nào sau đây là đúng?",
    options: [
      "π_{mats, htts}(σ_{phai=\"nu\" ∧ mast=\"null\"}(THISINH * THICH))",
      "π_{mats, htts}(σ_{phai=\"nu\" ∧ mast=\"null\"}(THISINH ⟕ THICH))",
      "π_{mats, htts}(σ_{phai=\"nu\" ∧ mast=\"null\"}(THISINH ⋈ THICH))",
      "π_{mats, htts}(σ_{phai=\"nu\" ∧ mast=\"null\"}(THISINH ⟖ THICH))"
    ],
    correctIndex: 1,
    explanation: "Để giữ lại cả những thí sinh không có dòng tương ứng trong `THICH` (khi đó `mast` mang giá trị `null`), cần dùng phép kết nối ngoài trái (`⟕`, LEFT OUTER JOIN) `THISINH ⟕ THICH`, rồi chọn `phai=\"nu\" ∧ mast=\"null\"` và chiếu lên `mats, htts`."
  },
  {
    id: "d2_16",
    deck: "de02",
    label: "Câu 16",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F` như sau:\n`F = { AB → C, D → EG, C → A, BE → C, BC → D, CG → BD, B → A, CE → AG }`\n\nPhụ thuộc hàm `BE → C` có dư thừa trong `F` không?",
    options: [
      "Không",
      "Có"
    ],
    correctIndex: 1,
    explanation: "Xét `F' = F ∖ { BE → C }`. Tính bao đóng `(BE)+` theo `F'`: bắt đầu từ `BE`, dùng `B → A` suy ra `BEA`, dùng `AB → C` suy ra `BEAC`. Vì `C ∈ (BE)+_{F'}` nên `BE → C` là dư thừa trong `F`."
  },
  {
    id: "d2_17",
    deck: "de02",
    label: "Câu 17",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL quan hệ:\n- `HANGHOA(MH, tenhang, DVT, loaihang)`\n- `KHACHHANG(MAKH, hoten, dchi, sdt)`\n- `HOADON(SDH, ngaylap, tongTriGia, MAKH)`\n- `CHITIETHD(SDH, MH, SL, dongia)`\n\nTìm tên hàng mà khách hàng Nguyễn Văn Linh đã mua?",
    options: [
      "π_SHD(π_MAKH(σ_{hoten='Nguyen van linh'}(KHACHHANG)) * HOADON) → A\nπ_tenhang(A * HANGHOA)",
      "π_tenhang(π_MAKH(σ_{hoten='Nguyen van linh'}(KHACHHANG)) * CHITIETHD * HANGHOA * HOADON)",
      "π_SHD(π_MAKH(σ_{hoten='Nguyen van linh'}(KHACHHANG)) * HOADON) → A\nπ_tenhang((A * CHITIETHD) * HANGHOA)",
      "π_tenhang(π_MAKH(σ_{hoten='Nguyen van linh'}(KHACHHANG)) * HANGHOA * CHITIETHD)"
    ],
    correctIndex: 2,
    explanation: "Cần lọc khách hàng `'Nguyen van linh'` trong `KHACHHANG`, kết nối với `HOADON` qua `MAKH` để lấy danh sách số hóa đơn (`A`), sau đó kết nối `A` với `CHITIETHD` để lấy `MH`, rồi kết nối với `HANGHOA` để chiếu ra `tenhang`."
  },
  {
    id: "d2_18",
    deck: "de02",
    label: "Câu 18",
    topic: "Đại số quan hệ",
    question: "Cho quan hệ `R(MaTB, TB, SDT, DChi)` lưu trữ mã thuê bao khách hàng, tên thuê bao, số điện thoại và địa chỉ. Chọn câu đúng sau đây khi in số điện thoại của các thuê bao có cùng tên là Nguyễn Thị Ánh, biểu diễn bằng đại số quan hệ.",
    options: [
      "π_SDT(σ_{TB='Nguyễn Thị Ánh'}(R))",
      "σ_{TB='Nguyễn Thị Ánh'}(R)",
      "π_TB(σ_{TB='Nguyễn Thị Ánh'}(R))",
      "π_{COUNT(*)}(σ_{TB='Nguyễn Thị Ánh'}(R))"
    ],
    correctIndex: 0,
    explanation: "Dùng phép chọn `σ_{TB='Nguyễn Thị Ánh'}(R)` để lọc các thuê bao có tên Nguyễn Thị Ánh, sau đó dùng phép chiếu `π_SDT(...)` để lấy thuộc tính số điện thoại."
  },
  {
    id: "d2_19",
    deck: "de02",
    label: "Câu 19",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = { E → C, H → E, A → D, AE → H, DG → B, DG → C, AH → CD }`. Phụ thuộc hàm thừa trong `f` là:",
    options: [
      "DG → C",
      "AH → CD",
      "DG → B",
      "AE → H"
    ],
    correctIndex: 1,
    explanation: "Bỏ `AH → CD` khỏi `f`, tính `(AH)+`: từ `AH`, dùng `H → E` được `AHE`, dùng `E → C` được `AHEC`, dùng `A → D` được `AHECD`. Vì `CD ⊆ (AH)+` nên `AH → CD` là phụ thuộc hàm thừa."
  },
  {
    id: "d2_20",
    deck: "de02",
    label: "Câu 20",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = { A → C, C → ABD }`. Quan hệ `s` thỏa chuẩn cao nhất là:",
    options: [
      "3NF",
      "2NF",
      "BCNF",
      "1NF"
    ],
    correctIndex: 3,
    explanation: "Các thuộc tính `E, G, H` không xuất hiện ở vế phải nên mọi khóa ứng viên phải chứa `EGH`. Vì `(A)+ = ABCD` và `(C)+ = ABCD`, các khóa ứng viên là `AEGH` và `CEGH`. Các thuộc tính không khóa là `B, D`. Do `C → B` và `C → D` (với `C` là tập con thực sự của khóa `CEGH`) là phụ thuộc bộ phận nên `s` vi phạm 2NF. Vậy chuẩn cao nhất là 1NF."
  },
  {
    id: "d2_21",
    deck: "de02",
    label: "Câu 21",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `ĐIỆNTHOẠI(MA_ĐT, TÊN_ĐT, GIÁ_ĐT, HÃNG SX, MÃ_THÔNG_SỐ_KT, TÊN_THÔNG_SỐ_KT)`: Mỗi điện thoại có mã, tên, giá, do hãng nào sản xuất, mã thông số kỹ thuật, tên thông số kỹ thuật. Mỗi điện thoại có thể có nhiều thông số kỹ thuật khác nhau (RAM, CPU, Độ phân giải màn hình,...).\n\nQuan hệ trên vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
    options: [
      "3NF",
      "1NF",
      "BCNF",
      "2NF"
    ],
    correctIndex: 3,
    explanation: "Vì mỗi điện thoại có nhiều thông số kỹ thuật khác nhau nên khóa chính là khóa kết hợp `(MA_ĐT, MÃ_THÔNG_SỐ_KT)`. Các thuộc tính không khóa `TÊN_ĐT, GIÁ_ĐT, HÃNG SX` chỉ phụ thuộc vào `MA_ĐT` và `TÊN_THÔNG_SỐ_KT` chỉ phụ thuộc vào `MÃ_THÔNG_SỐ_KT` (phụ thuộc hàm bộ phận) nên quan hệ vi phạm dạng chuẩn 2NF."
  },
  {
    id: "d2_22",
    deck: "de02",
    label: "Câu 22",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = { AB → D, B → C, AE → B, A → D, D → EF }`. Tìm phủ tối thiểu của `F`?",
    options: [
      "F(tối thiểu) = { B → C, A → BD, D → EF }",
      "Không tìm được phủ tối thiểu của F",
      "F(tối thiểu) = { B → C, A → D, D → EF }",
      "F(tối thiểu) = { B → C, A → B, D → EF }"
    ],
    correctIndex: 0,
    explanation: "Tách vế phải: `{ AB → D, B → C, AE → B, A → D, D → E, D → F }`.\n- Trong `AB → D`, do đã có `A → D` nên `B` dư thừa → bỏ `AB → D`.\n- Trong `AE → B`, ta có `(A)+ = ADEFBC` (vì `A → D → EF` nên `A → E`), suy ra `E` dư thừa → thay bằng `A → B`.\n- Không còn phụ thuộc hàm nào dư thừa. Gom vế trái trùng nhau ta được `{ B → C, A → BD, D → EF }`."
  },
  {
    id: "d2_23",
    deck: "de02",
    label: "Câu 23",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu gồm các quan hệ `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`, `MAT_HANG(MaHang, TenHang, DonGia)`, `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`, `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`. Biểu thức đại số quan hệ sau dùng để làm gì?",
    code: "π_{MaHang, TenKH, DiaChi}(KHACH_HANG * HOA_DON * CHITIET_HD) /\nπ_{MaHang}(σ_{TenKH = \"Phùng Phụng Phỉ\"}(KHACH_HANG) * HOA_DON * CHITIET_HD)",
    options: [
      "Tìm các khách hàng có mua ít nhất là các mặt hàng mà khách hàng \"Phùng Phụng Phỉ\" đã mua",
      "Tìm các khách hàng không mua ít nhất là một mặt hàng mà khách hàng \"Phùng Phụng Phỉ\" đã mua",
      "Tìm các khách hàng có mua giống hệt như các mặt hàng mà khách hàng \"Phùng Phụng Phỉ\" đã mua",
      "Tìm các khách hàng chưa mua các mặt hàng mà khách hàng \"Phùng Phụng Phỉ\" đã mua"
    ],
    correctIndex: 0,
    explanation: "Phép chia (`/`) trong đại số quan hệ trả về các khách hàng `(TenKH, DiaChi)` có mua tất cả (tức ít nhất là toàn bộ) các `MaHang` nằm trong tập mặt hàng mà khách hàng \"Phùng Phụng Phỉ\" đã mua."
  },
  {
    id: "d2_24",
    deck: "de02",
    label: "Câu 24",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `CHITIET_HOADON(SoHD, MaHang, Soluong, Dongia)`\n- `HOADON(SoHD, ThueVAT, NgayLap, TongTriGia, MaKhachHang)`\n\nCó thể thiết lập những ràng buộc toàn vẹn nào trong lược đồ quan hệ `CHITIET_HOADON`?",
    options: [
      "Tất cả đều đúng",
      "Mặc định",
      "Miền giá trị (kiểm tra)",
      "Khóa chính, khóa ngoại"
    ],
    correctIndex: 0,
    explanation: "Trong `CHITIET_HOADON` có thể thiết lập cả khóa chính `(SoHD, MaHang)`, khóa ngoại (`SoHD` tham chiếu `HOADON`), ràng buộc miền giá trị/kiểm tra (`Soluong > 0`, `Dongia >= 0`) và giá trị mặc định (`DEFAULT`)."
  },
  {
    id: "d2_25",
    deck: "de02",
    label: "Câu 25",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Trong quan hệ `EMPLOYEE`, có một nhân viên mã 120 không có số điện thoại, do đó thuộc tính `PHONE` của nhân viên này được gán giá trị gì?",
    options: [
      "0",
      "NULL",
      "Unknow",
      "Chuỗi rỗng"
    ],
    correctIndex: 1,
    explanation: "Trong mô hình CSDL quan hệ, giá trị `NULL` được dùng để biểu diễn trường hợp thuộc tính không có giá trị hoặc chưa biết giá trị."
  },
  {
    id: "d2_26",
    deck: "de02",
    label: "Câu 26",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = { B → C, AE → B, A → D, D → EF }`. Tìm thuộc tính dư thừa trong tập phụ thuộc hàm `F`?",
    options: [
      "A dư thừa trong phụ thuộc hàm AE → B",
      "F dư thừa trong phụ thuộc hàm D → EF",
      "E dư thừa trong phụ thuộc hàm AE → B",
      "E dư thừa trong phụ thuộc hàm D → EF"
    ],
    correctIndex: 2,
    explanation: "Từ `A → D` và `D → EF` suy ra `A → E`. Do đó tính bao đóng `(A)+_F = ADEFBC` chứa `B`, tức chỉ cần `A` là đủ xác định `B`. Vậy thuộc tính `E` dư thừa trong phụ thuộc hàm `AE → B`."
  },
  {
    id: "d2_27",
    deck: "de02",
    label: "Câu 27",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = { A → C, B → H, CG → HI, AB → I }`. Phụ thuộc hàm `AB → CH` có thể được suy diễn từ `F` không? (hay nói cách khác, có thể chứng minh `AB → CH` từ `F` không?)",
    options: [
      "Không",
      "Có"
    ],
    correctIndex: 1,
    explanation: "Tính `(AB)+` theo `F`: từ `AB`, áp dụng `A → C` được `ABC`, áp dụng `B → H` được `ABCH`, áp dụng `AB → I` được `ABCHI`. Vì `CH ⊆ (AB)+` nên `AB → CH` suy diễn được từ `F`."
  },
  {
    id: "d2_28",
    deck: "de02",
    label: "Câu 28",
    topic: "Đại số quan hệ",
    question: "Cho dữ liệu của hai quan hệ `R = PHANCONG` và `S = DEAN`. Thực hiện biểu thức đại số quan hệ nào sau đây để trả lời câu hỏi: \"Cho biết nhân viên làm việc cho tất cả các đề án (được phân công tham gia tất cả các đề án)\"?",
    tables: [
      {
        title: "R = PHANCONG",
        headers: ["MANV", "MADA"],
        rows: [
          ["001", "TH001"],
          ["001", "TH002"],
          ["002", "TH001"],
          ["002", "TH002"],
          ["002", "DT001"],
          ["003", "TH001"]
        ]
      },
      {
        title: "S = DEAN",
        headers: ["MADA"],
        rows: [
          ["TH001"],
          ["TH002"],
          ["DT001"]
        ]
      }
    ],
    options: [
      "Q = PHANCONG / DEAN",
      "Q = PHANCONG ∩ DEAN",
      "Q = PHANCONG - DEAN",
      "Q = PHANCONG * DEAN"
    ],
    correctIndex: 0,
    explanation: "Câu hỏi có cụm từ \"tất cả các đề án\" tương ứng với phép chia (`/`) trong đại số quan hệ: `Q = PHANCONG / DEAN` trả về các `MANV` xuất hiện cùng mọi `MADA` có trong `DEAN`."
  },
  {
    id: "d2_29",
    deck: "de02",
    label: "Câu 29",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `HOADON(SOHD, KHACH, NGAYLAP, MATHANG, DONGIA, SOLUONG)` và tập phụ thuộc hàm:\n`F = { SOHD → KHACH, NGAYLAP; SOHD, MATHANG → DONGIA, SOLUONG }`\n\nTìm khóa cho `HOADON`?",
    options: [
      "K = { SOHD, KHACH }",
      "K = { SOHD, MATHANG }",
      "K = { SOHD }",
      "K = { MATHANG }"
    ],
    correctIndex: 1,
    explanation: "Hai thuộc tính `SOHD` và `MATHANG` không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào nên mọi khóa đều phải chứa `{ SOHD, MATHANG }`. Kiểm tra bao đóng `(SOHD, MATHANG)+ = { SOHD, MATHANG, KHACH, NGAYLAP, DONGIA, SOLUONG }` (toàn bộ thuộc tính), nên khóa duy nhất là `K = { SOHD, MATHANG }`."
  },
  {
    id: "d2_30",
    deck: "de02",
    label: "Câu 30",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Xét quan hệ `NHANVIEN(Mã NV, Tên NV, Ngày sinh, Giới tính, Địa chỉ)` trong đó tại ô `?` của cột `Giới tính` chỉ được phép nhận một trong hai giá trị `Nam` hoặc `Nữ`. Chỗ dấu chấm hỏi (`?`) thể hiện ràng buộc nào trong các ràng buộc sau?",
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
    explanation: "Quy định thuộc tính `Giới tính` chỉ nhận giá trị thuộc tập `{Nam, Nữ}` là ràng buộc miền giá trị (Domain Constraint)."
  },
  {
    id: "d2_31",
    deck: "de02",
    label: "Câu 31",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách:\n- `THELOAI(MaTL, TenTL)`\n- `TACGIA(MaTG, TenTG, DiachiTG)`\n- `SACH(MaSach, TenSach, NamXB, MaTL)`\n- `VIET(MaTG, MaSach)`\n\nCác biểu thức đại số sau đây dùng để trả lời câu hỏi nào?",
    code: "ρ_{S(MaSach, sotg)}( _{MaSach}G_{count(MaTG)}(VIET) )\nπ_{TenSach, NamXB}( σ_{sotg >= 3}(S * SACH) )",
    options: [
      "Tìm tên sách, năm xuất bản của quyển sách mà quyển sách đó có tác giả tham gia viết từ 03 quyển sách trở lên",
      "Thống kê số lượng tác giả theo từng quyển sách",
      "Tìm tên sách, năm xuất bản của sách theo từng tác giả",
      "Tìm tên sách, năm xuất bản của quyển sách mà quyển sách đó có từ 03 tác giả trở lên"
    ],
    correctIndex: 3,
    explanation: "Bước 1 gom nhóm bảng `VIET` theo `MaSach` và đếm `count(MaTG)` đặt tên là `sotg` (số tác giả của mỗi quyển sách). Bước 2 kết nối `S` với `SACH`, lọc `sotg >= 3` và chiếu ra `TenSach, NamXB` → tìm tên sách, năm xuất bản của quyển sách có từ 03 tác giả trở lên."
  },
  {
    id: "d2_32",
    deck: "de02",
    label: "Câu 32",
    topic: "Truy vấn SQL",
    question: "Cho các bảng dữ liệu `MONHOC`, `SINHVIEN`, `DIEMTHI` như bên dưới. Câu lệnh nào sau đây xóa thông tin thi của sinh viên Trần Nguyệt Bình?",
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
      "DELETE FROM DIEMTHI;",
      "DELETE FROM SINHVIEN WHERE HoTen='Trần Nguyệt Bình';",
      "DELETE FROM DIEMTHI WHERE HoTen='Trần Nguyệt Bình';",
      "DELETE FROM DIEMTHI WHERE Ma_SV='SV01';"
    ],
    correctIndex: 3,
    isCodeOptions: true,
    explanation: "Thông tin thi nằm trong bảng `DIEMTHI`, và sinh viên Trần Nguyệt Bình có mã là `'SV01'`. Bảng `DIEMTHI` không có cột `HoTen` nên câu C lỗi; câu A xóa toàn bộ bảng; câu B xóa trong `SINHVIEN`. Do đó câu D là đúng."
  },
  {
    id: "d2_33",
    deck: "de02",
    label: "Câu 33",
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
    explanation: "Bậc của quan hệ là số lượng thuộc tính (cột) = 6 (`MSSV, Họ tên, Ngày sinh, Giới tính, Địa chỉ, SĐT`). Lực lượng của quan hệ là số lượng bộ (dòng dữ liệu) = 3."
  },
  {
    id: "d2_34",
    deck: "de02",
    label: "Câu 34",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `SINHVIEN(MaSV, HoSV, TenSV, Phai, NgaySinh, NoiSinh, MaKhoa)`. Quan hệ `SINHVIEN` **không** có phụ thuộc hàm nào sau đây?",
    options: [
      "HoSV → NgaySinh",
      "MaSV → HoSV, TenSV, Phai, NgaySinh, NoiSinh, MaKhoa",
      "MaSV → MaKhoa",
      "MaSV → HoSV"
    ],
    correctIndex: 0,
    explanation: "`MaSV` là khóa chính nên xác định tất cả các thuộc tính còn lại. Ngược lại, hai sinh viên có cùng họ (`HoSV`) hoàn toàn có thể có ngày sinh (`NgaySinh`) khác nhau, nên không tồn tại phụ thuộc hàm `HoSV → NgaySinh`."
  }
];
