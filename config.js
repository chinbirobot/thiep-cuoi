/* =========================================================
   THÔNG TIN ĐÁM CƯỚI — CHỈ CẦN SỬA FILE NÀY
   Cả 3 mẫu thiệp đều đọc chung thông tin ở đây.

   Mỗi mẫu có 2 bản, theo đúng thiệp giấy:
     • Bản NHÀ TRAI (mặc định):  mau-1-truyen-thong.html
     • Bản NHÀ GÁI:              mau-1-truyen-thong.html?ben=gai
   Trang gui-thiep.html tự gắn ?ben=gai khi chọn "Nhà gái".

   Chỗ có chữ [SỬA] là còn thiếu thông tin, điền vào khi có.
   ========================================================= */
window.WEDDING = {
  groom: {
    name: "Hoàng Văn Quản",
    shortName: "Hoàng Quản",
    role: "Chú rể",
    house: "Nhà trai",
    parents: ["Ông Hoàng Văn Quân", "Bà Hoàng Thị Mơ"],
    hometown: "P. Vĩnh Phúc - T. Phú Thọ",
    phone: "",                         // [SỬA] số điện thoại / Zalo chú rể, ví dụ "0912345678"
    photo: "images/groom.jpg",
  },
  bride: {
    name: "Mai Hoàng Thùy An",
    shortName: "Thùy An",
    role: "Cô dâu",
    house: "Nhà gái",
    parents: ["Bà Hứa Thị Bích Thịnh"],
    hometown: "P. Linh Sơn - T. Thái Nguyên",
    phone: "",                         // [SỬA]
    photo: "images/bride.jpg",
  },

  /* ---------- Thông tin riêng từng bên ---------- */
  sides: {
    // BẢN NHÀ TRAI — 100 thiệp
    trai: {
      date: "2026-12-27T11:00",        // giờ tiệc (dùng cho đếm ngược + lịch)
      lunarDate: "Tức ngày 19 tháng 11 năm Bính Ngọ",
      ceremony: "Lễ Thành Hôn",
      events: [
        {
          title: "Lễ Thành Hôn",
          side: "Nhà Trai",
          time: "10:30 — Chủ Nhật, 27/12/2026",
          place: "Tại tư gia nhà trai",
          address: "Tổ dân phố Gò Nọi, Phường Vĩnh Phúc, Tỉnh Phú Thọ",
          map: "https://maps.app.goo.gl/PH1pHWqwh9rn44dg9",
        },
        {
          title: "Tiệc Cưới",
          side: "Nhà Trai",
          time: "11:00 — Chủ Nhật, 27/12/2026",
          place: "Tổ dân phố Gò Nọi",
          address: "Phường Vĩnh Phúc, Tỉnh Phú Thọ",
          map: "https://maps.app.goo.gl/PH1pHWqwh9rn44dg9",
        },
      ],
      mapEmbedQuery: "21.322092,105.578558",
    },

    // BẢN NHÀ GÁI — 200 thiệp
    gai: {
      date: "2026-12-26T09:30",
      lunarDate: "Tức ngày 18 tháng 11 năm Bính Ngọ",
      ceremony: "Lễ Ăn Hỏi",
      events: [
        {
          title: "Lễ Ăn Hỏi",
          side: "Nhà Gái",
          time: "08:00 — Thứ Bảy, 26/12/2026",
          place: "Tại tư gia nhà gái",
          address: "Phường Linh Sơn, Tỉnh Thái Nguyên",
          map: "https://maps.app.goo.gl/esxYFMiv1RBCzZB4A",
        },
        {
          title: "Tiệc Cưới",
          side: "Nhà Gái",
          time: "09:30 — Thứ Bảy, 26/12/2026",
          place: "Khu đô thị Danko (gần khu vực nhạc nước)",
          address: "Phường Linh Sơn, Tỉnh Thái Nguyên",
          map: "https://maps.app.goo.gl/esxYFMiv1RBCzZB4A",
        },
      ],
      mapEmbedQuery: "21.623887,105.836270",
    },
  },

  coverPhoto: "images/cover.jpg",
  album: [
    "images/a01.jpg", "images/a02.jpg", "images/a03.jpg", "images/a04.jpg",
    "images/a05.jpg", "images/a06.jpg", "images/a07.jpg", "images/a08.jpg",
    "images/a09.jpg", "images/a10.jpg", "images/a11.jpg", "images/a12.jpg",
    "images/a13.jpg", "images/a14.jpg", "images/a15.jpg", "images/a16.jpg",
    "images/a17.jpg", "images/a18.jpg",
  ],

  quote: "Sự hiện diện của quý vị là lời chúc ý nghĩa nhất với gia đình chúng tôi.",

  // Nhạc nền: bỏ file mp3 vào thư mục music/ rồi ghi đường dẫn, ví dụ: "music/nhac-cuoi.mp3".
  // Để trống "" thì ẩn nút nhạc.
  music: "",

  // Hộp mừng cưới (mã QR VietQR tự tạo từ số tài khoản).
  // Mã ngân hàng: VCB, TCB, MB, ICB (VietinBank), BIDV, VBA (Agribank), ACB, TPB, VPB...
  // Chưa có số tài khoản nào thì cả mục "Mừng cưới" tự ẩn.
  gifts: [
    { label: "Mừng cưới chú rể", bank: "MB",  account: "", owner: "HOANG VAN QUAN" }, // [SỬA] số TK
    { label: "Mừng cưới cô dâu", bank: "VCB", account: "", owner: "MAI HOANG THUY AN" }, // [SỬA]
  ],

  // Xác nhận tham dự: dán link Google Form. Để trống thì nút mở Zalo chú rể;
  // nếu chưa có cả số điện thoại thì mục này tự ẩn.
  rsvpForm: "",

  /* ---------- BẢN TIẾNG PHÁP: mau-1-francais.html (gửi bạn bên Pháp) ---------- */
  fr: {
    groom: { role: "Le marié", house: "Famille du marié", hometown: "Vĩnh Phúc, province de Phú Thọ, Vietnam" },
    bride: { role: "La mariée", house: "Famille de la mariée", hometown: "Linh Sơn, province de Thái Nguyên, Vietnam" },
    sides: {
      trai: {
        lunarDate: "Soit le 19e jour du 11e mois lunaire de l'année du Cheval (Bính Ngọ)",
        ceremony: "Cérémonie de mariage",
        events: [
          {
            title: "Cérémonie de mariage",
            side: "Famille du marié",
            time: "10h30 — dimanche 27 décembre 2026",
            place: "Au domicile de la famille du marié",
            address: "Quartier Gò Nọi, Vĩnh Phúc, province de Phú Thọ, Vietnam",
            map: "https://maps.app.goo.gl/PH1pHWqwh9rn44dg9",
          },
          {
            title: "Banquet de mariage",
            side: "Famille du marié",
            time: "11h00 — dimanche 27 décembre 2026",
            place: "Quartier Gò Nọi",
            address: "Vĩnh Phúc, province de Phú Thọ, Vietnam",
            map: "https://maps.app.goo.gl/PH1pHWqwh9rn44dg9",
          },
        ],
      },
    },
    quote: "Votre présence est le plus beau des cadeaux pour nous.",
  },
};
