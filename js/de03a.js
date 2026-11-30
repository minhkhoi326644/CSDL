window.CSDL_DE03A = [
  {
    id: "d3a_1",
    deck: "de03",
    label: "Câu 1",
    topic: "Đại số quan hệ",
    question: "Cho dữ liệu của hai quan hệ `R = PHANCONG` và `S = DEAN` như bảng dưới đây. Thực hiện biểu thức đại số quan hệ nào sau đây để trả lời câu hỏi: “Cho biết nhân viên làm việc cho tất cả các đề án (được phân công tham gia tất cả các đề án)”?",
    tables: [
      {
        title: "R = PHANCONG",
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
    explanation: "Phép chia (`/`) trong đại số quan hệ dùng để giải quyết các truy vấn mang ý nghĩa “tất cả” (lượng từ ∀): tìm các `MANV` trong `PHANCONG` có cặp ứng với mọi `MADA` xuất hiện trong `DEAN`."
  },
  {
    id: "d3a_2",
    deck: "de03",
    label: "Câu 2",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = {A → C, C → ABD}`. Quan hệ `s` thỏa chuẩn cao nhất là:",
    options: [
      "3NF",
      "2NF",
      "BCNF",
      "1NF"
    ],
    correctIndex: 3,
    explanation: "Các thuộc tính `E, G, H` không xuất hiện ở vế phải nên mọi khóa đều chứa `EGH`. Ta có `(AEGH)+ = ABCDEGH` và `(CEGH)+ = ABCDEGH`, nên các khóa ứng viên là `AEGH` và `CEGH`. Các thuộc tính không khóa là `B, D`. Vì `C → B`, `C → D` (với `C` là tập con thực sự của khóa `CEGH`) nên tồn tại phụ thuộc hàm từng phần → vi phạm 2NF. Do đó chuẩn cao nhất là `1NF`."
  },
  {
    id: "d3a_3",
    deck: "de03",
    label: "Câu 3",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = {A → BC, C → X, BX → Z}`. Phụ thuộc hàm nào sau đây là SAI?",
    options: [
      "AB → CZ",
      "AC → BX",
      "BZ → C",
      "A → Z"
    ],
    correctIndex: 2,
    explanation: "Tính bao đóng từng vế trái: `(AB)+ = ABCXZ` (suy ra `CZ`), `(AC)+ = ABCXZ` (suy ra `BX`), `(A)+ = ABCXZ` (suy ra `Z`). Riêng `(BZ)+ = BZ` không chứa `C`, nên `BZ → C` là SAI."
  },
  {
    id: "d3a_4",
    deck: "de03",
    label: "Câu 4",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ gồm 02 quan hệ:\n- `LOAIXE(MaLoai, TenLoai)`: Thông tin loại xe gồm mã và tên.\n- `XE(MaXe, TenXe, Mauxe, MaNSX, TenNSX, MaLoai)`: Thông tin xe gồm mã xe, tên xe, màu xe, mã và tên nhà sản xuất. Mỗi xe thuộc một loại và do một nhà sản xuất làm ra.\nLược đồ trên tồn tại phụ thuộc hàm nào?",
    options: [
      "Phụ thuộc hàm không khóa",
      "Phụ thuộc hàm truyền",
      "Phụ thuộc hàm từng phần",
      "Phụ thuộc hàm đa trị"
    ],
    correctIndex: 1,
    explanation: "Trong quan hệ `XE`, khóa chính là `MaXe` (1 thuộc tính nên không có phụ thuộc từng phần). Ta có `MaXe → MaNSX` và `MaNSX → TenNSX` (với `MaNSX` không phải khóa), tạo thành phụ thuộc hàm truyền (bắc cầu)."
  },
  {
    id: "d3a_5",
    deck: "de03",
    label: "Câu 5",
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
    explanation: "Xét dòng 4 `(a2, b1, c2, d2, e3)` và dòng 5 `(a3, b2, c3, d2, e3)`: cả hai đều có `DE = (d2, e3)` giống nhau nhưng `AB` khác nhau (`(a2, b1) ≠ (a3, b2)`). Do đó `DE → AB` KHÔNG phải là phụ thuộc hàm trên `R`."
  },
  {
    id: "d3a_6",
    deck: "de03",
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
    explanation: "Bỏ `AH → CD` khỏi `f` rồi tính `(AH)+`: từ `A → D` có `D`, từ `H → E` có `E`, từ `E → C` có `C`, suy ra `(AH)+ = AHDEC ⊇ CD`. Vì vậy `AH → CD` là phụ thuộc hàm dư thừa."
  },
  {
    id: "d3a_7",
    deck: "de03",
    label: "Câu 7",
    topic: "Chuẩn hóa CSDL",
    question: "Cho `R(A, B, C, D, E)` là quan hệ ở dạng chuẩn BCNF. Biết rằng `ABC` là khoá duy nhất của `R`. Phụ thuộc hàm nào sau đây thỏa `R`?",
    options: [
      "ABDE → C",
      "ABE → D",
      "ABCD → E",
      "BCDE → A"
    ],
    correctIndex: 2,
    explanation: "Trong BCNF, mọi phụ thuộc hàm không tầm thường `X → Y` phải có `X` là siêu khóa (chứa ít nhất một khóa ứng viên). Vì `ABC` là khóa duy nhất của `R`, chỉ có `ABCD` chứa `ABC` nên `ABCD → E` thỏa BCNF (các vế trái còn lại đều thiếu `A` hoặc `C`, không phải siêu khóa)."
  },
  {
    id: "d3a_8",
    deck: "de03",
    label: "Câu 8",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `MATHANG(Mahang, Tenhang, Dvt, Maloai)`: thông tin mặt hàng cần lưu gồm mã hàng, tên hàng, đơn vị tính và thuộc vào một mã loại nhất định. Trong đó `Mahang` là khóa chính, `Maloai` là khóa ngoại. Thuộc tính nào của `MATHANG` KHÔNG được nhận giá trị `NULL`?",
    options: [
      "Tenhang",
      "Maloai",
      "Mahang",
      "Dvt"
    ],
    correctIndex: 2,
    explanation: "Theo ràng buộc toàn vẹn thực thể (Entity Integrity), các thuộc tính thuộc khóa chính (`Mahang`) tuyệt đối không được nhận giá trị `NULL`."
  },
  {
    id: "d3a_9",
    deck: "de03",
    label: "Câu 9",
    topic: "Truy vấn SQL",
    question: "Cho câu truy vấn sử dụng truy vấn con và toán tử `IN` sau. Câu truy vấn trên là đúng hay sai?",
    code: "select * from CHITIET_NHANVIEN\nwhere IN(select MA_TRUONGPHONG from PHONG where TEN_PHONG='Nhân Sự')",
    options: [
      "Đúng",
      "Sai"
    ],
    correctIndex: 1,
    explanation: "Câu truy vấn bị lỗi cú pháp vì thiếu tên thuộc tính (ví dụ `MANV`) đứng trước toán tử `IN` trong mệnh đề `WHERE`."
  },
  {
    id: "d3a_10",
    deck: "de03",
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
    explanation: "`A` và `B` không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào nên mọi khóa đều phải chứa `AB`. Tính `(AB)+`: `B → C` (có `C`), `AC → D` (có `D`), `D → G` (có `G`), `AG → E` (có `E`) ⇒ `(AB)+ = ABCDEG = U`. Do đó `AB` là khóa duy nhất."
  },
  {
    id: "d3a_11",
    deck: "de03",
    label: "Câu 11",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `LICH_THI(MaSV, Hoten, MaMon, Tenmon, HK, NK, Ngaythi, GioBatDau, Phongthi)`. Sinh viên thi các môn trong học kỳ, niên khoá vào ngày, giờ và phòng nào đó. Nếu khoá chính là `(MaSV, MaMon, HK, NK)`, phụ thuộc hàm nào dưới đây là phụ thuộc hàm từng phần?",
    options: [
      "MaSV, Mamon → Phongthi",
      "MaSV → Hoten",
      "Mamon → Ngaythi",
      "MaSV, Mamon → Tenmon"
    ],
    correctIndex: 1,
    explanation: "`MaSV` là tập con thực sự của khóa chính `(MaSV, MaMon, HK, NK)` và xác định trực tiếp thuộc tính không khóa `Hoten`, nên `MaSV → Hoten` là phụ thuộc hàm từng phần."
  },
  {
    id: "d3a_12",
    deck: "de03",
    label: "Câu 12",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Lược đồ quan hệ `s = (Ω, f)` với tập hợp các thuộc tính `Ω = ABCDEG` và tập hợp phụ thuộc hàm `f = {AB → C, D → EG, C → A, BE → C, BC → D, CG → BD, ACD → B, CE → AG}` có bao nhiêu khóa?",
    options: [
      "5",
      "3",
      "6",
      "4"
    ],
    correctIndex: 2,
    explanation: "Kiểm tra bao đóng các cặp 2 thuộc tính: `(AB)+`, `(BC)+`, `(BD)+`, `(BE)+`, `(CD)+`, `(CE)+`, `(CG)+` đều bằng `ABCDEG` (thực tế toán học có 7 khóa ứng viên; trong ngân hàng đề CTU câu này thường đáp án gần nhất là `6` do tính thiếu 1 khóa)."
  },
  {
    id: "d3a_13",
    deck: "de03",
    label: "Câu 13",
    topic: "Đại số quan hệ",
    question: "Cho 2 quan hệ `R` và `S`. `A` là một thuộc tính của `R`. Biểu thức đại số quan hệ `σ_{A=a}(R ⋈ S)` tương đương biểu thức nào sau đây? Biết rằng `R ⋈ S` tương đương `R` nối kết theta với `S` theo 1 điều kiện nào đó.",
    options: [
      "σ_{A=a}(S)",
      "σ_{A=a}(R) ⋈ S",
      "σ_{A=a}(R)",
      "R"
    ],
    correctIndex: 1,
    explanation: "Theo quy tắc tối ưu hóa đại số quan hệ (đẩy phép chọn xuống trước phép nối), khi điều kiện chọn chỉ liên quan đến thuộc tính `A` của `R` thì `σ_{A=a}(R ⋈ S) ≡ σ_{A=a}(R) ⋈ S`."
  },
  {
    id: "d3a_14",
    deck: "de03",
    label: "Câu 14",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = {AB → D, B → C, AE → B, A → D, D → EF}`. Tìm phủ tối tiểu của `F`?",
    options: [
      "F(tối tiểu) = {B → C, A → BD, D → EF}",
      "Không tìm được phủ tối tiểu của F",
      "F(tối tiểu) = {B → C, A → D, D → EF}",
      "F(tối tiểu) = {B → C, A → B, D → EF}"
    ],
    correctIndex: 0,
    explanation: "Vì `A → D` đã có nên `AB → D` dư thừa `B` (bỏ `AB → D`). Vì `A → D → EF` nên `A → E`, do đó trong `AE → B` thuộc tính `E` dư thừa ⇒ rút gọn thành `A → B`. Gom vế phải ta được phủ tối tiểu `{B → C, A → BD, D → EF}`."
  },
  {
    id: "d3a_15",
    deck: "de03",
    label: "Câu 15",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách:\n- `THELOAI(MaTL, TenTL)`\n- `DOCGIA(MaDG, TenTG, DiachiDG)`\n- `SACH(MaSach, TenSach, NamXB, MaTL)`\n- `MUON(MaDG, MaSach, Ngaymuon, Ngaytra)`\nBiểu thức đại số sau đây trả lời cho câu hỏi nào?",
    code: "π_{MaSach, TenSach}(SACH) ∖ π_{MaSach, TenSach}(SACH * MUON)",
    options: [
      "Tìm tất cả mã sách, tên sách chưa từng được mượn bởi độc giả nào",
      "Tìm tất cả mã sách, tên sách được mượn và chưa từng được mượn",
      "Tìm mã sách, tên đã từng được mượn bởi độc giả",
      "Tìm mã sách, tên sách có trong cơ sở dữ liệu"
    ],
    correctIndex: 0,
    explanation: "`π_{MaSach, TenSach}(SACH)` là tất cả các sách; `π_{MaSach, TenSach}(SACH * MUON)` là các sách đã từng được mượn. Phép hiệu (`∖`) giữa hai tập này cho kết quả là các sách chưa từng được mượn."
  },
  {
    id: "d3a_16",
    deck: "de03",
    label: "Câu 16",
    topic: "Chuẩn hóa CSDL",
    question: "Lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEGH` và `f = {A → BC, D → E, H → G}` có thỏa dạng chuẩn BCNF không?",
    options: [
      "Không",
      "Có"
    ],
    correctIndex: 0,
    explanation: "Khóa ứng viên duy nhất của `s` là `ADH`. Các vế trái `A`, `D`, `H` đều không phải là siêu khóa (thậm chí còn là tập con thực sự của khóa, vi phạm cả 2NF), nên `s` KHÔNG thỏa BCNF."
  },
  {
    id: "d3a_17",
    deck: "de03",
    label: "Câu 17",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ CSDL gồm `LOAITAISAN(MaLoai, TenLoai)`, `TAISAN(MaTS, TenTS, GiaTri, MaLoai)`, `CHUSOHUU(SoCCCD, HoTen, GioiTinh, DiaChi)`, `SOHUU(SoCCCD, MaTS, NamSoHuu)`. Giả sử bảng `TAISAN` đã được tạo. Câu lệnh SQL nào đúng dùng để thêm ràng buộc cho giá trị tài sản từ 2 triệu trở lên?",
    options: [
      "ALTER TABLE TAISAN\nAdd CONSTRAINT TAISAN >=2000000",
      "ALTER TABLE TAISAN\nAdd CONSTRAINT GiaTri >=2000000",
      "ALTER TABLE TAISAN\nAdd CONSTRAINT rangbuocGTri GiaTri >=2000000",
      "ALTER TABLE TAISAN\nModify CONSTRAINT TAISAN >=2000000"
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation: "Cú pháp thêm ràng buộc với `ALTER TABLE` cần có từ khóa `ADD CONSTRAINT <tên_ràng_buộc>` và tên thuộc tính `GiaTri >= 2000000` (các đáp án khác thiếu tên ràng buộc hoặc ghi nhầm tên bảng `TAISAN` thay vì cột `GiaTri`; lưu ý theo chuẩn SQL đầy đủ cần thêm từ khóa `CHECK (GiaTri >= 2000000)`)."
  },
  {
    id: "d3a_18",
    deck: "de03",
    label: "Câu 18",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `XEBUS(MaXe, kieuXe, namSX, nhaSX, soghe, nuocSX)` chứa các thông tin gồm mã xe, kiểu xe, năm sản xuất, nhà sản xuất, số ghế ngồi và nước sản xuất. Phụ thuộc hàm nào sau đây vi phạm dạng chuẩn 3 biết rằng khóa chính của `XEBUS` là `MaXe`?",
    options: [
      "Maxe → nhaSX",
      "NhaSX → nuocSX",
      "Maxe → nhaSX, nuocSX",
      "Maxe → kieuXe, namSX, nhaSX, soghe, nuocSX"
    ],
    correctIndex: 1,
    explanation: "Trong `NhaSX → nuocSX`, vế trái `NhaSX` không phải là siêu khóa và vế phải `nuocSX` không phải thuộc tính khóa (tạo phụ thuộc bắc cầu `MaXe → nhaSX → nuocSX`), do đó vi phạm 3NF."
  },
  {
    id: "d3a_19",
    deck: "de03",
    label: "Câu 19",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nTìm tên, địa chỉ và số điện thoại của các khách hàng có mua cả hai mặt hàng “Mì cay” và “Trà sữa”.",
    options: [
      "π_{TenKH, DiaChi, SoDT}(σ_{TenHang='Mì cay' ∧ TenHang='Trà sữa'}(MAT_HANG * CHITIET_HD * HOA_DON * KHACH_HANG))",
      "π_{TenKH, DiaChi, SoDT}(σ_{TenHang='Mì cay'}(MAT_HANG) * CHITIET_HD * HOA_DON * KHACH_HANG) ∩ π_{TenKH, DiaChi, SoDT}(σ_{TenHang='Trà sữa'}(MAT_HANG) * CHITIET_HD * HOA_DON * KHACH_HANG)",
      "π_{TenKH, DiaChi, SoDT}(KHACH_HANG * σ_{TenHang='Mì cay'}(MAT_HANG) * CHITIET_HD * HOA_DON) ∩ π_{TenKH, DiaChi, SoDT}(KHACH_HANG * σ_{TenHang='Trà sữa'}(MAT_HANG) * CHITIET_HD * HOA_DON)",
      "π_{TenKH, DiaChi, SoDT}(σ_{TenHang='Mì cay'}(MAT_HANG) * CHITIET_HD * HOA_DON * KHACH_HANG) ∪ π_{TenKH, DiaChi, SoDT}(σ_{TenHang='Trà sữa'}(MAT_HANG) * CHITIET_HD * HOA_DON * KHACH_HANG)"
    ],
    correctIndex: 1,
    explanation: "Cần lấy giao (`∩`) giữa tập khách hàng mua “Mì cay” và tập khách hàng mua “Trà sữa”. Phương án B thực hiện đúng thứ tự nối tự nhiên có thuộc tính chung (`MAT_HANG * CHITIET_HD` theo `MaHang`, nối `HOA_DON` theo `SoHD`, nối `KHACH_HANG` theo `MaKH`), tránh tích Đề-các như phương án C."
  },
  {
    id: "d3a_20",
    deck: "de03",
    label: "Câu 20",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL:\n- `THISINH(mats, htts, nsts, phai, tdvh, qqts)`\n- `THICH(mats, mast)`\n- `SOTHICH(mast, diengiai)`\n- `GIAMKHAO(magk, htgk, phai, nsgk, nghenghiep, noict)`\n- `CHAM(vong, magk, mats, diem)`\nHãy cho biết cặp gồm họ tên thí sinh và họ tên giám khảo mà họ có cùng tuổi. Câu trả lời nào sau đây là đúng?",
    options: [
      "π_{htts, htgk}(THISINH *_{tuoits=tuoigk} GIAMKHAO)",
      "π_{htts, htgk}(THISINH ⋈_{tuoits=tuoigk} GIAMKHAO)",
      "π_{htts, htgk}(THISINH *_{nsts=nsgk} GIAMKHAO))",
      "π_{htts, htgk}(THISINH ⋈_{nsts=nsgk} GIAMKHAO)"
    ],
    correctIndex: 3,
    explanation: "Lược đồ chỉ có thuộc tính năm sinh `nsts` và `nsgk` (không có `tuoits`, `tuoigk`). Cùng tuổi tương đương cùng năm sinh (`nsts = nsgk`), và phải dùng phép nối kết theta (`⋈_{nsts=nsgk}`)."
  },
  {
    id: "d3a_21",
    deck: "de03",
    label: "Câu 21",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(U)` với `U = {ABCDEG}` và tập phụ thuộc hàm `F = {B → C, DEG → B, A → D, A → E, A → G}`. Hãy xác định tất cả các khóa `(K)` của `R`?",
    options: [
      "K = {A}",
      "K = {AB}",
      "K = {AD}",
      "K = {DEG}"
    ],
    correctIndex: 0,
    explanation: "`A` không xuất hiện ở vế phải nên mọi khóa phải chứa `A`. Tính `(A)+`: `A → D, E, G`, `DEG → B`, `B → C` ⇒ `(A)+ = ABCDEG = U`. Vậy `A` là khóa duy nhất của `R`."
  },
  {
    id: "d3a_22",
    deck: "de03",
    label: "Câu 22",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = ABCDEFG` và `f = {A → C, AB → DE, AB → CDF, AC → G}`. Phủ tối tiểu của `f` là:",
    options: [
      "{A → C, AB → D, AB → E, AB → F, AC → G}",
      "{A → C, AB → D, AB → E, AB → F, A → G}",
      "{A → C, AB → D, AB → E, AB → DF, C → G}",
      "{A → C, AB → DE, AB → E, AB → F, A → G}"
    ],
    correctIndex: 1,
    explanation: "Tách vế phải: `{A → C, AB → D, AB → E, AB → C, AB → F, AC → G}`. Bỏ `AB → C` vì đã có `A → C`. Trong `AC → G`, vì `A → C` nên `C` dư thừa ⇒ rút gọn thành `A → G`. Kết quả phủ tối tiểu: `{A → C, AB → D, AB → E, AB → F, A → G}`."
  },
  {
    id: "d3a_23",
    deck: "de03",
    label: "Câu 23",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `s = (Ω, f)` với `Ω = CSZ` và `f = {CS → Z, Z → C}`. Quan hệ `s` thỏa chuẩn cao nhất là:",
    options: [
      "BCNF",
      "3NF",
      "1NF",
      "2NF"
    ],
    correctIndex: 1,
    explanation: "Các khóa ứng viên là `CS` và `ZS`, do đó mọi thuộc tính `C, S, Z` đều là thuộc tính khóa. Với `Z → C`: `Z` không là siêu khóa nên vi phạm BCNF, nhưng `C` là thuộc tính khóa nên thỏa mãn 3NF. Vậy chuẩn cao nhất là `3NF`."
  },
  {
    id: "d3a_24",
    deck: "de03",
    label: "Câu 24",
    topic: "Mô hình ER & Thiết kế",
    question: "Cho lược đồ quan hệ `QL_NHÀ_TRỌ(MãNT, Địa chỉ, Số điện thoại chủ nhà, SốCMND Khách, Họ tên khách, Số điện thoại khách, Ngày đến, Ngày đi)`. Khách có thể tạm trú ở nhiều nhà trọ ở các thời điểm khác nhau. Không loại trừ khả năng khách quay lại nhà trọ từng ở trước đây. Khóa chính của quan hệ này là gì?",
    options: [
      "MãNT, SốCMND Khách, Ngày đến",
      "Số điện thoại chủ nhà, Số điện thoại khách",
      "MãNT, SốCMND Khách, Ngày đến, Ngày đi",
      "Số điện thoại chủ nhà, SốCMND Khách, Số điện thoại khách"
    ],
    correctIndex: 0,
    explanation: "Khách có thể quay lại nhà trọ cũ ở thời điểm khác nên cần thêm `Ngày đến` vào khóa cùng với `MãNT` và `SốCMND Khách`. Không đưa `Ngày đi` vào khóa chính vì khi khách đang ở trọ thì `Ngày đi` có thể mang giá trị `NULL`."
  },
  {
    id: "d3a_25",
    deck: "de03",
    label: "Câu 25",
    topic: "Đại số quan hệ",
    question: "Cho quan hệ `R(A)` có `r` bộ phân biệt và quan hệ `S(A)` có `s` bộ phân biệt. Gọi `t` là số bộ của kết quả `R - S`. Bộ nào sau đây có thể là giá trị của `(r, s, t)`?",
    options: [
      "(5, 10, -5)",
      "(5, 10, 10)",
      "(10, 13, 8)",
      "(5, 3, 1)"
    ],
    correctIndex: 2,
    explanation: "Số bộ của phép hiệu `R - S` luôn thỏa `max(0, r - s) ≤ t ≤ r`. Với `(10, 13, 8)`: `0 ≤ 8 ≤ 10` (hợp lệ, xảy ra khi `R` và `S` có 2 bộ chung). Các bộ khác đều vi phạm (`t = -5 < 0`, `t = 10 > 5`, và với `r=5, s=3` thì `t ≥ 5 - 3 = 2 > 1`)."
  },
  {
    id: "d3a_26",
    deck: "de03",
    label: "Câu 26",
    topic: "Mô hình ER & Thiết kế",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `SÁCH(MãSách, Tên sách, số trang, Nhà xuất bản)`\n- `NGUOI_MUON(MãNM, Họ tên, email, số ĐT)`\n- `MUON_SACH(MãNM, MãSách, Ngày mượn, Ngày trả)`\nMỗi quyển sách có thể được mượn/trả nhiều lần. Thời hạn trả tối đa là 7 ngày và tối thiểu là 1 ngày tính từ ngày mượn. Khóa chính của `MUON_SACH` là gì?",
    options: [
      "MãNM, MãSách",
      "MãNM, MãSách, Ngày mượn, Ngày trả",
      "MãNM, MãSách, Ngày trả",
      "MãNM, MãSách, Ngày mượn"
    ],
    correctIndex: 3,
    explanation: "Một người có thể mượn cùng một quyển sách nhiều lần vào các ngày khác nhau (và tối thiểu 1 ngày mới trả nên không mượn lại cùng ngày). `Ngày trả` có thể `NULL` khi chưa trả sách nên không thuộc khóa chính. Vậy khóa chính là `(MãNM, MãSách, Ngày mượn)`."
  },
  {
    id: "d3a_27",
    deck: "de03",
    label: "Câu 27",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `DUAN(MADA, TENDA, DDIEM_DA, PHONG, NGBD_DK, NGKT_DK)`. Với mọi dự án, ngày bắt đầu dự kiến (`NGBD_DK`) phải nhỏ hơn ngày kết thúc dự kiến (`NGKT_DK`). Ràng buộc nào được sử dụng ở đây?",
    options: [
      "Ràng buộc toàn vẹn liên bộ",
      "Ràng buộc toàn vẹn liên thuộc tính",
      "Ràng buộc toàn vẹn tham chiếu",
      "Ràng buộc về khóa"
    ],
    correctIndex: 1,
    explanation: "Ràng buộc so sánh giá trị giữa hai thuộc tính (`NGBD_DK < NGKT_DK`) trên cùng một bộ của một quan hệ là ràng buộc toàn vẹn liên thuộc tính."
  },
  {
    id: "d3a_28",
    deck: "de03",
    label: "Câu 28",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = {AB → D, B → C, AE → B, A → D, D → EF}`. Tìm tập bao đóng của tập thuộc tính `(AB)+`?",
    options: [
      "ABCD",
      "ABDEF",
      "ABCEF",
      "ABCDEF"
    ],
    correctIndex: 3,
    explanation: "Bắt đầu với `AB`: từ `B → C` có `C`; từ `AB → D` (hoặc `A → D`) có `D`; từ `D → EF` có `E, F`. Vậy `(AB)+ = ABCDEF`."
  },
  {
    id: "d3a_29",
    deck: "de03",
    label: "Câu 29",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(A, B, C, D)`. Tìm tập phụ thuộc hàm tối tiểu của tập phụ thuộc hàm `F = {B → A, AD → BC, C → ABD}`.",
    options: [
      "F = {B → A, AD → C, C → BD}",
      "F = {B → A, A → C, C → BD}",
      "F = {B → A, AD → C, C → A, C → B, C → D}",
      "F = {B → A, AD → C, C → ABD}"
    ],
    correctIndex: 0,
    explanation: "Tách vế phải: `{B → A, AD → B, AD → C, C → A, C → B, C → D}`. Xét dư thừa: `C → A` thừa (vì `C → B → A`); `AD → B` thừa (vì `AD → C → B`). Còn lại `{B → A, AD → C, C → B, C → D}`, gom lại thành `{B → A, AD → C, C → BD}`."
  },
  {
    id: "d3a_30",
    deck: "de03",
    label: "Câu 30",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ quan hệ `DANGKY(MASV, hoten, diachi, MAMON, diem)`. Biết rằng khoá chính là `MASV` và `MAMON`, `0 <= diem <= 4`. Hãy cho biết dòng nào sau đây có thể thêm vào biết rằng quan hệ `DANGKY` rỗng?",
    options: [
      "INSERT INTO DANGKY VALUES ('111', 'Le Minh Ly', 'VL', 'CT180', 6);",
      "INSERT INTO DANGKY (hoten, diachi) VALUES ('Le Minh Ly', 'VL');",
      "INSERT INTO DANGKY (MASV, hoten, diachi) VALUES ('111', 'Le Minh Ly', 'VL');",
      "INSERT INTO DANGKY VALUES ('111', 'Le Minh Ly', 'VL', 'CT180', 3);"
    ],
    correctIndex: 3,
    isCodeOptions: true,
    explanation: "Câu A vi phạm miền giá trị `diem = 6 > 4`; câu B và C vi phạm toàn vẹn thực thể vì khóa chính `MASV` hoặc `MAMON` bị `NULL`. Chỉ có câu D thỏa mãn đầy đủ cả khóa chính và miền giá trị (`0 <= 3 <= 4`)."
  },
  {
    id: "d3a_31",
    deck: "de03",
    label: "Câu 31",
    topic: "Chuẩn hóa CSDL",
    question: "Xét quan hệ `SINHVIEN(MaSV, HoSV, TenSV, BangCap, TrinhDo)` như bảng dưới đây. Quan hệ `SINHVIEN` vi phạm dạng chuẩn nào (ở mức thấp nhất)?",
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
    explanation: "Ở dòng sinh viên `A01`, các thuộc tính `BangCap` và `TrinhDo` chứa nhiều giá trị (đa trị / nhóm lặp), không phải giá trị nguyên tố → vi phạm ngay dạng chuẩn thấp nhất là `1NF`."
  },
  {
    id: "d3a_32",
    deck: "de03",
    label: "Câu 32",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL:\n- `THISINH(mats, htts, nsts, phai, tdvh, qqts)`\n- `THICH(mats, mast)`\n- `SOTHICH(mast, diengiai)`\n- `GIAMKHAO(magk, htgk, phai, nsgk, nghenghiep, noict)`\n- `CHAM(vong, magk, mats, diem)`\nHãy cho biết mã và họ tên của các thí sinh có sở thích về đọc sách và cả âm nhạc. Câu trả lời nào sau đây là đúng?",
    options: [
      "π_{mats, htts}(σ_{diengiai=\"doc sach\"}(THISINH * THICH * SOTHICH)) ∩ π_{mats, htts}(σ_{diengiai=\"am nhac\"}(THISINH * THICH * SOTHICH))",
      "π_{mats, htts}(σ_{diengiai=\"doc sach\" ∧ diengiai=\"am nhac\"}(THISINH * THICH * SOTHICH))",
      "π_{mats, htts}(σ_{diengiai=\"doc sach\" ∧ \"am nhac\"}(THISINH * THICH * SOTHICH))",
      "Tất cả câu trả lời đều đúng"
    ],
    correctIndex: 0,
    explanation: "Một dòng trong `SOTHICH` không thể có `diengiai` đồng thời vừa bằng `\"doc sach\"` vừa bằng `\"am nhac\"`. Do đó phải tìm riêng 2 tập thí sinh rồi lấy giao (`∩`)."
  },
  {
    id: "d3a_33",
    deck: "de03",
    label: "Câu 33",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách:\n- `THELOAI(MaTL, TenTL)`\n- `TACGIA(MaTG, TenTG, DiachiTG)`\n- `SACH(MaSach, TenSach, NamXB, MaTL)`\n- `VIET(MaTG, MaSach)`\nCác biểu thức đại số sau đây dùng để trả lời câu hỏi nào?",
    code: "ρ_{S(MaSach, sotg)}( _{MaSach} G_{count(MaTG)}(VIET) )\nπ_{TenSach, NamXB}( σ_{sotg >= 3}(S * SACH) )",
    options: [
      "Tìm tên sách, năm xuất bản của quyển sách mà quyển sách đó có tác giả tham gia viết từ 03 quyển sách trở lên",
      "Thống kê số lượng tác giả theo từng quyển sách",
      "Tìm tên sách, năm xuất bản của sách theo từng tác giả",
      "Tìm tên sách, năm xuất bản của quyển sách mà quyển sách đó có từ 03 tác giả trở lên"
    ],
    correctIndex: 3,
    explanation: "Biểu thức thứ nhất gom nhóm bảng `VIET` theo `MaSach` và đếm số tác giả `count(MaTG)` lưu vào `S(MaSach, sotg)`. Biểu thức thứ hai lọc `sotg >= 3`, nối với `SACH` và chiếu `TenSach, NamXB` → tìm tên sách, năm xuất bản của các quyển sách có từ 03 tác giả trở lên."
  },
  {
    id: "d3a_34",
    deck: "de03",
    label: "Câu 34",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = {A → B, C → X, BX → Z}`. Phát biểu nào sau đây là đúng?",
    options: [
      "(BC)+ = BCXZA",
      "(AX)+ = AXBCZ",
      "(AC)+ = ACBXZ",
      "(A)+ = ABXZ"
    ],
    correctIndex: 2,
    explanation: "Tính `(AC)+`: bắt đầu từ `AC`, dùng `A → B` được `B`, dùng `C → X` được `X`, dùng `BX → Z` được `Z` ⇒ `(AC)+ = ACBXZ`. Các phương án khác đều sai: `(BC)+ = BCXZ`, `(AX)+ = AXBZ`, `(A)+ = AB`."
  },
  {
    id: "d3a_35",
    deck: "de03",
    label: "Câu 35",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu gồm `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`, `MAT_HANG(MaHang, TenHang, DonGia)`, `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`, `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`. Biểu thức đại số quan hệ sau dùng để làm gì?",
    code: "π_{MaHang, TenKH, DiaChi}(KHACH_HANG * HOA_DON * CHITIET_HD) /\nπ_{MaHang}(σ_{TenKH = \"Phùng Phụng Phỉ\"}(KHACH_HANG) * HOA_DON * CHITIET_HD)",
    options: [
      "Tìm các khách hàng có mua ít nhất là các mặt hàng mà khách hàng \"Phùng Phụng Phỉ\" đã mua",
      "Tìm các khách hàng không mua ít nhất là một mặt hàng mà khách hàng \"Phùng Phụng Phỉ\" đã mua",
      "Tìm các khách hàng có mua giống hệt như các mặt hàng mà khách hàng \"Phùng Phụng Phỉ\" đã mua",
      "Tìm các khách hàng chưa mua các mặt hàng mà khách hàng \"Phùng Phụng Phỉ\" đã mua"
    ],
    correctIndex: 0,
    explanation: "Phép chia (`/`) tìm các khách hàng `(TenKH, DiaChi)` có tập `MaHang` đã mua chứa toàn bộ tập `MaHang` mà khách hàng \"Phùng Phụng Phỉ\" đã mua (tức là mua ít nhất tất cả các mặt hàng đó, có thể mua thêm mặt hàng khác)."
  },
  {
    id: "d3a_36",
    deck: "de03",
    label: "Câu 36",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Trong quan hệ `EMPLOYEE`, có một nhân viên mã 120 không có số điện thoại, do đó thuộc tính `PHONE` của nhân viên này được gán giá trị?",
    options: [
      "0",
      "NULL",
      "Unknow",
      "Chuỗi rỗng"
    ],
    correctIndex: 1,
    explanation: "Trong mô hình CSDL quan hệ, giá trị không có hoặc chưa xác định của một thuộc tính được biểu diễn bằng giá trị đặc biệt `NULL`."
  },
  {
    id: "d3a_37",
    deck: "de03",
    label: "Câu 37",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(A, B, C, D, E)` và các phụ thuộc hàm: `AB → C`, `C → D`, `BD → E`. Tập thuộc tính nào sau đây KHÔNG xác định `E`?",
    options: [
      "AC",
      "BCD",
      "BE",
      "ABC"
    ],
    correctIndex: 0,
    explanation: "Tính bao đóng từng tập: `(AC)+ = ACD` (không chứa `E`); `(BCD)+ = BCDE` (chứa `E`); `(BE)+ = BE` (chứa `E` theo luật phản xạ); `(ABC)+ = ABCDE` (chứa `E`). Vậy `AC` không xác định `E`."
  },
  {
    id: "d3a_38",
    deck: "de03",
    label: "Câu 38",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `XE_MAY(MaXe, TenXe, MauXe, Gia, MaHãng, TenHãng)` gồm mã xe là khóa chính, tên xe, màu xe, giá, mã hãng sản xuất, tên hãng. Mỗi xe thuộc một hãng sản xuất. Lược đồ quan hệ trên vi phạm dạng chuẩn nào?",
    options: [
      "BCNF",
      "3NF",
      "1NF",
      "2NF"
    ],
    correctIndex: 1,
    explanation: "Khóa chính là `MaXe` (1 thuộc tính nên đạt 1NF và 2NF), nhưng có phụ thuộc hàm bắc cầu `MaXe → MaHãng → TenHãng` (với `MaHãng` không phải khóa), nên vi phạm `3NF`."
  },
  {
    id: "d3a_39",
    deck: "de03",
    label: "Câu 39",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ `NHANVIEN` (`manv` là khóa chính), `NGOAINGU` (`mann` là khóa chính), `TDONN` (`manv + mann` là khóa chính; `manv`, `mann` là khóa ngoại) với dữ liệu như bảng dưới đây. Câu lệnh nào sau đây KHÔNG lỗi?",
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
    explanation: "Câu A làm `(1,2) → (1,1)` (trùng khóa chính); câu B làm `(2,1) → (2,3)` (trùng khóa chính); câu D làm `(3,3) → (3,2)` (trùng khóa chính). Riêng câu C đổi `(2,3), (3,3)` thành `(2,4), (3,4)`: mã `4` có trong `NGOAINGU` và không trùng khóa chính trong `TDONN` nên KHÔNG lỗi."
  },
  {
    id: "d3a_40",
    deck: "de03",
    label: "Câu 40",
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
      "1NF",
      "2NF",
      "BCNF",
      "3NF"
    ],
    correctIndex: 0,
    explanation: "Mọi ô đều chứa giá trị nguyên tố nên đạt `1NF`. Tuy nhiên vì một sinh viên (`1940639`) có nhiều số điện thoại nên khóa chính là `(Masv, Số điện thoại)`. Khi đó `Masv → Họ tên, Địa chỉ` là phụ thuộc hàm từng phần → vi phạm 2NF. Vậy quan hệ chỉ thỏa `1NF`."
  },
  {
    id: "d3a_41",
    deck: "de03",
    label: "Câu 41",
    topic: "Đại số quan hệ",
    question: "Cho lược đồ CSDL:\n- `THISINH(mats, htts, nsts, phai, tdvh, qqts)`\n- `THICH(mats, mast)`\n- `SOTHICH(mast, diengiai)`\n- `GIAMKHAO(magk, htgk, phai, nsgk, nghenghiep, noict)`\n- `CHAM(vong, magk, mats, diem)`\nHãy cho biết điểm trung bình của thí sinh nam theo mỗi vòng. Câu trả lời nào sau đây là đúng?",
    options: [
      "_{htts, vong} G_{AVG(diem)} (σ_{phai=\"nam\"}(THISINH * CHAM))",
      "_{mats, vong} G_{AVG(diem)} (σ_{phai=\"nam\"}(THISINH * CHAM))",
      "_{mats} G_{AVG(diem)} (σ_{phai=\"nam\"}(THISINH * CHAM))",
      "_{vong} G_{AVG(diem)} (σ_{phai=\"nam\"}(THISINH * CHAM))"
    ],
    correctIndex: 3,
    explanation: "Yêu cầu tính điểm trung bình của các thí sinh nam “theo mỗi vòng” nên chỉ gom nhóm theo thuộc tính `vong`: `_{vong} G_{AVG(diem)} (σ_{phai=\"nam\"}(THISINH * CHAM))`."
  },
  {
    id: "d3a_42",
    deck: "de03",
    label: "Câu 42",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `F = {B → C, AE → B, A → D, D → EF}`. Tìm thuộc tính dư thừa trong tập phụ thuộc hàm `F`?",
    options: [
      "A dư thừa trong phụ thuộc hàm AE → B",
      "F dư thừa trong phụ thuộc hàm D → EF",
      "E dư thừa trong phụ thuộc hàm AE → B",
      "E dư thừa trong phụ thuộc hàm D → EF"
    ],
    correctIndex: 2,
    explanation: "Từ `A → D` và `D → EF` ta suy ra `A → E`. Do đó khi chỉ có `A` ta đã xác định được `E` rồi kéo theo `AE → B` suy ra `A → B`. Vậy `E` dư thừa ở vế trái của `AE → B`."
  },
  {
    id: "d3a_43",
    deck: "de03",
    label: "Câu 43",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu gồm `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`, `MAT_HANG(MaHang, TenHang, DonGia)`, `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`, `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`. Tìm các `SoHD` có bán mặt hàng “Mì cay” nhưng không có bán mặt hàng “Trà sữa”.",
    options: [
      "π_{SoHD}(σ_{TenHang=\"Mì cay\"}(MAT_HANG * CHITIET_HD)) ∖ π_{SoHD}(σ_{TenHang=\"Trà sữa\"}(MAT_HANG * CHITIET_HD))",
      "π_{SoHD}(σ_{TenHang=\"Mì cay\"}(MAT_HANG * CHITIET_HD)) ∖ π_{SoHD}(σ_{TenHang!=\"Trà sữa\"}(MAT_HANG * CHITIET_HD))",
      "π_{SoHD}(σ_{TenHang=\"Mì cay\" ∧ TenHang!=\"Trà sữa\"}(MAT_HANG * CHITIET_HD))",
      "π_{SoHD}((σ_{TenHang=\"Mì cay\"}(MAT_HANG) ∖ σ_{TenHang=\"Trà sữa\"}(MAT_HANG)) * CHITIET_HD)"
    ],
    correctIndex: 0,
    explanation: "Phải lấy tập các `SoHD` có bán “Mì cay” trừ đi (`∖`) tập các `SoHD` có bán “Trà sữa”. Nếu chỉ đặt điều kiện `TenHang != \"Trà sữa\"` trên từng dòng chi tiết thì hóa đơn mua cả 2 món vẫn xuất hiện ở dòng “Mì cay”."
  },
  {
    id: "d3a_44",
    deck: "de03",
    label: "Câu 44",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL gồm:\n- `CHITIET_HOADON(SoHD, MaHang, Soluong, Dongia)`\n- `HOADON(SoHD, NgayLap, TyLeThueVAT, TienThueVAT, TongTriGia, MaKhachHang)`\nTrong lược đồ quan hệ `HOADON`, `TienThueVAT = TyLeThueVAT * TongTriGia`. Ràng buộc trên được gọi là ràng buộc gì?",
    options: [
      "Ràng buộc liên bộ",
      "Ràng buộc liên thuộc tính",
      "Ràng buộc liên quan hệ",
      "Ràng buộc liên thuộc tính, liên quan hệ"
    ],
    correctIndex: 1,
    explanation: "Biểu thức `TienThueVAT = TyLeThueVAT * TongTriGia` chỉ liên quan đến các thuộc tính trên cùng một bộ trong quan hệ `HOADON`, nên đây là ràng buộc liên thuộc tính."
  },
  {
    id: "d3a_45",
    deck: "de03",
    label: "Câu 45",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `SINHVIEN(MASV, hoten, namsinh)` chứa các thông tin về sinh viên bao gồm mã số sinh viên, họ tên và năm sinh. Câu lệnh nào sau đây sinh ra lỗi?",
    options: [
      "Tất cả các câu lệnh đều sinh ra lỗi",
      "SELECT MASV, hoten\nFROM SINHVIEN\nGROUP BY MASV HAVING NAMSINH = 1980;",
      "SELECT MASV, hoten\nFROM SINHVIEN\nWHERE HOTEN LIKE %Diem%;",
      "SELECT MASV, count(*)\nFROM SINHVIEN\nWHERE NAMSINH = (Select MAX(NAMSINH) from SINHVIEN);"
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation: "Cả 3 câu SQL đều lỗi: (B) `hoten` và `NAMSINH` không nằm trong `GROUP BY` hay hàm tổng hợp; (C) thiếu dấu nháy đơn bao chuỗi `'%Diem%'`; (D) trộn cột `MASV` với hàm tổng hợp `count(*)` mà không có `GROUP BY MASV`."
  }
];
