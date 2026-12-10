window.COURSE = {
  "chapters": [
    "Kiến trúc hệ nhúng",
    "Dịch vụ hệ điều hành",
    "Linux nhúng",
    "Hệ điều hành thời gian thực"
  ],
  "sources": [
    "Chương I_Tổng Quan Hệ Điều Hành Nhúng (1).pdf",
    "Chương I_Tổng Quan Hệ Điều Hành Nhúng.pdf",
    "Chương II_Các Dịch Vụ & Hoạt Động HĐH.pdf",
    "Chương III_Part1_Hệ Điều Hành Nhúng Linux.pdf",
    "Chương III_Part2_Hệ Điều Hành Nhúng Linux (1).pdf",
    "Chương III_Part2_Hệ Điều Hành Nhúng Linux.pdf",
    "Chương IV_Các Hệ Điều Hành Nhúng Thời Gian Thực [Autosaved].pdf",
    "Chương IV_Part1_Các Hệ Điều Hành Nhúng Thời Gian Thực [Autosaved].pdf",
    "Install_arm_linux_gcc_on_Mini2440_ChuongIII_Part3.pdf",
    "Scduling Real Times System.pdf"
  ],
  "lessons": [
    {
      "id": "mach",
      "ch": 0,
      "title": "Kiến trúc hệ thống nhúng",
      "goal": "Vẽ đường đi của tín hiệu từ cảm biến đến cơ cấu chấp hành.",
      "source": 0,
      "pages": [
        6,
        54
      ],
      "steps": [
        [
          "Từ đại lượng vật lý đến dữ liệu",
          "Đầu dò độ ẩm đất loại analog biến độ ẩm thành điện áp. ADC trong ESP32 lấy mẫu điện áp, tạo giá trị số để chương trình so sánh với ngưỡng.",
          "Độ ẩm đất → Điện áp → ADC → ESP32"
        ],
        [
          "Từ quyết định đến máy bơm",
          "Chân GPIO xuất mức điều khiển. Mạch điều khiển rơ-le đóng hoặc ngắt nguồn của bơm. Khi vẽ sơ đồ, tách đường tín hiệu điều khiển khỏi đường cấp công suất cho bơm.",
          "ESP32 → GPIO → Mạch rơ-le → Bơm"
        ],
        [
          "Tách nhánh điều khiển và giám sát",
          "ESP32 có thể gửi số đo qua Wi-Fi tới MQTT broker. Điện thoại nhận dữ liệu bằng cách đăng ký chủ đề. Nếu đề yêu cầu tưới tự động khi mất mạng, đặt quyết định tưới ở thiết bị.",
          "ESP32 → Wi-Fi → MQTT broker → Điện thoại"
        ]
      ],
      "quiz": [
        [
          "Khối nào số hóa điện áp của cảm biến ẩm?",
          [
            "DAC",
            "ADC",
            "PWM"
          ],
          1,
          "ADC biến điện áp đầu vào thành giá trị số cho bộ xử lý."
        ],
        [
          "Nếu mất Wi-Fi nhưng vẫn cần tự tưới, đặt quyết định bật bơm tại đâu?",
          [
            "ESP32 tại vườn",
            "Điện thoại",
            "MQTT broker từ xa"
          ],
          0,
          "Quyết định tại thiết bị vẫn sử dụng được số đo và GPIO tại chỗ."
        ]
      ]
    },
    {
      "id": "bus",
      "title": "Chọn giao tiếp cho từng thiết bị",
      "goal": "Nhìn sơ đồ máy đo và giải thích vì sao mỗi đường tín hiệu dùng một giao tiếp khác nhau.",
      "ch": 0,
      "source": 0,
      "pages": [
        50,
        52
      ],
      "steps": [
        [
          "Đọc số đo từ cảm biến",
          "Xem đầu ra của cảm biến trước khi chọn giao tiếp. Đầu ra analog cần ADC. Nếu cảm biến đã số hóa và có địa chỉ I²C, bộ xử lý đọc thanh ghi qua hai dây SDA và SCL.",
          "Cảm biến analog → ADC     /     Cảm biến I²C → SDA, SCL"
        ],
        [
          "Hiển thị và gỡ lỗi",
          "Ở thiết bị đeo trong slide, màn hình có thể trao đổi qua SPI, còn UART thường dùng để xuất log nối tiếp. UART dùng TX, RX và hai đầu thống nhất tốc độ baud. SPI có đường xung nhịp do bộ điều khiển cấp.",
          "Màn hình SPI → SCLK và chọn chip     /     Log UART → TX, RX"
        ],
        [
          "Vẽ một đường dữ liệu trọn vẹn",
          "Gia tốc kế gửi mẫu qua I²C đến MCU. MCU tính đại lượng cần hiển thị, rồi có thể gửi sang điện thoại bằng BLE. Trên giấy, ghi tên dữ liệu trên từng mũi tên và đánh dấu vị trí thực hiện tính toán.",
          "Mẫu gia tốc → I²C → MCU → BLE → Điện thoại"
        ]
      ],
      "quiz": [
        [
          "Hai cảm biến số có địa chỉ I²C khác nhau có thể dùng chung cặp dây nào?",
          [
            "TX và RX",
            "SDA và SCL",
            "PWM và ADC"
          ],
          1,
          "Các thiết bị I²C có thể dùng chung đường dữ liệu SDA và đường đồng hồ SCL nếu phù hợp cấu hình điện và địa chỉ."
        ],
        [
          "Bo có cổng TX/RX để xuất nhật ký. Thông số nào phải thống nhất giữa hai đầu?",
          [
            "Tốc độ baud",
            "Địa chỉ I²C",
            "Duty cycle PWM"
          ],
          0,
          "UART là nối tiếp bất đồng bộ. Hai đầu cần cùng tốc độ baud và cấu hình khung phù hợp."
        ]
      ]
    },
    {
      "id": "logic",
      "ch": 0,
      "title": "FPGA và ASIC",
      "goal": "Chọn phần cứng theo khả năng cấu hình, chi phí và quy mô sản xuất.",
      "source": 0,
      "pages": [
        6,
        37
      ],
      "steps": [
        [
          "Thay đổi hàm logic",
          "FPGA chứa các khối logic cấu hình được và mạng liên kết lập trình được. Thay bitstream có thể thay hàm của phần cứng trên cùng một chip.",
          "Đầu vào A, B → LUT → Đầu ra Y"
        ],
        [
          "Đọc bảng chân trị",
          "Một LUT hai ngõ vào cần bốn giá trị ứng với 00, 01, 10, 11. Nếu nạp lần lượt 0, 1, 1, 0 thì đầu ra bằng 1 khi hai đầu vào khác nhau. Đây là cổng XOR.",
          "00 → 0     01 → 1     10 → 1     11 → 0"
        ],
        [
          "Khi thiết kế đã ổn định",
          "ASIC được chế tạo cho một thiết kế cụ thể. Chi phí thiết kế ban đầu cao, nhưng sản lượng lớn có thể tận dụng hiệu năng, công suất và chi phí đơn vị đã tối ưu.",
          "Thử nhiều thiết kế → FPGA    /    Sản lượng lớn, thiết kế ổn định → xét ASIC"
        ]
      ],
      "quiz": [
        [
          "LUT có đầu ra 0, 1, 1, 0 theo thứ tự 00 đến 11 thực hiện hàm gì?",
          [
            "AND",
            "OR",
            "XOR"
          ],
          2,
          "XOR cho 1 ở hai trường hợp đầu vào khác nhau."
        ],
        [
          "Đang thử nhiều phương án mạch trên cùng một bo, nên xét loại nào trước?",
          [
            "FPGA",
            "ASIC đặt riêng",
            "Rơ-le"
          ],
          0,
          "FPGA cho phép nạp lại cấu hình phần cứng."
        ]
      ]
    },
    {
      "id": "chip-volume",
      "ch": 0,
      "title": "Bài thiết kế · So tổng chi phí FPGA và ASIC",
      "goal": "Tách chi phí cố định với chi phí mỗi chiếc để xác định điểm bằng nhau và sản lượng nguyên đầu tiên có lợi.",
      "source": 0,
      "pages": [
        6,
        7
      ],
      "steps": [
        [
          "Lập hai đường chi phí",
          "Ví dụ tự soạn, đơn vị quy ước. Hai phương án đều đạt yêu cầu chức năng và tốc độ. FPGA tốn 6.000 cố định và 18 mỗi chiếc; ASIC tốn 66.000 cố định và 6 mỗi chiếc. Không có khoản phí khác.",
          "C_F(N) = 6.000 + 18N. C_A(N) = 66.000 + 6N."
        ],
        [
          "Giải phương trình rồi so hai phía",
          "N = (66.000 − 6.000)/(18 − 6) = 5.000. Tại 5.000, hai tổng bằng 96.000. Ở dưới ngưỡng này FPGA ít tốn hơn. Từ 5.001 chiếc, ASIC có tổng chi phí thấp hơn.",
          "Chi phí bằng nhau và nhỏ hơn nghiêm ngặt là hai điều kiện khác nhau."
        ],
        [
          "Đổi một khoản chi ban đầu",
          "Nếu ASIC phát sinh thêm 24.000 cố định, hai tổng bằng nhau ở 7.000 chiếc. Tại 6.000, FPGA tốn 114.000, ASIC mới 126.000. Việc chọn thiết kế ngoài ví dụ còn phụ thuộc yêu cầu về cập nhật logic, thời gian phát triển, công suất.",
          "Chỉ thay chi phí cố định của ASIC trong biến thể này."
        ]
      ],
      "quiz": [
        [
          "Với dữ kiện ban đầu, quy mô nguyên nhỏ nhất để ASIC rẻ hơn hẳn FPGA là bao nhiêu?",
          [
            "4.999",
            "5.000",
            "5.001"
          ],
          2,
          "Tại 5.000 còn bằng nhau. Mỗi chiếc thêm giúp ASIC tiết kiệm thêm 12."
        ],
        [
          "Nếu chỉ tăng chi phí thiết kế ASIC thêm 24.000 thì ngưỡng bằng nhau tăng bao nhiêu chiếc?",
          [
            "2.000",
            "24.000",
            "12"
          ],
          0,
          "Chênh chi cố định tăng 24.000, chia 12 đơn vị tiết kiệm trên mỗi chiếc được 2.000."
        ]
      ]
    },
    {
      "id": "tiny",
      "ch": 0,
      "title": "TinyOS và mạng cảm biến",
      "goal": "Giải thích cách một nút chạy pin đo, truyền rồi ngủ.",
      "source": 0,
      "pages": [
        31,
        38
      ],
      "steps": [
        [
          "Một nút trong mạng",
          "Vi điều khiển, cảm biến, radio và nguồn nằm trên nút. Nhiều nút có thể gửi dữ liệu tới nút thu gom, rồi gateway chuyển dữ liệu sang mạng khác.",
          "Nút đo → Nút thu gom → Gateway"
        ],
        [
          "Điều khiển bằng sự kiện",
          "Ứng dụng TinyOS ghép các thành phần nesC. Timer báo đến lúc đo. Việc đọc cảm biến có thể hoàn tất sau đó và báo lại bằng sự kiện, giúp CPU làm việc khác trong lúc chờ.",
          "Timer → Yêu cầu đo → Sự kiện đọc xong"
        ],
        [
          "Ngân sách năng lượng",
          "Truyền radio tiêu tốn năng lượng. Tăng khoảng cách giữa hai lần gửi có thể kéo dài thời gian dùng pin, đồng thời tăng độ trễ cập nhật ở gateway.",
          "Chu kỳ gửi dài hơn → Ít lần phát → Dữ liệu đến thưa hơn"
        ]
      ],
      "quiz": [
        [
          "Sự kiện đọc xong có vai trò gì?",
          [
            "Cấp điện cho toàn mạng",
            "Báo dữ liệu cảm biến đã sẵn sàng",
            "Thay thế ADC"
          ],
          1,
          "Ứng dụng có thể xử lý số đo khi thành phần cảm biến báo hoàn tất."
        ],
        [
          "Tăng chu kỳ gửi từ 1 lên 5 giây thường dẫn đến điều gì?",
          [
            "Nhiều bản tin hơn",
            "Giảm dung lượng RAM vật lý",
            "Ít bản tin hơn trong một phút"
          ],
          2,
          "Tần suất phát giảm từ khoảng 60 xuống 12 lần/phút."
        ]
      ]
    },
    {
      "id": "uart-8n1",
      "ch": 0,
      "title": "Bài đọc khung · UART 8N1",
      "goal": "Tách start, dữ liệu, stop; đọc byte gửi bit thấp trước và tính thời gian thực trên dây.",
      "source": 0,
      "reading": {"label":"RP2040 Datasheet · Hình 52", "url":"https://datasheets.raspberrypi.com/rp2040/rp2040-datasheet.pdf#page=338"},
      "pages": [
        52
      ],
      "steps": [
        [
          "Định vị khung",
          "Ví dụ tự soạn; chân TX logic không đảo, rỗi ở 1. Cạnh xuống dẫn vào ô Start = 0. Đọc D0…D7 ở giữa tám ô kế và kiểm Stop = 1. Trình tự được đối chiếu với tài liệu RP2040, hình 52 ở mục 3.6.3.",
          "8N1: 1 start + 8 data + 0 parity + 1 stop."
        ],
        [
          "Ghép trọng số theo vị trí",
          "Theo thời gian: D0…D7 = 1,1,0,0,1,0,1,0. Các bit bằng 1 có vị trí 0,1,4,6. Lấy 1 + 2 + 16 + 64 = 83, viết theo hệ 16 là 0x53.",
          "Hai bit liên tiếp bằng nhau vẫn chiếm hai khoảng thời gian, dù không tạo thêm cạnh."
        ],
        [
          "Tính thời gian theo tổng số bit",
          "Tại 9.600 baud, mỗi khung 8N1 dài 10/9.600 s. Gửi 48 byte liên tiếp, bỏ qua khoảng rỗi ngoài Stop, mất 50 ms. Tốc độ dữ liệu tối đa trong ví dụ là 960 byte/s.",
          "Thời gian = số byte × số bit khung / tốc độ bit."
        ]
      ],
      "quiz": [
        [
          "Khi thấy hai ô liền nhau cùng cao, phải đếm thế nào?",
          [
            "Một bit duy nhất",
            "Đếm theo độ rộng mỗi chu kỳ bit",
            "Đợi tới cạnh tiếp theo mới đếm"
          ],
          1,
          "UART dùng thời điểm lấy mẫu. Hai mức bằng nhau liên tiếp vẫn mang hai bit."
        ],
        [
          "Gửi 96 byte 8N1 ở 9.600 baud liên tiếp mất bao lâu?",
          [
            "80 ms",
            "10 ms",
            "100 ms"
          ],
          2,
          "96 × 10 / 9.600 = 0,1 s."
        ]
      ]
    },
    {
      "id": "pwm-duty",
      "ch": 0,
      "title": "Bài đọc sóng · Chu kỳ và độ rộng xung PWM",
      "goal": "Đo chu kỳ, hệ số lấp đầy và điện áp trung bình từ hai đồ thị có chung thang thời gian.",
      "source": 0,
      "pages": [
        40,
        52
      ],
      "steps": [
        [
          "Đo một chu kỳ và phần mức cao",
          "Chu kỳ T là khoảng giữa hai cạnh lên liên tiếp. Trong ví dụ, T = 1 ms; sóng A giữ mức cao 0,25 ms còn B giữ mức cao 0,75 ms. Cả hai tín hiệu đều tích cực cao.",
          "f = 1/T = 1.000 Hz. D = t bật / T."
        ],
        [
          "Tính giá trị trung bình",
          "Giả sử chân tín hiệu chuyển lý tưởng giữa 0 V và 3,3 V. Lấy trung bình theo thời gian cho A được 0,825 V và B được 2,475 V. Điện áp tức thời vẫn theo hai mức trong mô hình.",
          "V trung bình = D × Vcao + (1 − D) × Vthấp."
        ],
        [
          "Đổi tần số nhưng giữ hệ số lấp đầy",
          "Ở 500 Hz, T = 2 ms và khi D = 50%, thời gian bật là 1 ms. Ở 1.000 Hz, T = 1 ms, thời gian bật 0,5 ms. Mỗi trường hợp có điện áp trung bình 1,65 V trong mô hình.",
          "Không suy tốc độ động cơ chính xác từ D khi thiếu dữ liệu về driver và tải."
        ]
      ],
      "quiz": [
        [
          "T = 4 ms, t bật = 1 ms. Tần số và D lần lượt là gì?",
          [
            "250 Hz và 25%",
            "4 Hz và 25%",
            "250 Hz và 75%"
          ],
          0,
          "T = 0,004 s, f = 250 Hz và D = 1/4."
        ],
        [
          "Đầu ra lý tưởng 0/3,3 V với D = 50%. Điện áp trung bình là bao nhiêu?",
          [
            "3,3 V",
            "1,65 V",
            "0,5 V"
          ],
          1,
          "0,5 × 3,3 + 0,5 × 0 = 1,65 V."
        ]
      ]
    },
    {
      "id": "thermostat",
      "ch": 0,
      "title": "Bài thiết kế · Điều khiển quạt bằng hai ngưỡng",
      "goal": "Theo dõi trạng thái quạt qua từng mẫu và giải thích hai đầu ra khác nhau ở cùng nhiệt độ.",
      "source": 0,
      "pages": [
        39,
        40
      ],
      "steps": [
        [
          "Vẽ đường điều khiển",
          "Dùng đầu dò nhiệt độ số DS18B20 nối vi điều khiển qua 1-Wire. Đầu ra điều khiển qua mạch công suất tới quạt. Ví dụ tự luyện dùng dãy nhiệt độ 29, 30, 29, 30, 29, 28, 29, 30 °C. Trước mẫu đầu, quạt tắt.",
          "Đầu dò số → MCU → mạch công suất → quạt"
        ],
        [
          "So hai quy tắc trên cùng số đo",
          "Một ngưỡng: bật khi T ≥ 30, tắt khi T < 30. Hai ngưỡng: bật khi T ≥ 30, tắt khi T ≤ 28, các trường hợp khác giữ trạng thái. Viết trạng thái của mẫu trước bên cạnh nhiệt độ mới để xét trường hợp ở giữa.",
          "Ở 29 °C, đầu ra của bộ hai ngưỡng phụ thuộc trạng thái trước."
        ],
        [
          "Đếm lần chuyển thay vì đếm số ô bật",
          "Quy tắc một ngưỡng đổi trạng thái ở các mẫu 2, 3, 4, 5, 8. Quy tắc hai ngưỡng chỉ đổi ở 2, 6, 8. Ở cả hai quy tắc, mẫu 1 giữ nguyên trạng thái tắt ban đầu.",
          "Hai ngưỡng: 0, 1, 1, 1, 1, 0, 0, 1. Có 3 lần chuyển."
        ]
      ],
      "quiz": [
        [
          "Dùng hai ngưỡng trên, quạt vừa bật ở 30 °C. Mẫu kế là 29 °C. Quạt sẽ thế nào?",
          [
            "Tắt ngay",
            "Tiếp tục bật",
            "Bật rồi tắt"
          ],
          1,
          "29 nằm giữa 28 và 30, nên quạt giữ trạng thái bật."
        ],
        [
          "Nhận được đúng 28 °C trong khi quạt đang bật. Lệnh mới là gì?",
          [
            "Tắt",
            "Giữ bật",
            "Chờ hai mẫu"
          ],
          0,
          "Dấu ≤ đặt trường hợp bằng 28 vào nhánh tắt."
        ]
      ]
    },
    {
      "id": "kernel",
      "ch": 1,
      "title": "Từ printf đến nhân",
      "goal": "Theo dõi một yêu cầu ghi đi qua ranh giới user mode và kernel mode.",
      "source": 2,
      "pages": [
        19,
        25
      ],
      "steps": [
        [
          "Ứng dụng và thư viện",
          "Chương trình gọi printf để định dạng dữ liệu. Thư viện C có thể giữ dữ liệu trong bộ đệm trước khi gửi yêu cầu ghi xuống hệ điều hành.",
          "Ứng dụng → printf → Bộ đệm thư viện"
        ],
        [
          "Qua ranh giới đặc quyền",
          "Khi cần ghi, thư viện có thể dùng system call write. Nhân kiểm tra tham số, xác định đích qua file descriptor rồi chuyển yêu cầu tới thành phần thích hợp.",
          "User mode → write → Kernel mode"
        ],
        [
          "Kết quả trở về",
          "write trả về số byte đã ghi hoặc báo lỗi. printf có quy ước giá trị trả về riêng. Một lần gọi printf có thể được đệm nên không nhất thiết ứng với đúng một lần gọi write.",
          "Nhân trả kết quả → Thư viện xử lý → Ứng dụng"
        ]
      ],
      "quiz": [
        [
          "Hàm nào là lời gọi hệ thống minh họa đường ghi?",
          [
            "printf",
            "write",
            "strlen"
          ],
          1,
          "Trong ví dụ Linux, write là điểm yêu cầu dịch vụ ghi từ nhân."
        ],
        [
          "Hai lần printf có bắt buộc tạo hai lần write?",
          [
            "Có, luôn luôn",
            "Chỉ khi chạy ở user mode",
            "Không, thư viện có thể đệm"
          ],
          2,
          "Bộ đệm có thể gộp nhiều lần in trước khi ghi."
        ]
      ]
    },
    {
      "id": "resources",
      "ch": 1,
      "title": "Tài nguyên và I/O",
      "goal": "Theo dõi nhân hệ điều hành quản lý bộ nhớ, tệp và thiết bị.",
      "source": 2,
      "pages": [
        23,
        27
      ],
      "steps": [
        [
          "Tách dữ liệu và nơi lưu",
          "Một tệp có tên, thuộc tính và nội dung. Hệ thống tệp tổ chức thư mục và ánh xạ nội dung xuống thiết bị lưu trữ.",
          "Tên tệp → Hệ thống tệp → Thiết bị"
        ],
        [
          "Ai quản lý RAM?",
          "Nhân theo dõi vùng nhớ đang được sử dụng, cấp phát và thu hồi khi cần. Cách ly vùng nhớ giúp một tiến trình khó ghi đè dữ liệu của tiến trình khác.",
          "Yêu cầu bộ nhớ → Cấp phát → Thu hồi"
        ],
        [
          "Khi chờ thiết bị",
          "Một tiến trình đang chạy có thể bị chặn khi chờ I/O. Khi thiết bị hoàn thành và điều kiện chờ được thỏa, tiến trình trở về Ready để chờ CPU.",
          "Running → Waiting → Ready → Running"
        ]
      ],
      "quiz": [
        [
          "Tiến trình đã nhận xong dữ liệu, CPU đang bận. Trạng thái phù hợp?",
          [
            "Ready",
            "Running",
            "Terminated"
          ],
          0,
          "Hết chờ dữ liệu chỉ làm tiến trình đủ điều kiện được chọn."
        ],
        [
          "Thành phần nào ánh xạ nội dung tệp xuống thiết bị lưu trữ?",
          [
            "Bộ định thời",
            "Hệ thống tệp",
            "Bộ lập lịch CPU"
          ],
          1,
          "Hệ thống tệp tổ chức tên, thư mục và vị trí lưu nội dung."
        ]
      ]
    },
    {
      "id": "modes",
      "ch": 1,
      "title": "Chia sẻ thời gian và deadline",
      "goal": "Phân biệt các mục tiêu khi hệ điều hành phân phối CPU.",
      "source": 2,
      "pages": [
        29,
        42
      ],
      "steps": [
        [
          "Chia lượt cho tiến trình",
          "Round Robin cấp cho mỗi tiến trình sẵn sàng một lát thời gian. Khi hết lượt, tiến trình có thể phải nhường CPU cho tiến trình tiếp theo.",
          "A → B → C → A"
        ],
        [
          "Khi thời gian là một phần của kết quả",
          "Trong hệ thời gian thực, kết quả phải tới trong thời hạn đã quy định. Hạn cứng yêu cầu phân tích trường hợp xấu nhất. Với hạn mềm, một lần trễ có thể làm giảm chất lượng dịch vụ.",
          "Thời điểm hoàn thành ≤ Deadline"
        ],
        [
          "Đặt đúng câu hỏi",
          "Để chọn hệ điều hành, hãy hỏi điều gì xảy ra nếu xử lý trễ. Với một giao diện tương tác có thể ưu tiên phản hồi dễ chịu. Với một vòng điều khiển, cần biết giới hạn độ trễ.",
          "Mục tiêu → Ràng buộc thời gian → Chính sách"
        ]
      ],
      "quiz": [
        [
          "Chỉ đo thời gian đáp ứng trung bình có đủ chứng minh hạn cứng?",
          [
            "Đủ nếu CPU nhanh",
            "Đủ khi ít tác vụ",
            "Chưa đủ"
          ],
          2,
          "Cần xét trường hợp xấu nhất và các giả thiết của mô hình."
        ],
        [
          "Round Robin dùng đại lượng nào để chia lượt?",
          [
            "Lát thời gian",
            "Deadline tuyệt đối",
            "Số byte trong RAM"
          ],
          0,
          "Time quantum là thời lượng tối đa của một lượt xử lý theo kiểu chia vòng."
        ]
      ]
    },
    {
      "id": "cache-time",
      "ch": 1,
      "title": "Bài tính · Độ trễ trúng và trượt cache",
      "goal": "Đọc đúng chi phí bổ sung, tính trung bình có trọng số và kiểm tra hạn từng lần truy cập.",
      "source": 2,
      "pages": [
        13,
        14
      ],
      "steps": [
        [
          "Tách hai đường đi",
          "Bài tự soạn theo phân cấp bộ nhớ. Tra cache mất 2 ns. Nếu trượt, lấy dữ liệu sau thêm 100 ns, hai bước nối tiếp. Trong 100 lần đọc có 95 lần trúng và 5 lần trượt.",
          "Hit = 2 ns. Miss = 2 + 100 = 102 ns."
        ],
        [
          "Tính trung bình rồi kiểm lại",
          "Trung bình = (95×2 + 5×102)/100 = 7 ns. Cách khác: tất cả trả 2 ns, còn 5% trả thêm 100 ns. Nếu tỷ lệ trúng là 90%, trung bình thành 12 ns.",
          "AMAT = 2 + 0,05×100 = 7 ns."
        ],
        [
          "Đọc kỹ nghĩa của dữ kiện",
          "Nếu mọi lần phải xong sau tối đa 10 ns thì một lần trượt 102 ns đã vượt hạn. Nếu đề mới ghi 100 ns là tổng thời gian trượt, trúng vẫn 2 ns, trung bình lúc đó là 6,9 ns.",
          "Trung bình là đặc tính cả mẫu. Hạn cứng kiểm theo từng lần."
        ]
      ],
      "quiz": [
        [
          "Tỷ lệ trượt 2%, tra 2 ns, trượt trả thêm 100 ns. Trung bình là bao nhiêu?",
          [
            "2 ns",
            "4 ns",
            "102 ns"
          ],
          1,
          "2 + 0,02 × 100 = 4 ns."
        ],
        [
          "Nếu 100 ns đã là tổng thời gian một lần trượt, cần làm gì?",
          [
            "Nhân 100 với xác suất trượt trong trung bình có trọng số",
            "Cộng thêm 2 ns cho tất cả rồi vẫn nhân 100 với xác suất trượt",
            "Dùng 100 ns cho mọi lần"
          ],
          0,
          "Tổng thời gian trượt đã chứa phần tra cứu."
        ]
      ]
    },
    {
      "id": "round-robin",
      "ch": 1,
      "title": "Bài vẽ lịch · Lượng tử và thời gian chờ",
      "goal": "Vẽ lịch vòng tròn từ hàng Ready và đọc chính xác thời điểm bắt đầu, hoàn tất và tổng thời gian chờ.",
      "source": 2,
      "pages": [
        31,
        32
      ],
      "steps": [
        [
          "Ghi giả thiết",
          "Một lõi, A, B, C cùng sẵn sàng tại 0 theo thứ tự đó. Nhu cầu là 5, 3 và 1 ms. Mỗi lượt tối đa 2 ms, không chờ I/O và bỏ qua chi phí điều phối.",
          "Chưa xong khi hết lượt → đưa về cuối hàng."
        ],
        [
          "Đặt mốc theo công việc còn lại",
          "Với q = 2, lịch là A [0,2), B [2,4), C [4,5), A [5,7), B [7,8), A [8,9). C hết việc ở 5 nên CPU chuyển ngay sang A.",
          "Mỗi lượt dùng min(q, lượng việc còn lại)."
        ],
        [
          "Đối chiếu thời gian chờ",
          "Trong bài chỉ có tính toán, tổng thời gian chờ bằng hoàn tất trừ đến trừ nhu cầu CPU. A chờ 4, B chờ 5, C chờ 4 ms. Với q = 4, C chạy lần đầu ở 7 thay vì 4.",
          "Lịch q = 4: A [0,4), B [4,7), C [7,8), A [8,9)."
        ]
      ],
      "quiz": [
        [
          "Với q = 2, B hoàn tất ở 8. B chờ bao lâu?",
          [
            "3 ms",
            "5 ms",
            "8 ms"
          ],
          1,
          "B chờ [0,2) và [4,7). Tổng bằng 5."
        ],
        [
          "Với q = 4, vì sao C được cấp CPU ở 7?",
          [
            "B hết việc trước khi dùng trọn lượt",
            "A đã kết thúc ở 4",
            "C có ưu tiên hơn B"
          ],
          0,
          "B chỉ cần 3 ms và chạy từ 4 đến 7."
        ]
      ]
    },
    {
      "id": "cpu-models",
      "title": "Một CPU, nhiều lõi và nhiều máy",
      "goal": "Nhận ra cơ chế nào tạo cảm giác song song và cơ chế nào cho phép chạy song song thật.",
      "ch": 1,
      "source": 2,
      "pages": [
        30,
        37
      ],
      "steps": [
        [
          "Một lõi đang chờ I/O",
          "Giả sử A gửi yêu cầu đọc đĩa rồi bị chặn. Nếu B đang Ready, HĐH có thể cấp lõi đó cho B. Máy làm được việc khác trong lúc đĩa xử lý, dù lõi chỉ chạy một tác vụ tại mỗi thời điểm.",
          "A chờ I/O → B nhận CPU"
        ],
        [
          "Hai lõi, hai công việc",
          "Nếu A và B đều Ready và có hai lõi khả dụng, chúng có thể chạy cùng thời điểm. Trên một lõi, việc chia lát chỉ làm A và B thay phiên rất nhanh.",
          "Một lõi → xen kẽ     /     Hai lõi → có thể song song"
        ],
        [
          "Từ một máy đến hệ phân tán",
          "Một máy đa lõi có thể chia sẻ không gian bộ nhớ vật lý. Trong ví dụ hệ phân tán, các nút có bộ xử lý và bộ nhớ riêng, phối hợp bằng trao đổi qua mạng. Độ trễ mạng vì vậy trở thành một phần của bài toán.",
          "Nút A → thông điệp → Nút B"
        ]
      ],
      "quiz": [
        [
          "Một lõi chạy A rồi B xen kẽ từng lát. Có mấy tác vụ chiếm lõi này tại cùng một thời điểm?",
          [
            "Hai",
            "Tất cả tác vụ Ready",
            "Một"
          ],
          2,
          "Một lõi chỉ chạy một luồng thực thi tại mỗi thời điểm theo mô hình bài."
        ],
        [
          "Hai máy có RAM riêng trao đổi kết quả qua mạng phù hợp mô hình nào?",
          [
            "Một CPU chia lát",
            "Hệ phân tán",
            "Một không gian địa chỉ của tiến trình"
          ],
          1,
          "Mỗi nút tính toán cục bộ và phối hợp qua thông điệp."
        ]
      ]
    },
    {
      "id": "virtual-machines",
      "ch": 1,
      "title": "Bài phân tích · Hai máy ảo chia tài nguyên",
      "goal": "Vẽ đúng lớp quản lý và dùng dữ liệu vật lý để tính thời gian CPU, RAM và phạm vi lỗi.",
      "source": 2,
      "pages": [
        57,
        60
      ],
      "steps": [
        [
          "Đặt nhân và ứng dụng đúng lớp",
          "Trong mô hình một HĐH, hai ứng dụng dùng chung một nhân. Với hypervisor trực tiếp chạy trên phần cứng, mỗi máy ảo có thể có nhân khách và ứng dụng riêng. Trong giả thiết cô lập bình thường, sự cố nội bộ một khách có thể chỉ ảnh hưởng khách đó.",
          "Phần cứng → hypervisor → nhân khách → ứng dụng"
        ],
        [
          "Đếm đúng một trục thời gian vật lý",
          "Ví dụ tự soạn: một lõi, một luồng phần cứng, mỗi khách có một vCPU. Trên cửa sổ 10 ms, A chạy 4 ms, B chạy 3 ms, phần quản lý chạy 1 ms. Không có công việc khác. Phần rỗi là 2 ms.",
          "U của lõi = (4 + 3 + 1)/10 = 80%"
        ],
        [
          "Tính phần RAM có thể cấp",
          "Giả sử cấp cố định, không swap, không overcommit. RAM vật lý 512 MiB. Phần quản lý giữ 64, A nhận 192 và B nhận 192. Còn 64 MiB. Nếu B cần thêm 96 MiB, còn thiếu 32 MiB.",
          "512 − 64 − 192 − 192 = 64 MiB"
        ]
      ],
      "quiz": [
        [
          "Trong ví dụ, lỗi dừng nhân khách A. Giả sử hypervisor và phần cứng vẫn hoạt động tốt, B có thể tiếp tục chưa?",
          [
            "Có, B có nhân riêng",
            "Chỉ khi A chạy trước",
            "Không, A và B dùng chung nhân khách"
          ],
          0,
          "Hai hệ khách có nhân riêng và hypervisor tiếp tục cấp phát tài nguyên cho B."
        ],
        [
          "Nếu mỗi khách có một vCPU nhưng phần cứng chỉ có một lõi một luồng, hai khách luôn thực thi cùng một thời điểm được không?",
          [
            "Có, vì có hai vCPU",
            "Có nếu đủ RAM",
            "Không, phải phân chia thời gian xử lý vật lý"
          ],
          2,
          "Một vCPU là tài nguyên thực thi do hypervisor cung cấp. Tại một thời điểm, mô hình đề cho chỉ có một luồng phần cứng."
        ]
      ]
    },
    {
      "id": "dma-transfer",
      "ch": 2,
      "title": "Bài tính · Thời gian CPU và độ trễ DMA",
      "goal": "Theo vết một khối từ lúc thiết lập đến lúc ứng dụng nhận dữ liệu, rồi tìm kích thước hòa vốn về độ trễ.",
      "source": 3,
      "pages": [
        7,
        8
      ],
      "steps": [
        [
          "Định nghĩa hai đại lượng",
          "CPU tự chép 1 µs/byte. DMA chép 0,5 µs/byte, cần CPU 8 µs thiết lập và 4 µs xử lý hoàn tất. Giả sử tuần tự ba pha, thông báo ngay khi kết thúc, bỏ qua mọi chi phí khác. Ứng dụng nhận khối sau pha cuối.",
          "CPU cho DMA = 8 + 4. Độ trễ DMA = 8 + 0,5N + 4."
        ],
        [
          "So khối 256 byte và khối 16 byte",
          "Với 256 byte: DMA truyền 128 µs, hoàn tất ở 136 µs sau thiết lập, bàn giao ở 140 µs. CPU dành cho yêu cầu chỉ 12 µs. Với 16 byte, tự chép mất 16 µs trong khi DMA bàn giao sau 20 µs.",
          "Độ trễ và số micro giây CPU dùng là hai phép đo khác nhau."
        ],
        [
          "Tìm điểm bằng nhau",
          "Hai cách có độ trễ bằng nhau khi N = 12 + 0,5N, tức 24 byte. Khi N > 24 trong mô hình này, DMA có độ trễ bàn giao nhỏ hơn.",
          "Không suy tốc độ trên bo thực từ các số liệu tự soạn này."
        ]
      ],
      "quiz": [
        [
          "Với 256 byte, CPU dành bao nhiêu thời gian để xử lý yêu cầu DMA?",
          [
            "12 µs",
            "128 µs",
            "140 µs"
          ],
          0,
          "Chỉ cộng thiết lập 8 và xử lý hoàn tất 4."
        ],
        [
          "Với 24 byte, độ trễ DMA theo mô hình là bao nhiêu?",
          [
            "12 µs",
            "24 µs",
            "36 µs"
          ],
          1,
          "8 + 24 × 0,5 + 4 = 24 µs, đúng bằng phương án tự chép."
        ]
      ]
    },
    {
      "id": "energy",
      "ch": 2,
      "title": "Ước lượng tải và năng lượng",
      "goal": "Làm trơn khoảng cách giữa hai lần truy cập để theo dõi thiết bị.",
      "source": 3,
      "pages": [
        16,
        35
      ],
      "steps": [
        [
          "Đo khoảng cách giữa các yêu cầu",
          "TBR là thời gian giữa hai yêu cầu liên tiếp. Từ khoảng cách đã làm trơn, lấy nghịch đảo để được tần suất truy cập thiết bị của tác vụ r.",
          "U(d,r) = 1 / TBR"
        ],
        [
          "Tính theo dãy của slide",
          "Khởi tạo bằng 10 ms. Với α = 0,5 và các quan sát mới 6, 8, 4 ms, dãy ước lượng là 10, 8, 8, 6 ms. Mẫu cuối cho khoảng 0,167 yêu cầu/ms.",
          "TBR mới = α × mẫu mới + (1 − α) × TBR cũ"
        ],
        [
          "Quyết định cho thiết bị ngủ",
          "So sánh thời gian nhàn rỗi dự kiến với break-even time, ngưỡng bù được chi phí chuyển trạng thái. Cần xét thêm độ trễ đánh thức theo yêu cầu ứng dụng.",
          "Nhàn rỗi dự kiến → Ngưỡng năng lượng → Kiểm tra độ trễ"
        ]
      ],
      "quiz": [
        [
          "TBR cũ 8 ms, quan sát mới 4 ms, α = 0,5. TBR mới?",
          [
            "4 ms",
            "6 ms",
            "12 ms"
          ],
          1,
          "0,5 × 4 + 0,5 × 8 = 6 ms."
        ],
        [
          "Với TBR = 6 ms, đơn vị của 1/TBR là gì?",
          [
            "Phần trăm CPU",
            "Mili giây",
            "Yêu cầu trên mili giây"
          ],
          2,
          "Nghịch đảo thời gian giữa hai lần truy cập biểu diễn tần suất."
        ]
      ]
    },
    {
      "id": "boot",
      "ch": 2,
      "title": "Chuỗi khởi động Linux",
      "goal": "Xác định việc của bootloader, kernel, rootfs và init.",
      "source": 4,
      "pages": [
        21,
        42
      ],
      "steps": [
        [
          "Trước khi bật bo",
          "Toolchain chạy trên máy phát triển để tạo mã cho kiến trúc đích. Bộ nạp khởi động, kernel và hệ thống tệp gốc là những thành phần đưa tới bo.",
          "Máy phát triển → Toolchain → Tệp cho bo"
        ],
        [
          "Từ U-Boot tới kernel",
          "Trong ví dụ BeagleBone Black, U-Boot nạp kernel và device tree vào RAM. Device tree mô tả phần cứng để kernel nhận biết thiết bị trên bo.",
          "U-Boot → Kernel + DTB"
        ],
        [
          "Từ nhân tới không gian người dùng",
          "Kernel gắn rootfs, rồi chạy init. Nếu kernel đã in log nhưng báo không tìm thấy rootfs, hãy kiểm tra tham số root=, phân vùng và driver lưu trữ.",
          "Kernel → Gắn rootfs → init → Dịch vụ"
        ]
      ],
      "quiz": [
        [
          "Kernel đã chạy nhưng không gắn được rootfs. Kiểm tra gì trước?",
          [
            "Tần số màn hình",
            "Phiên bản trình soạn thảo",
            "root= và phân vùng chứa rootfs"
          ],
          2,
          "Kernel cần xác định đúng thiết bị và có khả năng đọc hệ thống tệp đó."
        ],
        [
          "Device tree mô tả điều gì?",
          [
            "Phần cứng của bo",
            "Lịch sử terminal",
            "Mật khẩu người dùng"
          ],
          0,
          "DTB cung cấp mô tả phần cứng cho kernel."
        ]
      ]
    },
    {
      "id": "fork",
      "title": "Đọc tiến trình cha và con trong Linux",
      "goal": "Dự đoán nhánh mà mỗi tiến trình đi vào sau một lần fork thành công.",
      "ch": 2,
      "source": 4,
      "pages": [
        17,
        20
      ],
      "steps": [
        [
          "Trước khi đọc kết quả",
          "Một tiến trình gọi fork() một lần. Khi thành công có thêm đúng một tiến trình con. Cả hai tiếp tục từ vị trí sau lời gọi. Hãy vẽ hai nhánh ngay tại dòng gán kết quả.",
          "Một tiến trình → fork() → cha và con"
        ],
        [
          "Ai nhận giá trị nào?",
          "Con nhận kết quả 0. Cha nhận số dương bằng PID của con. Nếu fork thất bại, tiến trình gọi nhận số âm và không có con mới. getpid() trả PID của chính tiến trình đang gọi.",
          "Ví dụ PID con 421: cha nhận 421, con nhận 0"
        ],
        [
          "So kết quả với điều dự đoán",
          "Trên Linux có gcc, chương trình ở trang 19 biên dịch bằng gcc process.c -o process rồi chạy ./process. Hai nhánh có thể in theo thứ tự khác. Lệnh ps -ef hoặc pstree -p giúp xem tiến trình còn sống.",
          "Biên dịch → Chạy → Nhận diện giá trị fork và getpid"
        ]
      ],
      "quiz": [
        [
          "Sau một lần fork thành công, tiến trình nhận giá trị 0 từ fork là ai?",
          [
            "Tiến trình con",
            "Tiến trình cha",
            "Cả hai tiến trình"
          ],
          0,
          "Con nhận 0. PID thật của con lấy bằng getpid() sẽ là số dương."
        ],
        [
          "Chương trình không đồng bộ thứ tự in giữa cha và con. Có thể suy ra dòng nào luôn lên trước?",
          [
            "Cha luôn trước",
            "Con luôn trước",
            "Thứ tự có thể thay đổi"
          ],
          2,
          "Bộ lập lịch chọn tiến trình chạy. Phải có đồng bộ nếu muốn ép thứ tự giữa hai nhánh."
        ]
      ]
    },
    {
      "id": "arm",
      "ch": 2,
      "title": "Biên dịch chéo trên Mini2440",
      "goal": "Tách vai trò của máy Ubuntu và KIT ARM trong bài lab.",
      "source": 8,
      "pages": [
        1,
        7
      ],
      "steps": [
        [
          "Nhận diện host và target",
          "Ubuntu trên máy phát triển là host trong bài lab. Mini2440 là target chạy chương trình ARM. Chọn trình biên dịch tạo mã phù hợp kiến trúc và ABI của KIT.",
          "Ubuntu / host → ARM / target"
        ],
        [
          "Tạo và kiểm tra tệp thực thi",
          "Trong thư mục mã nguồn, dùng arm-linux-gcc tạo Hello. Dùng lệnh file trên tệp kết quả để kiểm tra kiến trúc trước khi chuyển sang KIT.",
          "arm-linux-gcc -o Hello Hello.c"
        ],
        [
          "Chạy trên KIT",
          "Sau khi chuyển tệp xuống KIT, kiểm tra quyền thực thi. Chạy ./Hello trong thư mục chứa tệp. Nếu báo sai định dạng thực thi, hãy kiểm tra lại kiến trúc đã biên dịch.",
          "file Hello   →   chmod +x Hello   →   ./Hello"
        ]
      ],
      "quiz": [
        [
          "Lệnh nào tạo tệp ARM từ Hello.c theo bài lab?",
          [
            "file Hello",
            "arm-linux-gcc -o Hello Hello.c",
            "./Hello"
          ],
          1,
          "arm-linux-gcc chạy trên máy phát triển và tạo mã cho ARM."
        ],
        [
          "Lệnh nào giúp nhận ra tệp được tạo cho sai kiến trúc?",
          [
            "pwd",
            "mkdir",
            "file Hello"
          ],
          2,
          "file đọc thông tin định dạng, gồm kiến trúc ELF của tệp."
        ]
      ]
    },
    {
      "id": "power-sleep",
      "ch": 2,
      "title": "Bài tính · Khi nào nên cho thiết bị ngủ?",
      "goal": "Tính thời gian hòa vốn, rồi kiểm tra xem độ trễ đánh thức có làm quá hạn phản hồi hay không.",
      "source": 3,
      "pages": [
        33,
        35
      ],
      "steps": [
        [
          "Viết hai biểu thức năng lượng",
          "Ví dụ tự luyện lấy P sẵn sàng = 120 mW, P ngủ = 20 mW. Chi phí tăng thêm của một lần chuyển vào rồi ra trạng thái ngủ là 8 mJ, đã gộp chi phí chuyển tiếp. Dùng t theo giây thì năng lượng tính bằng mJ.",
          "Eᵢ = 120t    ·    Eₛ = 8 + 20t"
        ],
        [
          "Tìm khoảng rỗi đủ dài",
          "Giải phương trình 120t = 8 + 20t được t = 0,08 s. Ở 50 ms, giữ sẵn sàng tốn 6 mJ còn ngủ tốn 9 mJ. Ở 100 ms, giữ sẵn sàng tốn 12 mJ còn ngủ tốn 10 mJ.",
          "t* = E chuyển / (Pᵢ − Pₛ) = 80 ms"
        ],
        [
          "Kiểm tra thời gian phản hồi",
          "Nếu chỉ đánh thức sau khi có yêu cầu, thiết bị cần 8 ms để thức và 4 ms để đo. Hạn phản hồi 10 ms. Dù khoảng rỗi dự báo 100 ms cho phép tiết kiệm 2 mJ, phản hồi sau 12 ms sẽ trễ 2 ms. Thiết bị đang sẵn sàng có thể đo trong 4 ms.",
          "Điều kiện chọn ngủ trong ví dụ: Eₛ < Eᵢ và 8 + 4 ≤ hạn"
        ]
      ],
      "quiz": [
        [
          "Nếu khoảng rỗi đúng 80 ms, năng lượng tiêu thụ thế nào?",
          [
            "Cả hai bằng 9,6 mJ",
            "Ngủ ít hơn 8 mJ",
            "Giữ sẵn sàng ít hơn 2 mJ"
          ],
          0,
          "120 × 0,08 = 9,6 và 8 + 20 × 0,08 = 9,6 mJ."
        ],
        [
          "Nếu yêu cầu mới đến bất ngờ, thức mất 8 ms và đo mất 4 ms, hạn nào cho phép thiết bị đang ngủ đáp ứng?",
          [
            "7 ms",
            "10 ms",
            "12 ms"
          ],
          2,
          "Thời gian phản hồi là 12 ms. Hoàn thành đúng mốc hạn được tính là kịp."
        ]
      ]
    },
    {
      "id": "rootfs-lab",
      "ch": 2,
      "title": "Bài thực hành · Đọc lỗi rootfs và init",
      "goal": "Dựa vào thông báo khởi động để chọn đúng tệp, đường dẫn và lớp phần mềm cần kiểm tra.",
      "source": 5,
      "pages": [
        19,
        25
      ],
      "steps": [
        [
          "Xác định mốc cuối đã thành công",
          "Trong tình huống tự soạn, log đã có dòng VFS: Mounted root, sau đó báo lỗi thực thi /sbin/init. Nhân đã gắn hệ thống tệp gốc. Đọc tham số init= và tìm đường dẫn tương ứng bên trong rootfs đã gắn.",
          "U-Boot → kernel → gắn rootfs → thực thi init → dịch vụ / shell"
        ],
        [
          "Theo liên kết đến tệp thực thi",
          "Giả sử rootfs/sbin/init trỏ tới ../bin/busybox. Đường dẫn đích là rootfs/bin/busybox. Trên host, dùng ls -l với cả liên kết và đích, sau đó dùng file để đối chiếu kiến trúc và quyền thực thi phù hợp.",
          "ls -l rootfs/sbin/init rootfs/bin/busybox    ·    file rootfs/bin/busybox"
        ],
        [
          "Tìm phụ thuộc và đối chiếu triệu chứng",
          "Với ELF liên kết động, readelf -l cho biết đường dẫn trình nạp ở đoạn INTERP. Đối chiếu đường dẫn đó trong rootfs đích và kiểm tra thư viện cần thiết. Nếu PID 1 đã chạy mà chưa thấy shell, xem cấu hình init và console. Nếu nhân chưa gắn được rootfs, kiểm tra root= cùng hỗ trợ thiết bị và hệ thống tệp.",
          "readelf -l rootfs/bin/busybox    ·    readelf -d rootfs/bin/busybox"
        ]
      ],
      "quiz": [
        [
          "Log cho biết rootfs đã gắn, nhưng /sbin/init là liên kết hỏng. Kiểm tra gì đầu tiên?",
          [
            "Tần số tick",
            "Đích liên kết trong rootfs",
            "Địa chỉ của cảm biến"
          ],
          1,
          "Nhân phải mở được tệp đích của liên kết để thực thi chương trình init."
        ],
        [
          "Tệp init có quyền x, đúng CPU, dùng liên kết động. Mục nào giúp xác định đường dẫn bộ nạp?",
          [
            "PT_INTERP trong tiêu đề chương trình",
            "Tên cổng console",
            "Chu kỳ bộ lập lịch"
          ],
          0,
          "readelf -l hiển thị trình thông dịch ELF được yêu cầu. Rootfs đích phải chứa nó ở đúng đường dẫn."
        ]
      ]
    },
    {
      "id": "io-profile",
      "ch": 2,
      "title": "Bài đọc bảng · Tỷ phần CPU và tần suất I/O",
      "goal": "Chọn đúng cột P hoặc U và đổi TBR thành yêu cầu trên giây.",
      "source": 3,
      "pages": [
        27,
        32
      ],
      "steps": [
        [
          "So cùng một cột trong bảng",
          "Ở PDF 30, Gcc có P = 40%, Emacs 10%, Netscape 50%. Các giá trị U cho HDD lần lượt là 12, 0,7, 0,4. Cột mạng ghi 0, 0, 2,3. Đề không ghi đơn vị thời gian cho bảng số cụ thể này.",
          "CPU cao nhất: Netscape. Chỉ số yêu cầu HDD cao nhất: Gcc."
        ],
        [
          "Tạo tỷ phần CPU trên một cửa sổ",
          "Ví dụ tái tạo: đồng hồ CPU của ba ứng dụng tăng lần lượt 80, 20, 100 ms. Tổng xét 200 ms. Chia mỗi giá trị cho 200 cho kết quả tương ứng 40%, 10%, 50%.",
          "P(r) = thời gian CPU của r / tổng thời gian CPU các tác vụ đang xét."
        ],
        [
          "Đổi TBR thành tần suất",
          "Ví dụ riêng có TBR = 250 ms = 0,25 s. Nghịch đảo là 4 yêu cầu/s. Với 125 ms, kết quả tăng thành 8 yêu cầu/s. Muốn suy mức bận của thiết bị còn cần thời gian phục vụ mỗi yêu cầu.",
          "U(d,r) = 1/TBR. Kiểm tra đơn vị trước khi ghi kết quả."
        ]
      ],
      "quiz": [
        [
          "Tác vụ có TBR = 100 ms. U bằng bao nhiêu yêu cầu/s?",
          [
            "0,01",
            "10",
            "100"
          ],
          1,
          "100 ms = 0,1 s. Nghịch đảo bằng 10 yêu cầu/s."
        ],
        [
          "Netscape có P lớn nhất. Dữ kiện nào cần để kết luận nó dùng đĩa thường xuyên nhất?",
          [
            "Tên ứng dụng",
            "Chỉ riêng P",
            "So cột U(HDD,r) của từng ứng dụng"
          ],
          2,
          "P chỉ cho tỷ phần CPU. Trong bảng, Gcc có U(HDD,r) cao nhất."
        ]
      ]
    },
    {
      "id": "argv-lab",
      "ch": 2,
      "title": "Thực hành · Đọc argc và argv",
      "goal": "Tự tiên đoán các phần tử của argv rồi đối chiếu kết quả chương trình C.",
      "source": 8,
      "pages": [
        5,
        7
      ],
      "steps": [
        [
          "Đếm cả tên được dùng để gọi chương trình",
          "Trong các lượt chạy của bài này, chương trình nhận argv[0] là tên gọi. Phần tử tiếp theo là từng đối số mà người dùng nhập thêm. argv[argc] là con trỏ NULL.",
          "Số đối số nhập thêm = argc − 1."
        ],
        [
          "Thử khoảng trắng có và không có dấu nháy",
          "Ví dụ ./Args \"phong hoc\" 29 cho argc = 3. argv[1] giữ hai từ trong một chuỗi, argv[2] giữ chuỗi 29. Bỏ cặp nháy để hai từ tách riêng sẽ cho argc = 4.",
          "Hãy đọc hình ở lần chạy 3 trước khi thử thay đổi lệnh."
        ],
        [
          "Viết điều kiện dừng vòng lặp",
          "Để in các đối số nhập thêm, dùng for (int i = 1; i < argc; ++i). Để in cả tên gọi thì bắt đầu ở 0. Tệp C đi kèm in cả tên gọi và kiểm tra con trỏ NULL bằng phép so sánh.",
          "Khi argc = 1, vòng lặp in đối số nhập thêm thực hiện 0 lần."
        ]
      ],
      "quiz": [
        [
          "Lệnh ./Args phong hoc 29 cho argc bằng bao nhiêu?",
          [
            "2",
            "3",
            "4"
          ],
          2,
          "Gồm tên chương trình và ba đối số nhập thêm."
        ],
        [
          "Trong ./Args \"phong hoc\" 29, argv[2] có nội dung nào?",
          [
            "Chuỗi 29",
            "Từ hoc",
            "NULL"
          ],
          0,
          "Hai từ được nhóm thành chuỗi ở vị trí 1, chuỗi 29 ở vị trí 2."
        ]
      ]
    },
    {
      "id": "elf-objects",
      "ch": 2,
      "title": "Thực hành · Nhận dạng hai tệp ELF thật",
      "goal": "Tự đọc tiêu đề của hai tệp sinh từ cùng hàm C, phân biệt kiến trúc CPU và giai đoạn liên kết.",
      "source": 8,
      "pages": [
        1,
        3
      ],
      "steps": [
        [
          "Biên dịch cùng một hàm cho hai đích",
          "Hàm fan_step nhận nhiệt độ và trạng thái quạt trước đó. Lớp có hai tệp đối tượng biên dịch từ chính fan.c cho x86-64 và ARM920T. Các tệp này dùng để phân tích trên máy học. Mở thẻ Thực hành C để xem dữ liệu thật hoặc tải về.",
          "fan.c → biên dịch -c cho mỗi đích → fan-x64.o và fan-arm.o"
        ],
        [
          "Đọc ba trường độc lập",
          "Cả hai đều có dấu 7F 45 4C 46 của ELF. EI_CLASS cho biết độ rộng: 1 ứng với 32 bit, 2 ứng với 64 bit. e_machine là 40 ở ARM, 62 ở x86-64. e_type = 1 nghĩa là ET_REL, tệp đối tượng chờ liên kết.",
          "ARM: ELF32 / EM_ARM / ET_REL    ·    x86-64: ELF64 / EM_X86_64 / ET_REL"
        ],
        [
          "Giải thích bước trước khi chép sang bo",
          "Muốn tạo ứng dụng Linux trên bo, thêm điểm vào chương trình thích hợp và liên kết cho đích. Kiểm tra ABI và phụ thuộc runtime khi cần. Lệnh file trên host đọc tiêu đề mà không chạy mã máy đích.",
          "file fan-arm.o    ·    readelf -h fan-arm.o"
        ]
      ],
      "quiz": [
        [
          "Ở hai tệp của bài, trường nào trực tiếp nhận dạng họ CPU?",
          [
            "e_machine",
            "e_type",
            "Bốn byte magic"
          ],
          0,
          "e_machine = 40 cho ARM và 62 cho x86-64."
        ],
        [
          "Tệp đã đúng ARM nhưng có e_type = 1. Bước nào còn thiếu để biến hàm ở đây thành ứng dụng?",
          [
            "Đổi đuôi tệp thành .exe",
            "Gắn thuộc tính cho phép chạy là đủ",
            "Liên kết với chương trình chính cùng thành phần khởi tạo phù hợp"
          ],
          2,
          "ET_REL cho biết đây là tệp đối tượng. Cần bước liên kết để có ảnh chương trình trước khi xét khả năng chạy trên đích."
        ]
      ]
    },
    {
      "id": "tick",
      "ch": 3,
      "title": "System Tick và trạng thái Ready",
      "goal": "Đổi thời gian thành tick và xác định khi nào tác vụ đủ điều kiện chạy.",
      "source": 7,
      "pages": [
        25,
        35
      ],
      "steps": [
        [
          "Một nhịp dài bao lâu?",
          "Với tần số tick 1.000 Hz, mỗi giây có 1.000 nhịp, tương ứng 1 ms mỗi nhịp. Nếu tần số giảm còn 100 Hz thì mỗi nhịp dài 10 ms.",
          "Chu kỳ tick = 1 / Tần số tick"
        ],
        [
          "Đổi thời lượng sang tick",
          "Ở 1.000 Hz, bài LED sáng 1 giây và tắt 2 giây dùng thời lượng danh định 1.000 và 2.000 tick. Cùng số tick nhưng tần số khác sẽ cho thời lượng khác.",
          "1.000 Hz: 500 tick × 1 ms/tick = 500 ms"
        ],
        [
          "Khi thời gian chờ kết thúc",
          "Ngắt từ timer cập nhật thời gian hệ thống. Khi hết thời gian chờ, tác vụ được đưa về Ready. Thời điểm thật sự chạy còn phụ thuộc mức ưu tiên và các tác vụ đang sẵn sàng.",
          "Timer → Ngắt → Cập nhật tick → Ready"
        ]
      ],
      "quiz": [
        [
          "Ở 100 Hz, 50 tick tương ứng bao lâu?",
          [
            "500 ms",
            "50 ms",
            "5 ms"
          ],
          0,
          "1 tick = 10 ms, nên 50 tick = 500 ms."
        ],
        [
          "Hết delay đưa tác vụ tới trạng thái nào trước khi được cấp CPU?",
          [
            "Terminated",
            "Ready",
            "Waiting"
          ],
          1,
          "Tác vụ đủ điều kiện được bộ lập lịch chọn."
        ]
      ]
    },
    {
      "id": "priority",
      "ch": 3,
      "title": "Lập lịch ưu tiên có ngắt",
      "goal": "Vì sao một lần đọc cảm biến xuất hiện ở hai đoạn trên lịch CPU?",
      "source": 7,
      "pages": [
        48,
        53
      ],
      "steps": [
        [
          "Tại mốc 2 ms",
          "T2 đang đọc cảm biến thì T1 cảnh báo cháy trở thành Ready. Trong ví dụ này, số ưu tiên nhỏ hơn tương ứng ưu tiên cao hơn. T1 chiếm CPU và T2 được lưu ngữ cảnh.",
          "0–2 ms: T2   →   2–4 ms: T1"
        ],
        [
          "Tiếp tục ở mốc 4 ms",
          "Khi T1 hoàn tất, T2 vẫn còn 2 ms công việc và có ưu tiên cao hơn T3. T2 chạy cho tới mốc 6, sau đó LCD dùng CPU tới mốc 11.",
          "4–6 ms: T2   →   6–11 ms: T3"
        ],
        [
          "Hai cách đo thời gian",
          "T2 dùng CPU ở hai đoạn dài 2 ms, tổng thời gian chạy là 4 ms. Từ lúc sẵn sàng tại 0 đến lúc hoàn tất tại 6 là 6 ms đáp ứng. Phần chênh lệch là thời gian T1 chiếm CPU.",
          "C₂ = 2 + 2 = 4 ms     R₂ = 6 − 0 = 6 ms"
        ]
      ],
      "quiz": [
        [
          "Tại mốc 4 ms, tác vụ nào được cấp CPU?",
          [
            "LCD",
            "Cảnh báo cháy",
            "Đọc cảm biến"
          ],
          2,
          "T1 vừa xong. T2 vẫn còn 2 ms và có ưu tiên cao hơn T3."
        ],
        [
          "T2 dùng CPU 4 ms. Vì sao thời gian đáp ứng lại là 6 ms?",
          [
            "Có 2 ms chờ khi T1 chạy",
            "Có hai bộ xử lý",
            "Tick dài 6 ms"
          ],
          0,
          "Thời gian đáp ứng tính từ lúc sẵn sàng tới khi hoàn thành, gồm cả thời gian bị chiếm CPU."
        ]
      ]
    },
    {
      "id": "rm-edf",
      "ch": 3,
      "title": "Kiểm tra deadline với RM và EDF",
      "goal": "Phân biệt cận đủ của RM và tiêu chuẩn tải CPU cho mô hình EDF.",
      "source": 9,
      "pages": [
        46,
        63
      ],
      "steps": [
        [
          "Quy tắc chọn ở thời điểm lập lịch",
          "RM gán ưu tiên cố định theo chu kỳ, tác vụ có chu kỳ ngắn hơn ưu tiên cao hơn. EDF xét deadline tuyệt đối gần nhất trong các công việc đã sẵn sàng.",
          "Deadline tuyệt đối = Thời điểm phát hành + Deadline tương đối"
        ],
        [
          "Tính tải và chu kỳ lặp",
          "Bài 2.2 cho (C,T) lần lượt là (1,4), (2,6), (2,8). Các tác vụ phát hành đồng thời tại 0, độc lập, có D = T và được phép chiếm CPU. Tổng tải là 5/6. Chu kỳ lặp dài 24.",
          "U = 1/4 + 2/6 + 2/8 = 5/6"
        ],
        [
          "Kết luận có điều kiện",
          "Trên một CPU, bỏ qua chi phí chuyển ngữ cảnh, EDF đáp ứng hạn với U ≤ 1 trong mô hình trên. Cận đủ RM cho ba tác vụ xấp xỉ 0,780. Với U = 0,833, dựng lịch cho thấy RM vẫn kịp hạn; CPU rỗi ở [11,12), [15,16), [22,24).",
          "H = BCNN(4, 6, 8) = 24"
        ]
      ],
      "quiz": [
        [
          "U vượt cận đủ RM. Có thể kết luận ngay điều gì?",
          [
            "Chắc chắn trễ hạn",
            "Cần kiểm tra thêm",
            "EDF cũng trễ hạn"
          ],
          1,
          "Cận Liu–Layland là điều kiện đủ. Vượt cận chưa quyết định tính khả lập lịch."
        ],
        [
          "EDF ưu tiên công việc nào trong các công việc Ready?",
          [
            "Chu kỳ dài nhất",
            "Thời gian chạy ngắn nhất",
            "Deadline tuyệt đối sớm nhất"
          ],
          2,
          "Deadline tuyệt đối thay đổi theo từng lần phát hành công việc."
        ]
      ]
    },
    {
      "id": "deadline-3",
      "ch": 3,
      "title": "Bài 2.1 · Hai lịch, một hạn ở mốc 3",
      "goal": "Tự dựng lịch RM và EDF trong 12 đơn vị, xác định chính xác công việc còn lại tại hạn.",
      "source": 9,
      "pages": [
        60,
        62
      ],
      "steps": [
        [
          "Chép đề và tính hạn tuyệt đối",
          "Một CPU có ngắt, ba tác vụ độc lập cùng phát hành ở 0. Các bộ (C,D,T) lần lượt là (1,3,3), (1,4,4), (2,3,6). Bỏ qua chi phí điều phối. Tác vụ 3 có hạn đầu 3, hạn tiếp theo 9. Tổng tải 11/12 và chu kỳ lặp 12.",
          "H = BCNN(3,4,6) = 12  ·  U = 1/3 + 1/4 + 2/6 = 11/12"
        ],
        [
          "Dừng lịch RM ở đúng hạn",
          "RM cho τ₁ chạy [0,1), τ₂ chạy [1,2), τ₃ chạy [2,3). Đến hạn 3, công việc đầu của τ₃ chỉ thực hiện được 1 trong 2 đơn vị yêu cầu. Một lần vi phạm đủ để kết luận hệ tác vụ không khả lập lịch theo RM.",
          "Ở t = 3, lượng việc còn lại của τ₃ là 2 − 1 = 1"
        ],
        [
          "Dựng và kiểm tra lịch EDF",
          "Chọn hạn tuyệt đối sớm nhất, hòa thì chọn chỉ số tác vụ nhỏ hơn. Trên [0,4) lịch là τ₁, τ₃, τ₃, τ₂. Trên [4,12) lần lượt là τ₁, τ₂, τ₁, τ₃, τ₃, τ₁, τ₂, rỗi. Hai lượt của τ₃ kết thúc đúng hạn 3 và 9. Sang mốc 12 hàng đợi đã hết và mẫu phát hành lặp lại.",
          "τ₃ lượt 2: r = 6, d = 9, chạy [7,9)"
        ]
      ],
      "quiz": [
        [
          "Ở mốc 3 với RM, lượng việc còn lại của τ₃ là bao nhiêu?",
          [
            "0",
            "1",
            "2"
          ],
          1,
          "τ₃ chỉ chiếm CPU trong [2,3), còn 1 đơn vị tại hạn."
        ],
        [
          "Tại mốc 3 với EDF, vì sao τ₂ đi trước lượt mới của τ₁?",
          [
            "τ₂ có chu kỳ ngắn nhất",
            "τ₂ luôn có ưu tiên cố định cao hơn",
            "Hạn của τ₂ là 4, còn hạn lượt mới của τ₁ là 6"
          ],
          2,
          "So d = r + D của các công việc Ready. τ₂ có d = 0 + 4, lượt mới của τ₁ có d = 3 + 3."
        ]
      ]
    },
    {
      "id": "sync",
      "ch": 3,
      "title": "Đồng bộ và chia sẻ tài nguyên",
      "goal": "Chọn đúng công cụ để chuyển dữ liệu, báo sự kiện hoặc bảo vệ vùng găng.",
      "source": 7,
      "pages": [
        55,
        63
      ],
      "steps": [
        [
          "Gửi số đo",
          "Task đọc cảm biến có thể gửi giá trị qua message queue để task hiển thị nhận và xử lý. Queue lưu các thông điệp đang chờ trong giới hạn dung lượng cấu hình.",
          "Task cảm biến → Queue → Task hiển thị"
        ],
        [
          "Báo hiệu và khóa",
          "Semaphore thích hợp để báo một sự kiện hoặc đếm tài nguyên. Mutex có chủ sở hữu, phù hợp bảo vệ vùng găng khi nhiều tác vụ dùng chung dữ liệu.",
          "Báo hoàn tất → Semaphore     Bảo vệ vùng găng → Mutex"
        ],
        [
          "Đảo ưu tiên",
          "Tác vụ thấp giữ mutex mà tác vụ cao đang đợi. Nếu tác vụ trung bình chiếm CPU, tác vụ thấp chậm nhả khóa và tác vụ cao phải chờ lâu hơn. Thừa kế ưu tiên có thể nâng tạm ưu tiên của tác vụ đang giữ khóa.",
          "Tác vụ thấp giữ khóa → Tác vụ cao chờ → Nhả khóa"
        ]
      ],
      "quiz": [
        [
          "Muốn bảo vệ một cấu trúc dữ liệu có nhiều tác vụ ghi, dùng gì?",
          [
            "Mutex",
            "Tần số tick",
            "Bootloader"
          ],
          0,
          "Mutex đảm bảo loại trừ tương hỗ khi các tác vụ đều tuân thủ cơ chế khóa."
        ],
        [
          "Để chuyển liên tiếp các số đo kèm giá trị qua các task, chọn gì?",
          [
            "Chỉ một tín hiệu nhị phân",
            "Message queue",
            "Gán mức ưu tiên mới"
          ],
          1,
          "Hàng đợi mang nội dung của từng thông điệp đến tác vụ nhận."
        ]
      ]
    },
    {
      "id": "admission-edf",
      "ch": 3,
      "title": "Bài 2.3 · Xét nhận yêu cầu theo khoảng rỗi",
      "goal": "Cắt phần CPU rỗi theo lúc đến và hạn. Xếp việc mới rồi kiểm tra xem việc đã nhận còn kịp hay không.",
      "source": 9,
      "pages": [
        61,
        65
      ],
      "steps": [
        [
          "Vẽ cửa sổ của từng yêu cầu",
          "Lịch EDF định kỳ có bốn khoảng rỗi trong [0,150): [40,50), [65,75), [110,120), [125,150). Với yêu cầu đến ở r, hạn tương đối D, chỉ dùng phần giao của các khoảng rỗi với [r,r+D).",
          "τ₄ lấy đủ 10 trong [40,50). τ₅ cần 15 nhưng chỉ còn [70,75) trước hạn 105."
        ],
        [
          "Sắp lại phần đã dành",
          "τ₆ có r=100, C=20, d=140. Trước khi τ₇ đến, dự kiến cấp [110,120) và [125,135). Đáp án PDF trang 65 ghi đoạn thứ hai đến 140 ở kế hoạch ban đầu, tổng khi ấy thành 25. Ở đây lấy đúng 20 đơn vị theo đề.",
          "τ₇ đến ở 105, d=130. Cấp τ₇ [110,115), chuyển τ₆ sang [115,120) và [125,140)."
        ],
        [
          "Kiểm tra cam kết khi đến mốc 120",
          "τ₈ cần 5 trước hạn 135. τ₆ còn 15 trước 140. Từ 120 đến 140 chỉ còn [125,140) dài 15. Nếu nhận τ₈, tổng thời gian cần trước 140 lên tới 20.",
          "Nhận τ₄, τ₆, τ₇. Từ chối τ₅, τ₈."
        ]
      ],
      "quiz": [
        [
          "τ₅ đến ở 70 và có hạn 105. Bao nhiêu thời gian rỗi dùng được?",
          [
            "5",
            "10",
            "15"
          ],
          0,
          "Chỉ giao [70,75) nằm sau lúc đến và trước hạn."
        ],
        [
          "Vì sao phải từ chối τ₈ dù riêng nó có thể xong trước 135?",
          [
            "Nó đến khi CPU bận nên tự động bị loại",
            "Nếu cấp 5 cho τ₈ thì τ₆ chỉ còn 10 trong khi cần 15",
            "EDF chỉ nhận tác vụ định kỳ"
          ],
          1,
          "Trước d₆=140 chỉ có 15 đơn vị rỗi. Lượng còn lại của hai việc là 20."
        ]
      ]
    },
    {
      "id": "background-24",
      "ch": 3,
      "title": "Bài 2.4 · Phục vụ nền trong khoảng CPU rỗi",
      "goal": "Lấp các khoảng trống theo FIFO và tính kết quả cho ba yêu cầu không định kỳ.",
      "source": 9,
      "pages": [
        61,
        66
      ],
      "steps": [
        [
          "Tìm phần CPU dành cho việc nền",
          "Bài 2.4 Q1–Q2. (C,T) của ba tác vụ định kỳ là (5,30), (10,50), (25,75). Lịch RM lặp mỗi 150 đơn vị. Nhu cầu định kỳ 105 nên còn 45 cho việc nền.",
          "Cửa sổ rỗi: [45,50), [65,75), [115,120), [125,150)."
        ],
        [
          "Phục vụ FIFO và ghi phần còn thiếu",
          "τ₄ đến lúc 5, cần 12; chạy [45,50) và [65,72). τ₅ đến lúc 40, cần 7; dùng [72,75) và [115,119). τ₆ đến lúc 105, cần 20; dùng [119,120) và [125,144).",
          "Mốc hoàn tất: 72, 119, 144."
        ],
        [
          "Kiểm thời gian đáp ứng và phần rỗi cuối",
          "Lấy mốc hoàn tất trừ lúc đến của từng yêu cầu. Tổng xử lý không định kỳ là 39. Cuối chu kỳ còn 45 − 39 = 6 đơn vị rỗi, đúng đoạn [144,150).",
          "R₄ = 67. R₅ = 79. R₆ = 39."
        ]
      ],
      "quiz": [
        [
          "Ở mốc 72, yêu cầu nào vừa hoàn tất?",
          [
            "τ₅",
            "τ₄",
            "τ₆"
          ],
          1,
          "τ₄ vừa nhận đủ 5 + 7 = 12."
        ],
        [
          "τ₅ tới ở 40 và xong ở 119. R bằng bao nhiêu?",
          [
            "7",
            "119",
            "79"
          ],
          2,
          "119 − 40 = 79."
        ]
      ]
    },
    {
      "id": "polling-24",
      "ch": 3,
      "title": "Bài 2.4 · Kiểm tra đáp án polling server",
      "goal": "Theo ngân sách từng lượt và đối chiếu kết quả của yêu cầu cuối với đáp án in.",
      "source": 9,
      "pages": [
        62,
        67
      ],
      "steps": [
        [
          "Lập mốc thăm dò và xếp FIFO",
          "Theo quy tắc trang 51–52, server thăm dò định kỳ, có Q = 5 và T = 25, mất ngân sách còn lại khi hàng rỗng. Ưu tiên RM cao nhất, r đầu bằng 0, chỉ server phục vụ việc không định kỳ. τ₄, τ₅, τ₆ lần lượt có (r,C) bằng (5,12), (40,7), (105,20).",
          "Lượt mở ở 0, 25, 50, 75, 100, 125, 150, 175, 200…"
        ],
        [
          "Chuyển phần dư cho yêu cầu đang chờ",
          "τ₄ nhận 5, 5 và 2, xong tại 77. τ₅ đang chờ, nhận 3 đơn vị [77,80) và 4 đơn vị [100,104). Tại 104, hàng rỗng, phần dư 1 bị bỏ. τ₆ tới ở 105.",
          "R₄ = 77 − 5 = 72. R₅ = 104 − 40 = 64."
        ],
        [
          "Kiểm tra mốc 200 bằng bốn khoảng thực thi",
          "τ₆ cần bốn lượt: [125,130), [150,155), [175,180), [200,205). Trang PDF 67 ghi 200 − 105 = 95. Với quy tắc và dữ kiện trên, ở 200 công việc còn 5, hoàn tất ở 205 nên R₆ = 100.",
          "Tại t = 200 mới dùng đủ 15/20 đơn vị CPU."
        ]
      ],
      "quiz": [
        [
          "Khi hàng rỗng ở 104 thì 1 đơn vị dư được xử lý thế nào trong bài?",
          [
            "Giữ cho τ₆ ở 105",
            "Bỏ phần dư rồi chờ lượt sau",
            "Tự tăng Q lên 6"
          ],
          1,
          "Đây là polling server. Hàng rỗng khiến server ngủ đến lượt kế."
        ],
        [
          "Theo lịch đã dựng, ngay trước lượt 200 thì τ₆ còn bao nhiêu CPU?",
          [
            "5",
            "0",
            "20"
          ],
          0,
          "Ba lượt 125, 150, 175 đã cấp tổng 15. Còn thiếu 5."
        ]
      ]
    },
    {
      "id": "mutex-inheritance",
      "ch": 3,
      "title": "Bài giải · Tính thời gian chờ mutex",
      "goal": "Đọc hai lịch dùng cùng dữ kiện và tính thời gian chờ khóa, thời gian đáp ứng, mức trễ hạn của H.",
      "source": 9,
      "pages": [
        79,
        80
      ],
      "steps": [
        [
          "Đặt dữ kiện và giả thiết",
          "Một CPU ưu tiên cố định có ngắt, H > M > L. L đến ở 0 và giữ mutex trong 4 ms xử lý. H đến ở 1, cần cùng khóa và chạy 2 ms. M đến ở 2, chạy 4 ms độc lập. Chuyển ngữ cảnh và thử lấy khóa có chi phí bằng 0.",
          "Chờ khóa tính từ lúc yêu cầu đến lúc được cấp khóa."
        ],
        [
          "Vẽ lịch thường và lịch kế thừa",
          "Lịch thường: L [0,2), M [2,6), L [6,8), H [8,10). Khi dùng kế thừa, từ mốc 1 L mang ưu tiên của H cho tới lúc nhả khóa ở 4. Sau đó H [4,6) rồi M [6,10).",
          "H đợi mutex 8 − 1 = 7 ms hoặc 4 − 1 = 3 ms."
        ],
        [
          "Đặt mốc hạn lên cùng trục",
          "Nếu D của H bằng 6 ms thì hạn tuyệt đối là 7. Lịch thường hoàn tất H ở 10 nên trễ 3 ms. Với kế thừa, H xong ở 6 và dư 1 ms.",
          "R thường = 9 ms. R có kế thừa = 5 ms."
        ]
      ],
      "quiz": [
        [
          "Trong lịch thường, ai giữ mutex ở mốc 4?",
          [
            "L",
            "M",
            "H"
          ],
          0,
          "M dùng CPU vào mốc 4. L vẫn sở hữu mutex cho đến mốc 8."
        ],
        [
          "H có thời gian đáp ứng bao nhiêu khi dùng kế thừa?",
          [
            "3 ms",
            "5 ms",
            "6 ms"
          ],
          1,
          "H hoàn tất ở 6 và sẵn sàng từ 1: R = 5 ms."
        ]
      ]
    },
    {
      "id": "fifo-burst",
      "ch": 3,
      "title": "Bài giải · Lần vết hàng đợi hai ô",
      "goal": "Dự đoán thứ tự dữ liệu, nhận ra mẫu bị từ chối và chọn cơ chế báo sự kiện phù hợp.",
      "source": 7,
      "pages": [
        55,
        58
      ],
      "steps": [
        [
          "Ghi quy tắc khi đầy",
          "Hàng FIFO ban đầu rỗng, dung lượng hai phần tử. Gửi không chờ và không thử lại. Gửi 23, 25, 24 lần lượt ở các mốc 1, 2, 3, trước lần đọc đầu.",
          "Đầy → từ chối mẫu mới."
        ],
        [
          "Theo dấu từ đầu hàng",
          "Sau hai lần gửi, hàng chứa [23,25]. Lần gửi 24 thất bại. Lần đọc ở mốc 4 lấy 23, lần đọc ở mốc 6 lấy 25. Ô đầu là vị trí lô gích của phần tử cũ nhất.",
          "Tồn cuối = 0 + 2 − 2 = 0."
        ],
        [
          "Đổi câu hỏi để chọn cơ chế",
          "Nếu chỉ cần số đo mới nhất, một ô ghi đè có thể giữ 24. Semaphore nhị phân báo có sự kiện nhưng bản thân nó không lưu được giá trị số đo.",
          "Lưu lịch sử → FIFO đủ dung lượng. Báo có việc → tín hiệu."
        ]
      ],
      "quiz": [
        [
          "Sau khi đọc ở mốc 4, hàng còn gì?",
          [
            "[24]",
            "[23]",
            "[25]"
          ],
          2,
          "Mẫu 24 đã bị từ chối, mẫu 23 vừa được lấy ra."
        ],
        [
          "Giữ nguyên trình tự, tăng dung lượng lên ba. Đọc hai lần xong còn gì?",
          [
            "[24]",
            "[25]",
            "Rỗng"
          ],
          0,
          "Cả ba lần gửi thành công, hai lần đọc lấy lần lượt 23 rồi 25."
        ]
      ]
    },
    {
      "id": "sensor-deadline",
      "ch": 3,
      "title": "Đề tổng hợp · Từ nhận mẫu đến hạn 80 ms",
      "goal": "Ghép thời gian truyền UART với lịch ưu tiên để tìm thời điểm có kết quả và tốc độ truyền nhỏ nhất đáp ứng hạn.",
      "source": 7,
      "pages": [
        48,
        53
      ],
      "steps": [
        [
          "Lập các hàng tài nguyên",
          "Bài tự soạn kết hợp UART (Chương I trang 52) và lập lịch ưu tiên. Thu khối mất 10 ms từ t = 0, sau đó gửi 48 byte 8N1 liên tục. L cần 20 ms CPU và chỉ sẵn sàng sau byte cuối. H chạy [40,70) và có thể ngắt L. Đo từ lúc kích hoạt đến lúc L hoàn tất. Bỏ qua mọi chi phí khác.",
          "Tín hiệu 8N1 cần 480 bit trên dây. Hạn tuyệt đối của cả chuỗi là 80 ms."
        ],
        [
          "So hai tốc độ",
          "9.600 baud: sẵn sàng ở 60, L chạy [70,90), trễ 10 ms. 19.200 baud: sẵn sàng ở 35, L chạy [35,40) và [70,85), trễ 5 ms. Truyền trên thiết bị và tính toán trên CPU có thể diễn ra đồng thời.",
          "Từ khi H nhả lõi đến hạn còn 10 ms."
        ],
        [
          "Giải ngược từ hạn",
          "L cần lấy ít nhất 10 ms CPU trước t = 40, tức nhận đủ chậm nhất ở 30. Sau pha thu 10 ms, còn 20 ms để gửi 480 bit. Ngưỡng là 24.000 baud. Nếu chỉ chọn 19.200 hoặc 38.400, mức 38.400 hoàn tất ở 72,5 ms.",
          "Điều kiện chỉ áp dụng cho dữ kiện, thứ tự phụ thuộc và một lượt H của bài."
        ]
      ],
      "quiz": [
        [
          "Với 19.200 baud, H đến lúc L đã tính được bao nhiêu?",
          [
            "0 ms",
            "5 ms",
            "15 ms"
          ],
          1,
          "Dữ liệu đủ ở 35, H đến ở 40, nên L chạy được 5 ms."
        ],
        [
          "Điều kiện nhận đủ chậm nhất ở 30 ms xuất phát từ đâu?",
          [
            "L phải làm 10 ms trước 40 vì sau 70 chỉ còn 10 ms tới hạn",
            "UART luôn xử lý trong 20 ms",
            "H kết thúc lúc 30"
          ],
          0,
          "L cần tổng 20 ms, chỉ còn 10 ms sau khi H hoàn tất."
        ]
      ]
    },
    {
      "id": "async-io",
      "title": "Khi một tác vụ chờ I/O",
      "goal": "Phân biệt thời điểm hoàn tất của lời gọi, thời điểm dữ liệu sẵn sàng và khả năng CPU chạy việc khác.",
      "ch": 3,
      "source": 7,
      "pages": [
        59,
        63
      ],
      "steps": [
        [
          "Theo dõi tác vụ gọi",
          "A yêu cầu ghi dữ liệu. Với một lời gọi đồng bộ có chặn, A chỉ đi tiếp sau khi lời gọi hoàn tất. Nếu B đang Ready, bộ lập lịch vẫn có thể cho B dùng CPU trong lúc A chờ.",
          "A chờ → B có thể chạy nếu Ready"
        ],
        [
          "Tách gửi yêu cầu và nhận kết quả",
          "Với I/O bất đồng bộ, A có thể nhận xác nhận đã gửi trước khi thao tác hoàn tất. A làm việc độc lập hoặc xử lý kết quả sau khi có thông báo. Dữ liệu đọc chỉ dùng được khi thao tác hoàn tất thành công.",
          "Gửi yêu cầu → Làm việc độc lập → Nhận hoàn tất → Dùng dữ liệu"
        ],
        [
          "Giải thích khi nào CPU nhàn rỗi",
          "Nếu A chờ và mọi tác vụ khác cũng chưa Ready, CPU có thể nhàn rỗi. Hãy vẽ riêng hàng thiết bị và hàng CPU để nhìn thấy sự chồng lấn giữa I/O và tính toán.",
          "Thiết bị đang ghi   |   CPU có thể thực thi B"
        ]
      ],
      "quiz": [
        [
          "A đang bị chặn chờ đọc. B đang Ready và lõi khả dụng. B có thể chạy không?",
          [
            "Chỉ khi A kết thúc hẳn",
            "Có, bộ lập lịch có thể chọn B",
            "Không, thiết bị đang bận"
          ],
          1,
          "Block là trạng thái của tác vụ chờ. CPU còn có thể thực thi tác vụ Ready khác."
        ],
        [
          "Lệnh gửi yêu cầu đọc bất đồng bộ vừa trả về. Khi nào sử dụng số đo?",
          [
            "Ngay khi vừa gửi",
            "Sau một tick bất kỳ",
            "Sau khi xác nhận đọc hoàn tất thành công"
          ],
          2,
          "Gửi yêu cầu thành công chưa khẳng định dữ liệu đã điền xong."
        ]
      ]
    }
  ]
};
