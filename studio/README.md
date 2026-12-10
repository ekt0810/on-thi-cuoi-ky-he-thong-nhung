# Dựng video bài giảng

Ví dụ lấy từ Chương IV Part 1, trang PDF 48–53. Tên tác vụ và bốn khoảng CPU theo bảng trang 53. Phim dùng đồ họa dòng thời gian tự dựng, không dùng hình trong slide.

Lời đọc đã duyệt, tên giọng, ngôn ngữ và mốc từng ký tự nằm trong `voice.json`. Bản gốc HeyGen nằm trong `voice.wav`. Giữ tốc độ phát 1×. Hàm `at()` trong `render.py` gắn thời điểm thay đổi cảnh với mốc của câu trong bản thu. Các khoảng phụ đề dùng cùng đồng hồ với giọng đọc.

Chạy từ thư mục chứa `index.html` trên Windows có Python và phông Segoe UI, Consolas.

```powershell
python -m pip install -r studio/requirements.txt
python studio/render.py
python studio/package_openmaic.py
```

MP4, ảnh bìa, SRT, VTT và lời giảng có thể bấm để tua nằm trong thư mục `media`. Gói OpenMAIC mang theo các slide, câu hỏi, video và cấu hình hai vai thảo luận. Để mở lớp độc lập, mở `index.html` bằng trình duyệt. Có thể chạy `node server.cjs` và truy cập `http://127.0.0.1:8178/` để dùng cùng một địa chỉ cho dữ liệu học tập lưu trên máy.

## Loạt video theo chương

Mỗi kịch bản trong `studio/films/*.json` có lời đọc tiếng Việt, trang PDF tham khảo và dữ liệu để dựng sơ đồ. Bảng thời gian, phụ đề, biểu đồ và bản MP4 dùng cùng mốc âm thanh. Bài có câu hỏi dừng hình có thể đặt thời gian suy nghĩ bằng trường `pause`, tính theo giây.

```powershell
python studio/films/narrate.py deadline-3
python studio/films/render_series.py deadline-3
python studio/package_openmaic.py
python studio/test_classroom.py
```

Bỏ mã bài ở hai lệnh đầu để tái tạo toàn bộ loạt phim dùng giọng Piper. Bộ dựng tự cập nhật danh mục video sau khi xuất thành công. Lần dựng đầu tải mô hình giọng Việt VAIS1000 về `%LOCALAPPDATA%/MachHoc/voices`. Các bản thu và mốc phụ đề nằm trong `%LOCALAPPDATA%/MachHoc/render`. Có thể xem nguồn dữ liệu tiếng nói và thông tin giấy phép tại [thẻ mô hình của giọng VAIS1000](https://huggingface.co/rhasspy/piper-voices/blob/main/vi/vi_VN/vais1000/medium/MODEL_CARD).

## Hai bài thực hành với cùng một hàm C

Bài điều khiển quạt chạy mã WebAssembly biên dịch từ `labs/thermostat/fan.c`. Bài đọc ELF phân tích hai tệp đối tượng ARM và x86-64 biên dịch từ cùng nguồn. Trình đọc dùng dữ liệu nhị phân nhúng sẵn để hoạt động cả khi mở trực tiếp `index.html`. Ảnh bảng ELF xuất hiện trong video được chụp từ chính bài thực hành.

```powershell
python studio/build_fan.py C:/duong-dan/toi/zig.exe
python studio/capture_elf.py
```

Bản đã kiểm tra dùng Zig 0.13.0 và Chrome. Máy học chỉ cần trình duyệt để mở các bản dựng sẵn.

## Video giải đề và học thử bản xuất

Cảnh dùng `layout: "workshop"` có bảng tính, biểu đồ theo làn, dạng sóng, hàng đợi hoặc kết quả chạy lệnh. Mỗi lượt nói có `text` để đọc thành tiếng và `caption` để hiện ký hiệu, đơn vị và công thức. Bài giảng giữ nguyên lời đọc đầy đủ trong thẻ Lời giảng. Mỗi cảnh là một chương trong MP4. Điểm dừng dùng `pause` của câu hỏi và `prompt` của cảnh.

Để kiểm một bản xuất, mở MP4 ở tốc độ 1×, theo dõi vị trí con số hoặc thanh CPU khi nghe tới mốc tương ứng. Trong khoảng tự tính, kiểm tra xem đáp số có xuất hiện sớm trên bảng hay phụ đề hay không. Nếu sửa dữ liệu hình mà vẫn giữ nguyên lời đọc, chỉ cần dựng lại hình và đóng gói. Nếu sửa lời hoặc nhịp nghỉ, chạy lại cả bước thu âm.

Bài `argv-lab` dùng [mã C của lớp](../media/Args.c). Các lần gọi Windows trong video dùng đường dẫn tương đối làm `argv[0]`. Trình gọi khác có thể truyền đường dẫn tuyệt đối. Lệnh Linux ở cuối phim là ví dụ để làm lại trên máy đích.

