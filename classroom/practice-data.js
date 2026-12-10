window.PRACTICE = {
  "admission-edf": {
    "title": "Tự duyệt một yêu cầu đến ở t = 5",
    "page": 65,
    "question": "Bài biến thể. Từ t = 5 tới 18 chỉ có hai khoảng CPU rỗi [6,10) và [12,18). Việc A đã được nhận, còn cần 9 đơn vị CPU trước hạn 18. Việc B tới ở t = 5, cần 3 đơn vị CPU trước hạn 11. Cho phép tạm ngắt rồi chạy tiếp.",
    "rows": [
      ["Nếu chỉ xét B, phần CPU rỗi từ lúc B đến đến hạn của B dài bao nhiêu?", "đơn vị CPU", 4, 0, "Lấy phần giao giữa hai khoảng rỗi với [5,11).", "Chỉ có [6,10), dài 10 − 6 = 4. Đủ để B chạy riêng 3 đơn vị."],
      ["Tổng phần rỗi có thể chia cho cả hai việc tới hạn của A là bao nhiêu?", "đơn vị CPU", 10, 0, "Cộng độ dài của cả hai khoảng trong [5,18).", "(10 − 6) + (18 − 12) = 10."],
      ["Nếu nhận B, trước t = 18 sẽ thiếu bao nhiêu đơn vị CPU?", "đơn vị CPU", 2, 0, "Cộng lượng còn cần của A và B rồi trừ phần rỗi vừa tính.", "9 + 3 − 10 = 2. Từ chối B để bảo vệ hạn của A."]
    ]
  },
  "sensor-deadline": {
    "title": "Từ byte cuối đến hạn trả kết quả",
    "page": 52,
    "question": "Bài tự soạn. Bắt đầu thu ở t = 0, thu đủ khối sau 5 ms rồi truyền 24 byte UART 8N1 liên tục ở 12.000 baud. Phần cứng độc lập với CPU. Nhận byte cuối thì L sẵn sàng và cần 10 ms CPU. H chạy trên cùng lõi từ 28 đến 42 ms và có thể ngắt L. Hạn trả kết quả là t = 48 ms. Bỏ qua mọi chi phí khác.",
    "rows": [
      ["L sẵn sàng ở mốc nào?", "ms", 25, 0, "Tính số bit cả khung, chia cho tốc độ, đổi sang ms và cộng thời gian thu.", "24 × 10 = 240 bit. Truyền mất 240/12.000 s = 20 ms. Byte cuối tới ở 5 + 20 = 25 ms."],
      ["L hoàn tất ở mốc nào?", "ms", 49, 0, "Trước khi H xuất hiện, L đã dùng được mấy ms CPU?", "L chạy [25,28) được 3 ms. Sau H, L chạy thêm 7 ms trong [42,49). Hai đoạn cộng đủ 10 ms."],
      ["Kết quả trễ hạn bao nhiêu?", "ms", 1, 0, "So sánh mốc hoàn tất với hạn tính từ khi bắt đầu thu.", "49 − 48 = 1 ms trễ. Khoảng 14 ms chạy H chỉ tính một lần trên trục thời gian."]
    ]
  },
  "chip-volume": {
    "title": "Tìm chiếc đầu tiên có lợi về chi phí",
    "page": 7,
    "question": "Bài tự soạn. Hai thiết kế đáp ứng cùng yêu cầu. FPGA tốn 4.000 đơn vị ban đầu và 12 đơn vị mỗi chiếc. ASIC tốn 34.000 đơn vị ban đầu và 6 đơn vị mỗi chiếc. Sản lượng N là số nguyên dương.",
    "rows": [
      ["Ở sản lượng nào hai phương án có tổng chi phí bằng nhau?", "chiếc", 5000, 0, "Lấy chênh lệch chi phí ban đầu chia cho phần tiết kiệm trên mỗi chiếc.", "(34.000 − 4.000)/(12 − 6) = 5.000. Cả hai đều tốn 64.000 đơn vị."],
      ["Sản lượng nhỏ nhất để ASIC rẻ hơn là bao nhiêu?", "chiếc", 5001, 0, "Tại điểm giao, hai tổng vẫn bằng nhau.", "5.001 chiếc. Chiếc ngay sau điểm giao giúp ASIC rẻ hơn 6 đơn vị."],
      ["Ở sản lượng 6.000 chiếc, dùng ASIC tiết kiệm được bao nhiêu?", "đơn vị chi phí", 6000, 0, "Tính cả phần cố định và phần theo sản lượng của từng thiết kế.", "FPGA tốn 4.000 + 12 × 6.000 = 76.000. ASIC tốn 34.000 + 6 × 6.000 = 70.000. Chênh lệch là 6.000."]
    ]
  },
  "uart-8n1": {
    "title": "Tự giải với byte và baud mới",
    "page": 52,
    "question": "Bài tự soạn. Đường UART logic không đảo, 8N1, 19.200 baud. Tám bit theo thứ tự đến D0…D7 là 1,0,1,1,0,1,0,0. Các byte truyền liên tục, không có thời gian rỗi thêm.",
    "rows": [
      [
        "Giá trị byte ở hệ thập phân",
        "thập phân",
        45,
        0,
        "Cộng trọng số 2ⁿ tại các vị trí mang bit 1.",
        "2⁰ + 2² + 2³ + 2⁵ = 1 + 4 + 8 + 32 = 45."
      ],
      [
        "Trong 8N1, tốc độ tải hữu ích tối đa là bao nhiêu?",
        "byte/s",
        1920,
        0,
        "Mỗi byte cần 1 start, 8 data, 1 stop.",
        "19.200 / 10 = 1.920 byte/s."
      ],
      [
        "Nếu chuyển sang 8E1, có thêm một bit parity, truyền 96 byte ở cùng baud mất bao lâu?",
        "ms",
        55,
        0.01,
        "96 khung, mỗi khung giờ có 11 bit. Đổi giây sang ms sau khi chia cho baud.",
        "96 × 11 / 19.200 × 1000 = 55 ms."
      ]
    ]
  },
  "dma-transfer": {
    "title": "Tự chọn cách chuyển khối trên một bo khác",
    "page": 8,
    "question": "Bài tự soạn. CPU tự chép mất 0,8 µs/byte. DMA cần CPU thiết lập 6 µs và xử lý hoàn tất 2 µs. Truyền bằng DMA mất 0,3 µs/byte. Ba pha nối tiếp, thông báo ngay, không có chờ khác.",
    "rows": [
      [
        "Với khối 40 byte, CPU dành cho yêu cầu DMA bao nhiêu?",
        "µs",
        8,
        0,
        "CPU xử lý trước và sau, không tự sao chép các byte.",
        "6 + 2 = 8 µs CPU."
      ],
      [
        "Bao lâu sau khi bắt đầu thì ứng dụng nhận khối 40 byte bằng DMA?",
        "µs",
        20,
        0,
        "Thêm 40 × 0,3 vào thời gian của hai pha CPU.",
        "6 + 12 + 2 = 20 µs. CPU tự chép mất 32 µs."
      ],
      [
        "Với bao nhiêu byte thì hai cách có độ trễ bằng nhau?",
        "byte",
        16,
        0,
        "Đặt 0,8N = 8 + 0,3N.",
        "0,5N = 8 nên N = 16. Hai cách cùng mất 12,8 µs."
      ]
    ]
  },
  "round-robin": {
    "title": "Tự vẽ lịch với ba nhu cầu mới",
    "page": 32,
    "question": "Bài tự soạn theo nguyên lý lát thời gian ở PDF trang 32. A, B, C đều đến ở 0 theo thứ tự đó, lần lượt cần 4, 1, 3 ms CPU. Một lõi, q = 2 ms, không I/O hoặc chi phí chuyển đổi. Tác vụ chưa xong sau một lượt được đưa về cuối hàng.",
    "rows": [
      [
        "B hoàn tất tại mốc nào?",
        "ms",
        3,
        0,
        "Sau A [0,2), B cần đúng một đơn vị.",
        "B chạy [2,3), hoàn tất ở 3."
      ],
      [
        "Sau lượt đầu của C, tác vụ A hoàn tất ở mốc nào?",
        "ms",
        7,
        0,
        "C chạy [3,5); sau đó A còn hai đơn vị.",
        "A chạy lần hai [5,7), hoàn tất ở 7."
      ],
      [
        "C chờ CPU tổng cộng bao lâu?",
        "ms",
        5,
        0,
        "C xong ở 8, đến tại 0, và chỉ chạy 3 ms.",
        "8 − 0 − 3 = 5 ms. C chờ [0,3) và [5,7)."
      ]
    ]
  },
  "cache-time": {
    "title": "Đổi xác suất và đọc lại đơn vị độ trễ",
    "page": 14,
    "question": "Ví dụ tự soạn theo phân cấp bộ nhớ ở PDF trang 14. Tra cache mất 3 ns. Trong 100 lần đọc có 90 lần trúng, 10 lần trượt. Mỗi lần trượt thêm 60 ns sau khi tra cache, không chồng lấn.",
    "rows": [
      [
        "Một lần trượt mất tổng cộng bao nhiêu?",
        "ns",
        63,
        0,
        "Đề cho 60 ns là phần cộng thêm.",
        "3 + 60 = 63 ns."
      ],
      [
        "Thời gian trung bình của 100 lượt là bao nhiêu cho mỗi lượt?",
        "ns",
        9,
        0,
        "Tách 90 lượt dài 3 ns và 10 lượt dài 63 ns.",
        "(90 × 3 + 10 × 63)/100 = 9 ns."
      ],
      [
        "Nếu mỗi lượt phải xong trong 12 ns, một lần trượt quá hạn bao nhiêu?",
        "ns",
        51,
        0,
        "Lấy thời gian cả đường trượt trừ hạn.",
        "63 − 12 = 51 ns. Trung bình 9 ns vẫn nhỏ hơn 12 ns."
      ]
    ]
  },
  "thermostat": {
    "title": "Tự lần trạng thái với dãy đo mới",
    "page": 40,
    "question": "Bài mở rộng từ mô hình điều khiển nhiệt độ ở PDF trang 40. Quạt ban đầu tắt. Bật khi T ≥ 31 °C, tắt khi T ≤ 27 °C, còn lại giữ trạng thái. Sáu mẫu lần lượt 29, 31, 30, 28, 27, 29 °C.",
    "rows": [
      [
        "Ở mẫu 3, ghi 1 nếu quạt bật, 0 nếu tắt",
        "0 hoặc 1",
        1,
        0,
        "Mẫu thứ hai đạt 31 °C.",
        "Mẫu thứ ba 30 °C nằm giữa hai ngưỡng nên giữ bật."
      ],
      [
        "Số thứ tự của mẫu đầu tiên làm quạt tắt sau khi đã bật",
        "mẫu",
        5,
        0,
        "Tìm mẫu đầu chạm hoặc xuống dưới ngưỡng tắt sau mẫu 2.",
        "Mẫu 5 bằng 27 °C và thỏa T ≤ 27."
      ],
      [
        "Tổng số lần đổi trạng thái trong cả sáu mẫu",
        "lần",
        2,
        0,
        "Viết sáu trạng thái rồi so với trạng thái ngay trước mỗi mẫu.",
        "Dãy là 0, 1, 1, 1, 0, 0. Chỉ đổi ở mẫu 2 và mẫu 5."
      ]
    ]
  },
  "virtual-machines": {
    "title": "Tự chia thời gian CPU và dung lượng RAM",
    "page": 60,
    "question": "Bài mở rộng sơ đồ hypervisor ở PDF trang 60. Một lõi một luồng có cửa sổ 20 ms. A dùng 9 ms, B dùng 5 ms, quản lý dùng 2 ms. RAM thực 768 MiB, quản lý giữ 96 MiB, A và B mỗi khách lấy 256 MiB. Không cấp vượt, không swap.",
    "rows": [
      [
        "Thời gian lõi còn rỗi trong cửa sổ",
        "ms",
        4,
        0,
        "Cộng thời gian đã dùng của cả hai khách và lớp quản lý.",
        "20 − 9 − 5 − 2 = 4 ms."
      ],
      [
        "Tỷ lệ thời gian lõi bận",
        "%",
        80,
        0,
        "Chia thời gian không rỗi cho độ dài cửa sổ.",
        "16/20 × 100% = 80%."
      ],
      [
        "RAM còn có thể cấp",
        "MiB",
        160,
        0,
        "Lấy 768 trừ ba phần dung lượng đã dành.",
        "768 − 96 − 256 − 256 = 160 MiB."
      ]
    ]
  },
  "deadline-3": {
    "title": "Tự vẽ lịch bài 2.1",
    "page": 60,
    "question": "Bài 2.1 trang PDF 60. Tại r = 0, ba tác vụ có (C,D,T) lần lượt (1,3,3), (1,4,4), (2,3,6). Dùng một CPU có ngắt. Nếu các hạn bằng nhau dưới EDF, chọn chỉ số tác vụ nhỏ hơn.",
    "rows": [
      [
        "Chu kỳ lặp của mẫu phát hành",
        "đơn vị thời gian",
        12,
        0,
        "Tìm bội chung nhỏ nhất của 3, 4 và 6.",
        "BCNN(3,4,6) = 12."
      ],
      [
        "Lượng xử lý còn thiếu của công việc đầu thuộc τ₃ ngay tại hạn 3 dưới RM",
        "đơn vị CPU",
        1,
        0,
        "Tô mỗi lần 1 đơn vị từ 0 đến 3, theo chu kỳ ngắn trước.",
        "Trước mốc 3, τ₃ chỉ chạy [2,3). Còn 2 − 1 = 1."
      ],
      [
        "Mốc hoàn thành của lượt thứ hai thuộc τ₃ dưới EDF",
        "đơn vị thời gian",
        9,
        0,
        "Ở 6, τ₁ và τ₃ cùng hạn ở 9. Xét quy tắc hòa, rồi xếp τ₃ trước lượt τ₂ có hạn 12.",
        "τ₁ chạy [6,7) rồi τ₃ chạy [7,9). Hoàn thành ở 9, đúng hạn."
      ]
    ]
  },
  "power-sleep": {
    "title": "Tự tính với thiết bị thứ hai",
    "page": 33,
    "question": "Bài tự soạn theo nguyên lý hòa vốn ở PDF trang 33. Một thiết bị giữ sẵn sàng tốn 90 mW, ngủ tốn 30 mW. Chi phí tăng thêm của mỗi vòng ngủ–thức là 9 mJ. Giả sử lần yêu cầu kế đến sau 200 ms.",
    "rows": [
      [
        "Thời gian rỗi hòa vốn",
        "ms",
        150,
        0,
        "Chia chi phí 9 mJ cho chênh lệch công suất rồi đổi giây ra mili giây.",
        "9 / (90 − 30) = 0,15 s = 150 ms."
      ],
      [
        "Năng lượng tiết kiệm được trong 200 ms khi ngủ",
        "mJ",
        3,
        0,
        "Giữ sẵn sàng cần 90 × 0,2. Chi phí ngủ gồm 9 cộng với 30 × 0,2.",
        "18 − (9 + 6) = 3 mJ."
      ],
      [
        "Nếu chỉ thức khi yêu cầu tới, cần 7 ms để thức rồi đo 5 ms, phản hồi trễ bao lâu so với hạn 9 ms?",
        "ms",
        3,
        0,
        "Tính tổng chờ và đo rồi trừ hạn.",
        "7 + 5 − 9 = 3 ms. Nếu đây là hạn bắt buộc thì phải đổi quyết định ngủ hoặc bố trí đánh thức sớm."
      ]
    ]
  },
  "energy": {
    "title": "Tính từ khoảng truy cập đến tần suất",
    "page": 22,
    "question": "Một thiết bị nhận bốn yêu cầu với các khoảng cách quan sát 10, 6, 8, 4 ms. Khởi tạo TBR bằng 10 ms. Dùng α = 0,5 cho các lần tiếp theo.",
    "rows": [
      [
        "TBR sau khi quan sát 6 ms",
        "ms",
        8,
        0,
        "Kết hợp mẫu mới 6 với ước lượng cũ 10, mỗi số có trọng số 0,5.",
        "0,5 × 6 + 0,5 × 10 = 8 ms."
      ],
      [
        "TBR sau khi xử lý cả mẫu 8 và mẫu 4 ms",
        "ms",
        6,
        0,
        "Sau mẫu 8, ước lượng vẫn là 8. Bây giờ cập nhật với mẫu 4.",
        "TBR₃ = 8 ms, TBR₄ = (8 + 4)/2 = 6 ms."
      ],
      [
        "Tần suất cuối cùng, làm tròn đến 0,1 yêu cầu/giây",
        "yêu cầu/s",
        166.7,
        0.055,
        "Trước khi lấy nghịch đảo, đổi 6 ms sang giây.",
        "1/0,006 ≈ 166,7 yêu cầu/s. Giá trị 0,167 dùng đơn vị yêu cầu/ms."
      ]
    ]
  },
  "tick": {
    "title": "Từ tần số tick tới thời gian sáng, tắt",
    "page": 33,
    "question": "Bài tập biến thể từ bài LED trong slide. Timer phát ngắt 250 lần mỗi giây. LED cần sáng 1 giây, tắt 2 giây rồi lặp. Tính theo thời lượng danh định.",
    "rows": [
      [
        "Độ dài của một tick",
        "ms",
        4,
        0,
        "Một giây có 1.000 ms và được chia thành 250 tick.",
        "1.000/250 = 4 ms/tick."
      ],
      [
        "Số tick cho khoảng sáng 1 giây",
        "tick",
        250,
        0,
        "Lấy thời gian cần chờ chia thời lượng một tick.",
        "1.000/4 = 250 tick."
      ],
      [
        "Số tick cho một chu kỳ sáng và tắt",
        "tick",
        750,
        0,
        "Cộng cả hai khoảng rồi đổi sang tick.",
        "(1.000 + 2.000)/4 = 750 tick."
      ]
    ]
  },
  "priority": {
    "title": "Tách thời gian chờ, chạy và đáp ứng",
    "page": 53,
    "question": "Hệ thống có một CPU. T2 sẵn sàng ở 0 ms, chạy từ 0 đến 2 ms. T1 chiếm CPU từ 2 đến 4 ms. T2 chạy tiếp từ 4 đến 6 ms rồi hoàn tất. Bỏ qua chi phí chuyển ngữ cảnh.",
    "rows": [
      [
        "Tổng thời gian T2 thực sự dùng CPU",
        "ms",
        4,
        0,
        "Cộng độ dài hai đoạn mang nhãn T2.",
        "(2 − 0) + (6 − 4) = 4 ms."
      ],
      [
        "Thời gian đáp ứng của lần kích hoạt T2",
        "ms",
        6,
        0,
        "Lấy thời điểm hoàn thành trừ thời điểm phát hành.",
        "6 − 0 = 6 ms."
      ],
      [
        "Giả sử T1 cần thêm 1 ms, các điều kiện khác giữ nguyên. T2 hoàn tất ở mốc nào?",
        "ms",
        7,
        0,
        "T2 tiếp tục ở mốc 5, vẫn cần 2 ms CPU.",
        "T1 chạy từ 2 đến 5. T2 chạy từ 5 đến 7 ms."
      ]
    ]
  },
  "rm-edf": {
    "title": "Tự kiểm tra ví dụ 2.2",
    "page": 60,
    "question": "Ba tác vụ phát hành tại 0 trên một CPU, độc lập và được phép chiếm quyền, D = T. Các cặp (C,T) theo thứ tự là (1,4), (2,6), (2,8). Mọi thời gian tính bằng cùng một đơn vị. Bỏ qua chi phí chuyển ngữ cảnh.",
    "rows": [
      [
        "Chu kỳ lặp chung H",
        "đơn vị thời gian",
        24,
        0,
        "Tìm bội chung nhỏ nhất của 4, 6 và 8.",
        "BCNN(4,6,8) = 24."
      ],
      [
        "Tổng thời gian CPU mà ba tác vụ yêu cầu trong một chu kỳ H",
        "đơn vị thời gian",
        20,
        0,
        "Đếm số lần phát hành của từng tác vụ trong [0,24), rồi nhân với C tương ứng.",
        "6 × 1 + 4 × 2 + 3 × 2 = 20."
      ],
      [
        "Phần trăm sử dụng CPU, làm tròn đến 0,1%",
        "%",
        83.3,
        0.055,
        "Chia thời gian bận cho H rồi nhân 100.",
        "20/24 × 100 ≈ 83,3%. Cận đủ của RM cho ba tác vụ là khoảng 78%. Cần dựng lịch hoặc phân tích đáp ứng để kết luận về RM."
      ]
    ]
  },
  "mach": {
    "title": "Đọc cảm biến và kiểm tra ngưỡng",
    "page": 54,
    "question": "Bài biến thể cho ESP32: từ ba mẫu ADC 1.200, 1.500, 1.800, chương trình lấy trung bình. Giả sử ngưỡng khô là từ 1.600 trở lên, khi khô GPIO xuất 1 để yêu cầu bật bơm. Bài đã cho chiều của ngưỡng.",
    "rows": [
      [
        "Giá trị ADC trung bình",
        "đếm ADC",
        1500,
        0,
        "Cộng ba mẫu rồi chia cho 3.",
        "(1.200 + 1.500 + 1.800)/3 = 1.500."
      ],
      [
        "GPIO xuất mức nào với giá trị trung bình này?",
        "0 hoặc 1",
        0,
        0,
        "So sánh 1.500 với ngưỡng 1.600.",
        "1.500 < 1.600 nên chưa yêu cầu bật bơm. GPIO = 0."
      ],
      [
        "Nếu ba mẫu mới đều bằng 1.600 thì GPIO xuất mức nào?",
        "0 hoặc 1",
        1,
        0,
        "Cụm “từ 1.600 trở lên” có tính cả giá trị bằng ngưỡng.",
        "1.600 đạt ngưỡng nên GPIO = 1."
      ]
    ]
  },
  "modes": {
    "title": "Kiểm tra từng lần đáp ứng",
    "page": 38,
    "question": "Ba lần đáp ứng của bộ điều khiển mất 3, 4 và 11 ms. Hạn cứng của mỗi lần là 8 ms. Kiểm tra cả giá trị trung bình lẫn kết quả của từng lần.",
    "rows": [
      [
        "Thời gian đáp ứng trung bình",
        "ms",
        6,
        0,
        "Cộng ba giá trị rồi chia 3.",
        "(3 + 4 + 11)/3 = 6 ms."
      ],
      [
        "Có bao nhiêu lần trễ hạn?",
        "lần",
        1,
        0,
        "So sánh riêng từng giá trị với 8 ms.",
        "Chỉ lần 11 ms kết thúc sau deadline."
      ],
      [
        "Lần trễ nhất trễ bao lâu?",
        "ms",
        3,
        0,
        "Lấy thời gian đáp ứng của lần trễ trừ thời hạn.",
        "11 − 8 = 3 ms. Trung bình thấp vẫn có thể đi kèm một lần vi phạm hạn cứng."
      ]
    ]
  }
};

