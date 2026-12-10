# Thực hành ESP32 trên Wokwi · Điều khiển LED

Mỗi thư mục là một bài độc lập. Mỗi bài có chương trình Arduino (`sketch.ino`) và sơ đồ mạch (`diagram.json`).

| Bài | Tệp thực hành | Từ 0 đến trước 2 giây | Từ 2 đến trước 4 giây |
| --- | --- | --- | --- |
| a · Một LED | [Chương trình](a-mot-led/sketch.ino) · [Sơ đồ](a-mot-led/diagram.json) | LED đỏ tắt | LED đỏ sáng |
| b · Hai LED đồng thời | [Chương trình](b-hai-led-dong-thoi/sketch.ino) · [Sơ đồ](b-hai-led-dong-thoi/diagram.json) | Cả hai tắt | Cả hai sáng |
| c · Hai LED luân phiên | [Chương trình](c-hai-led-luan-phien/sketch.ino) · [Sơ đồ](c-hai-led-luan-phien/diagram.json) | Đỏ sáng, xanh tắt | Đỏ tắt, xanh sáng |

Mốc 0 là lúc chương trình bắt đầu chạy `loop()`. Đến giây thứ 4, chu kỳ lặp lại. Đề chỉ ấn định thời gian ở câu a. Hai câu sau dùng cùng nhịp 2 giây mỗi pha để tiện đối chiếu.

## Chạy một bài

1. Mở [mẫu ESP32 trên Wokwi](https://wokwi.com/projects/new/esp32).
2. Chọn một hàng trong bảng trên. Chép toàn bộ nội dung hai tệp của hàng đó vào hai thẻ cùng tên trên Wokwi, thay cho nội dung mẫu.
3. Nhấn **▶ Start the simulation**. Theo dõi các LED ngoài bo trong hai chu kỳ (8 giây) và đối chiếu với bảng. Khi chuyển bài, nhấn **■ Stop**, rồi thay cả hai tệp.

## Đấu mạch

| Nhánh | Chân ra ESP32 | Đường đi của dòng điện khi LED sáng |
| --- | --- | --- |
| LED 1 · đỏ | GPIO23 | GPIO23 → điện trở 330 Ω → chân A của LED đỏ → chân C → GND |
| LED 2 · xanh | GPIO18 | GPIO18 → điện trở 330 Ω → chân A của LED xanh → chân C → GND |

Bài a chỉ dùng nhánh đỏ. Bài b và c dùng cả hai nhánh, mỗi LED có điện trở hạn dòng riêng. A là anốt, C là catốt. Với cách mắc này, mức `HIGH` làm LED sáng và mức `LOW` làm LED tắt.

![Mạch bài c đang chạy trên Wokwi, LED đỏ sáng và LED xanh tắt](mach-hai-led.png)

## Đọc chương trình

- **Bài a** ghi `LOW` trước, chờ 2.000 ms, rồi ghi `HIGH` và chờ thêm 2.000 ms. Vì vậy pha đầu tiên là pha tắt.
- **Bài b** ghi cùng một mức ra cả hai GPIO trước mỗi lần gọi `delay()`. Hai đèn giữ cùng trạng thái trong suốt mỗi pha.
- **Bài c** tắt LED đang sáng trước khi bật LED còn lại. Hai chân giữ hai mức ngược nhau trong mỗi khoảng chờ.

Muốn đổi tốc độ, sửa hằng `THOI_GIAN_PHA_MS` ở đầu tệp `sketch.ino`. Giá trị tính bằng mili giây.

## Kết quả kiểm tra

Đã chạy từng chương trình trên Wokwi và đo GPIO bằng Logic Analyzer qua hai chu kỳ. Khoảng cách giữa hai cạnh liên tiếp trên cùng một chân xấp xỉ 2,00 giây. Ở bài b, hai chân đổi cùng chiều, cách nhau khoảng 9 µs do hai lệnh ghi nối tiếp. Ở bài c, chân đang ở mức cao hạ xuống trước khi chân kia lên mức cao.
