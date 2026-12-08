/* Vé ra cửa — HSK3 Bài 1 我们去机场接你们 (08/12/2026, bản thử).
   Mỗi câu gắn 1 mục tiêu (g = số thứ tự mục tiêu, tính từ 0). Kiểu câu:
   nghe_tranh: nghe câu (file am trong audio/, giọng Gemini Kore; thiếu file thì đọc máy) → chọn 1 trong các tranh      tranh_cau: nhìn tranh → chọn câu đúng
   chon: chọn đáp án (chữ Hán hoặc nghĩa Việt)                    xep: chạm thẻ xếp thành câu
   thu_tu: xếp các việc theo thứ tự                               dung_sai: đúng hay sai
   Đáp án đúng luôn ghi ĐẦU TIÊN (dap = 0); trang tự đảo vị trí khi hiện.
   Cho trang giáo viên: goi_y[k] = {on: ôn nhanh 5 phút, lai: dạy lại theo cách khác} cho mục tiêu k;
   on_luyen[k] = bài luyện thêm riêng cho mục tiêu k (HS chưa đạt bấm "Luyện thêm"; không gửi cô, làm lại được);
   nham = {số đáp án sai: hiểu lầm thường gặp} (xep/thu_tu/dung_sai dùng khóa 'x' cho mọi cách làm sai). */
