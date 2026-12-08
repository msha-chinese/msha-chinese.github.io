/* Vé ra cửa — HSK3 Bài 1 我们去机场接你们 (08/12/2026, bản thử).
   Mỗi câu gắn 1 mục tiêu (g = số thứ tự mục tiêu, tính từ 0). Kiểu câu:
   nghe_tranh: nghe câu (đọc máy) → chọn 1 trong các tranh      tranh_cau: nhìn tranh → chọn câu đúng
   chon: chọn đáp án (chữ Hán hoặc nghĩa Việt)                    xep: chạm thẻ xếp thành câu
   thu_tu: xếp các việc theo thứ tự                               dung_sai: đúng hay sai
   Đáp án đúng luôn ghi ĐẦU TIÊN (dap = 0); trang tự đảo vị trí khi hiện. */
VRC.them({
  bai: 1, ten: '我们去机场接你们', vi: 'Anh chị sẽ ra sân bay đón các em',
  buoi: {
    1: {
      muc: ['Tả ngoại hình (像 长 身高 瘦)', 'Nhận xét bằng 看上去 / 看起来', 'Hỏi đồ thất lạc, nói "đâu đó, ai đó"'],
      cau: [
        { g: 0, t: 'nghe_tranh', hoi: 'Nghe rồi chọn tranh đúng', noi: '她们两个长得很像。',
          anh: ['bai1_像.jpg', 'bai1_瘦.jpg', 'bai1_身高.jpg'] },
        { g: 0, t: 'chon', hoi: 'Chọn từ đúng', zh: '他比我高，身高有一＿＿八。', chon: ['米', '个', '点'] },
        { g: 1, t: 'tranh_cau', hoi: 'Câu nào đúng với tranh?', anh: 'bai1_年轻.jpg',
          chon: ['她看起来很高兴。', '她看起来很着急。', '她看起来很累。'] },
        { g: 1, t: 'xep', hoi: 'Chạm thẻ để xếp thành câu', the: ['你', '看上去', '有点儿', '累'], cung_dung: ['看上去你有点儿累'], vi: 'Trông bạn hơi mệt.' },
        { g: 2, t: 'tranh_cau', hoi: 'Em không thấy va li của mình đâu. Em nói gì với nhân viên quầy dịch vụ?', anh: 'bai1_服务台.jpg',
          chon: ['我的行李箱好像丢了，您能帮我找一下吗？', '你的行李箱是什么样的？', '我的行李箱在服务台，你看见了吗？'] },
        { g: 2, t: 'chon', hoi: 'Câu này nghĩa là gì?', zh: '我好像在哪儿见过他。',
          chon: ['Hình như tôi đã gặp anh ấy ở đâu đó rồi.', 'Tôi đã gặp anh ấy ở đâu?', 'Anh ấy đang ở đâu?'], vi_chon: true },
        { g: 2, t: 'xep', hoi: 'Chạm thẻ để xếp thành câu', the: ['我们', '快', '找谁', '问一下', '吧'], vi: 'Mình mau tìm ai đó hỏi thử đi.' }
      ]
    },
    2: {
      muc: ['Tìm người ở sân bay (应该 站 中间 年轻)', 'Tả kỹ một người', 'Đọc hiểu nhật ký (发现 不见 带 帮助)'],
      cau: [
        { g: 0, t: 'nghe_tranh', hoi: 'Nghe rồi chọn tranh đúng', noi: '穿红衣服的人站在中间。',
          anh: ['bai1_中间.jpg', 'bai1_像.jpg', 'bai1_瘦.jpg'] },
        { g: 0, t: 'chon', hoi: 'Chọn từ đúng', zh: '飞机早就到了，他们＿＿快出来了。', chon: ['应该', '以为', '帮助'] },
        { g: 0, t: 'tranh_cau', hoi: 'Câu nào đúng với tranh?', anh: 'bai1_年轻.jpg',
          chon: ['她看起来很年轻。', '她的头发很短。', '她站在两个人中间。'] },
        { g: 1, t: 'chon', hoi: 'Chọn cách nói đúng: "người thanh niên tóc ngắn mặc áo đen kia"',
          chon: ['那个穿着黑衣服的短头发的年轻人', '年轻人那个穿着黑衣服的短头发', '那个年轻人穿着黑衣服的短头发的'] },
        { g: 1, t: 'tranh_cau', hoi: 'Tranh này nói về ai?', anh: 'bai1_头发.jpg',
          chon: ['那个短头发的女孩子', '那个长头发的女孩子', '那个穿着红衣服的女孩子'] },
        { g: 2, t: 'thu_tu', hoi: 'Nhật ký của 李文: xếp các việc theo thứ tự (chạm lần lượt)',
          the: ['我们到了机场。', '家月发现行李箱不见了。', '我带她去服务台。', '我们找到了行李箱。'] },
        { g: 2, t: 'dung_sai', hoi: 'Theo nhật ký của 李文, câu này đúng hay sai?', zh: '王老师的姐姐看起来比照片上老。', dung: false }
      ]
    }
  }
});
