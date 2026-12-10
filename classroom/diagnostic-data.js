window.DIAGNOSTIC = [
  {
    "id": "sensor",
    "lesson": "mach",
    "page": 54,
    "prompt": "Cảm biến ẩm xuất điện áp analog. Chọn đường đi cho phép ESP32 tự bật bơm khi đất khô.",
    "choices": [
      "Cảm biến → GPIO số → Wi-Fi → bơm",
      "Cảm biến → ADC → chương trình trên ESP32 → GPIO → mạch rơ-le → bơm",
      "Cảm biến → DAC → MQTT → bơm"
    ],
    "answer": 1,
    "why": "ADC số hóa điện áp. Chương trình so sánh với ngưỡng và xuất GPIO điều khiển mạch rơ-le. Đường Wi-Fi/MQTT phục vụ giám sát."
  },
  {
    "id": "lut",
    "lesson": "logic",
    "page": 37,
    "prompt": "LUT hai ngõ vào A, B lưu bốn bit 0, 1, 1, 0 theo thứ tự 00, 01, 10, 11. Khi A = 1 và B = 1, Y bằng bao nhiêu?",
    "unit": "bit",
    "answer": 0,
    "why": "Cặp 11 chọn vị trí thứ tư. Bit được lưu ở vị trí đó là 0. Bốn bit này tạo bảng chân trị XOR."
  },
  {
    "id": "syscall",
    "lesson": "kernel",
    "page": 21,
    "prompt": "Một chương trình C in dòng kết quả. Trong ví dụ của slide, bước nào đi qua ranh giới vào nhân Linux?",
    "choices": [
      "Định dạng số thành chữ trong printf",
      "Nối hai chuỗi trong vùng nhớ ứng dụng",
      "Thư viện yêu cầu hệ điều hành ghi qua write"
    ],
    "answer": 2,
    "why": "Việc định dạng và đệm có thể diễn ra trong user space. Yêu cầu dịch vụ ghi qua system call đưa việc xử lý vào nhân."
  },
  {
    "id": "deadline",
    "lesson": "modes",
    "page": 38,
    "prompt": "Bộ điều khiển yêu cầu mọi lần phản hồi đều trong 8 ms. Đo được trung bình 2 ms, riêng một lần là 11 ms. Lần thử cho biết điều gì?",
    "choices": [
      "Đã quan sát một lần vi phạm hạn cứng",
      "Hệ luôn đạt hạn vì trung bình dưới 8 ms",
      "Tăng tần số tick sẽ chắc chắn hết trễ"
    ],
    "answer": 0,
    "why": "Đối chiếu mỗi lần phản hồi với hạn 8 ms. Lần 11 ms vượt hạn 3 ms. Trung bình 2 ms che khuất lần trễ."
  },
  {
    "id": "ema",
    "lesson": "energy",
    "page": 22,
    "prompt": "Khoảng cách truy cập đã làm trơn đang là 8 ms. Khoảng mới đo được là 4 ms, α = 0,5. Ước lượng mới bằng bao nhiêu?",
    "unit": "ms",
    "answer": 6,
    "why": "TBR mới = 0,5 × 4 + 0,5 × 8 = 6 ms. Nếu đề hỏi tần suất thì lấy 1/6 yêu cầu/ms."
  },
  {
    "id": "host",
    "lesson": "arm",
    "page": 6,
    "prompt": "Hello chạy được trên laptop Ubuntu, nhưng KIT báo sai định dạng thực thi. Lệnh file cho biết Hello là x86-64. Bạn sẽ làm gì?",
    "choices": [
      "Đổi tên Hello thành Hello.arm",
      "Biên dịch lại từ mã nguồn bằng toolchain ARM phù hợp với KIT",
      "Chỉ chạy chmod +x thêm một lần"
    ],
    "answer": 1,
    "why": "Tệp chứa mã máy x86-64. Đổi tên hay cấp quyền chỉ thay thuộc tính tệp. Dùng arm-linux-gcc của bài lab rồi kiểm tra kết quả bằng file Hello."
  },
  {
    "id": "systick",
    "lesson": "tick",
    "page": 26,
    "prompt": "Một cấu hình mới đặt tần số tick là 250 Hz. Bỏ qua sai số pha tick, khoảng chờ 50 tick tương ứng bao nhiêu mili giây?",
    "unit": "ms",
    "answer": 200,
    "why": "Một tick dài 1.000/250 = 4 ms. Thời lượng danh định của 50 tick là 50 × 4 = 200 ms. Sau khi hết chờ, tác vụ còn phải được cấp CPU."
  },
  {
    "id": "response",
    "lesson": "priority",
    "page": 53,
    "prompt": "T2 sẵn sàng ở 0 ms, chạy từ 0 đến 2 ms rồi từ 4 đến 6 ms. Thời gian đáp ứng của lần kích hoạt này là bao nhiêu?",
    "unit": "ms",
    "answer": 6,
    "why": "Lấy mốc hoàn thành trừ mốc sẵn sàng: 6 − 0 = 6 ms. Cộng hai đoạn chạy cho 4 ms CPU. Hai kết quả trả lời hai câu hỏi khác nhau."
  }
];

