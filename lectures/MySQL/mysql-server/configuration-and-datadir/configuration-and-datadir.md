---
layout: page
title: "Cấu hình Hệ thống MySQL và Thư mục Dữ liệu (Configuration File & Data Directory)"
permalink: /lectures/MySQL/mysql-server/configuration-and-datadir/
summary: "Hướng dẫn toàn diện về tìm, đọc và chỉnh sửa an toàn MySQL option file (my.ini/my.cnf); hiểu option groups, thứ tự ưu tiên, biến hệ thống Global/Session & Dynamic/Static, cấu trúc vật lý datadir và quy trình vận hành an toàn."
duration: "150m"
difficulty: "Intermediate"
prerequisites:
  - "Đã biết kiến trúc mysqld và cách Start / Stop / Restart MySQL Server"
  - "Có quyền đọc cấu hình dịch vụ trên máy thực hành (lab)"
---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)

# Bài giảng: Cấu hình Hệ thống MySQL và Thư mục Dữ liệu (`my.ini` / `my.cnf` & `datadir`)

**Cập nhật lần cuối:** 19/12/2026

## Tài liệu tham khảo

- [MySQL Tutorial — MySQL Configuration File](https://www.mysqltutorial.org/mysql-administration/mysql-configuration-file/)
- [MySQL Tutorial — MySQL Data Directory](https://www.mysqltutorial.org/mysql-administration/mysql-data-directory/)
- [MySQL 8.4 Reference Manual — Using Option Files](https://dev.mysql.com/doc/refman/8.4/en/option-files.html)
- [MySQL 8.4 Reference Manual — Server Command Options](https://dev.mysql.com/doc/refman/8.4/en/server-options.html)
- [MySQL 8.4 Reference Manual — The MySQL Data Directory](https://dev.mysql.com/doc/refman/8.4/en/data-directory.html)
- [MySQL 8.4 Reference Manual — Server System Variables](https://dev.mysql.com/doc/refman/8.4/en/server-system-variables.html)

> **Cảnh báo vận hành:** Cấu hình sai một tham số trong option file có thể khiến MySQL Server không khởi động được. Tuyệt đối không chỉnh sửa `my.ini`, `my.cnf`, `datadir`, quyền truy cập thư mục hoặc bất kỳ file nhị phân nào trong thư mục dữ liệu trên hệ thống thực tế nếu chưa sao lưu file cấu hình, kiểm tra tài liệu đúng phiên bản và lập kế hoạch quay lui (*rollback plan*).

---

## 1. Mục tiêu học tập

Sau khi hoàn thành bài học này, người học có thể:

1. Phân biệt rõ **Option File** (`my.ini`, `my.cnf`) với SQL Script, Dump File và Service Unit.
2. Sử dụng `mysqld --verbose --help` và cấu hình dịch vụ hệ điều hành để xác định chính xác các file cấu hình mà MySQL đọc trên máy hiện tại.
3. Giải thích cấu trúc **Option Groups** (`[mysqld]`, `[server]`, `[client]`, `[mysql]`, `[mysqldump]`) và quy tắc thứ tự ưu tiên (*precedence*).
4. Phân biệt biến hệ thống theo phạm vi (**Global** vs **Session**) và theo thời điểm áp dụng (**Dynamic** vs **Static**, kèm `SET PERSIST`).
5. Đọc hiểu và kiểm tra runtime các tham số cốt lõi: `port`, `bind-address`, `datadir`, `max_connections`, `max_allowed_packet`, `innodb_buffer_pool_size`, `log_error`.
6. Truy vấn an toàn vị trí thư mục dữ liệu (`datadir`) và giải thích vai trò của các thành phần vật lý bên trong (`.ibd` tablespaces, `ibdata1`, **Redo Log**, **Undo Log**, **Binary Log**).
7. Thực hiện đúng quy trình 10 bước khi thay đổi cấu hình hoặc lập kế hoạch di chuyển `datadir`.

---

## 2. Option File là gì?

**Option file** là tệp văn bản thuần mà các chương trình trong hệ sinh thái MySQL đọc tự động khi khởi động:
- Trên **Windows**: thường là `my.ini` (hoặc `my.cnf`).
- Trên **Linux / macOS**: thường là `my.cnf` và các file trong `/etc/mysql/mysql.conf.d/`.

Option file **không phải** là SQL script:

| Loại file | Ví dụ | Mục đích sử dụng |
|---|---|---|
| **SQL script** | `setup.sql` | Thực thi các câu lệnh `CREATE TABLE`, `INSERT`, `SELECT` |
| **Option file** | `my.ini`, `my.cnf` | Khai báo tham số khởi động cho `mysqld`, client tools và tiện ích |
| **Dump file** | `backup.sql` | Sao lưu và phục hồi logic (tạo bởi `mysqldump`) |
| **Service unit** | `mysql.service` | Định nghĩa cách hệ điều hành quản lý tiến trình dịch vụ |

Ví dụ một đoạn option file chuẩn:

```ini
# Nhóm cấu hình dành cho server daemon mysqld
[mysqld]
port=3306
default_storage_engine=InnoDB
max_connections=151
innodb_buffer_pool_size=256M

# Nhóm cấu hình áp dụng chung cho mọi MySQL client chuẩn
[client]
port=3306
default-character-set=utf8mb4

# Nhóm cấu hình riêng cho công cụ dòng lệnh mysql CLI
[mysql]
no-auto-rehash

# Nhóm cấu hình riêng cho tiện ích sao lưu mysqldump
[mysqldump]
quick
```

> **Lưu ý:** Không bao giờ chạy `SOURCE my.ini;` bên trong `mysql>` client vì cú pháp `.ini` không phải câu lệnh SQL.

### 2.1. Ý nghĩa các Option Groups

| Option Group | Chương trình đọc tham số |
|---|---|
| `[mysqld]` | Tiến trình máy chủ MySQL Server (`mysqld`) |
| `[server]` | Các chương trình phía máy chủ MySQL |
| `[client]` | Mọi chương trình client chuẩn (`mysql`, `mysqladmin`, `mysqldump`...) |
| `[mysql]` | Chỉ riêng công cụ dòng lệnh `mysql` CLI |
| `[mysqldump]` | Chỉ riêng công cụ sao lưu `mysqldump` |

### 2.2. Cú pháp khai báo tham số
Một tùy chọn trong option file thường viết dưới dạng `option_name=value` (hoặc cờ đơn như `quick`). Nhiều tùy chọn dòng lệnh dạng `--max-allowed-packet=64M` có thể viết bằng dấu gạch ngang (`max-allowed-packet=64M`) hoặc gạch dưới (`max_allowed_packet=64M`) trong file cấu hình; luôn tra cứu tài liệu chính thức tương ứng với phiên bản MySQL đang vận hành.

### Bài tập thực hành Mục 2
- **Bài 2.1.** Phân biệt mục đích của `my.ini` và `setup.sql`.
- **Bài 2.2.** Viết một khối `[mysqld]` thiết lập cổng `3306` và giới hạn `150` kết nối.
- **Bài 2.3.** Giải thích sự khác nhau giữa nhóm `[client]` và nhóm `[mysql]`.
- **Bài 2.4.** Vì sao không thể dùng lệnh `SOURCE my.cnf;` để áp dụng cấu hình máy chủ?

---

## 3. Xác định File Cấu hình Đang Được Sử dụng & Thứ tự Ưu tiên

### 3.1. Tra cứu đường dẫn nạp mặc định bằng `mysqld --verbose --help`

Thay vì đoán đường dẫn cố định từ Internet, hãy hỏi trực tiếp nhị phân `mysqld` trong Command Prompt / Terminal:

```bash
mysqld --verbose --help
```

Trong phần đầu kết quả sẽ xuất hiện danh sách đường dẫn theo đúng thứ tự nạp, ví dụ trên Windows:

```text
Default options are read from the following files in the given order:
C:\Windows\my.ini C:\Windows\my.cnf C:\my.ini C:\my.cnf C:\Program Files\MySQL\MySQL Server 8.0\my.ini ...
```

Ngoài ra, khi chạy dưới dạng **Windows Service**, dịch vụ thường truyền tường minh cờ `--defaults-file="..."`! Hãy kiểm tra lệnh khởi chạy thực tế của Service bằng:

```cmd
sc qc MySQL80
```

*(Thay `MySQL80` bằng tên service thực tế trên máy như `MySQL84`).* Thông thường trên Windows khi cài bằng MySQL Installer, file cấu hình chính nằm tại `C:\ProgramData\MySQL\MySQL Server 8.x\my.ini` (thư mục ẩn `ProgramData`). Trên Linux, các vị trí phổ biến gồm `/etc/my.cnf`, `/etc/mysql/my.cnf` và `/etc/mysql/mysql.conf.d/mysqld.cnf`.

### 3.2. Quy tắc Thứ tự Ưu tiên (Precedence) & `!include`

1. **Đọc tuần tự, cấu hình sau ghi đè cấu hình trước:** Khi cùng một tham số xuất hiện ở nhiều file hoặc nhiều nhóm mà chương trình cùng đọc, giá trị đọc **sau cùng** sẽ thắng (và tham số truyền trực tiếp trên dòng lệnh khởi động service có độ ưu tiên cao hơn file mặc định).
2. **Nhóm tổng quát đặt trước, nhóm chuyên biệt đặt sau:** Ví dụ đặt `[client]` (`port=3306`) trước `[mysqldump]` để `mysqldump` kế thừa các thiết lập chung và chỉ ghi đè những gì riêng biệt.
3. **Chỉ thị gộp file cấu hình:** Có thể tách cấu hình mô-đun hóa bằng `!include /path/to/custom.cnf` hoặc `!includedir /path/to/conf.d`.
4. **Bảo mật thông tin nhạy cảm:** Không lưu mật khẩu tài khoản quản trị vào file option có quyền đọc công khai hoặc đưa lên kho mã nguồn Git.

### Bài tập thực hành Mục 3
- **Bài 3.1.** Chạy `mysqld --verbose --help` và `sc qc MySQL80` (hoặc `systemctl cat mysql` trên Linux) để tìm chính xác file cấu hình đang hiệu lực.
- **Bài 3.2.** Nêu 4 nguyên nhân phổ biến khiến quản trị viên đã sửa `my.ini` nhưng giá trị runtime vẫn không đổi.
- **Bài 3.3.** Nêu rủi ro bảo mật khi lưu `password=...` trong nhóm `[client]` trên máy dùng chung.

---

## 4. Biến Hệ thống (System Variables): Phạm vi & Khả năng Thay đổi Runtime

### 4.1. Phạm vi biến: `GLOBAL` vs `SESSION`
- **`GLOBAL`:** Áp dụng ở mức toàn máy chủ và làm giá trị khởi tạo mặc định cho các phiên kết nối mới mở sau đó.
- **`SESSION`:** Chỉ ảnh hưởng đến phiên kết nối hiện tại của client đang chạy lệnh (ví dụ `autocommit`, `sql_mode`, `time_zone`).

```sql
SHOW GLOBAL VARIABLES LIKE 'max_connections';
SHOW SESSION VARIABLES LIKE 'autocommit';

SELECT @@global.max_connections AS globalMaxConn,
       @@session.autocommit      AS sessionAutocommit;
```

### 4.2. Thời điểm áp dụng: `Dynamic` vs `Static` & `SET PERSIST`
- **Biến động (*Dynamic Variables*):** Có thể thay đổi ngay lập tức khi server đang chạy bằng `SET GLOBAL` mà không cần khởi động lại:
  ```sql
  -- Thay đổi ngay trên RAM (sẽ mất khi restart nếu không sửa my.ini)
  SET GLOBAL max_connections = 200;

  -- MySQL 8.0+: Vừa đổi ngay lúc runtime, vừa lưu bền vững vào mysqld-auto.cnf qua các lần restart
  SET PERSIST max_connections = 200;
  ```
- **Biến tĩnh (*Static / Startup-only Variables*):** Chỉ được nạp một lần duy nhất lúc khởi động tiến trình `mysqld` (ví dụ `port`, `datadir`, `basedir`, `lower_case_table_names`). Muốn đổi bắt buộc phải sửa option file (hoặc dùng `SET PERSIST_ONLY`) và **restart** dịch vụ.

---

## 5. Các Tham số Cấu hình Cốt lõi trong `[mysqld]`

| Tham số | Ví dụ trong `[mysqld]` | Câu lệnh kiểm tra SQL | Lưu ý vận hành |
|---|---|---|---|
| `port` | `port=3306` | `SHOW VARIABLES LIKE 'port';` | Biến tĩnh; đổi cổng phải cập nhật đồng bộ chuỗi kết nối của ứng dụng và tường lửa. |
| `bind-address` | `bind-address=127.0.0.1` | `SHOW VARIABLES LIKE 'bind_address';` | Giới hạn giao diện mạng lắng nghe (`127.0.0.1` chỉ cho phép kết nối nội bộ máy chủ). Không mở ra ngoài nếu chưa cấu hình Firewall, TLS và Host Grants chặt chẽ. |
| `max_connections` | `max_connections=151` | `SHOW VARIABLES LIKE 'max_connections';`<br>`SHOW STATUS LIKE 'Max_used_connections';` | Biến động; tăng quá cao khi ứng dụng rò rỉ kết nối có thể gây tràn bộ nhớ RAM (OOM). |
| `max_allowed_packet` | `max_allowed_packet=64M` | `SHOW VARIABLES LIKE 'max_allowed_packet';` | Kích thước gói tin tối đa cho câu lệnh/dòng dữ liệu lớn (quan trọng khi nạp dump hoặc lưu BLOB/JSON lớn). |
| `innodb_buffer_pool_size` | `innodb_buffer_pool_size=1G` | `SHOW VARIABLES LIKE 'innodb_buffer_pool_size';` | Bộ nhớ đệm quan trọng nhất của InnoDB dùng để cache trang dữ liệu và cây chỉ mục B+Tree trong RAM. |
| `datadir` | `datadir="C:/.../Data"` | `SELECT @@datadir;` | Đường dẫn thư mục dữ liệu vật lý của instance; cực kỳ nhạy cảm, tuyệt đối không sửa tùy tiện. |
| `log_error` | `log_error="mysql-err.log"` | `SHOW VARIABLES LIKE 'log_error';` | Vị trí nhật ký lỗi của server — nguồn thông tin đầu tiên cần đọc khi server từ chối khởi động. |

### Bài tập thực hành Mục 4–5
- **Bài 5.1.** Viết một câu lệnh `SELECT` trả về đồng thời `@@version`, `@@port`, `@@datadir`, `@@max_connections` và `@@max_allowed_packet`.
- **Bài 5.2.** So sánh `SHOW STATUS LIKE 'Threads_connected';` và `SHOW STATUS LIKE 'Max_used_connections';`.
- **Bài 5.3.** Giải thích vì sao một giá trị runtime (ví dụ `@@port = 3306`) có thể đến từ nhiều nguồn khác nhau (mặc định biên dịch, `my.ini`, `mysqld-auto.cnf`, cờ dòng lệnh service).

---

## 6. Quy trình 10 Bước Chỉnh sửa Cấu hình An toàn

Tuyệt đối tránh thói quen *"mở file sửa nhiều dòng cùng lúc rồi restart ngay"*:

```text
1. Xác định rõ mục tiêu và tên tham số chính xác theo tài liệu đúng phiên bản MySQL.
2. Kiểm tra và ghi lại giá trị runtime hiện tại (SHOW VARIABLES).
3. Kiểm tra tham số thuộc loại Dynamic (dùng SET GLOBAL/PERSIST) hay Static (cần restart).
4. Tạo bản sao lưu file cấu hình (my.ini.bak / my.cnf.bak).
5. Chỉ thay đổi tối thiểu từng tham số một trong đúng nhóm [mysqld], kèm dòng chú thích ngày/lý do.
6. Kiểm tra hợp lệ cú pháp cấu hình (mysqld --validate-config trên MySQL 8.0+).
7. Lên lịch khởi động lại (Graceful Restart) đúng tên dịch vụ MySQL.
8. Kiểm tra trạng thái dịch vụ và đọc ngay Error Log để phát hiện cảnh báo/lỗi.
9. Chạy lại SHOW VARIABLES để xác nhận giá trị mới đã có hiệu lực.
10. Nếu server không lên hoặc hành vi bất thường, khôi phục ngay từ bản .bak (Rollback).
```

Ví dụ sao lưu nhanh file cấu hình trước khi sửa:
- **Windows PowerShell:** `Copy-Item "C:\ProgramData\MySQL\MySQL Server 8.0\my.ini" "C:\ProgramData\MySQL\MySQL Server 8.0\my.ini.bak"`
- **Linux:** `sudo cp /etc/mysql/my.cnf /etc/mysql/my.cnf.bak`

---

## 7. Thư mục Dữ liệu (`datadir`) & Kiến trúc File Vật lý

### 7.1. Xác định và quan sát `datadir` ở chế độ Chỉ đọc (Read-only)
Luôn lấy đường dẫn chính xác từ SQL:

```sql
SELECT @@datadir AS dataDirectory, @@basedir AS baseDirectory;
```

Sau đó chỉ liệt kê quan sát ở chế độ chỉ đọc từ hệ điều hành:
- **Windows PowerShell:** `Get-ChildItem -Force "C:\ProgramData\MySQL\MySQL Server 8.0\Data"`
- **Linux:** `sudo ls -lah /var/lib/mysql`

### 7.2. Các thành phần cốt lõi bên trong `datadir`

1. **Các thư mục Database người dùng:** Mỗi schema do người dùng tạo bằng `CREATE DATABASE` (ví dụ `classicmodels/`) có một thư mục tương ứng. *(Lưu ý: `INFORMATION_SCHEMA` là khung nhìn siêu dữ liệu ảo nên không có thư mục vật lý thông thường).*
2. **Tablespace riêng của từng bảng (`*.ibd`):** Với `innodb_file_per_table=ON` (mặc định trên MySQL 8.x), mỗi bảng InnoDB được lưu thành một file `.ibd` độc lập chứa cả dữ liệu dòng (Clustered Index) và các cây chỉ mục phụ (Secondary Indexes).
3. **System Tablespace (`ibdata1`) & Data Dictionary (`mysql.ibd`):** Quản lý từ điển dữ liệu hệ thống, doublewrite buffer và cấu trúc nội bộ của InnoDB.
4. **Hệ thống Nhật ký Giao dịch & Nhân bản (Core Logs):**
   - **Redo Log (`#innodb_redo/` hoặc `ib_logfile*`):** Hiện thực cơ chế *Write-Ahead Logging (WAL)* — ghi nhận thay đổi tuần tự xuống đĩa trước khi trang bẩn trong RAM kịp flush, bảo đảm tính **Bền vững (Durability — chữ D trong ACID)** khi mất điện đột ngột (*Crash Recovery*).
   - **Undo Log (`undo_001`, `undo_002`):** Lưu các phiên bản dữ liệu cũ trước khi sửa để phục vụ hoàn tác **`ROLLBACK` (Atomicity — chữ A trong ACID)** và đọc nhất quán đa phiên bản (**MVCC — Isolation**).
   - **Binary Log (`binlog.000001`...):** Ghi tuần tự mọi sự kiện làm thay đổi dữ liệu/cấu trúc, dùng cho **Nhân bản dữ liệu (Replication)** và khôi phục về đúng một thời điểm (**Point-in-Time Recovery — PITR**).

### 7.3. Các nguyên tắc cấm kỵ với `datadir`
- **Không** tạo/xóa database bằng lệnh file hệ điều hành (`rm -rf` / `Remove-Item`); luôn dùng `CREATE DATABASE` / `DROP DATABASE`.
- **Không** mở hoặc chỉnh sửa các file nhị phân `.ibd`, `mysql.ibd`, Redo/Undo Log bằng trình soạn thảo văn bản.
- **Không** copy trực tiếp thư mục `datadir` khi `mysqld` đang chạy ("copy nóng") để làm bản sao lưu — bản sao sẽ bị hỏng tính nhất quán giao dịch; hãy dùng `mysqldump --single-transaction` hoặc công cụ Physical Backup chuẩn.

### 7.4. Nguyên tắc khi phải di chuyển `datadir` sang ổ đĩa mới
1. Tạo bản sao lưu logic (`mysqldump`) đã kiểm thử phục hồi thành công.
2. Ghi nhận `SELECT @@datadir;` hiện tại và dừng dịch vụ MySQL bằng **Graceful Shutdown**.
3. Sao chép nguyên vẹn thư mục dữ liệu sang phân vùng mới.
4. Thiết lập đúng quyền sở hữu (Ownership & ACL permissions cho tài khoản dịch vụ `NETWORK SERVICE` / `mysql` user, cùng chính sách SELinux/AppArmor trên Linux).
5. Cập nhật tham số `datadir` trong `[mysqld]` của file `my.ini` / `my.cnf`.
6. Khởi động lại dịch vụ, kiểm tra ngay Error Log, xác minh `SELECT @@datadir;` và kiểm tra toàn vẹn các bảng. Giữ nguyên thư mục cũ cho đến khi hết cửa sổ an toàn rollback.

---

## 8. Các Lỗi Cấu hình Điển hình Cần Tránh

1. **Sửa nhầm `[client]` thay vì `[mysqld]`:** Đổi `port=3307` trong `[client]` chỉ làm công cụ client đổi cổng kết nối, trong khi server vẫn lắng nghe ở `3306`.
2. **Sửa nhầm file `my.ini` không nằm trong đường dẫn nạp của Service:** Luôn đối chiếu `sc qc MySQL80` và `mysqld --verbose --help`.
3. **Đổi `datadir` nhưng quên cấp quyền truy cập thư mục cho Service Account:** Khiến `mysqld` báo lỗi *Permission denied* trong Error Log và tắt ngay khi khởi động.
4. **Sao chép nguyên xi thông số tối ưu từ phiên bản MySQL cũ (5.7) sang MySQL 8.x:** Nhiều biến cũ (như `query_cache_size`) đã bị loại bỏ hoàn toàn trên MySQL 8.0+ và sẽ khiến server báo lỗi *unknown variable* không khởi động được!

---

## 9. Bài tập Tổng hợp & Đáp án Gợi ý

### Đề bài thực hành
1. **Bài 9.1 (Kiểm toán cấu hình):** Truy vấn phiên bản MySQL, cổng mạng, `datadir`, `basedir`, `max_connections`, `innodb_buffer_pool_size` và đối chiếu với nội dung file `my.ini`/`my.cnf` trên máy của bạn.
2. **Bài 9.2 (Thay đổi cấu hình có kiểm soát):** Lập quy trình và thực hiện nâng `max_allowed_packet` lên `64M`, xác minh trước và sau khi khởi động lại dịch vụ.
3. **Bài 9.3 (Kiểm toán `datadir` chỉ đọc):** Dùng SQL lấy đường dẫn `datadir`, dùng PowerShell / `ls` liệt kê chỉ đọc để nhận diện thư mục `classicmodels`, các file `.ibd` và thư mục Redo/Undo/Binary Log.
4. **Bài 9.4 (Xử lý sự cố):** Một quản trị viên sửa `port=3307` trong `my.ini` và restart Windows, nhưng `SELECT @@port;` vẫn trả về `3306`. Hãy nêu 5 nguyên nhân khả dĩ và các lệnh chẩn đoán tương ứng.

### Đáp án SQL & CLI Gợi ý

```sql
-- Bài 9.1: Truy vấn tổng hợp thông số runtime
SELECT @@version                 AS mysqlVersion,
       @@port                    AS serverPort,
       @@basedir                 AS baseDirectory,
       @@datadir                 AS dataDirectory,
       @@max_connections         AS maxConnections,
       @@max_allowed_packet      AS maxAllowedPacket,
       @@innodb_buffer_pool_size AS bufferPoolBytes;

SHOW VARIABLES LIKE '%log%';
SHOW STATUS LIKE 'Max_used_connections';
```

```powershell
# Bài 9.2 & 9.3 (Windows PowerShell): Kiểm tra service, sao lưu my.ini và xem chỉ đọc datadir
sc.exe qc MySQL80
mysqld --verbose --help | Select-String -Context 0,2 "Default options"
Copy-Item "C:\ProgramData\MySQL\MySQL Server 8.0\my.ini" "C:\ProgramData\MySQL\MySQL Server 8.0\my.ini.bak"
Get-ChildItem -Force "C:\ProgramData\MySQL\MySQL Server 8.0\Data"
```

---

## 10. Tóm tắt & Từ khóa Chính

- **Tóm tắt:** `my.ini`/`my.cnf` quản lý cấu hình khởi động theo từng Option Group (`[mysqld]`, `[client]`, `[mysqldump]`); cấu hình đọc sau ghi đè cấu hình đọc trước. Biến hệ thống chia theo phạm vi (`GLOBAL`/`SESSION`) và khả năng cập nhật (`Dynamic`/`Static`, hỗ trợ `SET PERSIST` trên MySQL 8.0+). Thư mục `datadir` lưu trữ toàn bộ `.ibd` tablespaces, từ điển hệ thống và bộ ba Redo/Undo/Binary Log bảo đảm tính toàn vẹn ACID — chỉ quản trị thông qua SQL và quy trình sao lưu chuẩn, tuyệt đối không can thiệp file trực tiếp.
- **Từ khóa:** `my.ini`, `my.cnf`, Option Group, `[mysqld]`, `[client]`, Precedence, `GLOBAL` vs `SESSION`, Dynamic vs Static Variables, `SET PERSIST`, `datadir`, `.ibd` Tablespace, Redo Log (WAL), Undo Log (MVCC), Binary Log, `mysqld --validate-config`.

---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)
