---
layout: page
title: "Hướng dẫn Cài đặt, Công cụ Phát triển và Kết nối MySQL Server"
permalink: /lectures/MySQL/mysql-server/installation-and-connection/
summary: "Hướng dẫn toàn diện kèm hình minh họa từng bước về cài đặt MySQL Server trên Windows, cấu hình MySQL Workbench GUI, kết nối qua Command Line Client và tích hợp Visual Studio Code."
duration: "150m"
difficulty: "Beginner"
---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)

# Bài giảng: Cài đặt, Công cụ Phát triển và Kết nối MySQL Server

**Cập nhật lần cuối:** 19/12/2026

**Nguồn tham khảo:**
- [MySQL Community Downloads — MySQL Installer](https://dev.mysql.com/downloads/installer/)
- GeeksforGeeks — [How to Install MySQL in Windows](https://www.geeksforgeeks.org/installation-guide/how-to-install-mysql-in-windows/)
- GeeksforGeeks — [How to Install SQL Workbench For MySQL on Windows](https://www.geeksforgeeks.org/installation-guide/how-to-install-sql-workbench-for-mysql-on-windows/)
- GeeksforGeeks — [Connecting to MySQL Using Command Options](https://www.geeksforgeeks.org/sql/connecting-to-mysql-using-command-options/)
- GeeksforGeeks — [How to Connect to MySQL Server Using VS Code and Fix Errors](https://www.geeksforgeeks.org/sql/how-to-connect-to-mysql-server-using-vs-code-and-fix-errors/)

Bài học này tổng hợp trọn vẹn quy trình thiết lập môi trường phát triển cơ sở dữ liệu với **MySQL Server**, từ cài đặt máy chủ trên Windows, thiết lập giao diện đồ họa **MySQL Workbench**, kết nối qua dòng lệnh (**Command Line Client**) cho đến tích hợp môi trường lập trình trong **Visual Studio Code** và chẩn đoán các lỗi kết nối thường gặp.

---

## 1. Mục tiêu bài học

Sau khi hoàn thành bài học này, người học có thể:

1. Kiểm tra yêu cầu hệ thống và cài đặt thành công **MySQL Community Server** trên Windows bằng MySQL Installer.
2. Thiết lập mật khẩu tài khoản `root`, cổng dịch vụ mặc định (`3306`), Windows Service và cơ chế xác thực `caching_sha2_password`.
3. Cài đặt (theo chế độ mặc định hoặc *Custom*) và sử dụng **MySQL Workbench** để quản lý kết nối, duyệt cấu trúc schema và thực thi truy vấn.
4. Sử dụng công cụ dòng lệnh `mysql` với đầy đủ các tùy chọn kết nối (`--host`/`-h`, `--port`/`-P`, `--user`/`-u`, `--password`/`-p`).
5. Tích hợp tiện ích mở rộng trong **Visual Studio Code** để thao tác trực tiếp với MySQL.
6. Chẩn đoán và xử lý các lỗi kết nối phổ biến như `Error 1045` (Access Denied), `Error 2003` (Can't connect to server), xung đột cổng và xung đột plugin xác thực.

---

## 2. Cài đặt MySQL Server trên Windows

### 2.1. Yêu cầu hệ thống trước khi cài

Trước khi bắt đầu, cần kiểm tra các yêu cầu cơ bản:

- Hệ điều hành Windows 11, Windows 10 (64-bit) hoặc Windows Server.
- Máy có tối thiểu 4 GB RAM và ít nhất 2 GB dung lượng đĩa trống.
- Có kết nối Internet để tải bộ cài và các thành phần phụ thuộc (như Microsoft Visual C++ Redistributable).
- Nên kiểm tra hoặc gỡ các bản MySQL/MariaDB cũ nếu đang chiếm cổng `3306` để tránh xung đột.

### 2.2. Các thông số cấu hình cốt lõi cần nắm

1. **Setup Type:** Chọn *Developer Default* / *Server only* hoặc *Custom* (để chủ động chọn MySQL Server, MySQL Workbench và MySQL Shell).
2. **Type and Networking:**
   - *Config Type:* Chọn `Development Computer` để tối ưu mức tiêu thụ RAM cho máy cá nhân.
   - *Port:* Giữ cổng mặc định `3306` (nếu cổng `3306` đã bị XAMPP/MariaDB sử dụng, đổi sang `3307`).
3. **Authentication Method:** Khuyến nghị dùng chuẩn bảo mật mới `Use Strong Password Encryption for Authentication (RECOMMENDED - caching_sha2_password)`.
4. **Accounts and Roles:** Thiết lập mật khẩu mạnh cho tài khoản quản trị `root` và ghi nhớ cẩn thận.
5. **Windows Service:** Đặt tên dịch vụ (mặc định `MySQL80` hoặc `MySQL84`) và bật *Start the MySQL Server at System Startup* nếu muốn dịch vụ tự chạy khi khởi động máy.

### 2.3. Hướng dẫn cài đặt MySQL từng bước trên Windows

#### Bước 1. Truy cập trang tải MySQL chính thức
Mở trình duyệt, truy cập [MySQL Community Downloads](https://dev.mysql.com/downloads/installer/) và chọn bộ cài **MySQL Installer for Windows** (ưu tiên bản offline đầy đủ ~400MB để cài đặt ổn định).

![Bước 1 - Truy cập trang MySQL](images/mysql-01.webp)

#### Bước 2. Chọn liên kết tải nhanh
Khi trang đăng nhập Oracle xuất hiện, chọn **"No thanks, just start my download"** để tải ngay bộ cài.

![Bước 2 - Bỏ qua đăng nhập và tải ngay](images/mysql-02.webp)

#### Bước 3. Khởi chạy trình cài đặt
Mở thư mục `Downloads`, nhấp đúp vào file `.msi` vừa tải về để khởi chạy MySQL Installer.

![Bước 3 - Chạy bộ cài](images/mysql-03.webp)

#### Bước 4. Chọn kiểu cài đặt & Kiểm tra thành phần phụ thuộc
Chọn kiểu cài đặt phù hợp (ví dụ `Developer Default` hoặc `Custom`). Trình cài đặt sẽ kiểm tra các thư viện phụ thuộc như Microsoft Visual C++ Redistributable và đề xuất cài bổ sung nếu thiếu.

![Bước 5 - Kiểm tra thành phần phụ thuộc](images/mysql-04.webp)

#### Bước 5. Tải và cài đặt các gói phần mềm
Nhấn `Execute` để tải các thành phần còn thiếu và chờ tất cả hạng mục hiển thị dấu hoàn tất, sau đó tiếp tục nhấn `Execute` để cài đặt vào máy.

![Bước 6 - Tải thành phần](images/mysql-05.webp)

![Bước 7 - Cài đặt thành phần](images/mysql-06.webp)

#### Bước 6. Cấu hình Server và tạo mật khẩu `root`
Đi qua các màn hình `Product Configuration`, `Type and Networking` (`Port 3306`) và `Authentication Method`, sau đó đặt mật khẩu cho tài khoản `root`.

![Bước 9 - Tạo mật khẩu root](images/mysql-07.webp)

#### Bước 7. Kiểm tra kết nối và hoàn tất
Nhập mật khẩu `root` và nhấn `Check` để xác minh kết nối khi được yêu cầu, sau đó chọn `Finish` để kết thúc quá trình cấu hình.

![Bước 10 - Kiểm tra kết nối](images/mysql-08.webp)

![Bước 11 - Hoàn tất cài đặt](images/mysql-09.webp)

#### Bước 8. Xác nhận sau cài đặt
Mở `MySQL Command Line Client` hoặc `MySQL Workbench` từ Start Menu và đăng nhập bằng `root` để xác nhận hệ thống sẵn sàng hoạt động.

![Bước 12 - MySQL Workbench sẵn sàng sử dụng](images/mysql-10.webp)

---

## 3. Cài đặt và Sử dụng MySQL Workbench (Chế độ Custom Chi tiết)

### 3.1. Vai trò của MySQL Workbench
**MySQL Workbench** là công cụ đồ họa (GUI) chính thức dùng để thiết kế, phát triển và quản trị MySQL:

- **Data Modeling:** Thiết kế trực quan sơ đồ EER và đồng bộ/Reverse Engineer lược đồ cơ sở dữ liệu.
- **SQL Development (SQL Editor):** Soạn thảo truy vấn có gợi ý cú pháp, tô màu và hiển thị tập kết quả dạng bảng lưới.
- **Navigator & Object Browser:** Duyệt cây đối tượng gồm Schemas, Tables, Views, Stored Procedures, Functions và Triggers.
- **Server Administration:** Giám sát Dashboard hiệu năng, quản lý Client Connections, Users/Privileges và Import/Export dữ liệu.

### 3.2. Quy trình chọn cài đặt Custom (MySQL Server + Workbench + Shell)

Nếu sử dụng chế độ **Custom** trong MySQL Installer để chủ động chọn đúng các thành phần cần thiết:

#### Bước 1–5. Tải bộ cài từ MySQL Community Downloads
Truy cập trang chủ MySQL → **MySQL Community (GPL) Downloads** → chọn **MySQL Workbench / MySQL Installer for Windows**, chọn gói tải và nhấn **No thanks, just start my download**.

![Truy cập trang MySQL chính thức](images/workbench-01.png)

![Chọn MySQL Community Downloads](images/workbench-02.png)

![Trang MySQL Workbench và MySQL Installer](images/workbench-03.png)

![Chọn liên kết tải](images/workbench-04.png)

![Tải ngay bộ cài](images/workbench-05.png)

#### Bước 6–12. Chọn từng thành phần trong chế độ Custom
Trong MySQL Installer, chọn **Custom**, sau đó lần lượt mở rộng và đưa các thành phần phiên bản mới nhất sang danh sách **Products To Be Installed**:
1. **MySQL Servers** → **MySQL Server 8.x**
2. **Applications** → **MySQL Workbench 8.x**
3. **Applications** → **MySQL Shell 8.x** (tùy chọn bổ sung công cụ CLI nâng cao)

![Chọn Custom](images/workbench-06.jpeg)

![Mở rộng MySQL Server](images/workbench-07.jpeg)

![Chọn phiên bản MySQL Server](images/workbench-08.jpeg)

![Mở rộng MySQL Workbench](images/workbench-09.jpeg)

![Thêm MySQL Workbench](images/workbench-10.jpeg)

![Mở rộng MySQL Shell](images/workbench-11.jpeg)

![Thêm MySQL Shell](images/workbench-12.jpeg)

#### Bước 13–16. Thực thi cài đặt các gói đã chọn
Nhấn **Next** rồi nhấn **Execute** để tải và cài đặt toàn bộ gói đã chọn; khi hoàn tất nhấn **Next** để chuyển sang bước cấu hình.

![Nhấn Next](images/workbench-13.jpeg)

![Nhấn Execute](images/workbench-14.jpeg)

![Đang tải và cài đặt](images/workbench-15.jpeg)

![Tiếp tục sau cài đặt](images/workbench-16.jpeg)

#### Bước 17–26. Hoàn tất cấu hình Server và mở giao diện MySQL Workbench
Đi qua các bước cấu hình mạng và phương thức xác thực, đặt mật khẩu `root`, nhấn **Execute** để áp dụng cấu hình dịch vụ, chọn **Finish** và mở giao diện chính của **MySQL Workbench**.

![Trang cấu hình 1](images/workbench-17.jpeg)

![Trang cấu hình 2](images/workbench-18.jpeg)

![Trang cấu hình 3](images/workbench-19.jpeg)

![Đặt mật khẩu root](images/workbench-20.jpeg)

![Tiếp tục sau khi đặt mật khẩu](images/workbench-21.jpeg)

![Thực thi cấu hình](images/workbench-22.jpeg)

![Hoàn tất cấu hình](images/workbench-23.jpeg)

![Màn hình trước khi hoàn tất](images/workbench-24.jpeg)

![Hoàn tất cài đặt](images/workbench-25.jpeg)

![MySQL Workbench đã mở](images/workbench-26.jpeg)

---

## 4. Kết nối MySQL qua Command Line Client (`mysql`)

Công cụ dòng lệnh `mysql` là phương thức kết nối nhẹ, nhanh và luôn sẵn sàng trên mọi máy chủ Windows/Linux. Nếu gõ `mysql` trong Command Prompt/PowerShell chưa được nhận diện, hãy thêm thư mục `bin` của MySQL Server (ví dụ `C:\Program Files\MySQL\MySQL Server 8.0\bin`) vào biến môi trường `PATH`.

### 4.1. Cú pháp và các tùy chọn dòng lệnh phổ biến

```bash
mysql --host=<hostname> --port=<port> --user=<username> --password
```

Hoặc viết gọn bằng cờ ngắn:

```bash
mysql -h 127.0.0.1 -P 3306 -u root -p
```

| Tùy chọn dài | Cờ ngắn | Ý nghĩa |
|---|---|---|
| `--host=<name>` | `-h` | Địa chỉ máy chủ MySQL (mặc định `localhost` hoặc `127.0.0.1`) |
| `--port=<num>` | `-P` | Cổng TCP của MySQL Server (mặc định `3306`, lưu ý chữ `P` viết hoa) |
| `--user=<name>` | `-u` | Tên tài khoản đăng nhập MySQL (ví dụ `root`) |
| `--password` | `-p` | Yêu cầu nhắc nhập mật khẩu ẩn an toàn sau khi nhấn Enter |

> **Lưu ý bảo mật:** Không gõ trực tiếp mật khẩu ngay sau `-p` trên dòng lệnh để tránh lộ mật khẩu trong lịch sử shell (`command history`).

### 4.2. Minh họa thực tế khi kết nối CLI

Khi thiếu tham số tài khoản/máy chủ dẫn đến từ chối truy cập:

![Lỗi thiếu tham số kết nối](images/command-options-02.png)

Đối chiếu danh sách tài khoản và Host được phép kết nối trong mục `Users and Privileges` của MySQL Workbench:

![Users and Privileges trong Workbench](images/command-options-01.png)

Đăng nhập thành công vào prompt `mysql>` bằng tài khoản `root`:

![Kết nối CLI thành công bằng root](images/command-options-03.png)

### 4.3. Các lệnh kiểm tra cơ bản ngay sau khi đăng nhập

```sql
-- Xem toàn bộ trợ giúp tùy chọn từ terminal: mysql --help
-- Bên trong giao diện mysql>:
SHOW DATABASES;
USE classicmodels;
SHOW TABLES;
SELECT VERSION(), CURRENT_USER();
EXIT;
```

---

## 5. Tích hợp và Kết nối MySQL trong Visual Studio Code

Khi lập trình ứng dụng (Python, Node.js, Java, PHP) hoặc viết script SQL trên **VS Code**, bạn có thể kết nối và chạy truy vấn trực tiếp ngay trong trình soạn thảo:

### 5.1. Các bước cài đặt Extension và tạo kết nối

1. Mở **Visual Studio Code**, vào mục **Extensions** (`Ctrl+Shift+X`), tìm kiếm tiện ích quản lý MySQL (như **Database Client / MySQL Management Tool** hoặc **SQLTools**).

![Cài đặt MySQL extension trên VS Code](images/vscode-01.jpg)

2. Mở thanh **Explorer** (`Ctrl+Shift+E`) hoặc biểu tượng Database ở thanh bên, nhấn **Add Connection / Create Connection** (`+`).

![Thêm kết nối mới trên VS Code](images/vscode-02.jpg)

3. Nhập thông số máy chủ cục bộ:
   - **Host:** `localhost` hoặc `127.0.0.1`
   - **Port:** `3306`
   - **User:** `root` (hoặc tài khoản thực hành riêng)
   - **Password:** Mật khẩu đã cấu hình

### 5.2. Xử lý lỗi xác thực plugin cũ trên một số Extension VS Code

Một số driver/extension cũ chưa hỗ trợ plugin `caching_sha2_password` mặc định của MySQL 8.x có thể báo lỗi xác thực khi kết nối:

![Lỗi xác thực plugin trên extension cũ](images/vscode-03.jpg)

Trong môi trường học tập cục bộ (`localhost`), nếu gặp tình huống này, bạn có thể mở `cmd` tới thư mục `bin` của MySQL, đăng nhập `mysql -u root -p` và tạo một tài khoản thực hành riêng (hoặc cập nhật plugin xác thực phù hợp):

![Mở thư mục bin của MySQL](images/vscode-04.jpg)

![Đăng nhập MySQL từ dòng lệnh](images/vscode-06.jpg)

```sql
CREATE USER 'sqluser'@'localhost' IDENTIFIED WITH mysql_native_password BY 'StrongLabPass!123';
GRANT ALL PRIVILEGES ON *.* TO 'sqluser'@'localhost';
FLUSH PRIVILEGES;
```

![Thực thi cấp quyền tài khoản lab](images/vscode-07.jpg)

Sau đó xóa kết nối lỗi cũ trong VS Code, tạo lại kết nối với tài khoản mới và chạy thử kịch bản tạo bảng/truy vấn trực tiếp trong VS Code:

![Xóa kết nối cũ trong VS Code](images/vscode-08.jpg)

![Kết quả truy vấn trực tiếp trong VS Code](images/vscode-09.jpg)

```sql
CREATE DATABASE IF NOT EXISTS myrestaurant;
CREATE TABLE IF NOT EXISTS myrestaurant.users (
  id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  phone VARCHAR(20),
  address VARCHAR(200)
);
INSERT INTO myrestaurant.users (name, phone, address)
VALUES ('Minh', '0901234567', 'Hanoi'), ('Lan', '0912345678', 'Da Nang');
SELECT * FROM myrestaurant.users;
```

![Làm mới schema và xem dữ liệu trong VS Code](images/vscode-11.jpg)

---

## 6. Bảng Chẩn đoán Nhanh Các Lỗi Kết nối Thường gặp

| Mã / Nhóm lỗi | Thông điệp điển hình | Nguyên nhân & Cách khắc phục |
|---|---|---|
| **Error 1045 (28000)** | *Access denied for user 'root'@'localhost' (using password: YES/NO)* | Nhập sai mật khẩu, thiếu cờ `-p`, hoặc tài khoản không khớp phần `@'host'`. Kiểm tra lại mật khẩu, cờ `-p` và bảng `mysql.user`. |
| **Error 2003 (HY000)** | *Can't connect to MySQL server on 'localhost:3306' (10061)* | Dịch vụ MySQL (`MySQL80`/`MySQL84`) đang dừng hoặc sai số cổng. Mở `services.msc` khởi động dịch vụ MySQL và kiểm tra lại cổng đang lắng nghe. |
| **Port Conflict** | *Port 3306 is already in use* | Một tiến trình RDBMS khác (XAMPP, MariaDB, instance MySQL khác) đang giữ cổng `3306`. Tắt dịch vụ xung đột hoặc cấu hình sang cổng `3307`. |
| **Auth Plugin Mismatch** | *Client does not support authentication protocol requested by server* | Extension/driver client quá cũ chưa hỗ trợ `caching_sha2_password`. Nâng cấp extension/driver mới nhất hoặc tạo user lab riêng trên `localhost`. |
| **Command Not Found** | *'mysql' is not recognized as an internal or external command* | Chưa thêm đường dẫn thư mục `bin` của MySQL Server vào biến môi trường `PATH` của Windows. |

---

## 7. Bài tập Thực hành Tổng hợp

1. **Thực hành 1 — Cài đặt & Workbench:** Hoàn tất cài đặt MySQL Server + MySQL Workbench trên máy cá nhân, tạo kết nối `Local instance` và chạy lệnh `SELECT VERSION(), NOW();` trên SQL Editor.
2. **Thực hành 2 — Kết nối CLI:** Mở PowerShell / Command Prompt, kết nối vào server bằng `mysql -h 127.0.0.1 -P 3306 -u root -p` và liệt kê danh sách các database hệ thống bằng `SHOW DATABASES;`.
3. **Thực hành 3 — Kết nối VS Code:** Cài đặt extension quản lý MySQL trên VS Code, kết nối thành công tới `localhost:3306` và tạo thử một database nháp `lab_connect_test`, sau đó dọn sạch bằng `DROP DATABASE lab_connect_test;`.

---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)
