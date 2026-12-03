/* =====================================================================
   FILE DỮ LIỆU CỦA WEBSITE CAO LUẬN  —  CHỈ CẦN SỬA FILE NÀY LÀ ĐỔI ĐƯỢC NỘI DUNG
   ---------------------------------------------------------------------
   - Chữ nằm giữa dấu " " là nội dung hiển thị.
   - Muốn ẨN một mục: xóa cả khối { ... } của mục đó. Mục nào trống thì cả phần đó tự ẩn.
   - Đừng xóa dấu phẩy (,) ở cuối dòng và đừng xóa dấu ngoặc.
   ===================================================================== */

window.SITE = {

  /* ---------- 1. THÔNG TIN CÁ NHÂN ---------- */
  name: "Cao Luận",
  title: "Trader • Đào tạo kỹ thuật",
  tagline: "Chia sẻ công cụ, chỉ báo và kiến thức giao dịch forex cho người mới.",
  bio: "Mình chia sẻ công cụ, chỉ báo và kiến thức giao dịch Forex, vàng theo cách dễ hiểu nhất để người mới có lộ trình rõ ràng và giữ được kỷ luật.",
  avatarShape: "led",                  // led = khung tròn có viền đèn LED chạy quanh | portrait = khung vòm đứng | xóa dòng này = khung tròn viền thường
  avatar: "images/avatar.jpg",
  chips: ["Forex • Vàng", "Kỷ luật • Quản lý vốn"],
  stats: [],                           // chưa có số liệu: để trống. Muốn thêm: { value: "5+", label: "Năm kinh nghiệm" }

  /* ---------- 2. THÔNG TIN LIÊN HỆ ----------
     type: zalo | tiktok | facebook | telegram | whatsapp | youtube | email
     url : link khi bấm. Chỉ có ảnh QR (chưa có link) thì bỏ trống url: bấm vào sẽ hiện ảnh QR.
     qr  : ảnh mã QR – bấm vào sẽ hiện ảnh phóng to
     Khi có số Zalo hoặc link Zalo, thêm  url: "https://zalo.me/số-điện-thoại"  là các nút Zalo mở thẳng.
     Muon them kenh khac: copy mot dong o tren roi sua type, label, url, note. */
  contacts: [
    { type: "zalo",     label: "Zalo", featured: true, note: "Quét mã QR để kết nối", qr: "images/qr-zalo.jpg" },
    { type: "tiktok",   label: "TikTok",   url: "https://tiktok.com/@luantruongtst",                              note: "@luantruongtst" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/share/1XZheiuiJV/?mibextid=wwXIfr",     note: "Facebook Cao Luận" },
    { type: "telegram", label: "Telegram", url: "https://t.me/Luanlatao",                                         note: "@Luanlatao" },
    { type: "email",    label: "Email",    url: "mailto:truongcaoluan.dl@gmail.com",                              note: "truongcaoluan.dl@gmail.com", header: false }
  ],

  /* Nút nổi ở góc màn hình */
  floating: ["zalo"],

  /* ---------- 3. CỘNG ĐỒNG ----------
     Chưa có nhóm nên phần này đang tự ẩn. Khi có, thêm khối dạng:
     { type: "zalo", name: "Tên nhóm", desc: "Mô tả", members: "Miễn phí", url: "https://..." }   */
  communities: [],

  /* ---------- 4. CÔNG CỤ ----------
     icon: trail | indicator | training
     cta.via: "zalo" = nút mở đúng kênh Zalo ở mục liên hệ (hiện QR nếu chưa có link) */
  tools: [
    { icon: "trail",     badge: "Công cụ",  name: "Công cụ Trailing Stop",
      desc: "Tự động dời SL theo giá để bảo vệ lợi nhuận và giảm rủi ro đảo chiều. Có thể đặt thêm TP tùy chọn.",
      image: "images/trailing-stop.jpg",      // bấm vào ảnh trên web sẽ phóng to
      features: [
        "Tự động dời SL",
        "Bảo vệ lợi nhuận",
        "Giảm rủi ro đảo chiều",
        "Thiết lập linh hoạt"
      ],
      cta: { label: "Nhắn Zalo để nhận công cụ", via: "zalo" } },
    { icon: "indicator", badge: "Chỉ báo",  name: "Chỉ báo Mind Maker Trading V5",
      desc: "Chỉ báo hỗ trợ nhận diện xu hướng và điểm vào lệnh trên biểu đồ.",
      image: "images/mind-maker.jpg",
      features: [
        "Kế hoạch lệnh",
        "Vị trí thoát lệnh tốt",
        "Hệ thống EMA 10 / 20 / 50 / 100 / 200",
        "Hệ thống LAD Trading"
      ],
      cta: { label: "Nhắn Zalo để nhận chỉ báo", via: "zalo" } }
  ],

  /* ---------- 5. GIÁO TRÌNH (phần giới thiệu ở trang chủ) ---------- */
  course: {
    title: "Forex cơ bản – Tất tần tật cho người mới",
    desc: "Giáo trình miễn phí, viết như một cuộc trò chuyện: dễ hiểu, ít thuật ngữ, có ví dụ cụ thể. Đọc từ Bài 1 là hiểu được thị trường Forex vận hành thế nào.",
    /* Nút mời học khóa nâng cao (bấm là mở Zalo). Xóa cả khối advanced nếu không cần. */
    advanced: {
      title: "Muốn học khóa nâng cao?",
      desc: "Đã nắm cơ bản và muốn đi tiếp? Nhắn Zalo để mình tư vấn lộ trình phù hợp với bạn.",
      label: "Học khóa nâng cao qua Zalo",
      via: "zalo"
    },
    lessons: [
      { id: "bai-1",  title: "Forex là gì?",                       desc: "Giống như đổi tiền đi du lịch, nhưng ở quy mô lớn." },
      { id: "bai-2",  title: "Cặp tiền & cách đọc giá",            desc: "Vì sao tiền luôn đi theo cặp." },
      { id: "bai-3",  title: "Pip, Lot, Đòn bẩy, Ký quỹ",          desc: "Bốn khái niệm quan trọng, giải thích bằng ví dụ." },
      { id: "bai-4",  title: "Các loại lệnh",                      desc: "Mua, bán, cắt lỗ, chốt lời." },
      { id: "bai-5",  title: "Khi nào thị trường sôi động?",       desc: "Các phiên giao dịch trong ngày." },
      { id: "bai-6",  title: "Đọc giá: tin tức & biểu đồ",         desc: "Nến, xu hướng, hỗ trợ và kháng cự." },
      { id: "bai-7",  title: "Quản lý vốn: giữ tiền để ở lại lâu", desc: "Công thức tính lot, kèm máy tính." },
      { id: "bai-8",  title: "Tâm lý giao dịch",                   desc: "Chuyện giữ bình tĩnh khi thị trường chạy." },
      { id: "bai-9",  title: "Bắt đầu như thế nào?",               desc: "Từng bước từ tài khoản demo." },
      { id: "bai-10", title: "Sai lầm hay gặp & lộ trình học",     desc: "Tránh vết xe đổ của người mới." }
    ]
  },

  /* ---------- 6. HỎI ĐÁP (FAQ) ---------- */
  faq: [
    { q: "Mình mới bắt đầu, nên học từ đâu?",
      a: "Bạn cứ đọc giáo trình miễn phí ở trên, bắt đầu từ Bài 1. Mỗi bài đều ngắn và có ví dụ dễ hiểu. Chỗ nào còn thắc mắc, bạn nhắn mình qua Zalo nhé." },
    { q: "Làm sao để nhận công cụ và chỉ báo?",
      a: "Bạn bấm nút Zalo (quét mã QR để kết bạn) ở đầu trang hoặc ở từng thẻ trong phần Công cụ. Mình sẽ hướng dẫn bạn cách nhận và cài đặt." },
    { q: "Giao dịch Forex có rủi ro không?",
      a: "Có, và khá cao. Bạn có thể mất một phần hoặc toàn bộ số vốn. Vì vậy hãy học kỹ, tập trên tài khoản demo trước và chỉ dùng số tiền bạn sẵn sàng chấp nhận mất. Nội dung trên website chỉ để chia sẻ kiến thức, không phải lời khuyên đầu tư." }
  ],

  /* ---------- 6b. HƯỚNG DẪN ĐĂNG KÝ SÀN + ĐĂNG NHẬP MT5 (nằm trong mục Kết nối) ----------
     video: đường dẫn file video trong thư mục videos/ (hoặc để trống để ẩn khung video).
     Xóa cả khối guides nếu không cần.                                                      */
  guides: {
    title: "Hướng dẫn đăng ký sàn Dupoin",
    sub: "Xem video và làm theo từng bước: đăng ký tài khoản, sau đó đăng nhập vào MT5.",
    /* >>> DÁN LINK ĐĂNG KÝ SÀN CỦA CAO LUẬN VÀO ĐÂY (bắt đầu bằng https://). Có link thì nút hiện ở đầu khung; để trống "" thì nút tự ẩn. <<< */
    signupUrl: "https://dupoin.pro/sd0wr100r",
    signupLabel: "Mở trang đăng ký Dupoin",
    items: [
      {
        tag: "Bước 1",
        tab: "Đăng ký tài khoản",
        title: "Đăng ký tài khoản Dupoin",
        video: "videos/dang-ky-dupoin.mp4",
        steps: [
          "Mở trang đăng ký Dupoin Markets, chọn Quốc gia hoặc khu vực là Vietnam.",
          "Nhập địa chỉ email, gửi mã rồi nhập mã xác nhận nhận được trong hộp thư.",
          "Tick hai ô đồng ý điều khoản và chính sách, sau đó bấm Tiếp theo.",
          "Thiết lập mật khẩu đăng nhập theo yêu cầu hiển thị trên màn hình, nhập lại mật khẩu để xác nhận.",
          "Xác minh tài khoản: điền thông tin cá nhân (họ tên, quốc tịch, giới tính, ngày sinh, nơi sinh, số CMND/CCCD) và tải ảnh giấy tờ lên.",
          "Điền tiếp các mục Địa chỉ cư trú, Kinh nghiệm đầu tư, Thông tin việc làm và Thông tin tài chính (bấm Tiếp theo sau mỗi mục).",
          "Cuối cùng bấm Xác nhận ở hộp thoại Chú ý để gửi đơn, rồi chờ Dupoin duyệt tài khoản."
        ],
        tip: "Điền thông tin thật, đúng với giấy tờ tùy thân. Không chia sẻ mật khẩu cho bất kỳ ai."
      },
      {
        tag: "Bước 2",
        tab: "Đăng nhập MT5",
        title: "Đăng nhập tài khoản trên MT5",
        video: "videos/dang-nhap-mt5.mp4",
        steps: [
          "Cài ứng dụng MetaTrader 5 (có trên CH Play và App Store) rồi mở ứng dụng.",
          "Ở mục Báo giá, bấm Thêm tài khoản giao dịch (dấu +).",
          "Gõ “Dupoin” vào ô tìm broker và chọn Dupoin Markets Ltd.",
          "Chọn Đăng nhập vào tài khoản hiện có.",
          "Nhập số tài khoản ở ô Đăng nhập, nhập mật khẩu, chọn Máy chủ DupoinMarkets-Real và tick Lưu mật khẩu.",
          "Bấm ĐĂNG NHẬP để vào tài khoản."
        ],
        tip: "Số tài khoản và mật khẩu giao dịch do Dupoin cung cấp sau khi tài khoản được duyệt."
      }
    ],
    note: "Giao diện của Dupoin và MetaTrader 5 có thể thay đổi theo thời gian, video chỉ mang tính minh họa. Bạn nên tự tìm hiểu quy định pháp luật nơi mình sinh sống trước khi mở tài khoản, và nhớ giao dịch Forex có rủi ro cao."
  },

  /* ---------- 7. CHÂN TRANG ---------- */
  footerNote: "© 2026 Cao Luận. Mọi quyền được bảo lưu.",
  disclaimer: "Cảnh báo rủi ro: Giao dịch Forex, Vàng và các sản phẩm đòn bẩy tiềm ẩn rủi ro cao và có thể mất toàn bộ vốn. Nội dung trên website chỉ mang tính chia sẻ kiến thức, không phải lời khuyên đầu tư. Hãy tự chịu trách nhiệm với quyết định của mình và tìm hiểu quy định pháp luật tại nơi bạn sinh sống."
};
