window.CSDL_DE06 = [
  {
    id: "d6_1",
    deck: "de06",
    label: "Câu 1",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ thuốc `THUOC(MT, tenthuoc, nhaSX, chidinh, solo, ngaySX, ngayHH)`. Quan hệ này lưu các thông tin về các loại thuốc bao gồm mã số thuốc, tên thuốc, nhà sản xuất, chỉ định dùng thuốc, số lô sản xuất. Biết rằng cùng một loại thuốc nhưng sản xuất vào các ngày khác nhau sẽ có số lô khác nhau và tương ứng với mỗi lô sản xuất sẽ có duy nhất một ngày sản xuất và ngày hết hạn. Phụ thuộc hàm nào sau đây thỏa quan hệ đã cho?",
    options: [
      "`MT, solo → ngaySX`",
      "`nhaSX → chidinh`",
      "`MT → solo`",
      "`tenthuoc → solo`"
    ],
    correctIndex: 0,
    explanation: "Tương ứng với mỗi loại thuốc (`MT`) và mỗi số lô (`solo`) sẽ có duy nhất một ngày sản xuất (`ngaySX`) và ngày hết hạn (`ngayHH`), nên `MT, solo → ngaySX` thỏa quan hệ. Các phụ thuộc hàm còn lại đều sai vì cùng một loại thuốc có thể có nhiều lô sản xuất khác nhau."
  },
  {
    id: "d6_2",
    deck: "de06",
    label: "Câu 2",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho CSDL gồm các lược đồ quan hệ sau:\n- `XE_OTO(BienSo, HãngSảnXuất, LoaiXe)`: Mỗi xe có biển số, do hãng nào sản xuất và thuộc 1 loại xe.\n- `CHU_XE(SoCCCD, Họ tên, Dia Chi, số ĐT)`: Mỗi chủ xe có thông tin tương ứng.\n- `SO_HUU(SoCCCD, BienSo, NgayMua)`: Mỗi xe có thể qua nhiều đời chủ sở hữu.\nKhóa chính của quan hệ `SO_HUU` là gì?",
    options: [
      "`SoCCCD, NgayMua`",
      "`SoCCCD, BienSo`",
      "`SoCCCD, BienSo, NgayMua`",
      "`SoCCCD`"
    ],
    correctIndex: 1,
    explanation: "`SO_HUU` là quan hệ sinh ra từ mối kết hợp nhiều–nhiều (N:M) giữa `CHU_XE` (`SoCCCD`) và `XE_OTO` (`BienSo`) kèm thuộc tính mô tả `NgayMua`, nên khóa chính là cặp khóa ngoại `(SoCCCD, BienSo)`."
  },
  {
    id: "d6_3",
    deck: "de06",
    label: "Câu 3",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)`. Trong đó, `Ω = ACBD` và `f = {A → B, BC → D}`. Phụ thuộc hàm suy diễn nào **KHÔNG** đúng?",
    options: [
      "`AB → D`",
      "`AD → BD`",
      "`AC → D`",
      "`AC → B`"
    ],
    correctIndex: 0,
    explanation: "Tính bao đóng `(AB)+ = {A, B}` không chứa `D` (vì không có `C` để áp dụng `BC → D`), nên `AB → D` không suy diễn được. Ngược lại: `(AD)+ = {A, D, B} ⊇ BD`, `(AC)+ = {A, C, B, D} ⊇ B, D`."
  },
  {
    id: "d6_4",
    deck: "de06",
    label: "Câu 4",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ sau (với `manv` là khóa chính của `NHANVIEN`; `mann` là khóa chính của `NGOAINGU`; `manv + mann` là khóa chính và `manv, mann` là khóa ngoại của `TDONN`). Câu lệnh nào sau đây không bị lỗi?",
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
      "`UPDATE tdonn SET manv=4 WHERE manv=1`",
      "`UPDATE tdonn SET manv=3 WHERE manv=2`",
      "`UPDATE tdonn SET manv=1 WHERE manv=3`",
      "Tất cả đều lỗi"
    ],
    correctIndex: 0,
    explanation: "Đổi `manv=1` thành `4` tạo các cặp `(4, 1)` và `(4, 2)`: `manv=4` tồn tại trong `NHANVIEN` và không trùng khóa chính trong `TDONN`. Câu b trùng `(3, 3)`, câu c trùng `(1, 2)` nên đều vi phạm khóa chính."
  },
  {
    id: "d6_5",
    deck: "de06",
    label: "Câu 5",
    topic: "Truy vấn SQL",
    question: "Trong các thao tác sau, thao tác nào được áp dụng để thay đổi cấu trúc của một đối tượng (bảng dữ liệu, ràng buộc ...)?",
    options: [
      "`INSERT`",
      "`ALTER`",
      "`DELETE`",
      "`UPDATE`"
    ],
    correctIndex: 1,
    explanation: "`ALTER` thuộc nhóm DDL dùng để thay đổi cấu trúc đối tượng (thêm/xóa/sửa cột, ràng buộc). `INSERT`, `DELETE`, `UPDATE` thuộc nhóm DML dùng để thao tác trên dữ liệu."
  },
  {
    id: "d6_6",
    deck: "de06",
    label: "Câu 6",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(A, B, C, D, E, F, G)` và tập phụ thuộc hàm `F = {A → BCD, B → D, D → EFG}`. Phụ thuộc hàm nào sau đây thừa?",
    options: [
      "`A → D`",
      "`B → D`",
      "`D → EFG`",
      "`A → B`"
    ],
    correctIndex: 0,
    explanation: "Tách `A → BCD` thành `A → B`, `A → C`, `A → D`. Do đã có `A → B` và `B → D`, theo tính bắc cầu suy ra `A → D`, nên `A → D` là phụ thuộc hàm thừa."
  },
  {
    id: "d6_7",
    deck: "de06",
    label: "Câu 7",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `R` gồm các thuộc tính: `MaTB` (Mã thuê bao), `TB` (tên thuê bao), `SDT` (số điện thoại), `DC` (địa chỉ). Chọn câu đúng sau đây khi tính tổng có bao nhiêu thuê bao trên \"Đường Nguyễn Trãi\"?",
    options: [
      "`SELECT * FROM R GROUP BY TB HAVING DC = 'Đường Nguyễn Trãi'`",
      "`SELECT COUNT(*) FROM R WHERE DC = 'Đường Nguyễn Trãi'`",
      "`SELECT * FROM R WHERE DC = 'Đường Nguyễn Trãi'`",
      "`SELECT * FROM R`"
    ],
    correctIndex: 1,
    explanation: "Để đếm số lượng thuê bao thỏa điều kiện địa chỉ, ta dùng hàm kết tập `COUNT(*)` kết hợp mệnh đề lọc `WHERE DC = 'Đường Nguyễn Trãi'`."
  },
  {
    id: "d6_8",
    deck: "de06",
    label: "Câu 8",
    topic: "Chuẩn hóa CSDL",
    question: "Cho CSDL gồm lược đồ quan hệ sau:\n`XE_OTO(BienSo, HãngSảnXuất, LoaiXe, SoCCCD, Họ tên, Dia Chi, số ĐT)`: Mỗi xe có biển số, do hãng nào sản xuất, thuộc 1 loại xe và có thông tin tương ứng của người chủ xe.\nLược đồ quan hệ `XE_OTO` vi phạm dạng chuẩn nào?",
    options: [
      "3NF",
      "2NF",
      "BCNF",
      "1NF"
    ],
    correctIndex: 0,
    explanation: "Khóa chính là `BienSo` (1 thuộc tính) nên lược đồ đạt 1NF và 2NF. Tuy nhiên tồn tại phụ thuộc bắc cầu `BienSo → SoCCCD → {Họ tên, Dia Chi, số ĐT}`, nên lược đồ vi phạm dạng chuẩn 3NF."
  },
  {
    id: "d6_9",
    deck: "de06",
    label: "Câu 9",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách:\n- `THELOAI(MaTL, TenTL)`: Gồm mã thể loại, tên thể loại.\n- `TACGIA(MaTG, TenTG, DiachiTG)`: Thông tin tác giả.\n- `SACH(MaSach, TenSach, NamXB, MaTL)`: Thông tin sách, mỗi sách thuộc một thể loại nhất định.\n- `VIET(MaTG, MaSach)`: Cho biết tác giả nào viết quyển sách nào.\nBiểu thức đại số sau đây dùng để trả lời câu hỏi nào?",
    code: "MaTL, TenTL 𝒢 count(MaSach) (THELOAI ⋈ SACH)",
    options: [
      "Tìm số lượng thể loại theo từng quyển sách",
      "Tìm số lượng quyển sách theo từng thể loại",
      "Tìm số lượng quyển sách theo từng tác giả",
      "Tìm số lượng quyển sách được bán ra"
    ],
    correctIndex: 1,
    explanation: "Phép nối tự nhiên `THELOAI ⋈ SACH` ghép mỗi sách với thể loại của nó, sau đó phép gom nhóm `𝒢` nhóm theo `(MaTL, TenTL)` và đếm `count(MaSach)`, cho biết số lượng quyển sách theo từng thể loại."
  },
  {
    id: "d6_10",
    deck: "de06",
    label: "Câu 10",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `DIEMTHI(Ma_Sv, Ma_Mon, Lan_Thi, Diem)` với thể hiện dưới đây. Có phụ thuộc hàm nào sau đây?",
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
      "`Ma_Sv, Ma_Mon, Lan_Thi → Diem`",
      "`Diem → Lan_Thi`",
      "`Ma_Sv, Ma_Mon → Diem`"
    ],
    correctIndex: 1,
    explanation: "Mỗi sinh viên thi một môn ở một lần thi cụ thể chỉ có duy nhất một điểm, nên `Ma_Sv, Ma_Mon, Lan_Thi → Diem` là phụ thuộc hàm đúng. `Ma_Sv, Ma_Mon → Diem` bị vi phạm tại `(SV02, CT185)` có 2 điểm khác nhau là 2 và 7."
  },
  {
    id: "d6_11",
    deck: "de06",
    label: "Câu 11",
    topic: "Truy vấn SQL",
    question: "Cho cơ sở dữ liệu gồm các bảng:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HOADON(SoHD, MaHang, Soluong, Giaban)`\nLệnh SQL sau đây dùng để làm gì?",
    code: "SELECT MaHang, SUM(Soluong*Giaban)\nFROM CHITIET_HOADON a, HOA_DON b\nWHERE a.SoHD = b.SoHD and ThueVAT > 10\nGROUP BY MaHang;",
    options: [
      "Tìm tổng số lượng của từng mặt hàng có ThueVAT trên 10",
      "Tìm tổng thành tiền của từng mặt hàng có ThueVAT trên 10",
      "Tìm tổng thành tiền của từng mặt hàng",
      "Tìm tổng giá bán của từng mặt hàng có ThueVAT trên 10"
    ],
    correctIndex: 1,
    explanation: "`SUM(Soluong*Giaban)` tính tổng thành tiền, kết hợp điều kiện `ThueVAT > 10` và gom nhóm theo `MaHang` nên kết quả là tổng thành tiền của từng mặt hàng có `ThueVAT` trên 10."
  },
  {
    id: "d6_12",
    deck: "de06",
    label: "Câu 12",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho tập phụ thuộc hàm `f = {AB → C, D → EG, C → A, BE → C, BC → D}`. Bao đóng của `BC` là:",
    options: [
      "`BCAD`",
      "`BCADEG`",
      "`BCADE`",
      "`BCAEG`"
    ],
    correctIndex: 1,
    explanation: "Xuất phát từ `{B, C}`: dùng `C → A` được `{B, C, A}`; dùng `BC → D` được `{B, C, A, D}`; dùng `D → EG` được `{B, C, A, D, E, G}` tức `BCADEG`."
  },
  {
    id: "d6_14",
    deck: "de06",
    label: "Câu 14",
    topic: "Mô hình ER & Thiết kế",
    question: "Phát biểu nào sau đây là **SAI**?",
    options: [
      "Sự thông thương giữa các quan hệ được thể hiện qua sự tham chiếu giữa khóa chính và khóa ngoại",
      "Oracle là hệ quản trị cơ sở dữ liệu",
      "Một khóa ngoại của một quan hệ có thể được chọn làm khóa chính của quan hệ đó",
      "Lược đồ cơ sở dữ liệu được hiểu là cấu trúc và tổ chức của cơ sở dữ liệu đó"
    ],
    correctIndex: 2,
    explanation: "Khóa chính được chọn từ tập các khóa dự tuyển (candidate key), không phải chọn tùy ý từ khóa ngoại (vì khóa ngoại có thể chứa giá trị trùng lặp hoặc NULL). Các phát biểu a, b, d đều đúng."
  },
  {
    id: "d6_15",
    deck: "de06",
    label: "Câu 15",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nBiểu thức đại số quan hệ nào cho biết tổng trị giá các mặt hàng đã bán trong năm 2022?",
    options: [
      "`MaHang Π SUM(Soluong*Giaban) (σ Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\" (CHITIET_HD) ⋈ HOA_DON)`",
      "`MaHang Π SUM(Soluong*Giaban) (CHITIET_HD ⋈ σ Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\" (HOA_DON))`",
      "`MaHang 𝒢 SUM(Soluong*Giaban) (CHITIET_HD ⋈ σ Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\" (HOA_DON))`",
      "`MaHang 𝒢 SUM(Soluong*Giaban) (σ Ngaylap >= \"1/1/2022\" ∧ Ngaylap <= \"31/12/2022\" (CHITIET_HD) ⋈ HOA_DON)`"
    ],
    correctIndex: 2,
    explanation: "Cần dùng toán tử gom nhóm/kết tập `𝒢` (không phải phép chiếu `Π`) và lọc thuộc tính `Ngaylap` trên bảng `HOA_DON` (bảng `CHITIET_HD` không có cột `Ngaylap`), sau đó nối tự nhiên với `CHITIET_HD`."
  },
  {
    id: "d6_16",
    deck: "de06",
    label: "Câu 16",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nTìm các `SoHD` có bán mặt hàng “Mì cay” nhưng không có bán mặt hàng “Trà sữa”:",
    options: [
      "`π SoHD (σ TenHang=\"Mì cay\" (MAT_HANG ⋈ CHITIET_HD)) ∖ π SoHD (σ TenHang != \"Trà sữa\" (MAT_HANG ⋈ CHITIET_HD))`",
      "`π SoHD (σ TenHang=\"Mì cay\" (MAT_HANG ⋈ CHITIET_HD)) ∖ π SoHD (σ TenHang=\"Trà sữa\" (MAT_HANG ⋈ CHITIET_HD))`",
      "`π SoHD (σ TenHang=\"Mì cay\" ∧ TenHang != \"Trà sữa\" (MAT_HANG ⋈ CHITIET_HD))`",
      "`π SoHD ((σ TenHang=\"Mì cay\" (MAT_HANG) ∖ σ TenHang=\"Trà sữa\" (MAT_HANG)) ⋈ CHITIET_HD)`"
    ],
    correctIndex: 1,
    explanation: "Phải lấy tập các `SoHD` có bán \"Mì cay\" trừ (phép hiệu `∖`) đi tập các `SoHD` có bán \"Trà sữa\". Nếu lọc `TenHang != \"Trà sữa\"` trên từng dòng chi tiết thì vẫn không loại bỏ được hóa đơn có mua cả hai món."
  },
  {
    id: "d6_17",
    deck: "de06",
    label: "Câu 17",
    topic: "Chuẩn hóa CSDL",
    question: "Cho cơ sở dữ liệu ban đầu gồm các thuộc tính sau: Mã khách sạn, tên khách sạn, địa chỉ khách sạn, số thứ tự phòng, giá phòng, số CMND khách, tên khách, ngày đến, ngày đi:\n`KHACH_SAN(MaKS, TenKS, DiaChi, STTPhong, GiaPhong, SoCMND, HotenKhach, NgayDen, NgayDi)`\nNên chuẩn hóa CSDL trên thành?",
    options: [
      "`KHACH_SAN(MaKS, TenKS, DiaChi, STTPhong, GiaPhong)`, `KHACH(SoCMND, HotenKhach)`, `THUE(SoCMND, STTPhong, NgayDen, NgayDi)`",
      "`KHACH_SAN(MaKS, TenKS, DiaChi)`, `PHONG(STTPhong, MaKS, GiaPhong)`, `THUE(SoCMND, HotenKhach, STTPhong, NgayDen, NgayDi)`",
      "`KHACH_SAN(MaKS, TenKS, DiaChi)`, `PHONG(STTPhong, MaKS, GiaPhong)`, `KHACH(SoCMND, HotenKhach)`, `THUE(SoCMND, STTPhong, NgayDen, NgayDi)`",
      "`KHACH_SAN(MaKS, TenKS, DiaChi, STTPhong)`, `THUEPHONG(SoCMND, HotenKhach, MaKS, GiaPhong, NgayDen, NgayDi)`"
    ],
    correctIndex: 2,
    explanation: "Tách thành 4 quan hệ `KHACH_SAN`, `PHONG`, `KHACH` và `THUE` giúp loại bỏ hoàn toàn dư thừa và phụ thuộc từng phần/bắc cầu (so với câu a còn gộp phòng vào khách sạn, câu b còn để `HotenKhach` trong `THUE`)."
  },
  {
    id: "d6_18",
    deck: "de06",
    label: "Câu 18",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `QUEQUAN` ghi thông tin quê quán sinh viên như bảng dưới đây. Quan hệ `QUEQUAN` có khóa `K = {MaSV}` và thuộc tính không khóa `KhoangCach` phụ thuộc hàm bắc cầu vào khóa, tức `F = {MaSV → Tinh, Tinh → KhoangCach}`. Vậy người ta có thể tách quan hệ này thành 2 quan hệ dạng chuẩn 3NF như sau:",
    tables: [
      {
        title: "QUEQUAN",
        headers: ["MaSV", "HoTenSV", "Tinh", "KhoangCach"],
        rows: [
          ["001", "Lê Văn An", "Vĩnh Long", "30"],
          ["002", "Trần Thiện Bình", "Sóc Trăng", "60"],
          ["003", "Nguyễn Ngọc Châu", "Vĩnh Long", "30"],
          ["004", "Đặng Công Phượng", "Hậu Giang", "60"],
          ["005", "Nguyễn Ngọc Giàu", "Trà Vinh", "90"]
        ]
      }
    ],
    options: [
      "Không tách được",
      "`R1(MaSV, HoTenSV, Tinh)` với khóa là `{MaSV, Tinh}`; `R2(Tinh, KhoangCach)` với khóa là `Tinh`",
      "`R1(MaSV, HoTenSV, Tinh)` với khóa là `MaSV`; `R2(Tinh, KhoangCach)` với khóa là `Tinh`",
      "`R1(MaSV, HoTenSV)` với khóa là `MaSV`; `R2(Tinh, KhoangCach)` với khóa là `Tinh`"
    ],
    correctIndex: 2,
    explanation: "Để khử phụ thuộc bắc cầu `MaSV → Tinh → KhoangCach` và bảo toàn nối không mất mát thông tin, ta tách thành `R1(MaSV, HoTenSV, Tinh)` (khóa `MaSV`) và `R2(Tinh, KhoangCach)` (khóa `Tinh`)."
  },
  {
    id: "d6_19",
    deck: "de06",
    label: "Câu 19",
    topic: "Đại số quan hệ",
    question: "Cho 2 quan hệ `R(A, C)` và `S(B, C, D)` với các thể hiện như sau. Bộ nào sau đây là một bộ trong quan hệ kết quả của phép nối tự nhiên `R ⋈ S` (lược đồ `(A, B, C, D)`)?",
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
      "`(2, 3, 1, 6)`",
      "`(3, 5, 1, 6)`",
      "`(3, 1, 5, 8)`",
      "`(7, 1, 5, 8)`"
    ],
    correctIndex: 2,
    explanation: "Nối tự nhiên theo thuộc tính chung `C`: bộ `(A=3, C=5)` của `R` nối với bộ `(B=1, C=5, D=8)` của `S` tạo ra bộ `(A=3, B=1, C=5, D=8)`, tức `(3, 1, 5, 8)`."
  },
  {
    id: "d6_20",
    deck: "de06",
    label: "Câu 20",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `s = (Ω, f)`. Trong đó, `Ω = CTHRSG` và `f = {CS → G, C → T, RH → C, TH → R, SH → R}`. Khóa của `s` có thể là:",
    options: [
      "`CS`",
      "`CT`",
      "`SH`",
      "`CR`"
    ],
    correctIndex: 2,
    explanation: "`S` và `H` không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào nên mọi khóa đều phải chứa `SH`. Tính bao đóng `(SH)+ = {S, H, R, C, T, G} = Ω`, nên `SH` là khóa duy nhất của `s`."
  },
  {
    id: "d6_21",
    deck: "de06",
    label: "Câu 21",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ cơ sở dữ liệu về các thiên tai:\n`THIEN_TAI(Mã_Thiên_Tai, Tên, ngayBD, ngayKT, Mã_Loại, Tên_Loại, Mã_Tỉnh, Tên_Tỉnh, số_Tiền_Thiệt_Hại)`\nBiết rằng mỗi thiên tai có mã thiên tai, tên, ngày bắt đầu xảy ra, ngày kết thúc và thuộc một loại thiên tai duy nhất. Mỗi loại thiên tai có mã loại và tên loại. Mỗi thiên tai có thể ảnh hưởng đến nhiều tỉnh thành, tương ứng mỗi tỉnh thành thì mỗi thiên tai gây ra một số tiền thiệt hại. Mỗi tỉnh có mã tỉnh và tên tỉnh.\nTập phụ thuộc hàm nào sau đây đúng?",
    options: [
      "`Mã_Thiên_Tai → Tên, ngayBD, ngayKT, Mã_Loại`; `Mã_Tỉnh → Tên_Tỉnh`; `Mã_Loại → Tên_Loại`; `Mã_Thiên_Tai, Mã_Tỉnh → Số_Tiền_Thiệt_Hại`",
      "`Mã_Thiên_Tai → Tên, ngayBD, ngayKT, Mã_Loại, Mã_Tỉnh, Số_Tiền_Thiệt_Hại`; `Mã_Tỉnh → Tên_Tỉnh`; `Mã_Loại → Tên_Loại`",
      "`Mã_Thiên_Tai → Tên, ngayBD, ngayKT, Mã_Loại, Mã_Tỉnh`; `Mã_Tỉnh → Tên_Tỉnh`; `Mã_Loại → Tên_Loại`; `Mã_Thiên_Tai, Mã_Tỉnh → Số_Tiền_Thiệt_Hại`",
      "`Mã_Thiên_Tai → Tên, ngayBD, ngayKT`; `Mã_Thiên_Tai → Mã_Loại`; `Mã_Tỉnh → Tên_Tỉnh, Số_Tiền_Thiệt_Hại`; `Mã_Loại → Tên_Loại`"
    ],
    correctIndex: 0,
    explanation: "Mỗi thiên tai có thể ảnh hưởng nhiều tỉnh nên `Mã_Thiên_Tai` không xác định `Mã_Tỉnh` (loại b, c); số tiền thiệt hại phụ thuộc cả thiên tai lẫn tỉnh nên `Mã_Thiên_Tai, Mã_Tỉnh → Số_Tiền_Thiệt_Hại` (loại d)."
  },
  {
    id: "d6_22",
    deck: "de06",
    label: "Câu 22",
    topic: "Truy vấn SQL",
    question: "Cho cơ sở dữ liệu gồm các bảng `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`, `MAT_HANG(MaHang, TenHang, DonGia)`, `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`, `CHITIET_HOADON(SoHD, MaHang, Soluong, Giaban)`. Câu lệnh dưới đây dùng để làm gì?",
    code: "Select k.*, TongSoTien\nFrom KHACH_HANG k, HOA_DON h, CHITIET_HOADON c\nWhere k.MaKH = h.MaKH and h.SoHD = c.SoHD\nand Soluong >= 2 and TenHang LIKE 'Trà sữa%' and TongSoTien >= 200000;",
    options: [
      "Tìm tổng số tiền mà khách hàng đã mua các mặt hàng 'Trà sữa' với số lượng từ 2 trở lên, và giá trị hóa đơn ít nhất là 200000",
      "Tìm thông tin các khách hàng đã mua các mặt hàng 'Trà sữa' với số lượng từ 2 trở lên, và giá trị hóa đơn ít nhất là 200000",
      "Với các hóa đơn có tổng số tiền từ 200000 trở lên, tìm thông tin các khách hàng và tổng số tiền mà họ đã mua các mặt hàng 'Trà sữa' với số lượng từ 2 trở lên",
      "Tìm thông tin các khách hàng và tổng số tiền mà họ đã mua các mặt hàng 'Trà sữa' với số lượng từ 2 trở lên"
    ],
    correctIndex: 2,
    explanation: "Mệnh đề `SELECT k.*, TongSoTien` hiển thị cả thông tin khách hàng và tổng số tiền, kết hợp đầy đủ 3 điều kiện `TongSoTien >= 200000`, `TenHang LIKE 'Trà sữa%'` và `Soluong >= 2`."
  },
  {
    id: "d6_23",
    deck: "de06",
    label: "Câu 23",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ sau (với `manv` là khóa chính của `NHANVIEN`; `mann` là khóa chính của `NGOAINGU`; `manv + mann` là khóa chính và `manv, mann` là khóa ngoại của `TDONN`). Câu nào sau đây đúng?",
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
      "Trong bảng `TDONN` có thể thay thế ngoại ngữ 3 bằng ngoại ngữ 1",
      "Trong bảng `TDONN` có thể thay thế ngoại ngữ 2 bằng ngoại ngữ 1",
      "Trong bảng `TDONN` có thể thay thế ngoại ngữ 3 bằng ngoại ngữ 2",
      "Trong bảng `TDONN` có thể thay thế ngoại ngữ 3 bằng ngoại ngữ 4"
    ],
    correctIndex: 3,
    explanation: "Thay `mann=3` bằng `4` đổi `(2, 3), (3, 3)` thành `(2, 4), (3, 4)`: `mann=4` có trong `NGOAINGU` và không trùng khóa chính. Các phương án a, b, c lần lượt gây trùng khóa chính `(2, 1)`, `(1, 1)`, `(3, 2)`."
  },
  {
    id: "d6_24",
    deck: "de06",
    label: "Câu 24",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho định nghĩa của bảng người dẫn chương trình `NGUOI_DAN` như sau. Lệnh nào sau đây đúng?",
    code: "CREATE TABLE NGUOI_DAN (\n  MA_ND CHAR(2) PRIMARY KEY,\n  hoten VARCHAR(20) NOT NULL,\n  phai CHAR(1) CHECK (PHAI IN ('F', 'M'))\n);",
    options: [
      "`INSERT INTO NGUOI_DAN(MA_ND, phai) VALUES ('01', 'M');`",
      "`INSERT INTO NGUOI_DAN VALUES ('01', 'Nguyễn Ánh', '0');`",
      "`INSERT INTO NGUOI_DAN VALUES ('01', 'Nguyễn Ánh');`",
      "`INSERT INTO NGUOI_DAN(MA_ND, hoten) VALUES ('01', 'Nguyễn Ánh')`"
    ],
    correctIndex: 3,
    explanation: "Câu a thiếu `hoten` (`NOT NULL`); câu b sai ràng buộc `CHECK` vì `'0'` không thuộc `('F', 'M')`; câu c thiếu giá trị cho cột thứ 3 khi không chỉ định danh sách cột. Câu d hợp lệ vì `phai` được phép nhận `NULL`."
  },
  {
    id: "d6_25",
    deck: "de06",
    label: "Câu 25",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho cơ sở dữ liệu gồm các bảng:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HOADON(SoHD, MaHang, Soluong, Giaban)`\nGiả sử các bảng trên đều đã có đặt ràng buộc toàn vẹn khóa ngoại (không dùng `ON DELETE CASCADE`/`SET NULL`) và đã có dữ liệu. Để xóa các dòng trong bảng `HOADON` có tỷ lệ thuế VAT dưới 10%, dùng lệnh nào dưới đây?",
    options: [
      "Tất cả đều sai",
      "`Delete On HOADON Where ThueVAT < 10;`",
      "`Delete HOADON Where ThueVAT < 10;`",
      "`Delete From HOADON Where ThueVAT < 10;`"
    ],
    correctIndex: 0,
    explanation: "Do `CHITIET_HOADON` đang tham chiếu khóa ngoại `SoHD` tới `HOA_DON` mà không dùng `ON DELETE CASCADE/SET NULL`, không thể xóa trực tiếp các dòng trong bảng hóa đơn khi còn dữ liệu chi tiết tham chiếu đến (phải xóa ở `CHITIET_HOADON` trước). Vì vậy tất cả đều sai."
  },
  {
    id: "d6_26",
    deck: "de06",
    label: "Câu 26",
    topic: "Chuẩn hóa CSDL",
    question: "Cho quan hệ `QUEQUAN` ghi thông tin quê quán sinh viên như bảng sau. Quan hệ `QUEQUAN` có khóa `K = {MaSV}`. Vậy quan hệ này không thỏa dạng chuẩn nào sau đây (ở mức thấp nhất)?",
    tables: [
      {
        title: "QUEQUAN",
        headers: ["MaSV", "HoTenSV", "Tinh", "KhoangCach"],
        rows: [
          ["001", "Lê Văn An", "Vĩnh Long", "30"],
          ["002", "Trần Thiện Bình", "Sóc Trăng", "60"],
          ["003", "Nguyễn Ngọc Châu", "Vĩnh Long", "30"],
          ["004", "Đặng Công Phượng", "Hậu Giang", "60"],
          ["005", "Nguyễn Ngọc Giàu", "Trà Vinh", "90"]
        ]
      }
    ],
    options: [
      "BCNF",
      "2NF",
      "1NF",
      "3NF"
    ],
    correctIndex: 3,
    explanation: "Quan hệ đạt 1NF (thuộc tính nguyên tố) và 2NF (khóa chỉ có 1 thuộc tính `MaSV`), nhưng có phụ thuộc bắc cầu `MaSV → Tinh → KhoangCach`, nên dạng chuẩn thấp nhất mà quan hệ không thỏa là 3NF."
  },
  {
    id: "d6_27",
    deck: "de06",
    label: "Câu 27",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Khóa trong một quan hệ được quy định:",
    options: [
      "Có thể có nhiều khóa chính trong một quan hệ",
      "Thuộc tính vừa nằm ở vế trái, vừa nằm ở vế phải của phụ thuộc hàm chắc chắn không thuộc vào khóa",
      "Chỉ duy nhất gồm một thuộc tính",
      "Thuộc tính của khóa được xác định gồm những thuộc tính luôn nằm ở vế trái của phụ thuộc hàm, thuộc tính không tham gia phụ thuộc hàm, và có thể là thuộc tính nằm cả vế trái và vế phải"
    ],
    correctIndex: 3,
    explanation: "Theo thuật toán tìm khóa: các thuộc tính chỉ ở vế trái hoặc không xuất hiện trong tập phụ thuộc hàm luôn thuộc mọi khóa (tập nguồn), kết hợp với một tập con các thuộc tính xuất hiện ở cả hai vế (tập trung gian)."
  },
  {
    id: "d6_28",
    deck: "de06",
    label: "Câu 28",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho quan hệ `R(A, B, C, D, E, F, G, H)` với các phụ thuộc hàm: `CH → G`, `A → BC`, `B → CFH`, `E → A`, `F → EG`. `R` có bao nhiêu khóa ứng viên?",
    options: [
      "5",
      "6",
      "3",
      "4"
    ],
    correctIndex: 3,
    explanation: "`D` không xuất hiện ở vế phải nào nên mọi khóa đều chứa `D`; `G` chỉ ở vế phải nên không thuộc khóa nào. Kiểm tra bao đóng: `(AD)+ = (BD)+ = (ED)+ = (FD)+ = ABCDEFGH`, trong khi `(DCH)+ = CDGH`. Vậy `R` có đúng 4 khóa ứng viên: `AD`, `BD`, `ED`, `FD`."
  },
  {
    id: "d6_29",
    deck: "de06",
    label: "Câu 29",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho các quan hệ sau (với `manv` là khóa chính của `NHANVIEN`; `mann` là khóa chính của `NGOAINGU`; `manv + mann` là khóa chính và `manv, mann` là khóa ngoại của `TDONN`). Câu nào sau đây đúng?",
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
      "Có thể xóa nhân viên tên NHAT trong quan hệ `NHANVIEN`",
      "Có thể xóa nhân viên tên TU trong quan hệ `NHANVIEN`",
      "Có thể xóa nhân viên tên NHI trong quan hệ `NHANVIEN`",
      "Có thể xóa nhân viên tên TAM trong quan hệ `NHANVIEN`"
    ],
    correctIndex: 1,
    explanation: "Nhân viên `TU` có `manv = 4` không được tham chiếu bởi bất kỳ dòng nào trong `TDONN`, nên có thể xóa mà không vi phạm toàn vẹn tham chiếu. Các nhân viên `1, 2, 3` đều đang có mặt trong `TDONN`."
  },
  {
    id: "d6_30",
    deck: "de06",
    label: "Câu 30",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu gồm các quan hệ:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nBiểu thức đại số quan hệ sau dùng để làm gì?",
    code: "π TongSoTien (σ SoHD='12345'(HOA_DON) ⋈ σ SoDT='0918999888'(KHACH_HANG))",
    options: [
      "Tìm tổng số tiền của khách hàng có số điện thoại '0918999888' đã có mua hàng trong hóa đơn số '12345'",
      "Tìm số hóa đơn của khách hàng có số điện thoại '0918999888'",
      "Tìm tổng số tiền của khách hàng có số điện thoại '0918999888' chưa mua hàng trong hóa đơn số '12345'",
      "Tìm tổng số tiền của khách hàng có số điện thoại '0918999888'"
    ],
    correctIndex: 0,
    explanation: "Biểu thức chọn hóa đơn `SoHD='12345'`, chọn khách hàng có `SoDT='0918999888'`, nối tự nhiên theo `MaKH` rồi chiếu lên `TongSoTien`."
  },
  {
    id: "d6_31",
    deck: "de06",
    label: "Câu 31",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ quan hệ `LICH_THI(MaSV, Hoten, MaMon, Tenmon, HK, NK, Ngaythi, GioBatDau, Phongthi)`. Sinh viên thi các môn trong học kỳ, niên khóa vào ngày, giờ và phòng nào đó. Nếu khóa chính là `(MaSV, MaMon, HK, NK)`, phụ thuộc hàm nào dưới đây là phụ thuộc hàm từng phần?",
    options: [
      "`MaMon → Ngaythi`",
      "`MaSV → Hoten`",
      "`MaSV, MaMon → Phongthi`",
      "`MaSV, MaMon → Tenmon`"
    ],
    correctIndex: 1,
    explanation: "`MaSV` là tập con thực sự của khóa chính `(MaSV, MaMon, HK, NK)` và `MaSV → Hoten` đúng về mặt ngữ nghĩa, nên `MaSV → Hoten` là phụ thuộc hàm từng phần (câu a và c không phải phụ thuộc hàm đúng vì ngày/phòng thi còn phụ thuộc học kỳ, niên khóa; câu d thừa thuộc tính `MaSV` ở vế trái)."
  },
  {
    id: "d6_32",
    deck: "de06",
    label: "Câu 32",
    topic: "Truy vấn SQL",
    question: "Cho lược đồ CSDL:\n- `LOAITAISAN(MaLoai, TenLoai)`\n- `TAISAN(MaTS, TenTS, GiaTri, MaLoai)`\n- `CHUSOHUU(SoCCCD, HoTen, GioiTinh, DiaChi)`\n- `SOHUU(SoCCCD, MaTS, NamSoHuu)`\nCâu lệnh SQL sau đây dùng để trả lời câu hỏi nào?",
    code: "SELECT b.*\nFROM LOAITAISAN a, TAISAN b\nWHERE a.MaLoai = b.MaLoai and TenLoai = \"Cây cảnh\"",
    options: [
      "Tìm những tài sản thuộc loại Cây cảnh",
      "Tìm những tài sản có tên là Cây cảnh",
      "Tìm tất cả tài sản, trong đó có tài sản tên là Cây cảnh",
      "Tìm những tài sản mà không thuộc loại Cây cảnh"
    ],
    correctIndex: 0,
    explanation: "Câu lệnh nối `LOAITAISAN` với `TAISAN` theo `MaLoai`, lọc theo `TenLoai = \"Cây cảnh\"` và chọn `b.*` (thông tin tài sản), tức tìm những tài sản thuộc loại Cây cảnh."
  },
  {
    id: "d6_33",
    deck: "de06",
    label: "Câu 33",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho CSDL gồm các lược đồ quan hệ sau:\n- `SACH(MãSách, Tên sách, số trang, Nhà xuất bản)`\n- `NGUOI_MUON(MãNM, Họ tên, email, số ĐT)`\n- `MUON_SACH(MãNM, MãSách, Ngày mượn, Ngày trả)`\nMỗi quyển sách có thể được mượn/trả nhiều lần. Thời hạn trả tối đa là 7 ngày và tối thiểu là 1 ngày tính từ ngày mượn.\nKhóa chính của `MUON_SACH` là gì?",
    options: [
      "`MãNM, MãSách`",
      "`MãNM, MãSách, Ngày trả`",
      "`MãNM, MãSách, Ngày mượn, Ngày trả`",
      "`MãNM, MãSách, Ngày mượn`"
    ],
    correctIndex: 3,
    explanation: "Một người có thể mượn cùng một quyển sách nhiều lần vào các ngày khác nhau (nhưng tối thiểu 1 ngày mới trả nên không trùng `Ngày mượn`), còn `Ngày trả` có thể `NULL` khi chưa trả nên không thể nằm trong khóa chính. Do đó khóa chính là `(MãNM, MãSách, Ngày mượn)`."
  },
  {
    id: "d6_34",
    deck: "de06",
    label: "Câu 34",
    topic: "Truy vấn SQL",
    question: "Cho cơ sở dữ liệu gồm các lược đồ:\n- `NHANVIEN(MANV, HOTEN, PHAI, NGAYSINH, CONGVIEC, LUONG, PHUCAP, MAPHONG)`\n- `PHONG(MAPHONG, TENPHONG, TRUONGPHONG)`\n- `NGOAINGU(MANN, TENNN)`\n- `TDONN(MANV, MANN, TRINHDO)`\nHãy cho biết mã và họ tên của nhân viên làm công việc trợ lý và không biết ngoại ngữ nào. Câu nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "select manv, hoten\nfrom nhanvien a, tdonn b\nwhere a.manv=b.manv\nand a.congviec='Tro ly'\nand b.mann is null",
      "select manv, hoten\nfrom nhanvien\nwhere congviec='Tro ly'\nmanv not in (select manv from tdonn)",
      "select manv, hoten\nfrom nhanvien\nwhere congviec='Tro ly'\nand manv not in (select manv from tdonn)",
      "select manv, hoten\nfrom nhanvien\nwhere congviec='Tro ly'\nand manv <> (select manv from tdonn)"
    ],
    correctIndex: 2,
    explanation: "Câu c đúng cả cú pháp lẫn ngữ nghĩa (dùng `AND` và `NOT IN`). Câu a sai vì nối trong (`a.manv=b.manv`) loại bỏ người chưa có trong `tdonn`; câu b thiếu từ khóa `and`; câu d sai vì dùng `<>` với truy vấn con trả về nhiều dòng."
  },
  {
    id: "d6_35",
    deck: "de06",
    label: "Câu 35",
    topic: "Chuẩn hóa CSDL",
    question: "Lược đồ quan hệ `s = (Ω, f)` nào sau đây thỏa BCNF?",
    options: [
      "`Ω = ABCDGH`, `f = {AB → C, AB → D, AB → GH, D → B}`",
      "`Ω = ABCDGH`, `f = {AB → C, AB → D, AB → GH, G → A}`",
      "`Ω = ABCDGH`, `f = {AB → C, AB → D, AB → GH, H → B}`",
      "`Ω = ABCDGH`, `f = {AB → C, AB → D, AB → GH}`"
    ],
    correctIndex: 3,
    explanation: "Ở câu d, khóa duy nhất là `AB` và mọi phụ thuộc hàm đều có vế trái là siêu khóa `AB` nên thỏa BCNF. Các câu a, b, c lần lượt vi phạm BCNF tại `D → B`, `G → A`, `H → B` vì vế trái không phải siêu khóa."
  },
  {
    id: "d6_36",
    deck: "de06",
    label: "Câu 36",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ `R(U)` với `U = {ABCDEG}` và tập phụ thuộc hàm `F = {B → C; DEG → B; A → D; A → E; A → G}`. Hãy xác định tất cả các khóa `(K)` của `R`?",
    options: [
      "`K = {AD}`",
      "`K = {DEG}`",
      "`K = {A}`",
      "`K = {AB}`"
    ],
    correctIndex: 2,
    explanation: "`A` không xuất hiện ở vế phải nên mọi khóa phải chứa `A`. Tính bao đóng `(A)+`: `A → D, E, G`; `DEG → B`; `B → C`, suy ra `(A)+ = ABCDEG = U`. Do đó khóa duy nhất là `K = {A}`."
  },
  {
    id: "d6_37",
    deck: "de06",
    label: "Câu 37",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho CSDL gồm các lược đồ quan hệ:\n- `SACH(MãSách, Tên sách, số trang, Nhà xuất bản)`\n- `NGUOI_MUON(MãNM, Họ tên, email, số ĐT)`\n- `MUON_SACH(MãNM, MãSách, Ngày mượn, Ngày trả)`\nCSDL này đã được thiết lập ràng buộc khóa chính, khóa ngoại. Trong thư viện hiện có 100 quyển sách (`S1..S100`) và 40 người mượn (`N1..N40`). Nếu có một người mượn vãng lai (thứ 41) đến mượn sách, bạn sẽ làm gì?",
    options: [
      "Nhập vào quan hệ `MUON_SACH` với `MãNM` là `N41` và yêu cầu họ làm thẻ thư viện sau",
      "Nhập vào quan hệ `MUON_SACH` và để trống `MãNM`",
      "Bổ sung vào danh mục người mượn trước khi cho mượn sách",
      "Tất cả đều đúng"
    ],
    correctIndex: 2,
    explanation: "Do `MãNM` trong `MUON_SACH` vừa là thành phần khóa chính (không được để trống) vừa là khóa ngoại tham chiếu `NGUOI_MUON` (giá trị `N41` phải tồn tại trước), nên phải bổ sung người mượn vào `NGUOI_MUON` trước khi ghi nhận mượn sách."
  },
  {
    id: "d6_38",
    deck: "de06",
    label: "Câu 38",
    topic: "Truy vấn SQL",
    question: "Cho các bảng `MONHOC`, `SINHVIEN`, `DIEMTHI` như sau. Sinh viên Hoàng Thùy Linh vừa mới thi lần 2 ở môn Tương tác người máy với số điểm là 7, câu lệnh thêm dữ liệu nào đúng?",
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
      "`Insert into DIEMTHI(Ma_SV,Ma_Mon) values('SV04','CT186',7);`",
      "`Insert into DIEMTHI values('SV04','CT186',2,7);`",
      "`Insert into DIEMTHI(Ma_SV,Ma_Mon,Lan_Thi, Diem) value('SV04','CT186',2,7);`",
      "`Insert into DIEMTHI values('Hoàng Thùy Linh','Tương tác người máy',2,7);`"
    ],
    correctIndex: 1,
    explanation: "Hoàng Thùy Linh có mã `'SV04'`, môn Tương tác người máy có mã `'CT186'`, lần thi `2`, điểm `7`. Câu b đúng cú pháp SQL chuẩn (`VALUES`). Câu a lệch số cột/giá trị, câu c viết sai `value` (thiếu `s`), câu d dùng tên thay vì mã."
  },
  {
    id: "d6_39",
    deck: "de06",
    label: "Câu 39",
    topic: "Chuẩn hóa CSDL",
    question: "Lược đồ quan hệ `s = (Ω, f)` nào sau đây thỏa 3NF?",
    options: [
      "`Ω = ABCDEG`, `f = {AB → C, AC → D, D → EG, G → B, A → D, CG → A}`",
      "`Ω = ABCDEG`, `f = {A → D, A → E, A → G, B → C, DEG → B}`",
      "`Ω = ABCDEGH`, `f = {H → E, AE → H, DG → B, DG → C, A → D, E → C}`",
      "`Ω = TUVXYZ`, `f = {TU → R, V → Z, UZ → T, TX → V, UV → X}`"
    ],
    correctIndex: 3,
    explanation: "Loại các câu a, b, c vì đều vi phạm 3NF: ở a có `D → E` (`D` không là siêu khóa, `E` không thuộc khóa nào); ở b có `B → C` (`B` không là siêu khóa, `C` không thuộc khóa nào); ở c có `E → C` (`E` không là siêu khóa, `C` không thuộc khóa nào). Do đó chỉ có d thỏa 3NF."
  },
  {
    id: "d6_40",
    deck: "de06",
    label: "Câu 40",
    topic: "Truy vấn SQL",
    question: "Cho quan hệ `SINHVIEN(MASV, hoten, namsinh)` và quan hệ `DANGKY(MASV, Mamon, Hocky, Nienkhoa, diem)`. Muốn tìm mã sinh viên chưa đăng ký bất kỳ môn học nào, câu lệnh nào sau đây đúng?",
    isCodeOptions: true,
    options: [
      "SELECT MASV\nFROM SINHVIEN\nMINUS\nSELECT MASV\nFROM DANGKY;",
      "SELECT MASV\nFROM SINHVIEN s LEFT JOIN DANGKY d ON s.MASV=d.MASV\nWHERE Mamon IS NULL;",
      "Tất cả các câu lệnh đều đúng",
      "SELECT MASV\nFROM SINHVIEN WHERE MASV NOT IN\n(SELECT MASV FROM DANGKY);",
      "Tất cả các câu lệnh đều sai"
    ],
    correctIndex: 2,
    explanation: "Cả 3 cách viết (phép hiệu `MINUS`, `LEFT JOIN ... WHERE Mamon IS NULL`, và truy vấn con `NOT IN`) đều là những cách chuẩn để tìm các sinh viên trong `SINHVIEN` chưa xuất hiện trong `DANGKY`."
  },
  {
    id: "d6_41",
    deck: "de06",
    label: "Câu 41",
    topic: "Toàn vẹn & Khóa ngoại",
    question: "Cho lược đồ CSDL quan hệ:\n- `HANGHOA(MH, tenhang, DVT, loaihang)`\n- `KHACHHANG(MAKH, hoten, dchi, sdt)`\n- `HOADON(SHD, ngaylap, MAKH, TongTriGia)`\n- `CHITIETHD(SHD, MH, SL, dongia)` với ràng buộc `SL > 0`, `SHD` và `MH` là các khóa ngoại.\nDựa vào thể hiện dưới đây của `HANGHOA` và `HOADON`, hãy cho biết dòng nào sau đây có thể thêm vào quan hệ `CHITIETHD`?",
    tables: [
      {
        title: "HANGHOA",
        headers: ["MH", "tenhang", "DVT", "loaihang"],
        rows: [
          ["001", "Bút bi", "Hộp", "Văn phong phẩm"],
          ["002", "Tập", "chục", "Văn phong phẩm"],
          ["003", "Lego", "hộp", "Trò chơi"]
        ]
      },
      {
        title: "HOADON",
        headers: ["SHD", "ngaylap", "MAKH", "TongTriGia"],
        rows: [
          ["HD001", "01/01/21", "KH001", "1000000"],
          ["HD002", "02/11/20", "KH02", "500000"]
        ]
      }
    ],
    options: [
      "`('HD001', '003', 0, 5000)`",
      "`('HD001', '001', 10, 5000)`",
      "`('HD003', '003', 10, 5000)`",
      "`('HD002', '004', 10, 5000)`"
    ],
    correctIndex: 1,
    explanation: "`('HD001', '001', 10, 5000)` thỏa đầy đủ khóa ngoại (`HD001` có trong `HOADON`, `001` có trong `HANGHOA`) và ràng buộc `SL = 10 > 0`. Câu a sai `SL = 0`, câu c sai `HD003`, câu d sai `004`."
  },
  {
    id: "d6_43",
    deck: "de06",
    label: "Câu 43",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nTìm tên, địa chỉ và số điện thoại của các khách hàng có mua cả hai mặt hàng “Mì cay” và “Trà sữa”:",
    options: [
      "`π TenKH, DiaChi, SoDT (σ TenHang=\"Mì cay\"(MAT_HANG) ⋈ CHITIET_HD ⋈ HOA_DON ⋈ KHACH_HANG) ∩ π TenKH, DiaChi, SoDT (σ TenHang=\"Trà sữa\"(MAT_HANG) ⋈ CHITIET_HD ⋈ HOA_DON ⋈ KHACH_HANG)`",
      "`π TenKH, DiaChi, SoDT (σ TenHang=\"Mì cay\"(MAT_HANG) ⋈ CHITIET_HD ⋈ HOA_DON ⋈ KHACH_HANG) ∪ π TenKH, DiaChi, SoDT (σ TenHang=\"Trà sữa\"(MAT_HANG) ⋈ CHITIET_HD ⋈ HOA_DON ⋈ KHACH_HANG)`",
      "`π TenKH, DiaChi, SoDT (σ TenHang=\"Mì cay\" ∧ TenHang=\"Trà sữa\"(MAT_HANG) ⋈ CHITIET_HD ⋈ HOA_DON ⋈ KHACH_HANG)`",
      "`π TenKH, DiaChi, SoDT (KHACH_HANG ⋈ σ TenHang=\"Mì cay\"(MAT_HANG) ⋈ CHITIET_HD ⋈ HOA_DON) ∩ π TenKH, DiaChi, SoDT (KHACH_HANG ⋈ σ TenHang=\"Trà sữa\"(MAT_HANG) ⋈ CHITIET_HD ⋈ HOA_DON)`"
    ],
    correctIndex: 0,
    explanation: "Cần dùng phép giao (`∩`) giữa tập khách hàng mua \"Mì cay\" và tập khách hàng mua \"Trà sữa\", đồng thời thực hiện chuỗi phép nối theo đúng thứ tự thuộc tính chung `MAT_HANG ⋈ CHITIET_HD ⋈ HOA_DON ⋈ KHACH_HANG` (tránh tích Đề-các `KHACH_HANG × MAT_HANG` như câu d)."
  },
  {
    id: "d6_44",
    deck: "de06",
    label: "Câu 44",
    topic: "Đại số quan hệ",
    question: "Cho CSDL quản lý sách:\n- `THELOAI(MaTL, TenTL)`\n- `TACGIA(MaTG, TenTG, DiachiTG)`\n- `SACH(MaSach, TenSach, NamXB, MaTL)`\n- `VIET(MaTG, MaSach)`\nBiểu thức đại số nào sau đây dùng để trả lời cho câu hỏi “Tìm những quyển sách nào thuộc thể loại tiểu thuyết được xuất bản năm 2023”?",
    options: [
      "`σ MaTL=\"Tiểu thuyết\" ∧ NamXB=2023 (THELOAI) ⋈ SACH`",
      "`π TenTL=\"Tiểu thuyết\" (THELOAI) ⋈ π NXB=2023 (SACH)`",
      "`σ MaTL=\"Tiểu thuyết\" ∧ NamXB=2023 (SACH)`",
      "`π MaTL (σ TenTL=\"Tiểu thuyết\" (THELOAI)) ⋈ σ NXB=2023 (SACH)`"
    ],
    correctIndex: 3,
    explanation: "Phải lọc tên thể loại trên `TenTL` (không phải `MaTL`) bằng phép chọn `σ` (không phải `π`), chiếu lấy `MaTL` rồi nối tự nhiên với tập sách đã lọc theo năm xuất bản 2023."
  },
  {
    id: "d6_45",
    deck: "de06",
    label: "Câu 45",
    topic: "Đại số quan hệ",
    question: "Cho hai quan hệ `R(A, B)` và `S(B, C, D)` với các thể hiện như sau. Bộ nào sau đây là một bộ trong quan hệ kết quả của `R` nối kết theta với `S` với điều kiện `R.A > S.C`, biết rằng quan hệ kết quả có lược đồ `(A, R.B, S.B, C, D)`?",
    tables: [
      {
        title: "R(A, B)",
        headers: ["A", "B"],
        rows: [
          ["1", "2"],
          ["3", "4"],
          ["5", "6"]
        ]
      },
      {
        title: "S(B, C, D)",
        headers: ["B", "C", "D"],
        rows: [
          ["2", "4", "6"],
          ["4", "6", "8"],
          ["4", "7", "9"]
        ]
      }
    ],
    options: [
      "`(5, 6, 2, 4, 6)`",
      "`(3, 4, 5, 7, 9)`",
      "`(1, 2, 2, 4, 6)`",
      "`(3, 4, 2, 4, 6)`"
    ],
    correctIndex: 0,
    explanation: "Kiểm tra điều kiện `R.A > S.C`: chỉ duy nhất cặp `R(5, 6)` và `S(2, 4, 6)` thỏa `5 > 4`, tạo ra bộ kết quả `(5, 6, 2, 4, 6)`."
  },
  {
    id: "d6_46",
    deck: "de06",
    label: "Câu 46",
    topic: "Chuẩn hóa CSDL",
    question: "Cho CSDL gồm lược đồ quan hệ sau:\n`XE_OTO(BienSo, HãngSảnXuất, LoaiXe, SoCCCD, Họ tên, Dia Chi, số ĐT)`\nLược đồ quan hệ trên nên tách ra thành các quan hệ nào?",
    options: [
      "`XE_OTO(BienSo, HãngSảnXuất, LoaiXe, SoCCCD)` và `CHU_XE(SoCCCD, Họ tên, Dia Chi, số ĐT)`",
      "`XE_OTO(BienSo, HãngSảnXuất, LoaiXe)`, `CHU_XE(SoCCCD, Họ tên, Dia Chi, số ĐT)` và `SO_HUU(SoCCCD, BienSo)`",
      "`XE_OTO(BienSo, HãngSảnXuất, LoaiXe)` và `CHU_XE(SoCCCD, Họ tên, Dia Chi, số ĐT)`",
      "Tất cả sai"
    ],
    correctIndex: 0,
    explanation: "Vì `BienSo → SoCCCD → {Họ tên, Dia Chi, số ĐT}` (phụ thuộc bắc cầu), tách thành `XE_OTO(BienSo, HãngSảnXuất, LoaiXe, SoCCCD)` và `CHU_XE(SoCCCD, Họ tên, Dia Chi, số ĐT)` vừa đạt 3NF vừa đảm bảo nối không mất mát thông tin qua `SoCCCD`."
  },
  {
    id: "d6_47",
    deck: "de06",
    label: "Câu 47",
    topic: "Chuẩn hóa CSDL",
    question: "Cho lược đồ cơ sở dữ liệu về các thiên tai:\n`THIEN_TAI(Mã_Thiên_Tai, Tên, ngayBD, ngayKT, Mã_Loại, Tên_Loại, Mã_Tỉnh, Tên_Tỉnh, số_Tiền_Thiệt_Hại)`\nBiết rằng mỗi thiên tai có mã, tên, ngày bắt đầu, ngày kết thúc và thuộc một loại thiên tai duy nhất; mỗi thiên tai có thể ảnh hưởng đến nhiều tỉnh thành và gây ra số tiền thiệt hại tương ứng; mỗi tỉnh có mã tỉnh và tên tỉnh.\nPhụ thuộc hàm nào là phụ thuộc hàm từng phần?",
    options: [
      "`Mã_Thiên_Tai → Mã_Loại`",
      "`Mã_Thiên_Tai → Tên, ngayBD, ngayKT`",
      "`Mã_Tỉnh → Tên_Tỉnh`",
      "Tất cả là Phụ thuộc hàm từng phần"
    ],
    correctIndex: 3,
    explanation: "Khóa chính của `THIEN_TAI` là `(Mã_Thiên_Tai, Mã_Tỉnh)`. Cả ba phụ thuộc hàm a, b, c đều có vế trái là tập con thực sự của khóa chính và vế phải là thuộc tính không khóa, nên tất cả đều là phụ thuộc hàm từng phần."
  },
  {
    id: "d6_48",
    deck: "de06",
    label: "Câu 48",
    topic: "Phụ thuộc hàm & Khóa",
    question: "Cho lược đồ quan hệ với tập phụ thuộc hàm `F = {A → C, B → H, CG → HI, AB → I}`. Phụ thuộc hàm `AB → CH` có thể được suy diễn từ `F` không? (hay nói cách khác, có thể chứng minh `AB → CH` từ `F` không?)",
    options: [
      "Không",
      "Có"
    ],
    correctIndex: 1,
    explanation: "Từ `A → C` và `B → H`, ta có bao đóng `(AB)+ = {A, B, C, H, I}` chứa `CH` (hoặc áp dụng luật tăng trưởng và hợp trên `A → C` và `B → H`), nên `AB → CH` suy diễn được từ `F`."
  },
  {
    id: "d6_49",
    deck: "de06",
    label: "Câu 49",
    topic: "Đại số quan hệ",
    question: "Cho cơ sở dữ liệu:\n- `KHACH_HANG(MaKH, TenKH, DiaChi, SoDT)`\n- `MAT_HANG(MaHang, TenHang, DonGia)`\n- `HOA_DON(SoHD, Ngaylap, ThueVAT, TongSoTien, MaKH)`\n- `CHITIET_HD(SoHD, MaHang, Soluong, Giaban)`\nBiểu thức đại số quan hệ sau dùng để làm gì?",
    code: "π SoHD, MaHang (CHITIET_HD) ÷ π MaHang (σ TenHang=\"Mì cay\" (MAT_HANG))",
    options: [
      "Tìm các hóa đơn có mua tất cả các mặt hàng Mì cay",
      "Tìm các hóa đơn không có mua các mặt hàng Mì cay",
      "Tìm các hóa đơn chỉ mua các mặt hàng Mì cay",
      "Tìm các hóa đơn có mua các mặt hàng Mì cay"
    ],
    correctIndex: 0,
    explanation: "Phép chia đại số quan hệ (`÷` hay `/`) trả về các `SoHD` xuất hiện cùng với **mọi** `MaHang` trong tập các mặt hàng có `TenHang = \"Mì cay\"`, tức các hóa đơn có mua tất cả các mặt hàng Mì cay."
  },
  {
    id: "d6_50",
    deck: "de06",
    label: "Câu 50",
    topic: "Đại số quan hệ",
    question: "Cho 2 quan hệ `R` và `S`. `A` là một thuộc tính của `R`. Biểu thức đại số quan hệ `σ A='a' (R ⋈ S)` tương đương biểu thức nào sau đây? Biết rằng `R ⋈ S` tương đương `R` nối kết theta với `S` theo 1 điều kiện nào đó.",
    options: [
      "`σ A='a'(R) ⋈ S`",
      "`R`",
      "`σ A='a'(S)`",
      "`σ A='a'(R)`"
    ],
    correctIndex: 0,
    explanation: "Vì `A` chỉ là thuộc tính của quan hệ `R`, theo quy tắc tối ưu hóa đẩy phép chọn xuống trước phép nối, ta có `σ A='a'(R ⋈ S) ≡ σ A='a'(R) ⋈ S`."
  }
];
