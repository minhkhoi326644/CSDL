// Đề 07 (CT110H M01 Database HK1 26-27) - 71 câu hỏi đã lọc trùng & kiểm chứng
window.CSDL_DE07 = [
  {
    "id": "d7_1",
    "deck": "de07",
    "label": "Câu 1",
    "topic": "Truy vấn SQL",
    "question": "Cho lược đồ CSDL như sau:\n- `LOAITAISAN` (`MaLoai`, TenLoai): Thông tin về loại tài sản như mã, tên loại (ví dụ: bất động sản, cây cảnh, xe cộ...).\n- `TAISAN` (`MaTS`, TenTS, GiaTri, MaLoai): Thông tin cụ thể về tài sản như mã, tên, giá trị của tài sản. Mỗi tài sản thuộc vào một loại nhất định.\n- `CHUSOHUU` (`SoCCCD`, HoTen, GioiTinh, DiaChi): Thông tin về chủ sở hữu như số căn cước công dân, họ tên, giới tính và địa chỉ.\n- `SOHUU` (`SoCCCD`, `MaTS`, `NamSoHuu`): Cho biết người nào sở hữu tài sản nào và năm sở hữu tài sản đó.\n\nCâu lệnh SQL sau dùng để trả lời câu hỏi nào?",
    "code": "SELECT a.*\nFROM TAISAN a\nWHERE GiaTri > 1000000 AND a.MaTS NOT IN (\n  SELECT b.MaTS\n  FROM SOHUU b\n  WHERE a.MaTS = b.MaTS AND NamSoHuu = 2023\n)",
    "options": [
      "Tìm những tài sản có giá trị trên 01 triệu đồng mà chưa được ai sở hữu trong năm 2023",
      "Tìm những tài sản có giá trị 01 triệu đồng được ai sở hữu trong năm 2023",
      "Tìm những tài sản có giá trị trên 01 triệu đồng mà chưa từng được ai sở hữu từ năm 2023 trở về trước",
      "Tìm những tài sản có giá trị trên 01 triệu đồng được sở hữu trong năm 2023"
    ],
    "correctIndex": 0,
    "explanation": "Điều kiện `GiaTri > 1000000` lọc các tài sản có giá trị trên 1 triệu đồng, và `a.MaTS NOT IN (SELECT b.MaTS FROM SOHUU b WHERE a.MaTS = b.MaTS AND NamSoHuu = 2023)` loại bỏ những tài sản đã được sở hữu trong năm 2023."
  },
  {
    "id": "d7_2",
    "deck": "de07",
    "label": "Câu 2",
    "topic": "Đại số quan hệ",
    "question": "Cho cơ sở dữ liệu gồm các quan hệ sau:\n- `KHACH_HANG` (`MaKH`, TenKH, DiaChi, SoDT): Mỗi khách hàng có mã, tên, địa chỉ và số điện thoại.\n- `MAT_HANG` (`MaHang`, TenHang, DonGia): Mỗi mặt hàng có mã hàng, tên hàng, đơn giá hiện tại.\n- `HOA_DON` (`SoHD`, Ngaylap, ThueVAT, TongSoTien, MaKH): Mỗi hóa đơn có số hóa đơn, ngày lập, tỷ lệ % thuế VAT, tổng số tiền và thuộc về một mã khách hàng.\n- `CHITIET_HD` (`SoHD`, `MaHang`, Soluong, Giaban): Gồm số hóa đơn, mã hàng, số lượng và giá lúc bán.\n\nBiểu thức đại số quan hệ sau dùng để làm gì?",
    "code": "π_TongSoTien(σ_SoHD='12345'(HOA_DON) ⋈ σ_SoDT='0918999888'(KHACH_HANG))",
    "options": [
      "Tìm số hóa đơn của khách hàng có số điện thoại '0918999888'",
      "Tìm tổng số tiền của khách hàng có số điện thoại '0918999888'",
      "Tìm tổng số tiền của khách hàng có số điện thoại '0918999888' đã có mua hàng trong hóa đơn số '12345'",
      "Tìm tổng số tiền của khách hàng có số điện thoại '0918999888' chưa mua hàng trong hóa đơn số '12345'"
    ],
    "correctIndex": 2,
    "explanation": "Biểu thức chọn hóa đơn có `SoHD = '12345'`, chọn khách hàng có `SoDT = '0918999888'`, kết nối tự nhiên hai kết quả theo `MaKH` rồi chiếu lấy thuộc tính `TongSoTien`."
  },
  {
    "id": "d7_3",
    "deck": "de07",
    "label": "Câu 3",
    "topic": "Truy vấn SQL",
    "question": "Cho cơ sở dữ liệu gồm các bảng sau:\n- `KHACH_HANG` (`MaKH`, TenKH, DiaChi, SoDT)\n- `MAT_HANG` (`MaHang`, TenHang, DonGia)\n- `HOA_DON` (`SoHD`, Ngaylap, ThueVAT, TongSoTien, MaKH)\n- `CHITIET_HD` (`SoHD`, `MaHang`, Soluong, Giaban)\n\nHãy chọn câu lệnh SQL đúng để thống kê tổng số tiền đã bán trong tháng 11 năm 2022 của từng mã hàng:",
    "options": [
      "SELECT MaHang, SUM(Soluong*Giaban)\nFROM CHITIET_HD c, HOA_DON h\nWHERE c.SoHD=h.SoHD AND Extract(Month FROM Ngaylap) = 11 AND Extract(Year FROM Ngaylap) = 2022\nGROUP BY SUM(Soluong*Giaban);",
      "SELECT MaHang, SUM(Soluong*Giaban)\nFROM CHITIET_HD c, HOA_DON h\nWHERE c.SoHD=h.SoHD AND Extract(Month FROM Ngaylap) = 11 AND Extract(Year FROM Ngaylap) = 2022\nORDER BY MaHang;",
      "SELECT MaHang, SUM(Soluong*Giaban)\nFROM CHITIET_HD c, HOA_DON h\nWHERE c.SoHD=h.SoHD AND Extract(Month FROM Ngaylap) = 11 AND Extract(Year FROM Ngaylap) = 2022\nGROUP BY MaHang, SUM(Soluong*Giaban);",
      "SELECT MaHang, SUM(Soluong*Giaban)\nFROM CHITIET_HD c, HOA_DON h\nWHERE c.SoHD=h.SoHD AND Extract(Month FROM Ngaylap) = 11 AND Extract(Year FROM Ngaylap) = 2022\nGROUP BY MaHang;"
    ],
    "correctIndex": 3,
    "isCodeOptions": true,
    "explanation": "Khi sử dụng hàm gộp `SUM(Soluong*Giaban)` kèm thuộc tính `MaHang` trong mệnh đề `SELECT`, bắt buộc phải có `GROUP BY MaHang` và không được đưa hàm gộp vào `GROUP BY`."
  },
  {
    "id": "d7_4",
    "deck": "de07",
    "label": "Câu 4",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho quan hệ `MAY_TINH(MA_MAY_TINH, MA_LINH_KIEN, TEN_LINH_KIEN, GIA_LINH_KIEN, GIA_MAY)`: Mỗi máy tính có thể có nhiều linh kiện, kèm theo giá linh kiện và giá của máy tính đó.\n\nQuan hệ trên vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
    "options": [
      "1NF",
      "2NF",
      "BCNF",
      "3NF"
    ],
    "correctIndex": 1,
    "explanation": "Khóa chính là `(MA_MAY_TINH, MA_LINH_KIEN)`. Các thuộc tính đều nguyên tố nên đạt 1NF, nhưng tồn tại các phụ thuộc hàm bộ phận `MA_MAY_TINH → GIA_MAY` và `MA_LINH_KIEN → TEN_LINH_KIEN, GIA_LINH_KIEN` nên vi phạm 2NF ở mức thấp nhất."
  },
  {
    "id": "d7_5",
    "deck": "de07",
    "label": "Câu 5",
    "topic": "Truy vấn SQL",
    "question": "Một đài truyền hình muốn quản lý các trò chơi truyền hình với lược đồ CSDL gồm các quan hệ:\n1. `TRO_CHOI` (`MA_TC`, ten)\n2. `NGUOI_CHOI` (`MA_NC`, hoten, gioitinh, namsinh, dienthoai, diachi)\n3. `NGUOI_DAN` (`MA_ND`, hoten, phai)\n4. `DAN_TRO_CHOI` (`MA_ND`, `MA_TC`, `ngaydan`)\n5. `THAM_GIA` (`MA_NC`, `MA_TC`, `ngaychoi`, tienthuong)\n\nHãy cho biết câu truy vấn nào sau đây cho kết quả khác với các câu truy vấn còn lại?",
    "options": [
      "SELECT HOTEN\nFROM NGUOI_DAN N JOIN DAN_TRO_CHOI D ON N.MA_ND=D.MA_ND",
      "SELECT HOTEN\nFROM NGUOI_DAN\nMINUS\nSELECT HOTEN\nFROM NGUOI_DAN N JOIN DAN_TRO_CHOI D ON N.MA_ND=D.MA_ND",
      "SELECT HOTEN\nFROM NGUOI_DAN\nWHERE MA_ND NOT IN\n(SELECT MA_ND FROM DAN_TRO_CHOI)",
      "SELECT HOTEN\nFROM NGUOI_DAN N LEFT JOIN DAN_TRO_CHOI D ON N.MA_ND=D.MA_ND\nWHERE MA_TC IS NULL"
    ],
    "correctIndex": 0,
    "isCodeOptions": true,
    "explanation": "Ba câu b, c, d đều tìm họ tên các người dẫn chương trình CHƯA từng dẫn trò chơi nào (dùng `MINUS`, `NOT IN`, `LEFT JOIN ... IS NULL`). Riêng câu a tìm họ tên những người ĐÃ từng dẫn trò chơi."
  },
  {
    "id": "d7_6",
    "deck": "de07",
    "label": "Câu 6",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho lược đồ cơ sở dữ liệu về các thiên tai như sau:\n`THIEN_TAI(Mã_Thiên_Tai, Tên, ngayBD, ngayKT, Mã_Loại, Tên_Loại, Mã_Tỉnh, Tên_Tỉnh, số_Tiền_Thiệt_Hại)`\nBiết rằng mỗi thiên tai (ví dụ cơn bão số 5) có mã thiên tai, tên, ngày bắt đầu xảy ra, ngày kết thúc và thuộc một loại thiên tai duy nhất (như bão, lụt, cháy rừng, ...). Mỗi loại thiên tai có mã loại và tên loại. Mỗi thiên tai có thể ảnh hưởng đến nhiều tỉnh thành, tương ứng mỗi tỉnh thành thì mỗi thiên tai gây ra một số tiền thiệt hại. Mỗi tỉnh có mã tỉnh và tên tỉnh.\n\nPhụ thuộc hàm nào là phụ thuộc hàm truyền (bắc cầu)?",
    "options": [
      "`Mã_Loại → Tên_Loại`",
      "`Mã_Tỉnh → Tên_Tỉnh`",
      "`Mã_Thiên_Tai → Tên, ngayBD, ngayKT`",
      "Tất cả không phải phụ thuộc hàm truyền"
    ],
    "correctIndex": 0,
    "explanation": "Khóa chính là `(Mã_Thiên_Tai, Mã_Tỉnh)`. Ta có `Mã_Thiên_Tai → Mã_Loại` và `Mã_Loại → Tên_Loại`, trong đó `Mã_Loại` là thuộc tính không khóa nên `Mã_Loại → Tên_Loại` là phụ thuộc hàm truyền (bắc cầu). Hai phương án b và c là phụ thuộc hàm bộ phận vào khóa."
  },
  {
    "id": "d7_7",
    "deck": "de07",
    "label": "Câu 7",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho tập phụ thuộc hàm `F` như sau:\n`F = { AB → D, B → C, AE → B, A → D, D → EF }`\n\nTìm phủ tối thiểu của `F`?",
    "options": [
      "Không tìm được phủ tối thiểu của F",
      "`F(tối thiểu) = { B → C, A → D, D → EF }`",
      "`F(tối thiểu) = { B → C, A → B, D → EF }`",
      "`F(tối thiểu) = { B → C, A → BD, D → EF }`"
    ],
    "correctIndex": 3,
    "explanation": "Tách vế phải: `{ AB → D, B → C, AE → B, A → D, D → E, D → F }`. Vì có `A → D` nên `AB → D` dư thừa `B` (bỏ). Vì `A → D → E` nên `E ∈ (A)+`, do đó `AE → B` rút gọn thành `A → B`. Kiểm tra các PTH còn lại `{ B → C, A → B, A → D, D → E, D → F }` không có PTH dư thừa. Gom vế trái trùng nhau ta được `{ B → C, A → BD, D → EF }`."
  },
  {
    "id": "d7_8",
    "deck": "de07",
    "label": "Câu 8",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho `F = { A → B, C → X, BX → Z }`.\nKhi đó, khẳng định sau đây là đúng hay sai?\n`AC → Z` thuộc `F+`",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 0,
    "explanation": "Tính bao đóng `(AC)+`: xuất phát `{A, C}` → dùng `A → B` có `{A, B, C}` → dùng `C → X` có `{A, B, C, X}` → dùng `BX → Z` có `{A, B, C, X, Z}`. Vì `Z ∈ (AC)+` nên `AC → Z ∈ F+` là Đúng."
  },
  {
    "id": "d7_9",
    "deck": "de07",
    "label": "Câu 9",
    "topic": "Truy vấn SQL",
    "question": "Một đài truyền hình muốn quản lý các trò chơi truyền hình với lược đồ CSDL gồm các quan hệ:\n1. `TRO_CHOI` (`MA_TC`, ten)\n2. `NGUOI_CHOI` (`MA_NC`, hoten, gioitinh, namsinh, dienthoai, diachi)\n3. `NGUOI_DAN` (`MA_ND`, hoten, phai)\n4. `DAN_TRO_CHOI` (`MA_ND`, `MA_TC`, `ngaydan`)\n5. `THAM_GIA` (`MA_NC`, `MA_TC`, `ngaychoi`, tienthuong)\n\nHãy cho biết câu truy vấn nào sau đây luôn cho kết quả là rỗng (null), biết rằng không phân biệt chuỗi hoa hay thường?",
    "options": [
      "SELECT HOTEN\nFROM NGUOI_DAN N JOIN DAN_TRO_CHOI D ON N.MA_ND=D.MA_ND\nJOIN TRO_CHOI T ON T.MA_TC=D.MA_TC\nWHERE ten='Trò chơi âm nhạc' OR ten='Ai là triệu phú'",
      "SELECT HOTEN\nFROM NGUOI_DAN N JOIN DAN_TRO_CHOI D ON N.MA_ND=D.MA_ND\nJOIN TRO_CHOI T ON T.MA_TC=D.MA_TC\nWHERE ten='Trò chơi âm nhạc' AND ten='Ai là triệu phú'",
      "SELECT HOTEN\nFROM NGUOI_DAN N, DAN_TRO_CHOI D, TRO_CHOI T\nWHERE N.MA_ND=D.MA_ND AND T.MA_TC=D.MA_TC\nAND ten='Ai là triệu phú'",
      "SELECT HOTEN\nFROM NGUOI_DAN N, DAN_TRO_CHOI D, TRO_CHOI T\nWHERE N.MA_ND=D.MA_ND AND T.MA_TC=D.MA_TC\nAND ten='Trò chơi âm nhạc'"
    ],
    "correctIndex": 1,
    "isCodeOptions": true,
    "explanation": "Trong câu b, điều kiện `WHERE ten='Trò chơi âm nhạc' AND ten='Ai là triệu phú'` đòi hỏi trên cùng một bộ (dòng) thuộc tính `ten` phải đồng thời nhận hai giá trị khác nhau, điều này luôn sai nên kết quả luôn rỗng."
  },
  {
    "id": "d7_10",
    "deck": "de07",
    "label": "Câu 10",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho quan hệ `DIENTHOAI(MA_DT, TEN_DT, GIA_DT, HANG_SX, MA_THONG_SO_KT, TEN_THONG_SO_KT)`: Mỗi điện thoại có mã, tên, giá, do hãng nào sản xuất và có mã, tên thông số kỹ thuật. Mỗi điện thoại có thể có nhiều thông số kỹ thuật khác nhau (RAM, CPU, Độ phân giải màn hình,...).\n\nQuan hệ trên vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
    "options": [
      "3NF",
      "1NF",
      "2NF",
      "BCNF"
    ],
    "correctIndex": 2,
    "explanation": "Khóa chính là `(MA_DT, MA_THONG_SO_KT)`. Quan hệ đạt 1NF nhưng có các phụ thuộc hàm bộ phận `MA_DT → TEN_DT, GIA_DT, HANG_SX` và `MA_THONG_SO_KT → TEN_THONG_SO_KT`, do đó vi phạm 2NF ở mức thấp nhất."
  },
  {
    "id": "d7_11",
    "deck": "de07",
    "label": "Câu 11",
    "topic": "Đại số quan hệ",
    "question": "Cho lược đồ CSDL quan hệ (khóa chính là các thuộc tính được đánh dấu):\n- `HANGHOA` (`MH`, tenhang, DVT, loaihang)\n- `KHACHHANG` (`MAKH`, hoten, dchi, sdt)\n- `HOADON` (`SDH`, ngaylap, tongTriGia, MAKH)\n- `CHITIETHD` (`SDH`, `MH`, SL, dongia)\n\nBiểu thức đại số quan hệ nào tìm mã khách hàng có mua **tất cả** các loại hàng?",
    "options": [
      "`π_MAKH,loaihang(HOADON ⋈ HANGHOA) ÷ π_loaihang(HANGHOA)`",
      "`π_MAKH,MH(HOADON ⋈ CHITIETHD) ÷ π_MH(HANGHOA)`",
      "`π_MAKH,loaihang(CHITIETHD ⋈ HANGHOA) ÷ π_loaihang(HANGHOA)`",
      "`π_MAKH,loaihang(HANGHOA ⋈ CHITIETHD ⋈ HOADON) ÷ π_loaihang(HANGHOA)`"
    ],
    "correctIndex": 3,
    "explanation": "Để liên kết `MAKH` (ở `HOADON`) với `loaihang` (ở `HANGHOA`), cần kết nối tự nhiên cả 3 quan hệ `HANGHOA ⋈ CHITIETHD ⋈ HOADON`, chiếu lấy `(MAKH, loaihang)` rồi thực hiện phép chia `÷` cho tập tất cả các loại hàng `π_loaihang(HANGHOA)`."
  },
  {
    "id": "d7_12",
    "deck": "de07",
    "label": "Câu 12",
    "topic": "Toàn vẹn & Khóa ngoại",
    "question": "Cho quan hệ `SINHVIEN` như bảng bên dưới. Biết rằng `MSSV` là khóa chính và `SDT` là khóa duy nhất (`UNIQUE`). Phát biểu nào sau đây là đúng?",
    "tables": [
      {
        "title": "SINHVIEN",
        "headers": [
          "MSSV",
          "Họ tên",
          "Ngày sinh",
          "Giới tính",
          "Địa chỉ",
          "SDT"
        ],
        "rows": [
          [
            "B20001",
            "Nguyễn Thanh A",
            "01/10/2000",
            "Nam",
            "Cần Thơ",
            "091456321"
          ],
          [
            "B20002",
            "Lâm Thành Nhà",
            "02/09/2000",
            "Nam",
            "Vĩnh Long",
            "093345987"
          ],
          [
            "B20003",
            "Cao Thái Hằng",
            "06/11/2000",
            "Nữ",
            "An Giang",
            "082985434"
          ]
        ]
      }
    ],
    "options": [
      "Ở mỗi bộ, MSSV và SDT không trùng nhưng cả hai có thể nhận giá trị Null",
      "Ở mỗi bộ, MSSV và SDT không trùng nhau, MSSV không được nhận giá trị Null.",
      "Ở mỗi bộ, MSSV và SDT không được trùng và cả hai không được nhận giá trị Null",
      "Ở mỗi bộ, MSSV không trùng nhau nhưng SDT có thể trùng và có giá trị Null."
    ],
    "correctIndex": 1,
    "explanation": "Khóa chính (`PRIMARY KEY` - `MSSV`) phải duy nhất và không được nhận giá trị `NULL`. Khóa duy nhất (`UNIQUE` - `SDT`) yêu cầu các giá trị khác `NULL` không được trùng nhau, nhưng vẫn cho phép nhận giá trị `NULL`."
  },
  {
    "id": "d7_13",
    "deck": "de07",
    "label": "Câu 13",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho quan hệ `XE(Sokhung, mausac, trong luong, maNSX, tenquocgia)`: Mỗi xe có số khung, màu sắc, trọng lượng, mã nhà sản xuất và tên quốc gia sản xuất ra xe đó.\nBiết rằng khóa chính là `Sokhung` và mỗi nhà sản xuất đều ở tại duy nhất một quốc gia.\n\nQuan hệ trên thỏa chuẩn nào là cao nhất?",
    "options": [
      "Chuẩn 2NF",
      "Chuẩn 1NF",
      "Chuẩn BCNF",
      "Chuẩn 3NF"
    ],
    "correctIndex": 0,
    "explanation": "Khóa chính chỉ gồm 1 thuộc tính (`Sokhung`) nên không có phụ thuộc bộ phận → đạt 2NF. Tuy nhiên có phụ thuộc bắc cầu `Sokhung → maNSX → tenquocgia` nên vi phạm 3NF. Do đó chuẩn cao nhất đạt được là 2NF."
  },
  {
    "id": "d7_14",
    "deck": "de07",
    "label": "Câu 14",
    "topic": "Truy vấn SQL",
    "question": "Cho cơ sở dữ liệu gồm các bảng:\n- `KHACH_HANG` (`MaKH`, TenKH, DiaChi, SoDT)\n- `MAT_HANG` (`MaHang`, TenHang, DonGia)\n- `HOA_DON` (`SoHD`, Ngaylap, ThueVAT, TongSoTien, MaKH)\n- `CHITIET_HOADON` (`SoHD`, `MaHang`, Soluong, Giaban)\n\nCâu lệnh SQL sau đây dùng để làm gì?",
    "code": "SELECT MaHang, SUM(Soluong*Giaban)\nFROM CHITIET_HOADON a, HOA_DON b\nWHERE a.SoHD = b.SoHD AND ThueVAT > 10\nGROUP BY MaHang;",
    "options": [
      "Tìm tổng thành tiền của từng mặt hàng",
      "Tìm tổng số lượng của từng mặt hàng có ThueVAT trên 10",
      "Tìm tổng giá bán của từng mặt hàng có ThueVAT trên 10",
      "Tìm tổng thành tiền của từng mặt hàng có ThueVAT trên 10"
    ],
    "correctIndex": 3,
    "explanation": "`SUM(Soluong*Giaban)` tính tổng thành tiền, `WHERE a.SoHD = b.SoHD AND ThueVAT > 10` lọc các hóa đơn có `ThueVAT` trên 10, và `GROUP BY MaHang` gom nhóm theo từng mặt hàng."
  },
  {
    "id": "d7_15",
    "deck": "de07",
    "label": "Câu 15",
    "topic": "Truy vấn SQL",
    "question": "Có bao nhiêu bản ghi mà câu lệnh SQL sau đây tạo ra trên quan hệ `KETQUA_KIEMTRA`?",
    "tables": [
      {
        "title": "KETQUA_KIEMTRA",
        "headers": [
          "ID_SV",
          "TEN_SV",
          "HO_SV",
          "ID_BAIKT",
          "DIEM"
        ],
        "rows": [
          [
            "10",
            "Huy",
            "Tran",
            "1",
            "90"
          ],
          [
            "10",
            "Huy",
            "Tran",
            "2",
            "85"
          ],
          [
            "11",
            "Hung",
            "Vu",
            "1",
            "78"
          ],
          [
            "11",
            "Hung",
            "Vu",
            "2",
            "72"
          ],
          [
            "12",
            "Huyen",
            "Nguyen",
            "1",
            "95"
          ],
          [
            "12",
            "Huyen",
            "Nguyen",
            "2",
            "92"
          ],
          [
            "13",
            "Linh",
            "Le",
            "1",
            "70"
          ],
          [
            "13",
            "Linh",
            "Le",
            "2",
            "100"
          ],
          [
            "14",
            "Quan",
            "Duong",
            "2",
            "85"
          ]
        ]
      }
    ],
    "code": "SELECT * FROM KETQUA_KIEMTRA WHERE HO_SV LIKE '%u%' AND DIEM > 75",
    "options": [
      "3",
      "5",
      "4",
      "Không có đáp án"
    ],
    "correctIndex": 2,
    "explanation": "Các bản ghi có `HO_SV` chứa chữ `'u'` và `DIEM > 75` là: `(11, Hung, Vu, 1, 78)`, `(12, Huyen, Nguyen, 1, 95)`, `(12, Huyen, Nguyen, 2, 92)`, `(14, Quan, Duong, 2, 85)` → tổng cộng 4 bản ghi."
  },
  {
    "id": "d7_16",
    "deck": "de07",
    "label": "Câu 16",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho quan hệ `DIEMTHI(Ma_Sv, Ma_Mon, Lan_Thi, Diem)` như bảng bên dưới. Quan hệ có phụ thuộc hàm nào sau đây?",
    "tables": [
      {
        "title": "DIEMTHI",
        "headers": [
          "Ma_Sv",
          "Ma_Mon",
          "Lan_Thi",
          "Diem"
        ],
        "rows": [
          [
            "SV01",
            "CT180",
            "1",
            "4"
          ],
          [
            "SV01",
            "CT185",
            "1",
            "5"
          ],
          [
            "SV02",
            "CT185",
            "1",
            "2"
          ],
          [
            "SV02",
            "CT185",
            "2",
            "7"
          ],
          [
            "SV03",
            "CT182",
            "1",
            "3"
          ],
          [
            "SV03",
            "CT182",
            "2",
            "9"
          ],
          [
            "SV04",
            "CT186",
            "1",
            "8"
          ]
        ]
      }
    ],
    "options": [
      "Không câu nào đúng",
      "`Ma_Sv, Ma_Mon → Diem`",
      "`Diem → Lan_Thi`",
      "`Ma_Sv, Ma_Mon, Lan_Thi → Diem`"
    ],
    "correctIndex": 3,
    "explanation": "Một sinh viên có thể thi nhiều lần cùng một môn với điểm khác nhau (ví dụ `SV02`, `CT185` lần 1 được 2 điểm, lần 2 được 7 điểm) nên `Ma_Sv, Ma_Mon → Diem` sai. Khóa chính là `(Ma_Sv, Ma_Mon, Lan_Thi)` nên phụ thuộc hàm đúng là `Ma_Sv, Ma_Mon, Lan_Thi → Diem`."
  },
  {
    "id": "d7_17",
    "deck": "de07",
    "label": "Câu 17",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho lược đồ quan hệ `XE_MAY(MaXe, TenXe, MauXe, Gia, MaHang, TenHang)` gồm mã xe là khóa chính, tên xe, màu xe, giá xe, mã hãng sản xuất, tên hãng. Mỗi xe thuộc một hãng sản xuất.\n\nLược đồ quan hệ trên vi phạm dạng chuẩn nào?",
    "options": [
      "2NF",
      "3NF",
      "BCNF",
      "1NF"
    ],
    "correctIndex": 1,
    "explanation": "Khóa chính là `MaXe` (1 thuộc tính) nên đạt 1NF và 2NF. Do có phụ thuộc hàm bắc cầu `MaXe → MaHang → TenHang` (thuộc tính không khóa xác định thuộc tính không khóa) nên vi phạm 3NF."
  },
  {
    "id": "d7_18",
    "deck": "de07",
    "label": "Câu 18",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEG` và `f = { A → BC, B → D, CD → E, BE → GA }`. Phụ thuộc hàm nào được suy diễn từ `f`?",
    "options": [
      "`AD → BE`, `DE → BC`",
      "`AE → CD`, `CE → AB`",
      "`CE → AB`, `DE → CG`",
      "`AE → CD`, `AD → BE`"
    ],
    "correctIndex": 3,
    "explanation": "Ta có `(AE)+ = {A, E, B, C, D, G}` chứa `CD` nên `AE → CD` đúng; `(AD)+ = {A, D, B, C, E, G}` chứa `BE` nên `AD → BE` đúng. Trong khi đó `(DE)+ = {D, E}` và `(CE)+ = {C, E}` nên các đáp án a, b, c đều sai."
  },
  {
    "id": "d7_19",
    "deck": "de07",
    "label": "Câu 19",
    "topic": "Toàn vẹn & Khóa ngoại",
    "question": "Cho các quan hệ `NHANVIEN` (`manv` là khóa chính), `NGOAINGU` (`mann` là khóa chính), và `TDONN` (`manv + mann` là khóa chính; `manv`, `mann` là khóa ngoại) với dữ liệu như sau. Câu nào sau đây đúng?",
    "tables": [
      {
        "title": "NHANVIEN",
        "headers": [
          "manv",
          "htnv",
          "namsinh"
        ],
        "rows": [
          [
            "1",
            "NHAT",
            "1981"
          ],
          [
            "2",
            "NHI",
            "1982"
          ],
          [
            "3",
            "TAM",
            "1983"
          ],
          [
            "4",
            "TU",
            "1984"
          ]
        ]
      },
      {
        "title": "NGOAINGU",
        "headers": [
          "mann",
          "tennn"
        ],
        "rows": [
          [
            "1",
            "AV"
          ],
          [
            "2",
            "PV"
          ],
          [
            "3",
            "NV"
          ],
          [
            "4",
            "TV"
          ]
        ]
      },
      {
        "title": "TDONN",
        "headers": [
          "manv",
          "mann",
          "trinhdo",
          "nam"
        ],
        "rows": [
          [
            "1",
            "1",
            "A",
            "2015"
          ],
          [
            "1",
            "2",
            "B",
            "2016"
          ],
          [
            "2",
            "1",
            "A",
            "2015"
          ],
          [
            "2",
            "3",
            "B",
            "2016"
          ],
          [
            "3",
            "2",
            "A",
            "2015"
          ],
          [
            "3",
            "3",
            "B",
            "2016"
          ]
        ]
      }
    ],
    "options": [
      "Có thể xóa ngoại ngữ NV trong bảng ngoại ngữ",
      "Có thể xóa ngoại ngữ AV trong bảng ngoại ngữ",
      "Có thể xóa ngoại ngữ TV trong bảng ngoại ngữ",
      "Có thể xóa ngoại ngữ PV trong bảng ngoại ngữ"
    ],
    "correctIndex": 2,
    "explanation": "Trong bảng `TDONN`, khóa ngoại `mann` đang tham chiếu các mã `1 (AV)`, `2 (PV)`, `3 (NV)`. Riêng mã `4 (TV)` chưa được tham chiếu nên có thể xóa mà không vi phạm ràng buộc toàn vẹn tham chiếu."
  },
  {
    "id": "d7_20",
    "deck": "de07",
    "label": "Câu 20",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho lược đồ quan hệ với tập phụ thuộc hàm `F` như sau:\n`F = { X → C, N → H, CG → HI, XN → I }`\n\n`G` là một thành phần của khóa, đúng hay sai?",
    "options": [
      "Sai",
      "Đúng"
    ],
    "correctIndex": 1,
    "explanation": "Vế phải của các phụ thuộc hàm trong `F` chỉ gồm `{C, H, I}`. Thuộc tính `G` không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào nên bắt buộc phải có mặt trong mọi khóa của lược đồ quan hệ."
  },
  {
    "id": "d7_21",
    "deck": "de07",
    "label": "Câu 21",
    "topic": "Toàn vẹn & Khóa ngoại",
    "question": "Cho lược đồ quan hệ `CONGTRINH(MACT, TENCT, DIADIEM, NGAYCAPGP, NGAYKC, NGAYHT)`.\nMỗi công trình có một mã số công trình (`MACT`) duy nhất xác định tên gọi (`TENCT`), địa điểm (`DIADIEM`), ngày cấp giấy phép (`NGAYCAPGP`), ngày khởi công (`NGAYKC`), ngày hoàn thành (`NGAYHT`).\n\nRàng buộc toàn vẹn: \"Với mọi công trình, ngày hoàn thành công trình phải sau ngày khởi công công trình\" thuộc loại ràng buộc nào?",
    "options": [
      "Tham chiếu",
      "Khóa chính",
      "Giá trị null",
      "Liên thuộc tính"
    ],
    "correctIndex": 3,
    "explanation": "Ràng buộc `NGAYHT > NGAYKC` so sánh giá trị giữa hai thuộc tính trên cùng một bộ của quan hệ `CONGTRINH`, do đó thuộc loại ràng buộc liên thuộc tính."
  },
  {
    "id": "d7_22",
    "deck": "de07",
    "label": "Câu 22",
    "topic": "Truy vấn SQL",
    "question": "Cho quan hệ `SINHVIEN(MASV, hoten, namsinh, khoahoc)` với thể hiện như bảng bên dưới. Hãy cho biết câu lệnh SQL sau trả về kết quả là gì?",
    "tables": [
      {
        "title": "SINHVIEN",
        "headers": [
          "MASV",
          "hoten",
          "namsinh",
          "Khoahoc"
        ],
        "rows": [
          [
            "00001",
            "Nguyen van a",
            "2000",
            "45"
          ],
          [
            "00002",
            "Nguyen van danh",
            "2000",
            "45"
          ],
          [
            "00003",
            "Tran Thi Lan",
            "2000",
            "45"
          ],
          [
            "00004",
            "Huynh van Thang",
            "2000",
            "45"
          ],
          [
            "00005",
            "Tran Lan Anh",
            "2000",
            "46"
          ],
          [
            "00006",
            "Huynh Van Khai",
            "2000",
            "46"
          ],
          [
            "00007",
            "Do Ngoc Lan",
            "2002",
            "47"
          ],
          [
            "00008",
            "Nguyen Nhu Ý",
            "2003",
            "47"
          ],
          [
            "00009",
            "Nguyen Tuong vân",
            "2003",
            "47"
          ],
          [
            "00010",
            "Tran Anh Duy",
            "2004",
            "47"
          ]
        ]
      }
    ],
    "code": "SELECT KHOAHOC, COUNT(*)\nFROM SINHVIEN\nGROUP BY KHOAHOC\nHAVING COUNT(*) > 2",
    "options": [
      "(45, 4), (46, 2), (47, 4)",
      "(46, 2)",
      "Tất cả sai",
      "(45, 4), (47, 4)"
    ],
    "correctIndex": 3,
    "explanation": "Gom nhóm theo `KHOAHOC`: khóa 45 có 4 sinh viên, khóa 46 có 2 sinh viên, khóa 47 có 4 sinh viên. Điều kiện `HAVING COUNT(*) > 2` chỉ giữ lại hai nhóm `(45, 4)` và `(47, 4)`."
  },
  {
    "id": "d7_23",
    "deck": "de07",
    "label": "Câu 23",
    "topic": "Toàn vẹn & Khóa ngoại",
    "question": "Cho các quan hệ `NHANVIEN` (`manv` là khóa chính), `NGOAINGU` (`mann` là khóa chính), và `TDONN` (`manv + mann` là khóa chính; `manv`, `mann` là khóa ngoại) với dữ liệu như bên dưới. Câu lệnh nào sau đây không bị lỗi?",
    "tables": [
      {
        "title": "NHANVIEN",
        "headers": [
          "manv",
          "htnv",
          "namsinh"
        ],
        "rows": [
          [
            "1",
            "NHAT",
            "1981"
          ],
          [
            "2",
            "NHI",
            "1982"
          ],
          [
            "3",
            "TAM",
            "1983"
          ],
          [
            "4",
            "TU",
            "1984"
          ]
        ]
      },
      {
        "title": "NGOAINGU",
        "headers": [
          "mann",
          "tennn"
        ],
        "rows": [
          [
            "1",
            "AV"
          ],
          [
            "2",
            "PV"
          ],
          [
            "3",
            "NV"
          ],
          [
            "4",
            "TV"
          ]
        ]
      },
      {
        "title": "TDONN",
        "headers": [
          "manv",
          "mann",
          "trinhdo",
          "nam"
        ],
        "rows": [
          [
            "1",
            "1",
            "A",
            "2015"
          ],
          [
            "1",
            "2",
            "B",
            "2016"
          ],
          [
            "2",
            "1",
            "A",
            "2015"
          ],
          [
            "2",
            "3",
            "B",
            "2016"
          ],
          [
            "3",
            "2",
            "A",
            "2015"
          ],
          [
            "3",
            "3",
            "B",
            "2016"
          ]
        ]
      }
    ],
    "options": [
      "`UPDATE tdonn SET manv=4 WHERE manv=1`",
      "`UPDATE tdonn SET manv=3 WHERE manv=2`",
      "`UPDATE tdonn SET manv=1 WHERE manv=3`",
      "Tất cả đều lỗi"
    ],
    "correctIndex": 0,
    "explanation": "Câu a đổi `(1,1)` → `(4,1)` và `(1,2)` → `(4,2)`: `manv=4` tồn tại trong `NHANVIEN` và hai cặp khóa chính mới chưa trùng trong `TDONN` nên hợp lệ. Câu b trùng `(3,3)`, câu c trùng `(1,2)`."
  },
  {
    "id": "d7_24",
    "deck": "de07",
    "label": "Câu 24",
    "topic": "Đại số quan hệ",
    "question": "Cho 2 quan hệ `R(A,B,C)` và `S(A,B,C)` với các thể hiện như sau. Bộ nào sau đây là kết quả của `(R ∖ S) ∪ (S ∖ R)`?",
    "tables": [
      {
        "title": "R(A,B,C)",
        "headers": [
          "A",
          "B",
          "C"
        ],
        "rows": [
          [
            "1",
            "2",
            "3"
          ],
          [
            "4",
            "2",
            "3"
          ],
          [
            "4",
            "5",
            "8"
          ],
          [
            "2",
            "5",
            "3"
          ],
          [
            "1",
            "2",
            "6"
          ]
        ]
      },
      {
        "title": "S(A,B,C)",
        "headers": [
          "A",
          "B",
          "C"
        ],
        "rows": [
          [
            "2",
            "5",
            "3"
          ],
          [
            "2",
            "5",
            "4"
          ],
          [
            "4",
            "5",
            "6"
          ],
          [
            "1",
            "2",
            "3"
          ]
        ]
      }
    ],
    "options": [
      "{1, 2, 3}",
      "{2, 2, 3}",
      "{1, 2, 6}",
      "{2, 5, 3}"
    ],
    "correctIndex": 2,
    "explanation": "`(R ∖ S) ∪ (S ∖ R)` gồm các bộ chỉ thuộc `R` hoặc chỉ thuộc `S` (không thuộc cả hai). Bộ `(1,2,3)` và `(2,5,3)` thuộc cả hai nên bị loại; `(2,2,3)` không thuộc quan hệ nào; bộ `(1,2,6)` thuộc `R ∖ S` nên thuộc kết quả."
  },
  {
    "id": "d7_25",
    "deck": "de07",
    "label": "Câu 25",
    "topic": "Toàn vẹn & Khóa ngoại",
    "question": "Một quan hệ `NhanVien` được tạo với cấu trúc bên dưới. Hỏi dòng lệnh thêm 1 nhân viên mới có thực hiện được hay không?",
    "code": "CREATE TABLE NhanVien(\n  ma_nhan_vien VARCHAR(10) NOT NULL,\n  ho_va_ten NVARCHAR2(50) NOT NULL,\n  so_dien_thoai VARCHAR(12) UNIQUE\n);\n\nINSERT INTO NhanVien(ma_nhan_vien, ho_va_ten, so_dien_thoai)\nVALUES (null, N'Nguyễn Minh Khôi', null);",
    "options": [
      "Có thể thực hiện được",
      "Không thực hiện được"
    ],
    "correctIndex": 1,
    "explanation": "Cột `ma_nhan_vien` khai báo ràng buộc `NOT NULL`, nhưng câu lệnh `INSERT` truyền giá trị `null` cho `ma_nhan_vien` nên vi phạm ràng buộc và không thực hiện được."
  },
  {
    "id": "d7_26",
    "deck": "de07",
    "label": "Câu 26",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho lược đồ quan hệ `s = (Ω, f)`. Trong đó, `Ω = CTHRSG` và `f = { CS → G, C → T, RH → C, TH → R, SH → R }`.\n\nKhóa của `s` có thể là:",
    "options": [
      "CR",
      "SH",
      "CS",
      "CT"
    ],
    "correctIndex": 1,
    "explanation": "Hai thuộc tính `S` và `H` không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào nên phải thuộc mọi khóa. Kiểm tra bao đóng: `(SH)+ = {S, H} → R → C → T → G = Ω`. Do đó `SH` là khóa duy nhất của `s`."
  },
  {
    "id": "d7_27",
    "deck": "de07",
    "label": "Câu 27",
    "topic": "Chuẩn hóa CSDL",
    "question": "Lược đồ quan hệ `s = (Ω, f)` nào sau đây thỏa dạng chuẩn 3NF?",
    "options": [
      "`Ω = ABCDEG`, `f = { A → D, A → E, A → G, B → C, DEG → B }`",
      "`Ω = ABCDEGH`, `f = { H → E, AE → H, DG → B, DG → C, A → D, E → C }`",
      "`Ω = ABCDEG`, `f = { AB → C, AC → D, D → EG, G → B, A → D, CG → A }`",
      "`Ω = TUVXYZ`, `f = { TU → R, V → Z, UZ → T, TX → V, UV → X }`"
    ],
    "correctIndex": 3,
    "explanation": "Phương án a có khóa `A`, `B → C` vi phạm 3NF; phương án b có khóa `AGH, AGE`, `A → D` vi phạm 3NF (`D` không khóa); phương án c có `D → EG` vi phạm 3NF (`E` không khóa). Chỉ có phương án d không có phụ thuộc bắc cầu vào thuộc tính không khóa trên các PTH của tập thuộc tính khóa `{T, U, V, X, Z}`."
  },
  {
    "id": "d7_28",
    "deck": "de07",
    "label": "Câu 28",
    "topic": "Đại số quan hệ",
    "question": "Cho dữ liệu quan hệ `TAIXE` và `CHUYENDI` trong một lược đồ quan hệ như sau. Biểu thức đại số quan hệ nào trả về bảng kết quả bên dưới?",
    "tables": [
      {
        "title": "TAIXE",
        "headers": [
          "MaTX",
          "HoTen"
        ],
        "rows": [
          [
            "TX01",
            "Huỳnh Văn Tài"
          ],
          [
            "TX02",
            "Nguyễn Sang"
          ],
          [
            "TX03",
            "Lê Văn Tấn"
          ],
          [
            "TX04",
            "Nguyễn Anh Tuấn"
          ]
        ]
      },
      {
        "title": "CHUYENDI",
        "headers": [
          "SoCD",
          "MaTX",
          "MaXe"
        ],
        "rows": [
          [
            "CD01",
            "TX01",
            "8859"
          ],
          [
            "CD02",
            "TX02",
            "7710"
          ],
          [
            "CD03",
            "TX01",
            "8859"
          ],
          [
            "CD04",
            "TX03",
            "4355"
          ]
        ]
      },
      {
        "title": "Kết quả",
        "headers": [
          "MaTX",
          "HoTen",
          "SoCD",
          "MaTX",
          "MaXe"
        ],
        "rows": [
          [
            "TX01",
            "Huỳnh Văn Tài",
            "CD01",
            "TX01",
            "8859"
          ],
          [
            "TX01",
            "Huỳnh Văn Tài",
            "CD03",
            "TX01",
            "8859"
          ],
          [
            "TX02",
            "Nguyễn Sang",
            "CD02",
            "TX02",
            "7710"
          ],
          [
            "TX03",
            "Lê Văn Tấn",
            "CD04",
            "TX03",
            "4355"
          ],
          [
            "TX04",
            "Nguyễn Anh Tuấn",
            "Null",
            "Null",
            "Null"
          ]
        ]
      }
    ],
    "options": [
      "`TAIXE ⋈ CHUYENDI`",
      "`TAIXE ÷ CHUYENDI`",
      "`TAIXE ⟕ CHUYENDI`",
      "`TAIXE ∖ CHUYENDI`"
    ],
    "correctIndex": 2,
    "explanation": "Bảng kết quả giữ lại toàn bộ các bộ của quan hệ bên trái `TAIXE`, bao gồm cả `TX04` không khớp với dòng nào trong `CHUYENDI` (các cột bên phải nhận giá trị `Null`). Đây chính là phép kết nối ngoài trái `TAIXE ⟕ CHUYENDI`."
  },
  {
    "id": "d7_29",
    "deck": "de07",
    "label": "Câu 29",
    "topic": "Toàn vẹn & Khóa ngoại",
    "question": "Cho định nghĩa của bảng người dẫn chương trình `NGUOI_DAN` như sau. Lệnh nào sau đây đúng?",
    "code": "CREATE TABLE NGUOI_DAN (\n  MA_ND CHAR(2) PRIMARY KEY,\n  hoten VARCHAR(20) NOT NULL,\n  phai CHAR(1) CHECK (PHAI IN ('F', 'M'))\n);",
    "options": [
      "`INSERT INTO NGUOI_DAN(MA_ND, phai) VALUES ('01', 'M');`",
      "`INSERT INTO NGUOI_DAN VALUES ('01', 'Nguyễn Ánh', '0');`",
      "`INSERT INTO NGUOI_DAN VALUES ('01', 'Nguyễn Ánh');`",
      "`INSERT INTO NGUOI_DAN(MA_ND, hoten) VALUES ('01', 'Nguyễn Ánh')`"
    ],
    "correctIndex": 3,
    "explanation": "Câu a thiếu cột `hoten` (`NOT NULL`); câu b có `phai = '0'` vi phạm ràng buộc `CHECK (PHAI IN ('F', 'M'))`; câu c thiếu số lượng giá trị so với 3 cột của bảng. Câu d truyền đủ `MA_ND` và `hoten`, còn `phai` nhận `NULL` (hợp lệ)."
  },
  {
    "id": "d7_30",
    "deck": "de07",
    "label": "Câu 30",
    "topic": "Mô hình ER & Thiết kế",
    "question": "Cho CSDL gồm các lược đồ quan hệ sau:\n- `XE_OTO(BienSo, HãngSảnXuất, LoaiXe, SoCCCD)`: Mỗi xe có biển số, do hãng nào sản xuất, thuộc 1 loại xe và do ai là chủ.\n- `CHU_XE(SoCCCD, Họ tên, Địa Chỉ, số DT)`: Mỗi chủ xe có thông tin tương ứng.\n\nMỗi xe có thể qua nhiều đời chủ sở hữu và người ta cần lưu tất cả. Quan hệ `XE_OTO` được thiết kế như trên là đúng hay sai?",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 1,
    "explanation": "Vì mỗi xe có thể qua nhiều đời chủ sở hữu và cần lưu tất cả (mối quan hệ nhiều-nhiều giữa xe và chủ xe), việc đặt `SoCCCD` trực tiếp trong `XE_OTO` không thể lưu nhiều chủ sở hữu cho cùng một `BienSo` mà không gây trùng lặp/dư thừa dữ liệu. Cần tách thành quan hệ trung gian `SO_HUU`."
  },
  {
    "id": "d7_31",
    "deck": "de07",
    "label": "Câu 31",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho CSDL gồm lược đồ quan hệ sau:\n`XE_OTO(BienSo, HãngSảnXuất, LoaiXe, SoCCCD, Họ tên, Địa Chỉ, số DT)`\n\nLược đồ quan hệ trên nên tách ra thành các quan hệ nào?",
    "options": [
      "Tất cả sai",
      "`XE_OTO(BienSo, HãngSảnXuất, LoaiXe, SoCCCD)` và `CHU_XE(SoCCCD, Họ tên, Địa Chỉ, số DT)`",
      "`XE_OTO(BienSo, HãngSảnXuất, LoaiXe)` và `CHU_XE(SoCCCD, Họ tên, Địa Chỉ, số DT)`",
      "`XE_OTO(BienSo, HãngSảnXuất, LoaiXe)`, `CHU_XE(SoCCCD, Họ tên, Địa Chỉ, số DT)` và `SO_HUU(SoCCCD, BienSo)`"
    ],
    "correctIndex": 1,
    "explanation": "Với `BienSo` là khóa chính (`BienSo → HãngSảnXuất, LoaiXe, SoCCCD`) và phụ thuộc bắc cầu `SoCCCD → Họ tên, Địa Chỉ, số DT`, tách thành 2 quan hệ `XE_OTO(BienSo, HãngSảnXuất, LoaiXe, SoCCCD)` và `CHU_XE(SoCCCD, Họ tên, Địa Chỉ, số DT)` giúp đạt 3NF và bảo toàn thông tin (lưu ý: chỉ cần thêm bảng `SO_HUU` khi đề bài yêu cầu lưu lịch sử nhiều đời chủ sở hữu)."
  },
  {
    "id": "d7_32",
    "deck": "de07",
    "label": "Câu 32",
    "topic": "Đại số quan hệ",
    "question": "Cho CSDL quản lý sách như sau:\n- `THELOAI` (`MaTL`, TenTL): Gồm mã thể loại, tên thể loại.\n- `DOCGIA` (`MaDG`, TenDG, DiachiDG): Thông tin độc giả gồm mã, tên và địa chỉ.\n- `SACH` (`MaSach`, TenSach, NamXB, MaTL): Thông tin sách gồm mã, tên, năm xuất bản và thể loại.\n- `MUON` (`MaDG`, `MaSach`, `Ngaymuon`, Ngaytra): Cho biết độc giả nào mượn quyển sách nào, ngày mượn và ngày trả.\n\nBiểu thức đại số sau đây trả lời cho câu hỏi nào?",
    "code": "π_MaSach,TenSach,TenDG(SACH ⋈ MUON ⋈ σ_DiachiDG='Cantho'(DOCGIA))",
    "options": [
      "Tìm tất cả những quyển sách và tên độc giả có địa chỉ ở Cần Thơ mượn sách",
      "Tìm tất cả những quyển sách được mượn ở Cần Thơ",
      "Tìm tất cả những quyển sách và tên tác giả có mượn sách",
      "Tìm tất cả những độc giả ở Cần Thơ và những quyển sách được mượn"
    ],
    "correctIndex": 0,
    "explanation": "Biểu thức lọc các độc giả có `DiachiDG = 'Cantho'`, kết nối với `MUON` và `SACH` rồi chiếu lấy `MaSach, TenSach, TenDG` (thông tin quyển sách và tên độc giả ở Cần Thơ đã mượn sách)."
  },
  {
    "id": "d7_33",
    "deck": "de07",
    "label": "Câu 33",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho quan hệ `SINHVIEN` với dữ liệu như bảng bên dưới. Quan hệ đã cho thỏa dạng chuẩn nào?",
    "tables": [
      {
        "title": "SINHVIEN",
        "headers": [
          "Masv",
          "Họ tên",
          "Địa chỉ",
          "Số điện thoại"
        ],
        "rows": [
          [
            "1940636",
            "Trần Văn An",
            "Cần Thơ",
            "0943256565"
          ],
          [
            "1940639",
            "Huỳnh Anh Thi",
            "Cà Mau",
            "0901236565"
          ],
          [
            "1940639",
            "Huỳnh Anh Thi",
            "Cà Mau",
            "0987099878"
          ],
          [
            "1940678",
            "Nguyễn Ánh Minh",
            "Vĩnh Long",
            "0918632142"
          ]
        ]
      }
    ],
    "options": [
      "1NF",
      "2NF",
      "3NF",
      "BCNF"
    ],
    "correctIndex": 0,
    "explanation": "Mỗi ô chỉ chứa một giá trị nguyên tố nên đạt 1NF. Do một sinh viên (`1940639`) có nhiều số điện thoại nên khóa chính là `(Masv, Số điện thoại)`, khi đó `Masv → Họ tên, Địa chỉ` là phụ thuộc hàm bộ phận → vi phạm 2NF. Vậy quan hệ chỉ thỏa 1NF."
  },
  {
    "id": "d7_34",
    "deck": "de07",
    "label": "Câu 34",
    "topic": "Truy vấn SQL",
    "question": "Cho quan hệ `THUOC(ma_thuoc, ten_thuoc, nha_san_xuat, chi_dinh, loai)`.\nCâu lệnh SQL nào tìm nhà sản xuất có sản xuất từ 3 loại thuốc trở lên?",
    "options": [
      "SELECT nha_san_xuat\nFROM THUOC\nWHERE COUNT(loai)>=3",
      "SELECT nha_san_xuat\nFROM THUOC\nGROUP BY nha_san_xuat HAVING COUNT(*)>=3",
      "SELECT nha_san_xuat\nFROM THUOC\nGROUP BY nha_san_xuat HAVING COUNT(DISTINCT loai)>=3",
      "SELECT nha_san_xuat\nFROM THUOC\nGROUP BY loai HAVING COUNT(*)>=3"
    ],
    "correctIndex": 2,
    "isCodeOptions": true,
    "explanation": "Cần gom nhóm theo `nha_san_xuat` và dùng `HAVING COUNT(DISTINCT loai) >= 3` để đếm số loại thuốc khác nhau. Câu a sai cú pháp (`COUNT` trong `WHERE`), câu b đếm tổng số thuốc thay vì số loại thuốc, câu d gom nhóm sai cột."
  },
  {
    "id": "d7_35",
    "deck": "de07",
    "label": "Câu 35",
    "topic": "Đại số quan hệ",
    "question": "Cho dữ liệu của hai quan hệ `R = PHANCONG` và `S = DEAN` như sau. Kết quả `Q = PHANCONG ÷ DEAN` là?",
    "tables": [
      {
        "title": "R = PHANCONG",
        "headers": [
          "MANV",
          "MADA"
        ],
        "rows": [
          [
            "001",
            "TH001"
          ],
          [
            "001",
            "TH002"
          ],
          [
            "002",
            "TH001"
          ],
          [
            "002",
            "TH002"
          ],
          [
            "002",
            "DT001"
          ],
          [
            "003",
            "TH001"
          ]
        ]
      },
      {
        "title": "S = DEAN",
        "headers": [
          "MADA"
        ],
        "rows": [
          [
            "TH001"
          ],
          [
            "TH002"
          ],
          [
            "DT001"
          ]
        ]
      }
    ],
    "options": [
      "MANV: {001, 002}",
      "MANV: {002}",
      "MANV: {} (rỗng)",
      "MANV: {001, 002, 003}"
    ],
    "correctIndex": 1,
    "explanation": "Phép chia `PHANCONG ÷ DEAN` tìm các `MANV` tham gia đủ tất cả 3 đề án `TH001`, `TH002`, `DT001`. Chỉ có nhân viên `002` tham gia đủ cả 3 đề án này."
  },
  {
    "id": "d7_36",
    "deck": "de07",
    "label": "Câu 36",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho lược đồ quan hệ với tập phụ thuộc hàm `F` như sau:\n`F = { AB → C, B → D, CD → E, G → A }`\n\nPhụ thuộc hàm `AB → E` có thể được suy diễn từ `F` không?",
    "options": [
      "Có",
      "Không"
    ],
    "correctIndex": 0,
    "explanation": "Tính bao đóng `(AB)+`: bắt đầu `{A, B}` → dùng `AB → C` có `{A, B, C}` → dùng `B → D` có `{A, B, C, D}` → dùng `CD → E` có `{A, B, C, D, E}`. Vì `E ∈ (AB)+` nên `AB → E` suy diễn được từ `F`."
  },
  {
    "id": "d7_37",
    "deck": "de07",
    "label": "Câu 37",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho lược đồ CSDL quan hệ sau:\n- `NhaCungCap` (`id`, ten, diachi, tpho)\n- `SanPham` (`ma`, ten, color)\n- `CungCap` (`id`, `ma`, gia)\n\nBiết rằng mỗi quan hệ của lược đồ đã cho chỉ có một phụ thuộc hàm duy nhất là khóa chính của quan hệ xác định các thuộc tính còn lại của quan hệ đó. Hãy cho biết lược đồ đã cho ở dạng chuẩn nào?",
    "options": [
      "3NF nhưng không BCNF",
      "Dạng BCNF",
      "Không ở dạng 2NF",
      "2NF nhưng không 3NF"
    ],
    "correctIndex": 1,
    "explanation": "Mọi phụ thuộc hàm không tầm thường trong từng quan hệ đều có vế trái là khóa chính (siêu khóa), do đó toàn bộ lược đồ đạt dạng chuẩn BCNF."
  },
  {
    "id": "d7_38",
    "deck": "de07",
    "label": "Câu 38",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho quan hệ `THUOC(MT, tenthuoc, nhaSX, chidinh, solo, ngaySX, ngayHH)` lưu thông tin về các loại thuốc gồm mã số thuốc, tên thuốc, nhà sản xuất, chỉ định dùng thuốc, số lô sản xuất. Biết rằng cùng một loại thuốc nhưng sản xuất vào các ngày khác nhau sẽ có số lô khác nhau và tương ứng với mỗi lô sản xuất sẽ có duy nhất một ngày sản xuất và ngày hết hạn.\n\nPhụ thuộc hàm nào sau đây thỏa quan hệ đã cho?",
    "options": [
      "`nhaSX → chidinh`",
      "`MT → solo`",
      "`MT, solo → ngaySX`",
      "`tenthuoc → solo`"
    ],
    "correctIndex": 2,
    "explanation": "Cùng một loại thuốc (`MT`) có thể có nhiều số lô (`solo`) khác nhau nên `MT → solo` và `tenthuoc → solo` sai. Với mỗi loại thuốc và mỗi số lô sản xuất chỉ có duy nhất một ngày sản xuất nên `MT, solo → ngaySX` đúng."
  },
  {
    "id": "d7_39",
    "deck": "de07",
    "label": "Câu 39",
    "topic": "Đại số quan hệ",
    "question": "Cho cơ sở dữ liệu gồm các quan hệ:\n- `KHACH_HANG` (`MaKH`, TenKH, DiaChi, SoDT)\n- `MAT_HANG` (`MaHang`, TenHang, DonGia)\n- `HOA_DON` (`SoHD`, Ngaylap, ThueVAT, TongSoTien, MaKH)\n- `CHITIET_HD` (`SoHD`, `MaHang`, Soluong, Giaban)\n\nBiểu thức đại số quan hệ sau dùng để làm gì?",
    "code": "π_SoHD,MaHang(CHITIET_HD) ∩ π_MaHang(σ_TenHang=\"Mì cay\"(MAT_HANG))",
    "options": [
      "Tất cả đều sai",
      "Tìm các hóa đơn chỉ mua các mặt hàng Mì cay",
      "Tìm các hóa đơn có mua tất cả các mặt hàng Mì cay",
      "Tìm các hóa đơn không có mua các mặt hàng Mì cay"
    ],
    "correctIndex": 0,
    "explanation": "Phép giao `∩` yêu cầu hai quan hệ phải khả hợp (cùng bậc/số thuộc tính và cùng miền giá trị). Ở đây vế trái có 2 thuộc tính `(SoHD, MaHang)` còn vế phải chỉ có 1 thuộc tính `(MaHang)` nên biểu thức sai cú pháp (muốn tìm hóa đơn mua tất cả Mì cay phải dùng phép chia `÷`)."
  },
  {
    "id": "d7_40",
    "deck": "de07",
    "label": "Câu 40",
    "topic": "Toàn vẹn & Khóa ngoại",
    "question": "Cho các quan hệ `NHANVIEN` (`manv` là khóa chính), `NGOAINGU` (`mann` là khóa chính), và `TDONN` (`manv + mann` là khóa chính; `manv`, `mann` là khóa ngoại) với dữ liệu như bên dưới. Câu lệnh nào sau đây không lỗi?",
    "tables": [
      {
        "title": "NHANVIEN",
        "headers": [
          "manv",
          "htnv",
          "namsinh"
        ],
        "rows": [
          [
            "1",
            "NHAT",
            "1981"
          ],
          [
            "2",
            "NHI",
            "1982"
          ],
          [
            "3",
            "TAM",
            "1983"
          ],
          [
            "4",
            "TU",
            "1984"
          ]
        ]
      },
      {
        "title": "NGOAINGU",
        "headers": [
          "mann",
          "tennn"
        ],
        "rows": [
          [
            "1",
            "AV"
          ],
          [
            "2",
            "PV"
          ],
          [
            "3",
            "NV"
          ],
          [
            "4",
            "TV"
          ]
        ]
      },
      {
        "title": "TDONN",
        "headers": [
          "manv",
          "mann",
          "trinhdo",
          "nam"
        ],
        "rows": [
          [
            "1",
            "1",
            "A",
            "2015"
          ],
          [
            "1",
            "2",
            "B",
            "2016"
          ],
          [
            "2",
            "1",
            "A",
            "2015"
          ],
          [
            "2",
            "3",
            "B",
            "2016"
          ],
          [
            "3",
            "2",
            "A",
            "2015"
          ],
          [
            "3",
            "3",
            "B",
            "2016"
          ]
        ]
      }
    ],
    "options": [
      "`INSERT INTO tdonn VALUES (1, 3, 2015, 'C')`",
      "`INSERT INTO tdonn VALUES (3, 3, 2015, 'C')`",
      "`INSERT INTO tdonn VALUES (1, 1, 2015, 'C')`",
      "`INSERT INTO tdonn VALUES (1, 2, 2015, 'C')`"
    ],
    "correctIndex": 0,
    "explanation": "Các cặp khóa chính `(3, 3)`, `(1, 1)`, `(1, 2)` đều đã tồn tại trong bảng `TDONN` nên gây lỗi trùng khóa chính. Chỉ có cặp `(1, 3)` chưa tồn tại và có khóa ngoại `manv=1`, `mann=3` hợp lệ."
  },
  {
    "id": "d7_41",
    "deck": "de07",
    "label": "Câu 41",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho CSDL gồm lược đồ quan hệ sau:\n`XE_OTO(BienSo, HãngSảnXuất, LoaiXe, SoCCCD, Họ tên, Địa Chỉ, số DT)`: Mỗi xe có biển số, do hãng nào sản xuất, thuộc 1 loại xe và có thông tin tương ứng của người chủ xe.\n\nLược đồ quan hệ `XE_OTO` vi phạm dạng chuẩn nào?",
    "options": [
      "1NF",
      "3NF",
      "2NF",
      "BCNF"
    ],
    "correctIndex": 1,
    "explanation": "Khóa chính là `BienSo` (1 thuộc tính) nên đạt 1NF và 2NF. Tuy nhiên có phụ thuộc hàm bắc cầu `BienSo → SoCCCD → Họ tên, Địa Chỉ, số DT` nên vi phạm 3NF."
  },
  {
    "id": "d7_42",
    "deck": "de07",
    "label": "Câu 42",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho quan hệ `XE(số đăng ký, kiểu xe, màu xe, tài xế, hành khách 1, hành khách 2, hành khách 3)`.\nQuan hệ này thỏa dạng chuẩn 1 (1NF).",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 1,
    "explanation": "Quan hệ chứa nhóm thuộc tính lặp (`hành khách 1, hành khách 2, hành khách 3`) nên vi phạm dạng chuẩn 1 (1NF). Do đó phát biểu trên là Sai."
  },
  {
    "id": "d7_43",
    "deck": "de07",
    "label": "Câu 43",
    "topic": "Truy vấn SQL",
    "question": "Cho bảng `DIEMTHI` với dữ liệu như bên dưới. Câu lệnh SQL nào sau đây trả về kết quả: \"Hiển thị mã sinh viên và điểm trung bình của sinh viên có điểm trung bình lớn hơn 5\"?",
    "tables": [
      {
        "title": "DIEMTHI",
        "headers": [
          "Ma_Sv",
          "Ma_Mon",
          "Lan_Thi",
          "Diem"
        ],
        "rows": [
          [
            "SV01",
            "CT180",
            "1",
            "4"
          ],
          [
            "SV01",
            "CT185",
            "1",
            "5"
          ],
          [
            "SV02",
            "CT185",
            "1",
            "2"
          ],
          [
            "SV02",
            "CT185",
            "2",
            "7"
          ],
          [
            "SV03",
            "CT182",
            "1",
            "3"
          ],
          [
            "SV03",
            "CT182",
            "2",
            "9"
          ],
          [
            "SV04",
            "CT186",
            "1",
            "8"
          ]
        ]
      }
    ],
    "options": [
      "SELECT avg(Diem) AS 'diemTB'\nFROM DIEMTHI\nGROUP BY Ma_Sv\nHAVING avg(Diem)>5",
      "SELECT Ma_Sv, avg(Diem) AS 'diemTB'\nFROM DIEMTHI\nGROUP BY Ma_Sv\nHAVING avg(Diem)>5",
      "SELECT avg(Diem) AS 'diemTB'\nFROM DIEMTHI\nWHERE avg(Diem)>5",
      "SELECT Ma_Sv, avg(Diem) AS 'diemTB'\nFROM DIEMTHI\nWHERE avg(Diem)>5\nGROUP BY Ma_Sv"
    ],
    "correctIndex": 1,
    "isCodeOptions": true,
    "explanation": "Cần chọn cả `Ma_Sv` và `avg(Diem)` (loại a, c), gom nhóm theo `Ma_Sv` và lọc điều kiện hàm gộp bằng `HAVING avg(Diem) > 5` (không được đặt hàm gộp trong `WHERE`, loại d)."
  },
  {
    "id": "d7_44",
    "deck": "de07",
    "label": "Câu 44",
    "topic": "Đại số quan hệ",
    "question": "Cho dữ liệu của hai quan hệ `R = PHANCONG` và `S = DEAN` như bảng bên dưới. Kết quả `Q = PHANCONG ÷ DEAN` là?",
    "tables": [
      {
        "title": "R = PHANCONG",
        "headers": [
          "MANV",
          "MADA"
        ],
        "rows": [
          [
            "001",
            "TH001"
          ],
          [
            "001",
            "TH002"
          ],
          [
            "002",
            "TH001"
          ],
          [
            "002",
            "TH001"
          ],
          [
            "002",
            "DT001"
          ],
          [
            "003",
            "TH001"
          ]
        ]
      },
      {
        "title": "S = DEAN",
        "headers": [
          "MADA"
        ],
        "rows": [
          [
            "TH001"
          ],
          [
            "TH002"
          ],
          [
            "DT001"
          ]
        ]
      }
    ],
    "options": [
      "MANV: {001, 002}",
      "MANV: {} (rỗng)",
      "MANV: {002}",
      "MANV: {001, 002, 003}"
    ],
    "correctIndex": 1,
    "explanation": "Trong bảng `PHANCONG` này: `001` thiếu `DT001`, `002` chỉ có `TH001` và `DT001` (thiếu `TH002`), `003` chỉ có `TH001`. Không có nhân viên nào tham gia đủ cả 3 đề án trong `DEAN` nên kết quả phép chia là rỗng."
  },
  {
    "id": "d7_45",
    "deck": "de07",
    "label": "Câu 45",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho tập phụ thuộc hàm sau:\n`F = { A → BC, C → X, BX → Z }`\n\nPhụ thuộc hàm nào sau đây là SAI?",
    "options": [
      "`BZ → C`",
      "`AC → BX`",
      "`A → Z`",
      "`AB → CZ`"
    ],
    "correctIndex": 0,
    "explanation": "Tính bao đóng: `(BZ)+ = {B, Z}` không chứa `C` nên `BZ → C` là SAI. Ngược lại `(A)+ = {A, B, C, X, Z}` nên `A → Z`, `AC → BX`, `AB → CZ` đều đúng."
  },
  {
    "id": "d7_46",
    "deck": "de07",
    "label": "Câu 46",
    "topic": "Đại số quan hệ",
    "question": "Cho hai quan hệ `R(A, B)` và `S(B, C, D)` với các thể hiện như sau. Bộ nào sau đây là một bộ trong quan hệ kết quả của `R` nối kết theta với `S` với điều kiện `R.A > S.C` biết rằng quan hệ kết quả có lược đồ `(A, R.B, S.B, C, D)`?",
    "tables": [
      {
        "title": "R(A, B)",
        "headers": [
          "A",
          "B"
        ],
        "rows": [
          [
            "1",
            "2"
          ],
          [
            "3",
            "4"
          ],
          [
            "5",
            "6"
          ]
        ]
      },
      {
        "title": "S(B, C, D)",
        "headers": [
          "B",
          "C",
          "D"
        ],
        "rows": [
          [
            "2",
            "4",
            "6"
          ],
          [
            "4",
            "6",
            "8"
          ],
          [
            "4",
            "7",
            "9"
          ]
        ]
      }
    ],
    "options": [
      "(3, 4, 2, 4, 6)",
      "(5, 6, 2, 4, 6)",
      "(1, 2, 2, 4, 6)",
      "(3, 4, 5, 7, 9)"
    ],
    "correctIndex": 1,
    "explanation": "Với điều kiện nối kết theta `R.A > S.C`, chỉ có bộ `(5, 6)` thuộc `R` (có `R.A = 5`) thỏa lớn hơn `S.C = 4` của bộ `(2, 4, 6)` thuộc `S`. Kết quả ghép lại là `(5, 6, 2, 4, 6)`."
  },
  {
    "id": "d7_47",
    "deck": "de07",
    "label": "Câu 47",
    "topic": "Đại số quan hệ",
    "question": "Cho cơ sở dữ liệu gồm các quan hệ:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`: Mỗi khách hàng có mã, tên, địa chỉ và số điện thoại.\n- `MAT_HANG(MaHang, TenHang, DonGia)`: Mỗi mặt hàng có mã hàng, tên hàng, đơn giá hiện tại.\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`: Mỗi hóa đơn có số hóa đơn, ngày lập, tỷ lệ % thuế VAT, tổng số tiền, và thuộc về một mã khách hàng.\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`: Gồm số hóa đơn, mã hàng, số lượng và giá lúc bán.\nBiểu thức đại số quan hệ sau dùng để làm gì?",
    "code": "π_{SoHD, Ngaylap}(σ_{TongSoTien > 20.000.000}(HOA_DON) ⋈ σ_{SoDT = '0918999888'}(KHACH_HANG))",
    "options": [
      "Tìm số hóa đơn, ngày lập của khách hàng có số điện thoại '0918999888' hoặc các hóa đơn có tổng số tiền trên 20 triệu",
      "Tìm số hóa đơn, ngày lập của khách hàng có số điện thoại '0918999888' đã có mua hàng với tổng số tiền trên 20 triệu",
      "Tìm số hóa đơn trên 20 triệu của khách hàng có số điện thoại '0918999888'",
      "Tìm số hóa đơn, ngày lập của khách hàng có số điện thoại '0918999888' và các hóa đơn có tổng số tiền trên 20 triệu"
    ],
    "correctIndex": 1,
    "explanation": "Biểu thức chọn các hóa đơn có `TongSoTien > 20.000.000`, chọn khách hàng có `SoDT = '0918999888'`, nối kết tự nhiên (`⋈`) theo `MaKH` rồi chiếu lên hai thuộc tính `SoHD, Ngaylap`."
  },
  {
    "id": "d7_48",
    "deck": "de07",
    "label": "Câu 48",
    "topic": "Toàn vẹn & Khóa ngoại",
    "question": "Với `r`, `s` lần lượt là một quan hệ của `DATHANG`, `KHACH`:\n- `DATHANG(SOHD, MAHANG, SLDAT, NGAYDH, MAKH)` (khóa chính: `SOHD`)\n- `KHACH(MAKH, TENKH, DCKH, DT)` (khóa chính: `MAKH`)\n`R` là ràng buộc toàn vẹn thỏa điều kiện: `r[MAKH] ⊆ s[MAKH]`. Vậy `R` là ràng buộc nào trong các ràng buộc sau?",
    "options": [
      "R là ràng buộc khóa chính",
      "Tất cả đều sai",
      "R là ràng buộc miền giá trị",
      "R là ràng buộc khóa ngoại"
    ],
    "correctIndex": 3,
    "explanation": "Điều kiện `r[MAKH] ⊆ s[MAKH]` đảm bảo mọi giá trị `MAKH` trong `DATHANG` đều phải tồn tại trong khóa chính `MAKH` của `KHACH` — đây chính là ràng buộc khóa ngoại (toàn vẹn tham chiếu)."
  },
  {
    "id": "d7_49",
    "deck": "de07",
    "label": "Câu 49",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = { A → B, AB → C, D → BE, A → C }`. Phụ thuộc hàm nào là dư thừa trong `F`?",
    "options": [
      "A → B",
      "AB → C",
      "A → C",
      "D → BE"
    ],
    "correctIndex": 1,
    "explanation": "Vì `F` đã có `A → C`, theo luật tăng trưởng ta suy ra ngay `AB → C` (thuộc tính `B` ở vế trái dư thừa so với `A → C`). Khi loại bỏ `AB → C`, tập còn lại `{ A → B, D → BE, A → C }` tương đương với `F` và không còn phụ thuộc hàm dư thừa."
  },
  {
    "id": "d7_50",
    "deck": "de07",
    "label": "Câu 50",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho tập phụ thuộc hàm `F = { B → C, AE → B, A → D, D → EF }`. Tìm thuộc tính dư thừa trong tập phụ thuộc hàm `F`?",
    "options": [
      "F dư thừa trong phụ thuộc hàm D → EF",
      "A dư thừa trong phụ thuộc hàm AE → B",
      "E dư thừa trong phụ thuộc hàm AE → B",
      "E dư thừa trong phụ thuộc hàm D → EF"
    ],
    "correctIndex": 2,
    "explanation": "Xét bao đóng `(A)+` theo `F`: từ `A → D` và `D → EF` ta suy ra `A → E`, kết hợp `AE → B` ta có `B ∈ (A)+`. Do đó thuộc tính `E` ở vế trái của `AE → B` là dư thừa (có thể rút gọn thành `A → B`)."
  },
  {
    "id": "d7_51",
    "deck": "de07",
    "label": "Câu 51",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = { C → AB, D → E, B → G }`. Khóa của `s` là:",
    "options": [
      "CDH",
      "CDE",
      "CDB",
      "CBG"
    ],
    "correctIndex": 0,
    "explanation": "Tập thuộc tính không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào là `{C, D, H}`, nên mọi khóa phải chứa `CDH`. Tính `(CDH)+ = {C, D, H, A, B, E, G} = Ω`, suy ra `CDH` là khóa duy nhất của `s`."
  },
  {
    "id": "d7_52",
    "deck": "de07",
    "label": "Câu 52",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho lược đồ cơ sở dữ liệu về các thiên tai:\n`THIEN_TAI(Mã_Thiên_Tai, Tên, ngayBD, ngayKT, Mã_Loại, Tên_Loại, Mã_Tỉnh, Tên_Tỉnh, Số_Tiền_Thiệt_Hại)`\nBiết rằng mỗi thiên tai (ví dụ cơn bão số 5) có mã thiên tai, tên, ngày bắt đầu xảy ra, ngày kết thúc và thuộc một loại thiên tai duy nhất (như bão, lụt, cháy rừng,...). Mỗi loại thiên tai có mã loại và tên loại. Mỗi thiên tai có thể ảnh hưởng đến nhiều tỉnh thành, tương ứng mỗi tỉnh thành thì mỗi thiên tai gây ra một số tiền thiệt hại. Mỗi tỉnh có mã tỉnh và tên tỉnh.\nTập phụ thuộc hàm nào sau đây đúng?",
    "options": [
      "Mã_Thiên_Tai → Tên, ngayBD, ngayKT; Mã_Thiên_Tai → Mã_Loại; Mã_Tỉnh → Tên_Tỉnh, Số_Tiền_Thiệt_Hại; Mã_Loại → Tên_Loại",
      "Mã_Thiên_Tai → Tên, ngayBD, ngayKT, Mã_Loại, Mã_Tỉnh; Mã_Tỉnh → Tên_Tỉnh; Mã_Loại → Tên_Loại; Mã_Thiên_Tai, Mã_Tỉnh → Số_Tiền_Thiệt_Hại",
      "Mã_Thiên_Tai → Tên, ngayBD, ngayKT, Mã_Loại; Mã_Tỉnh → Tên_Tỉnh; Mã_Loại → Tên_Loại; Mã_Thiên_Tai, Mã_Tỉnh → Số_Tiền_Thiệt_Hại",
      "Mã_Thiên_Tai → Tên, ngayBD, ngayKT, Mã_Loại, Mã_Tỉnh, Số_Tiền_Thiệt_Hại; Mã_Tỉnh → Tên_Tỉnh; Mã_Loại → Tên_Loại"
    ],
    "correctIndex": 2,
    "explanation": "Mỗi thiên tai xác định tên, ngày bắt đầu, ngày kết thúc và 1 loại duy nhất (`Mã_Thiên_Tai → Tên, ngayBD, ngayKT, Mã_Loại`), nhưng ảnh hưởng nhiều tỉnh nên không xác định `Mã_Tỉnh`. `Mã_Tỉnh → Tên_Tỉnh`, `Mã_Loại → Tên_Loại`, và thiệt hại phụ thuộc vào cặp `(Mã_Thiên_Tai, Mã_Tỉnh) → Số_Tiền_Thiệt_Hại`."
  },
  {
    "id": "d7_53",
    "deck": "de07",
    "label": "Câu 53",
    "topic": "Truy vấn SQL",
    "question": "Cho quan hệ `PHIEUTHU(SOPT, MAHV, MALOP, NGAYLAPPHIEU, THANHTIEN)`. Câu lệnh SQL nào sau đây thực hiện \"Giảm giá trị cột thành tiền của tất cả các phiếu thu xuống 10%\"?",
    "options": [
      "update phieuthu set thanhtien = thanhtien*0.1",
      "update phieuthu set thanhtien = thanhtien*0.9",
      "update phieuthu set thanhtien = thanhtien*0.9 where sopt = '001'",
      "update phieuthu set thanhtien = 0.9"
    ],
    "correctIndex": 1,
    "explanation": "Giảm 10% nghĩa là giá trị mới bằng 90% giá trị cũ (`thanhtien * 0.9`) và áp dụng cho tất cả các phiếu thu nên không có mệnh đề `WHERE`."
  },
  {
    "id": "d7_54",
    "deck": "de07",
    "label": "Câu 54",
    "topic": "Đại số quan hệ",
    "question": "Cho cơ sở dữ liệu gồm các quan hệ:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nBiểu thức đại số quan hệ nào cho biết mã các mặt hàng chưa được bán lần nào trong năm 2022?",
    "options": [
      "π_{MaHang}(MAT_HANG) ∖ π_{MaHang}(CHITIET_HD ⋈ σ_{Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\"}(HOA_DON))",
      "π_{MaHang}(MAT_HANG ⋈ σ_{Soluong=0}(CHITIET_HD) ⋈ σ_{Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\"}(HOA_DON))",
      "π_{MaHang}(CHITIET_HD ⋈ σ_{Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\"}(HOA_DON)) ∖ π_{MaHang}(MAT_HANG)",
      "π_{MaHang, TenHang}(MAT_HANG) ∖ π_{MaHang}(CHITIET_HD ⋈ σ_{Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\"}(HOA_DON))"
    ],
    "correctIndex": 0,
    "explanation": "Lấy tập tất cả `MaHang` trong `MAT_HANG` hiệu (`∖`) đi tập `MaHang` đã xuất hiện trong các hóa đơn năm 2022. Đáp án D sai vì hai vế không khả hợp (2 cột trừ 1 cột), đáp án C bị ngược thứ tự phép hiệu."
  },
  {
    "id": "d7_55",
    "deck": "de07",
    "label": "Câu 55",
    "topic": "Đại số quan hệ",
    "question": "Cho quan hệ `THUOC(ma_thuoc, ten_thuoc, nha_san_xuat, chi_dinh, loai)`. Biểu thức đại số quan hệ nào tìm nhà sản xuất chỉ sản xuất các thuốc loại kê đơn?",
    "options": [
      "π_{nha_san_xuat}(σ_{loai != 'kê đơn'}(THUOC)) ∖ π_{nha_san_xuat}(σ_{loai = 'kê đơn'}(THUOC))",
      "π_{nha_san_xuat}(σ_{loai = 'kê đơn'}(THUOC))",
      "π_{nha_san_xuat}(σ_{loai = 'kê đơn' ∨ loai != 'kê đơn'}(THUOC))",
      "π_{nha_san_xuat}(σ_{loai = 'kê đơn'}(THUOC)) ∖ π_{nha_san_xuat}(σ_{loai != 'kê đơn'}(THUOC))"
    ],
    "correctIndex": 3,
    "explanation": "Để tìm nhà sản xuất CHỈ sản xuất thuốc loại kê đơn, ta lấy tập nhà sản xuất có sản xuất thuốc `'kê đơn'` hiệu đi tập nhà sản xuất có sản xuất loại khác `'kê đơn'`."
  },
  {
    "id": "d7_56",
    "deck": "de07",
    "label": "Câu 56",
    "topic": "Toàn vẹn & Khóa ngoại",
    "question": "Cho các quan hệ `NHANVIEN` (khóa chính: `manv`), `NGOAINGU` (khóa chính: `mann`) và `TDONN` (khóa chính: `manv + mann`; khóa ngoại: `manv`, `mann`) với dữ liệu như sau. Câu nào sau đây đúng?",
    "tables": [
      {
        "title": "NHANVIEN",
        "headers": [
          "manv",
          "htnv",
          "namsinh"
        ],
        "rows": [
          [
            "1",
            "NHAT",
            "1981"
          ],
          [
            "2",
            "NHI",
            "1982"
          ],
          [
            "3",
            "TAM",
            "1983"
          ],
          [
            "4",
            "TU",
            "1984"
          ]
        ]
      },
      {
        "title": "NGOAINGU",
        "headers": [
          "mann",
          "tennn"
        ],
        "rows": [
          [
            "1",
            "AV"
          ],
          [
            "2",
            "PV"
          ],
          [
            "3",
            "NV"
          ],
          [
            "4",
            "TV"
          ]
        ]
      },
      {
        "title": "TDONN",
        "headers": [
          "manv",
          "mann",
          "trinhdo",
          "nam"
        ],
        "rows": [
          [
            "1",
            "1",
            "A",
            "2015"
          ],
          [
            "1",
            "2",
            "B",
            "2016"
          ],
          [
            "2",
            "1",
            "A",
            "2015"
          ],
          [
            "2",
            "3",
            "B",
            "2016"
          ],
          [
            "3",
            "2",
            "A",
            "2015"
          ],
          [
            "3",
            "3",
            "B",
            "2016"
          ]
        ]
      }
    ],
    "options": [
      "Trong bảng TDONN có thể thay thế ngoại ngữ 3 bằng ngoại ngữ 2",
      "Trong bảng TDONN có thể thay thế ngoại ngữ 3 bằng ngoại ngữ 4",
      "Trong bảng TDONN có thể thay thế ngoại ngữ 3 bằng ngoại ngữ 1",
      "Trong bảng TDONN có thể thay thế ngoại ngữ 2 bằng ngoại ngữ 1"
    ],
    "correctIndex": 1,
    "explanation": "Thay `mann = 3` thành `4` biến `(2, 3) → (2, 4)` và `(3, 3) → (3, 4)`: không trùng khóa chính `(manv, mann)` và `4` tồn tại trong `NGOAINGU`. Các phương án khác đều gây trùng khóa chính: 3→2 trùng `(3, 2)`, 3→1 trùng `(2, 1)`, 2→1 trùng `(1, 1)`."
  },
  {
    "id": "d7_57",
    "deck": "de07",
    "label": "Câu 57",
    "topic": "Toàn vẹn & Khóa ngoại",
    "question": "Cho các quan hệ `NHANVIEN` (khóa chính: `manv`), `NGOAINGU` (khóa chính: `mann`) và `TDONN` (khóa chính: `manv + mann`; khóa ngoại: `manv`, `mann`) với dữ liệu như sau. Câu nào sau đây đúng?",
    "tables": [
      {
        "title": "NHANVIEN",
        "headers": [
          "manv",
          "htnv",
          "namsinh"
        ],
        "rows": [
          [
            "1",
            "NHAT",
            "1981"
          ],
          [
            "2",
            "NHI",
            "1982"
          ],
          [
            "3",
            "TAM",
            "1983"
          ],
          [
            "4",
            "TU",
            "1984"
          ]
        ]
      },
      {
        "title": "NGOAINGU",
        "headers": [
          "mann",
          "tennn"
        ],
        "rows": [
          [
            "1",
            "AV"
          ],
          [
            "2",
            "PV"
          ],
          [
            "3",
            "NV"
          ],
          [
            "4",
            "TV"
          ]
        ]
      },
      {
        "title": "TDONN",
        "headers": [
          "manv",
          "mann",
          "trinhdo",
          "nam"
        ],
        "rows": [
          [
            "1",
            "1",
            "A",
            "2015"
          ],
          [
            "1",
            "2",
            "B",
            "2016"
          ],
          [
            "2",
            "1",
            "A",
            "2015"
          ],
          [
            "2",
            "3",
            "B",
            "2016"
          ],
          [
            "3",
            "2",
            "A",
            "2015"
          ],
          [
            "3",
            "3",
            "B",
            "2016"
          ]
        ]
      }
    ],
    "options": [
      "Có thể xóa nhân viên tên NHI trong quan hệ NHANVIEN",
      "Có thể xóa nhân viên tên TAM trong quan hệ NHANVIEN",
      "Có thể xóa nhân viên tên TU trong quan hệ NHANVIEN",
      "Có thể xóa nhân viên tên NHAT trong quan hệ NHANVIEN"
    ],
    "correctIndex": 2,
    "explanation": "Nhân viên tên `TU` có `manv = 4` chưa được tham chiếu trong bảng `TDONN`, nên có thể xóa mà không vi phạm ràng buộc khóa ngoại. Các nhân viên `NHAT` (1), `NHI` (2), `TAM` (3) đều đang được tham chiếu trong `TDONN`."
  },
  {
    "id": "d7_58",
    "deck": "de07",
    "label": "Câu 58",
    "topic": "Truy vấn SQL",
    "question": "Cho CSDL gồm các bảng `KHACH_HANG`, `MAT_HANG`, `HOA_DON` và `CHITIET_HOADON(SoHD, MaHang, Soluong, Giaban)`. Bảng `CHITIET_HOADON` có khóa chính là `SoHD` và `MaHang`. Lệnh tạo bảng sau đây là đúng hay sai?",
    "code": "Create table CHITIET_HOADON(\n  SoHD char(5) Not null Primary key,\n  MaHang char(5) Not null Primary key,\n  Soluong int,\n  Giaban number(10,2)\n);",
    "options": [
      "Sai",
      "Đúng"
    ],
    "correctIndex": 0,
    "explanation": "Mỗi bảng trong SQL chỉ có duy nhất một ràng buộc `PRIMARY KEY`. Để tạo khóa chính phức hợp gồm 2 cột, phải khai báo ở mức bảng: `PRIMARY KEY (SoHD, MaHang)`, không được đặt `Primary key` ở từng cột riêng lẻ."
  },
  {
    "id": "d7_59",
    "deck": "de07",
    "label": "Câu 59",
    "topic": "Chuẩn hóa CSDL",
    "question": "Lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = { A → BC, D → E, H → G }` có thỏa dạng chuẩn BCNF không?",
    "options": [
      "Không",
      "Có"
    ],
    "correctIndex": 0,
    "explanation": "Khóa duy nhất của `s` là `ADH` (vì `A, D, H` không xuất hiện ở vế phải và `(ADH)+ = Ω`). Các phụ thuộc hàm `A → BC`, `D → E`, `H → G` đều có vế trái không phải là siêu khóa nên `s` không thỏa BCNF (thậm chí không thỏa 2NF)."
  },
  {
    "id": "d7_60",
    "deck": "de07",
    "label": "Câu 60",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho quan hệ `THUOC(ma_thuoc, ten_thuoc, nha_san_xuat, chi_dinh, loai, solo, ngaysx, hansudung)`. Biết rằng mỗi thuốc có một mã, tên, do một nhà sản xuất sản xuất, chỉ định dùng thuốc, loại thuốc. Mỗi thuốc sẽ được sản xuất theo các lô khác nhau. Mỗi lô thuốc có số lô, ngày sản xuất và ngày hết hạn. Quan hệ này thỏa dạng chuẩn cao nhất nào?",
    "options": [
      "Dạng BCNF",
      "Dạng 1NF",
      "Dạng 2NF",
      "Dạng 3NF"
    ],
    "correctIndex": 1,
    "explanation": "Khóa chính của quan hệ là `(ma_thuoc, solo)`. Các thuộc tính không khóa `ten_thuoc, nha_san_xuat, chi_dinh, loai` chỉ phụ thuộc vào một phần của khóa (`ma_thuoc`), vi phạm dạng chuẩn 2NF. Do đó quan hệ thỏa dạng chuẩn cao nhất là `1NF`."
  },
  {
    "id": "d7_61",
    "deck": "de07",
    "label": "Câu 61",
    "topic": "Đại số quan hệ",
    "question": "Cho CSDL quản lý sách:\n- `THELOAI(MaTL, TenTL)`: Mã thể loại, tên thể loại.\n- `DOCGIA(MaDG, TenTG, DiachiDG)`: Thông tin độc giả.\n- `SACH(MaSach, TenSach, NamXB, MaTL)`: Thông tin sách, mỗi sách thuộc một thể loại nhất định.\n- `MUON(MaDG, MaSach, Ngaymuon, Ngaytra)`: Cho biết độc giả nào mượn quyển sách nào, ngày mượn và ngày trả.\nTìm số lượng quyển sách được mượn bởi từng độc giả được viết bởi biểu thức đại số quan hệ nào sau đây?",
    "options": [
      "_{MaSach}𝒢_{COUNT(MaDG)}(MUON)",
      "_{MaDG}𝒢_{SUM(MaSach)}(MUON)",
      "_{MaDG}𝒢_{COUNT(MaSach)}(MUON)",
      "_{MaDG}𝒢_{COUNT(MaSach, Ngaymuon)}(MUON)"
    ],
    "correctIndex": 2,
    "explanation": "Để tính số lượng sách được mượn bởi từng độc giả, ta gom nhóm theo `MaDG` và dùng hàm kết tập `COUNT(MaSach)` trên quan hệ `MUON`: `_{MaDG}𝒢_{COUNT(MaSach)}(MUON)`."
  },
  {
    "id": "d7_62",
    "deck": "de07",
    "label": "Câu 62",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEG` và `f = { C → AB, D → E, B → G }`. Quan hệ `s` thỏa dạng chuẩn cao nhất là:",
    "options": [
      "1NF",
      "BCNF",
      "3NF",
      "2NF"
    ],
    "correctIndex": 0,
    "explanation": "Khóa duy nhất của `s` là `CD` (do `C, D` không nằm ở vế phải và `(CD)+ = ABCDEG`). Các thuộc tính không khóa `A, B, E` phụ thuộc bộ phận vào một phần của khóa (`C → AB`, `D → E`), vi phạm 2NF. Vậy chuẩn cao nhất là `1NF`."
  },
  {
    "id": "d7_63",
    "deck": "de07",
    "label": "Câu 63",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho quan hệ `THUOC(MT, tenthuoc, nhaSX, chidinh, solo, ngaySX, ngayHH)` lưu thông tin về các loại thuốc bao gồm mã số thuốc, tên thuốc, nhà sản xuất, chỉ định dùng thuốc, số lô sản xuất. Biết rằng một loại thuốc nhưng sản xuất vào các ngày khác nhau sẽ có số lô khác nhau và tương ứng với mỗi lô sản xuất sẽ có duy nhất một ngày sản xuất và ngày hết hạn. Phụ thuộc hàm nào sau đây thỏa quan hệ đã cho?",
    "options": [
      "nhaSX → chidinh",
      "MT → solo",
      "MT, solo → ngaySX",
      "tenthuoc → solo"
    ],
    "correctIndex": 2,
    "explanation": "Một loại thuốc có nhiều lô nên `MT` hay `tenthuoc` không xác định `solo`; một nhà sản xuất làm nhiều thuốc với nhiều chỉ định khác nhau nên `nhaSX ↛ chidinh`. Mỗi lô sản xuất của một loại thuốc có duy nhất ngày sản xuất, nên `MT, solo → ngaySX` đúng."
  },
  {
    "id": "d7_64",
    "deck": "de07",
    "label": "Câu 64",
    "topic": "Đại số quan hệ",
    "question": "Cho dữ liệu quan hệ `TAIXE` và `CHUYENDI` trong một lược đồ quan hệ như sau. Biểu thức đại số quan hệ nào trả về bảng kết quả như dữ liệu bên dưới?",
    "tables": [
      {
        "title": "TAIXE",
        "headers": [
          "MaTX",
          "HoTen"
        ],
        "rows": [
          [
            "TX01",
            "Huỳnh Văn Tài"
          ],
          [
            "TX02",
            "Nguyễn Sang"
          ],
          [
            "TX03",
            "Lê Văn Tần"
          ],
          [
            "TX04",
            "Nguyễn Anh Tuấn"
          ]
        ]
      },
      {
        "title": "CHUYENDI",
        "headers": [
          "SoCD",
          "MaTX",
          "MaXe"
        ],
        "rows": [
          [
            "CD01",
            "TX01",
            "8859"
          ],
          [
            "CD02",
            "TX02",
            "7710"
          ],
          [
            "CD03",
            "TX01",
            "8859"
          ],
          [
            "CD04",
            "TX03",
            "4355"
          ]
        ]
      },
      {
        "title": "Bảng kết quả",
        "headers": [
          "MaTX",
          "HoTen",
          "SoCD",
          "MaTX",
          "MaXe"
        ],
        "rows": [
          [
            "TX01",
            "Huỳnh Văn Tài",
            "CD01",
            "TX01",
            "8859"
          ],
          [
            "TX01",
            "Huỳnh Văn Tài",
            "CD03",
            "TX01",
            "8859"
          ],
          [
            "TX02",
            "Nguyễn Sang",
            "CD02",
            "TX02",
            "7710"
          ],
          [
            "TX03",
            "Lê Văn Tần",
            "CD04",
            "TX03",
            "4355"
          ],
          [
            "TX04",
            "Nguyễn Anh Tuấn",
            "Null",
            "Null",
            "Null"
          ]
        ]
      }
    ],
    "options": [
      "TAIXE ⟕ CHUYENDI",
      "TAIXE ∖ CHUYENDI",
      "TAIXE / CHUYENDI",
      "TAIXE ⋈ CHUYENDI"
    ],
    "correctIndex": 0,
    "explanation": "Bảng kết quả giữ lại bộ `(TX04, Nguyễn Anh Tuấn)` từ bảng bên trái `TAIXE` dù không có chuyến đi khớp ở bảng bên phải `CHUYENDI` (điền giá trị `Null`). Đây chính là phép nối kết ngoài trái (`TAIXE ⟕ CHUYENDI`)."
  },
  {
    "id": "d7_65",
    "deck": "de07",
    "label": "Câu 65",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho lược đồ quan hệ `QL_NHÀ_TRỌ(MãNT, Địa chỉ, Số điện thoại chủ nhà, SốCMND Khách, Họ tên khách, Số điện thoại khách, Ngày đến, Ngày đi)`. Khách có thể tạm trú ở nhiều nhà trọ ở các thời điểm khác nhau. Không loại trừ khả năng khách quay lại nhà trọ từng ở trước đây. Quan hệ trên có khóa chính là gì?",
    "options": [
      "Số điện thoại chủ nhà, SốCMND Khách, Số điện thoại khách",
      "MãNT, SốCMND Khách, Ngày đến, Ngày đi",
      "MãNT, SốCMND Khách, Ngày đến",
      "Số điện thoại chủ nhà, Số điện thoại khách"
    ],
    "correctIndex": 2,
    "explanation": "Mỗi lượt lưu trú của một khách tại một nhà trọ được xác định duy nhất bởi `(MãNT, SốCMND Khách, Ngày đến)` — từ đó xác định duy nhất `Ngày đi` (hơn nữa `Ngày đi` có thể mang giá trị `NULL` khi khách chưa rời đi nên không thể thuộc khóa chính)."
  },
  {
    "id": "d7_66",
    "deck": "de07",
    "label": "Câu 66",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho lược đồ quan hệ `s = (Ω, f)` với tập hợp các thuộc tính `Ω = ABCDEG` và tập hợp phụ thuộc hàm `f = { AB → C, D → EG, C → A, BE → C, BC → D, CG → BD, ACD → B, CE → AG }`. Cái nào sau đây không là siêu khóa của `s`?",
    "options": [
      "ABC",
      "AGC",
      "ACE",
      "ACD"
    ],
    "correctIndex": 3,
    "explanation": "Lưu ý: Xét đúng theo tập `f` đã cho, ta có `(ABC)+ = Ω` (qua `BC→D→EG`), `(AGC)+ = Ω` (qua `CG→BD, D→EG`), `(ACE)+ = Ω` (qua `CE→AG, CG→BD`), và `(ACD)+ = Ω` (qua `ACD→B, D→EG`) — thực chất cả 4 phương án đều là siêu khóa (câu hỏi gốc có sai sót khi chọn `ACD` làm đáp án nhiễu)."
  },
  {
    "id": "d7_67",
    "deck": "de07",
    "label": "Câu 67",
    "topic": "Chuẩn hóa CSDL",
    "question": "Lược đồ quan hệ `s = (Ω, f)` sau đây thỏa dạng chuẩn nào?\n`Ω = ABCDGH`, `f = { AB → C, AB → D, AB → GH, D → H }`.",
    "options": [
      "3NF và BCNF",
      "3NF",
      "Tất cả đều sai",
      "BCNF"
    ],
    "correctIndex": 2,
    "explanation": "Khóa duy nhất của `s` là `AB`. Vì có phụ thuộc bắc cầu `AB → D → H` giữa các thuộc tính không khóa (`D` không là siêu khóa, `H` không là thuộc tính khóa), nên `s` vi phạm `3NF` (và `BCNF`), chỉ đạt tối đa `2NF`. Do đó chọn \"Tất cả đều sai\"."
  },
  {
    "id": "d7_68",
    "deck": "de07",
    "label": "Câu 68",
    "topic": "Phụ thuộc hàm & Khóa",
    "question": "Cho quan hệ `R(A, B, C, D, E)` với các phụ thuộc hàm `D → C, CE → A, D → A, AE → D`. Tập thuộc tính nào sau đây là khóa?",
    "options": [
      "BCE",
      "CDE",
      "A",
      "AD"
    ],
    "correctIndex": 0,
    "explanation": "Hai thuộc tính `B` và `E` không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào nên mọi khóa bắt buộc phải chứa `BE`. Kiểm tra `(BCE)+`: từ `CE → A` có `A`, từ `AE → D` có `D`, vậy `(BCE)+ = ABCDE = Ω`, và không thể bỏ thuộc tính nào trong `BCE`. Vậy `BCE` là khóa."
  },
  {
    "id": "d7_69",
    "deck": "de07",
    "label": "Câu 69",
    "topic": "Chuẩn hóa CSDL",
    "question": "Cho quan hệ `QUEQUAN` ghi thông tin quê quán sinh viên như sau. Quan hệ `QUEQUAN` có khóa `K = {MaSV}`. Vậy quan hệ này không thỏa dạng chuẩn nào sau đây (ở mức thấp nhất)?",
    "tables": [
      {
        "title": "QUEQUAN",
        "headers": [
          "MaSV",
          "HoTenSV",
          "Tinh",
          "KhoangCach"
        ],
        "rows": [
          [
            "001",
            "Lê Văn An",
            "Vĩnh Long",
            "30"
          ],
          [
            "002",
            "Trần Thiên Bình",
            "Sóc Trăng",
            "60"
          ],
          [
            "003",
            "Nguyễn Ngọc Châu",
            "Vĩnh Long",
            "30"
          ],
          [
            "004",
            "Đặng Công Phượng",
            "Hậu Giang",
            "60"
          ],
          [
            "005",
            "Nguyễn Ngọc Giàu",
            "Trà Vinh",
            "90"
          ]
        ]
      }
    ],
    "options": [
      "3NF",
      "2NF",
      "1NF",
      "BCNF"
    ],
    "correctIndex": 0,
    "explanation": "Quan hệ có giá trị nguyên tố (thỏa 1NF) và khóa chính đơn `MaSV` (thỏa 2NF). Tuy nhiên tồn tại phụ thuộc bắc cầu `MaSV → Tinh → KhoangCach` (thuộc tính không khóa phụ thuộc vào thuộc tính không khóa khác), nên dạng chuẩn thấp nhất bị vi phạm là `3NF`."
  },
  {
    "id": "d7_70",
    "deck": "de07",
    "label": "Câu 70",
    "topic": "Đại số quan hệ",
    "question": "Cho các quan hệ `R(A, B)` (khóa chính `A`) và `S(B, C)` (khóa chính `B`). Hãy cho biết biểu thức nào đúng?",
    "options": [
      "R ∩ S",
      "R ∪ S",
      "R ⋈ S",
      "R : S"
    ],
    "correctIndex": 2,
    "explanation": "Phép giao (`∩`) và hợp (`∪`) đòi hỏi hai quan hệ khả hợp (cùng lược đồ); phép chia (`:`) đòi hỏi tập thuộc tính của `S` phải là tập con của `R`. Chỉ có phép nối kết tự nhiên `R ⋈ S` là hợp lệ trên thuộc tính chung `B`."
  },
  {
    "id": "d7_71",
    "deck": "de07",
    "label": "Câu 71",
    "topic": "Truy vấn SQL",
    "question": "Cho cơ sở dữ liệu gồm các bảng `KHACH_HANG`, `MAT_HANG`, `HOA_DON` và `CHITIET_HOADON`. Lệnh sau đây dùng để làm gì?",
    "code": "DELETE FROM MAT_HANG Where MaHang like 'Mi%'",
    "options": [
      "Xóa các mặt hàng có mã là \"Mi\" và sau đó là 1 ký tự bất kỳ",
      "Xóa các mặt hàng có mã bắt đầu là \"Mi\"",
      "Tất cả sai",
      "Xóa các mặt hàng có mã là \"Mi\""
    ],
    "correctIndex": 1,
    "explanation": "Trong toán tử `LIKE` của SQL, ký tự đại diện `%` khớp với 0 hoặc nhiều ký tự bất kỳ (khác với `_` chỉ khớp đúng 1 ký tự). Do đó `'Mi%'` khớp với tất cả các mặt hàng có mã bắt đầu bằng `\"Mi\"`."
  }
];
