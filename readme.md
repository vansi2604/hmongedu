✦ Giải thích quan trọng:

   1. Mạng nội bộ Docker: Trong file docker-compose.yml, tôi đặt DATABASE_URL là postgresql://...@postgres:5432/.... Từ "postgres" ở đây là tên của service database. Khi chạy trong
      Docker, các container gọi nhau bằng tên service, không dùng localhost.
   2. Multi-stage Build (Frontend): Giúp file Image cuối cùng của bạn cực nhẹ (chỉ chứa file đã build), không chứa code rác hay các thư viện nặng nề của quá trình cài đặt.
   3. Biến môi trường: Tôi dùng ${GEMINI_API_KEY} trong docker-compose. Điều này có nghĩa là Docker sẽ tự đọc biến này từ file .env ở máy thật của bạn.

  Cách dùng:
   * Chỉ chạy DB (như bạn đang làm): docker-compose up -d postgres
   * Chạy tất cả (để test môi trường thật): docker-compose up --build


✦ Có 2 cách chính để bạn vào kiểm tra và thiết lập Database sau khi đã chạy Docker:

  Cách 1: Sử dụng Terminal (Nhanh nhất, không cần cài thêm gì)

  Bạn có thể "nhảy" vào bên trong container và sử dụng công cụ psql (trình quản lý dòng lệnh của Postgres) bằng câu lệnh sau:

   1 docker exec -it hmongedu-postgres psql -U hmongedu -d hmongedu

  Giải thích lệnh:
   * docker exec -it: Chạy một lệnh tương tác bên trong container.
   * hmongedu-postgres: Tên container (đã đặt trong docker-compose).
   * psql: Công cụ quản lý Postgres.
   * -U hmongedu: Đăng nhập với user hmongedu.
   * -d hmongedu: Vào thẳng database hmongedu.

  Một số lệnh cơ bản khi đã vào trong psql:
   * \dt: Liệt kê tất cả các bảng (tables).
   * \d tên_bảng: Xem cấu trúc chi tiết của một bảng.
   * SELECT * FROM users;: Chạy thử lệnh SQL để xem dữ liệu.
   * \q: Thoát ra ngoài.

  ---

  Cách 2: Sử dụng công cụ giao diện (GUI) - Khuyên dùng

  Vì bạn đã map port - "5432:5432" trong file docker-compose, nên bạn có thể dùng các phần mềm cài trên Windows/Ubuntu để kết nối vào cực kỳ trực quan.

  Các phần mềm phổ biến:
   * DBeaver (Miễn phí, cực mạnh).

  Thông số kết nối:
   * Host: localhost
   * Port: 5432
   * User: hmongedu
   * Password: hmongedu_dev_password
   * Database: hmongedu

  ---

  Cách 3: Xem Log của Database

   1 docker logs -f hmongedu-postgres