VRC.them({
  bai: 1, ten: '我们去机场接你们', vi: 'Anh chị sẽ ra sân bay đón các em',
  buoi: {
    1: {
      muc: ['Tả ngoại hình (像 长 身高 瘦)', 'Nhận xét bằng 看上去 / 看起来', 'Hỏi đồ thất lạc, nói "đâu đó, ai đó"'],
      goi_y: [
        { on: 'Chiếu 2 cặp ảnh, HS nói nhanh 他们长得很像 / 不太像; hỏi chiều cao bạn bên cạnh: 你身高多少？我一米六五。',
          lai: 'Đo thật: gọi 2 HS đứng cạnh nhau, cả lớp tả 谁高 谁瘦 谁像谁; viết mẫu 一米八 = 1m80 lên bảng, đọc lại theo cặp.' },
        { on: 'Chiếu 4 ảnh nét mặt, HS nói 1 câu mỗi ảnh: 他看上去很累 / 她看起来很高兴.',
          lai: 'Đặt câu theo khung cố định trên bảng: người + 看上去 + (有点儿) + cảm giác; HS thay người và cảm giác, đọc to; rồi đoán cảm giác của bạn qua nét mặt bạn diễn.' },
        { on: 'Đóng vai 2 phút ở quầy dịch vụ: 我的…好像丢了，您能帮我找一下吗？ ↔ 是什么样的？',
          lai: 'Dạy lại "đâu đó, ai đó": đặt cạnh nhau 你在哪儿？(hỏi) và 我在哪儿见过他 (đâu đó), 你找谁？và 找谁问一下 (ai đó); HS phân loại 6 câu vào 2 cột, rồi đóng vai mất đồ.' }
      ],
      on_luyen: [
        [ { t: 'chon', hoi: 'Chọn từ đúng.', zh: '她＿＿她妈妈，眼睛、鼻子都一样。', chon: ['很像', '很高', '很瘦'] },
          { t: 'chon', hoi: 'Câu này nghĩa là gì?', zh: '他身高一米七五。', chon: ['Anh ấy cao 1m75.', 'Anh ấy nặng 75 cân.', 'Anh ấy 75 tuổi.'], vi_chon: true },
          { t: 'xep', hoi: 'Chạm thẻ để xếp thành câu.', the: ['他', '身高', '有', '一米八'], vi: 'Anh ấy cao tới 1m80.' },
          { t: 'dung_sai', hoi: 'Nghĩa tiếng Việt này đúng hay sai?', zh: '他很瘦。', vi_kem: 'Anh ấy rất béo.', dung: false } ],
        [ { t: 'tranh_cau', hoi: 'Câu nào đúng với tranh?', anh: 'bai1_丢.jpg', chon: ['他看上去很着急。', '他看上去很高兴。', '他看上去很舒服。'] },
          { t: 'chon', hoi: 'Chọn từ đúng.', zh: '你＿＿有点儿累，早点儿休息吧。', chon: ['看上去', '看见', '看书'] },
          { t: 'xep', hoi: 'Chạm thẻ để xếp thành câu.', the: ['这个', '行李箱', '看起来', '很', '新'], vi: 'Cái va li này trông rất mới.' },
          { t: 'dung_sai', hoi: 'Nghĩa tiếng Việt này đúng hay sai?', zh: '他看起来很年轻。', vi_kem: 'Trông anh ấy rất trẻ.', dung: true } ],
        [ { t: 'chon', hoi: 'Câu này nghĩa là gì?', zh: '你在哪儿见过他？', chon: ['Bạn đã gặp anh ấy ở đâu?', 'Hình như bạn đã gặp anh ấy ở đâu đó.', 'Anh ấy đang ở đâu?'], vi_chon: true },
          { t: 'chon', hoi: 'Chọn từ đúng.', zh: '我的手机好像＿＿了，你能帮我找一下吗？', chon: ['丢', '买', '到'] },
          { t: 'xep', hoi: 'Chạm thẻ để xếp thành câu.', the: ['有人', '拿错了', '我的', '行李箱'], cung_dung: ['我的行李箱有人拿错了'], vi: 'Có ai đó cầm nhầm va li của tôi.' },
          { t: 'tranh_cau', hoi: 'Em thấy một chiếc va li lạ, không biết của ai. Em nói gì với bạn?', anh: 'bai1_行李箱.jpg',
            chon: ['这是谁的行李箱？我们找人问一下吧。', '这是我的行李箱，我很喜欢。', '我的行李箱很新。'] } ]
      ],
      cau: [
        { g: 0, t: 'nghe_tranh', hoi: 'Nghe rồi chọn tranh đúng.', noi: '她们两个长得很像。', am: 'b1_1_q1.mp3',
          anh: ['bai1_像.jpg', 'bai1_瘦.jpg', 'bai1_身高.jpg'],
          nham: { 1: 'Chọn tranh "gầy": chưa nghe ra 像 (giống nhau).', 2: 'Chọn tranh đo chiều cao: nghe 长得 tưởng nói về cao thấp.' } },
        { g: 0, t: 'chon', hoi: 'Chọn từ đúng.', zh: '他比我高，身高有一＿＿八。', chon: ['米', '个', '点'],
          nham: { 1: 'Dùng 个: chưa biết cách nói chiều cao 一米八 (1m80).', 2: 'Dùng 点: nhầm với cách đọc số lẻ 一点八.' } },
        { g: 1, t: 'tranh_cau', hoi: 'Câu nào đúng với tranh?', anh: 'bai1_年轻.jpg',
          chon: ['她看起来很高兴。', '她看起来很着急。', '她看起来很累。'],
          nham: { 1: 'Chưa hiểu 着急 (sốt ruột).', 2: 'Chưa hiểu 累 (mệt) hoặc chưa nhìn kỹ nét mặt.' } },
        { g: 1, t: 'xep', hoi: 'Chạm thẻ để xếp thành câu.', the: ['你', '看上去', '有点儿', '累'], cung_dung: ['看上去你有点儿累'], vi: 'Trông bạn hơi mệt.',
          nham: { x: 'Sai vị trí 看上去 / 有点儿: đúng là 你 + 看上去 + 有点儿 + 累.' } },
        { g: 2, t: 'tranh_cau', hoi: 'Em không thấy va li của mình đâu. Em nói gì với nhân viên quầy dịch vụ?', anh: 'bai1_服务台.jpg',
          chon: ['我的行李箱好像丢了，您能帮我找一下吗？', '你的行李箱是什么样的？', '我的行李箱在服务台，你看见了吗？'],
          nham: { 1: 'Chọn câu của nhân viên: nhầm vai người mất đồ và người giúp.', 2: 'Chưa biết báo mất đồ bằng 好像…丢了.' } },
        { g: 2, t: 'chon', hoi: 'Câu này nghĩa là gì?', zh: '我好像在哪儿见过他。',
          chon: ['Hình như tôi đã gặp anh ấy ở đâu đó rồi.', 'Tôi đã gặp anh ấy ở đâu?', 'Anh ấy đang ở đâu?'], vi_chon: true,
          nham: { 1: 'Hiểu 哪儿 là câu hỏi "ở đâu?", chưa hiểu nghĩa "ở đâu đó".', 2: 'Chưa hiểu 好像…见过 (hình như đã từng gặp).' } },
        { g: 2, t: 'xep', hoi: 'Chạm thẻ để xếp thành câu.', the: ['我们', '快', '找谁', '问一下', '吧'], vi: 'Mình mau tìm ai đó hỏi thử đi.',
          nham: { x: 'Hiểu 谁 là "ai?" nên đặt sai chỗ; 找谁问一下 = tìm ai đó hỏi thử.' } }
      ]
    },
    2: {
      muc: ['Tìm người ở sân bay (应该 站 中间 年轻)', 'Tả kỹ một người', 'Đọc hiểu nhật ký (发现 不见 带 帮助)'],
      goi_y: [
        { on: 'Chiếu ảnh nhóm người, HS chỉ đúng người theo câu cô đọc: 站在中间的、穿红衣服的; đoán nhanh bằng 应该: 飞机到了，他们应该快出来了。',
          lai: 'Xếp 3 HS đứng hàng ngang, cả lớp nói 谁站在中间 / 左边 / 右边; tách 应该 (chắc là) với 以为 (tưởng, mà sai) bằng 2 tình huống đối chiếu.' },
        { on: 'Trò "Ai đây?": 1 bạn tả người trong ảnh, cả lớp đoán: 那个穿着…的、…头发的年轻人。',
          lai: 'Ghép thẻ theo thứ tự cố định: 那个 → 穿着…的 → …头发的 → người; HS tự thay màu áo, kiểu tóc rồi đọc lại; nhấn: phần tả luôn đứng TRƯỚC người được tả.' },
        { on: 'Đọc lại nhật ký 1 lượt, hỏi nhanh 3 câu đúng sai.',
          lai: 'Chia nhật ký thành 4 tranh, HS xếp thứ tự rồi kể lại bằng 发现…不见了 / 带…去 / 帮助; gạch chân câu so sánh với ảnh.' }
      ],
      on_luyen: [
        [ { t: 'tranh_cau', hoi: 'Người mặc áo đỏ đứng ở đâu?', anh: 'bai1_中间.jpg', chon: ['她站在中间。', '她站在最左边。', '她站在最右边。'] },
          { t: 'chon', hoi: 'Chọn từ đúng.', zh: '已经十点了，他＿＿到家了。', chon: ['应该', '一起', '帮助'] },
          { t: 'chon', hoi: 'Câu này nghĩa là gì?', zh: '那个年轻人是谁？', chon: ['Người thanh niên kia là ai?', 'Người lớn tuổi kia là ai?', 'Người kia bao nhiêu tuổi?'], vi_chon: true },
          { t: 'dung_sai', hoi: 'Nghĩa tiếng Việt này đúng hay sai?', zh: '站在中间的人', vi_kem: 'người đứng ở giữa', dung: true } ],
        [ { t: 'xep', hoi: 'Chạm thẻ để xếp thành câu.', the: ['那个', '穿红衣服的', '女孩子', '是我妹妹'], vi: 'Cô gái mặc áo đỏ kia là em gái tôi.' },
          { t: 'chon', hoi: 'Chọn cách nói đúng: "cậu bé tóc ngắn kia".', chon: ['那个短头发的男孩子', '那个男孩子短头发的', '短头发那个的男孩子'] },
          { t: 'tranh_cau', hoi: 'Câu nào tả đúng người bên trái?', anh: 'bai1_瘦.jpg', chon: ['左边的人很瘦。', '左边的人穿着白衣服。', '左边的人很胖。'] },
          { t: 'chon', hoi: 'Cụm này nghĩa là gì?', zh: '那个穿着黑衣服的年轻人', chon: ['Người thanh niên mặc áo đen kia', 'Người thanh niên áo trắng kia', 'Cái áo đen của người kia'], vi_chon: true } ],
        [ { t: 'chon', hoi: 'Chọn từ đúng.', zh: '到了机场，她＿＿行李箱不见了。', chon: ['发现', '帮助', '带'] },
          { t: 'chon', hoi: 'Chọn từ đúng.', zh: '我＿＿她去服务台问一下。', chon: ['带', '发现', '见'] },
          { t: 'chon', hoi: 'Câu này nghĩa là gì?', zh: '谢谢你的帮助！', chon: ['Cảm ơn sự giúp đỡ của bạn!', 'Cảm ơn bạn đã đến đón!', 'Cảm ơn món quà của bạn!'], vi_chon: true },
          { t: 'thu_tu', hoi: 'Xếp các việc theo thứ tự (chạm lần lượt).', the: ['我下了飞机。', '我发现手机不见了。', '服务台的人帮助我找手机。', '我找到了手机，很高兴。'] } ]
      ],
      cau: [
        { g: 0, t: 'nghe_tranh', hoi: 'Nghe rồi chọn tranh đúng.', noi: '穿红衣服的人站在中间。', am: 'b1_2_q1.mp3',
          anh: ['bai1_中间.jpg', 'bai1_像.jpg', 'bai1_瘦.jpg'],
          nham: { 1: 'Chưa nghe ra 中间 / 红衣服.', 2: 'Chưa nghe ra 中间 / 红衣服.' } },
        { g: 0, t: 'chon', hoi: 'Chọn từ đúng.', zh: '飞机早就到了，他们＿＿快出来了。', chon: ['应该', '以为', '帮助'],
          nham: { 1: 'Nhầm 以为 (tưởng, mà sai) với 应该 (chắc là).', 2: 'Chưa hiểu nghĩa câu: 帮助 là giúp đỡ.' } },
        { g: 0, t: 'tranh_cau', hoi: 'Câu nào đúng với tranh?', anh: 'bai1_年轻.jpg',
          chon: ['她看起来很年轻。', '她的头发很短。', '她站在两个人中间。'],
          nham: { 1: 'Nhầm 短 (ngắn) với 长 (dài).', 2: 'Chưa hiểu 中间, chưa nhìn kỹ tranh.' } },
        { g: 1, t: 'chon', hoi: 'Chọn cách nói đúng: "người thanh niên tóc ngắn mặc áo đen kia".',
          chon: ['那个穿着黑衣服的短头发的年轻人', '年轻人那个穿着黑衣服的短头发', '那个年轻人穿着黑衣服的短头发的'],
          nham: { 1: 'Đặt người lên trước rồi mới tả (theo thói quen tiếng Việt).', 2: 'Đặt phần tả ra sau người (theo thói quen tiếng Việt).' } },
        { g: 1, t: 'tranh_cau', hoi: 'Tranh này nói về ai?', anh: 'bai1_头发.jpg',
          chon: ['那个短头发的女孩子', '那个长头发的女孩子', '那个穿着红衣服的女孩子'],
          nham: { 1: 'Nhầm 短 (ngắn) với 长 (dài).', 2: 'Chưa hiểu 穿着…衣服 hoặc màu sắc.' } },
        { g: 2, t: 'thu_tu', hoi: 'Nhật ký của 李文: xếp các việc theo thứ tự (chạm lần lượt).',
          the: ['我们到了机场。', '家月发现行李箱不见了。', '我带她去服务台。', '我们找到了行李箱。'],
          nham: { x: 'Chưa nắm trình tự sự việc trong nhật ký.' } },
        { g: 2, t: 'dung_sai', hoi: 'Theo nhật ký của 李文, câu này đúng hay sai?', zh: '王老师的姐姐看起来比照片上老。', dung: false,
          nham: { x: 'Chưa đọc kỹ đoạn nhật ký tả chị gái 王老师 so với ảnh.' } }
      ]
    }
  }
});
