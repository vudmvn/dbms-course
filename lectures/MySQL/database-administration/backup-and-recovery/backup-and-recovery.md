---
layout: page
title: "Tutorial: Giám sát Tiến trình, Sao lưu và Phục hồi CSDL trong MySQL (SHOW PROCESSLIST, KILL & mysqldump)"
permalink: /lectures/MySQL/database-administration/backup-and-recovery/
author: "Tên giảng viên"
duration: "150m"
difficulty: "Beginner–Intermediate"
prerequisites:
  - "Đã biết quản lý vòng đời Database (CREATE / USE / DROP) và các lệnh SHOW cơ bản"
  - "Đã cài đặt bộ công cụ dòng lệnh mysql và mysqldump"
  - "Đã nạp cơ sở dữ liệu mẫu classicmodels"
summary: "Hướng dẫn toàn diện về giám sát phiên kết nối thời gian thực với SHOW PROCESSLIST, xử lý truy vấn treo bằng KILL / KILL QUERY, sao lưu logic chuẩn Production với mysqldump và diễn tập phục hồi xác minh toàn vẹn dữ liệu."
---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)

# Tutorial: Giám sát Tiến trình, Sao lưu và Phục hồi CSDL trong MySQL

**Cập nhật lần cuối:** 19/12/2026

## Tài liệu tham khảo

- [MySQL Tutorial — SHOW PROCESSLIST](https://www.mysqltutorial.org/mysql-show-processlist/)
- [MySQL Tutorial — Backup and Restore MySQL Database Using mysqldump](https://www.mysqltutorial.org/mysql-administration/mysql-backup-database/)
- [MySQL 8.4 Reference Manual — SHOW PROCESSLIST Statement](https://dev.mysql.com/doc/refman/8.4/en/show-processlist.html)
- [MySQL 8.4 Reference Manual — KILL Statement](https://dev.mysql.com/doc/refman/8.4/en/kill.html)
- [MySQL 8.4 Reference Manual — mysqldump: A Database Backup Program](https://dev.mysql.com/doc/refman/8.4/en/mysqldump.html)

> **Nguyên tắc an toàn cốt lõi:** File sao lưu `.sql` sinh ra bởi `mysqldump` chứa toàn bộ cấu trúc và dữ liệu nghiệp vụ của hệ thống — phải được phân quyền bảo mật như chính database gốc. Một bản sao lưu **chưa từng được diễn tập khôi phục (restore test)** chưa thể coi là phương án dự phòng đáng tin cậy. Luôn thực hành khôi phục vào một database kiểm thử riêng (`classicmodels_restore_test`), tuyệt đối không ghi đè trực tiếp lên database nguồn khi chưa có quy trình phê duyệt.

---

## 1. Mục tiêu học tập

Sau khi hoàn thành bài học này, người học có thể:

1. Sử dụng `SHOW PROCESSLIST`, `SHOW FULL PROCESSLIST`, `INFORMATION_SCHEMA.PROCESSLIST` và `performance_schema.threads` để giám sát các phiên làm việc đang hoạt động và giới hạn quyền `PROCESS`.
2. Phân biệt rõ tác động của **`KILL QUERY <id>`** (chỉ hủy câu lệnh đang chạy) và **`KILL [CONNECTION] <id>`** (ngắt hẳn phiên kết nối), cùng quy trình an toàn trước khi ngắt tiến trình.
3. Kiểm tra sự sẵn sàng của công cụ `mysqldump` và thiết lập database kiểm thử độc lập phục vụ diễn tập khôi phục.
4. Thực hiện sao lưu linh hoạt với `mysqldump`: một database, nhiều database (`--databases`), toàn server (`--all-databases`), từng bảng lẻ, chỉ cấu trúc (`--no-data`) hoặc chỉ dữ liệu (`--no-create-info`).
5. Sử dụng thành thạo bộ cờ chuẩn vận hành cho bảng **InnoDB**: `--single-transaction` (chụp snapshot nhất quán không khóa ghi), `--routines`, `--triggers`, `--events` và đặt tên file theo mốc thời gian (*timestamp*).
6. Thực hiện trọn vẹn quy trình phục hồi (*Restore Pipeline*) qua CLI (`mysql < dump.sql`) hoặc `SOURCE`, kèm bộ truy vấn đối chiếu xác minh tính toàn vẹn sau phục hồi.

---

## 2. Chuẩn bị môi trường thực hành

1. Kiểm tra công cụ `mysqldump` từ Command Prompt / PowerShell / Terminal (ngoài dấu nhắc `mysql>`):
   ```bash
   mysqldump --version
   ```
2. Đăng nhập vào MySQL Server và chuẩn bị sẵn một database rỗng riêng để kiểm thử phục hồi an toàn:
   ```sql
   SHOW DATABASES LIKE 'classicmodels';
   CREATE DATABASE IF NOT EXISTS classicmodels_restore_test
     CHARACTER SET utf8mb4
     COLLATE utf8mb4_unicode_ci;
   ```

---

# Phần D. SHOW PROCESSLIST

## 9. Theo dõi session bằng `SHOW PROCESSLIST`

### 9.1. `SHOW PROCESSLIST` là gì?

`SHOW PROCESSLIST` hiển thị thông tin về các thread/session đang hoạt động trên MySQL Server.

Cú pháp:

```sql
SHOW PROCESSLIST;
```

Để xem phần câu SQL đầy đủ hơn trong cột `Info`:

```sql
SHOW FULL PROCESSLIST;
```

`SHOW PROCESSLIST` hữu ích khi:

- Kết nối bị tăng bất thường.
- Có query chạy lâu.
- Ứng dụng báo timeout.
- Cần xem session đang ở trạng thái nào.
- Cần xác định connection ID trước khi xử lý theo quy trình quản trị.

### 9.2. Quyền xem process list

Thông thường:

- Account có privilege `PROCESS` có thể xem các thread của người dùng khác.
- Account không có `PROCESS` thường chỉ xem được thread của chính account đó.

Do đó, một user application không nên được cấp `PROCESS` chỉ để xem session nếu không có nhu cầu vận hành rõ ràng.

### 9.3. `SHOW PROCESSLIST` và `SHOW FULL PROCESSLIST`

```sql
SHOW PROCESSLIST;
```

Dạng mặc định có thể chỉ hiển thị phần đầu của SQL trong `Info`.

```sql
SHOW FULL PROCESSLIST;
```

Dạng `FULL` hiển thị nội dung `Info` đầy đủ hơn, hữu ích khi cần đọc query dài.

### 9.4. Các cột thường gặp

| Cột | Ý nghĩa |
|---|---|
| `Id` | Connection identifier của client/thread |
| `User` | User account liên quan |
| `Host` | Host/client nguồn của kết nối |
| `db` | Default database của session, có thể là `NULL` |
| `Command` | Loại hoạt động hiện tại, ví dụ `Query`, `Sleep` |
| `Time` | Thời gian thread ở trạng thái hiện tại |
| `State` | Trạng thái chi tiết hơn |
| `Info` | Statement đang thực thi; có thể `NULL` |

Ví dụ:

```sql
SHOW FULL PROCESSLIST;
```

### 9.5. Đọc kết quả một cách thận trọng

Một session ở trạng thái `Sleep` không tự động là lỗi. Connection pooling của ứng dụng có thể giữ các kết nối rảnh để tái sử dụng.

Cần quan tâm hơn khi:

- Số lượng session tăng bất thường.
- `Time` rất lớn với một query/state đáng ngờ.
- Có nhiều session cùng chờ lock.
- Query chạy lâu gây ảnh hưởng hệ thống.
- Database đạt giới hạn kết nối.

> Không tự ý kết luận hoặc kill session chỉ dựa vào một lần chụp `SHOW PROCESSLIST`. Cần xem application context, transaction, lock, workload và hướng dẫn vận hành của hệ thống.

### Bài tập thực hành

**Bài 9.1.**

Chạy `SHOW PROCESSLIST;`.

**Bài 9.2.**

Chạy `SHOW FULL PROCESSLIST;` và so sánh cột `Info` với kết quả không dùng `FULL`.

**Bài 9.3.**

Xác định connection ID của session hiện tại bằng `SELECT CONNECTION_ID();`.

**Bài 9.4.**

Tìm dòng có `Id` tương ứng với `CONNECTION_ID()` trong output process list.

**Bài 9.5.**

Giải thích ý nghĩa của các cột `Id`, `User`, `Host`, `Command`, `Time`, `State`, `Info`.

---

## 10. Thực hành xem hai session

Để quan sát rõ hơn process list, mở hai cửa sổ MySQL client.

### Session A

Kết nối MySQL:

```bash
mysql -u root -p
```

Sau đó chạy:

```sql
USE classicmodels;

SELECT SLEEP(30);
```

### Session B

Kết nối MySQL ở cửa sổ khác:

```bash
mysql -u root -p
```

Chạy:

```sql
SHOW FULL PROCESSLIST;
```

Trong thời gian Session A đang thực hiện `SLEEP(30)`, Session B có thể thấy thread tương ứng với:

- `Command` là `Query`.
- `Time` tăng dần.
- `Info` chứa statement `SELECT SLEEP(30)`.

### 10.1. Không kill session tùy tiện

MySQL có lệnh `KILL`, ví dụ:

```sql
KILL CONNECTION connection_id;
```

Tuy nhiên, lệnh này có thể ngắt query, transaction hoặc ứng dụng đang hoạt động.

Trong lab, chỉ cân nhắc thao tác với **session do chính bạn tạo** và chỉ khi giảng viên yêu cầu.

Không chạy `KILL` trên server dùng chung hoặc production nếu chưa xác định:

- Session thuộc ứng dụng nào.
- Query có thể rollback hay không.
- Có transaction hoặc lock quan trọng không.
- Quy trình incident của tổ chức yêu cầu gì.

### 10.2. Alternative sources for process information

Ngoài `SHOW PROCESSLIST`, MySQL còn có thể cung cấp thông tin thread qua:

- `INFORMATION_SCHEMA.PROCESSLIST`.
- Performance Schema `processlist` / `threads`.
- `sys.processlist`.
- `mysqladmin processlist`.

Ví dụ:

```sql
SELECT *
FROM INFORMATION_SCHEMA.PROCESSLIST;
```

Trong các môi trường DBA/monitoring hiện đại, Performance Schema hoặc `sys` views có thể phù hợp hơn cho giám sát chi tiết và hiệu năng tốt hơn, tùy cấu hình server.

### Bài tập thực hành

**Bài 10.1.**

Mở hai session MySQL và chạy `SELECT SLEEP(15);` trong Session A.

**Bài 10.2.**

Trong Session B, dùng `SHOW FULL PROCESSLIST;` để tìm query `SELECT SLEEP(15)`.

**Bài 10.3.**

Ghi lại `Id` và `Time` của query đó trong lúc nó đang chạy.

**Bài 10.4.**

Sau khi query kết thúc, chạy lại `SHOW PROCESSLIST` và quan sát thay đổi.

**Bài 10.5.**

Viết truy vấn lấy các dòng từ `INFORMATION_SCHEMA.PROCESSLIST` mà `COMMAND <> 'Sleep'`.

---

## 11. Các lưu ý khi phân tích process list

### 11.1. `Command = Sleep`

`Sleep` chỉ cho biết client đang kết nối nhưng không thực thi statement tại thời điểm quan sát.

Có thể bình thường nếu ứng dụng dùng connection pool.

Cần kiểm tra thêm:

- Số lượng sleep session.
- Thời gian sleep.
- Giới hạn `max_connections`.
- Hành vi connection pooling.
- Cấu hình timeout.

### 11.2. `Time` lớn

`Time` là số giây thread ở trạng thái hiện tại, không phải luôn là tổng thời gian tồn tại của connection.

Một thread có `Time` cao có thể cần xem xét, nhưng không đủ để kết luận ngay query bị treo.

### 11.3. `Info = NULL`

`Info` có thể là `NULL` khi thread không thực thi statement.

### 11.4. Query dài

Dùng:

```sql
SHOW FULL PROCESSLIST;
```

để xem query dài hơn thay vì chỉ dùng `SHOW PROCESSLIST`.

### 11.5. Không cấp `PROCESS` bừa bãi

`PROCESS` cho phép quan sát thông tin thread của account khác; thông tin này có thể lộ database name hoặc statement đang chạy.

Chỉ cấp privilege này cho các account giám sát/DBA có trách nhiệm phù hợp.

### Bài tập thực hành

**Bài 11.1.**

Giải thích vì sao `Sleep` không tự động chứng minh một session có vấn đề.

**Bài 11.2.**

Nêu ý nghĩa của `Time` trong process list.

**Bài 11.3.**

Nêu một lý do `Info` có thể là `NULL`.

**Bài 11.4.**

Nêu một lý do nên dùng `SHOW FULL PROCESSLIST` thay vì `SHOW PROCESSLIST`.

**Bài 11.5.**

Giải thích vì sao `PROCESS` privilege không nên cấp cho mọi user application.

---

---

## 11B. Ngắt Truy vấn Treo có Kiểm soát bằng `KILL QUERY` và `KILL CONNECTION`

Khi phát hiện một phiên kết nối chạy truy vấn quá lâu gây cạn kiệt CPU hoặc giữ khóa chặn các giao dịch khác, MySQL cung cấp hai mức can thiệp khác nhau dựa trên cột `Id` trong `SHOW FULL PROCESSLIST`:

```sql
-- Mức 1 (Ưu tiên khi chỉ muốn hủy câu SQL đang bị treo nhưng giữ nguyên kết nối ứng dụng):
KILL QUERY 42;

-- Mức 2 (Đóng hoàn toàn phiên kết nối 42 và tự động ROLLBACK mọi giao dịch chưa COMMIT của phiên đó):
KILL CONNECTION 42;   -- viết tắt: KILL 42;
```

| Lệnh | Đối tượng bị dừng | Trạng thái kết nối Client sau lệnh | Lưu ý về Giao dịch (InnoDB) |
|---|---|---|---|
| `KILL QUERY <id>` | Chỉ câu lệnh SQL đang thực thi trên thread `<id>` | Kết nối vẫn mở, client nhận thông báo *Query execution was interrupted* | Câu lệnh bị hủy được hoàn tác; cần kiểm tra trạng thái giao dịch đang mở của phiên đó |
| `KILL <id>` (`KILL CONNECTION`) | Toàn bộ phiên kết nối `<id>` | Kết nối bị đóng ngay (*Lost connection to MySQL server*) | Mọi thay đổi chưa `COMMIT` của phiên đó sẽ bị InnoDB **rollback** (với giao dịch ghi hàng triệu dòng, quá trình rollback nền có thể tốn thời gian!) |

> **Checklist 4 bước trước khi chạy `KILL` trên Production:**
> 1. Luôn chạy `SHOW FULL PROCESSLIST;` để đọc trọn vẹn câu lệnh SQL ở cột `Info`.
> 2. Kiểm tra `User`, `Host`, `db` và `State` xem đó có phải tiến trình hệ thống (ví dụ luồng *Replication*, `event_scheduler`) không — **tuyệt đối không kill nhầm luồng hệ thống**.
> 3. Nếu phiên đang thực hiện giao dịch ghi lớn (`UPDATE`/`DELETE` hàng loạt), ước lượng chi phí Undo/Rollback trước khi `KILL CONNECTION`.
> 4. Ưu tiên `KILL QUERY <id>` trước nếu mục tiêu chỉ là giải phóng một câu truy vấn `SELECT` báo cáo nặng.

---

# Phần E. mysqldump

## 12. Giới thiệu `mysqldump`

### 12.1. `mysqldump` là gì?

`mysqldump` là command-line utility dùng để xuất cấu trúc database và/hoặc dữ liệu thành một file, thường là SQL text.

Ví dụ:

```bash
mysqldump -u root -p classicmodels > classicmodels_backup.sql
```

File `classicmodels_backup.sql` có thể chứa:

- `CREATE TABLE`.
- `INSERT INTO`.
- Index.
- Trigger.
- Có thể chứa routine, event tùy option.
- Các statement thiết lập session cần thiết cho restore.

### 12.2. Cú pháp cơ bản

```bash
mysqldump [options] database_name > backup_file.sql
```

Ví dụ backup một database:

```bash
mysqldump -u root -p classicmodels > classicmodels_backup.sql
```

Ví dụ backup một table:

```bash
mysqldump -u root -p classicmodels orders > orders_backup.sql
```

### 12.3. Không đưa password trực tiếp vào command line

Không nên:

```bash
mysqldump -u root -pMyRealPassword classicmodels > backup.sql
```

Password có thể lộ qua history, process list của OS hoặc log.

Nên dùng:

```bash
mysqldump -u root -p classicmodels > backup.sql
```

Sau đó tool sẽ hỏi mật khẩu.

Trong môi trường tự động hóa, dùng option file được bảo vệ, secret manager hoặc cơ chế quản lý credential phù hợp thay vì đưa password trực tiếp lên command line.

### 12.4. Kiểm tra client tool

```bash
mysqldump --version
```

Kiểm tra help:

```bash
mysqldump --help
```

### 12.5. File dump có chứa dữ liệu nhạy cảm

Dump có thể chứa:

- Dữ liệu cá nhân.
- Mật khẩu hash hoặc account metadata nếu dump system schema.
- Business data.
- Schema và logic ứng dụng.
- Stored routine, trigger, event.

Cần bảo vệ file backup bằng:

- Phân quyền file/folder phù hợp.
- Mã hóa at rest nếu chính sách yêu cầu.
- Không gửi qua kênh công khai.
- Retention policy.
- Kiểm soát người được phép restore.

### Bài tập thực hành

**Bài 12.1.**

Chạy `mysqldump --version`.

**Bài 12.2.**

Viết lệnh backup database `classicmodels` vào file `classicmodels_backup.sql`.

**Bài 12.3.**

Viết lệnh backup chỉ bảng `orders` trong `classicmodels`.

**Bài 12.4.**

Giải thích vì sao không nên viết password thật trực tiếp sau `-p`.

**Bài 12.5.**

Nêu ba loại thông tin có thể xuất hiện trong một file dump.

---

## 13. Backup một database và một table

### 13.1. Backup database cơ bản

```bash
mysqldump -u root -p classicmodels > classicmodels_backup.sql
```

Lệnh này tạo file SQL chứa nội dung dump của schema `classicmodels`.

### 13.2. Backup với `--databases`

```bash
mysqldump -u root -p --databases classicmodels > classicmodels_with_create_database.sql
```

Tùy chọn `--databases` yêu cầu dump bao gồm statement như:

```sql
CREATE DATABASE ...
USE classicmodels;
```

Điều này giúp restore bằng:

```bash
mysql -u root -p < classicmodels_with_create_database.sql
```

Tuy nhiên, hãy đọc nội dung file và kiểm tra tên database trước khi restore, đặc biệt nếu dump có `DROP DATABASE` hoặc được tạo bằng các option khác.

### 13.3. Backup một hoặc nhiều table

Backup một table:

```bash
mysqldump -u root -p classicmodels orders > orders_backup.sql
```

Backup nhiều table:

```bash
mysqldump -u root -p classicmodels orders orderdetails > orders_and_details_backup.sql
```

> Nếu backup các table có foreign key, restore riêng từng table có thể cần cân nhắc thứ tự hoặc các statement foreign-key checks do dump tạo ra. Hãy kiểm tra file dump và thử restore trong database test.

### 13.4. Đặt tên file có timestamp

Ví dụ trên Windows PowerShell:

```powershell
$stamp = Get-Date -Format "yyyyMMdd_HHmmss"
mysqldump -u root -p classicmodels > "classicmodels_$stamp.sql"
```

Ví dụ trên Linux/macOS shell:

```bash
stamp=$(date +%Y%m%d_%H%M%S)
mysqldump -u root -p classicmodels > "classicmodels_${stamp}.sql"
```

Tên file có timestamp giúp:

- Phân biệt các lần backup.
- Hỗ trợ retention.
- Tránh ghi đè nhầm file cũ.

### 13.5. Nén file dump

Trên Linux/macOS:

```bash
mysqldump -u root -p classicmodels | gzip > classicmodels_backup.sql.gz
```

Restore:

```bash
gunzip -c classicmodels_backup.sql.gz | mysql -u root -p
```

Trên Windows, có thể dùng công cụ nén phù hợp sau khi dump, hoặc dùng môi trường có `gzip`.

> Khi nén, vẫn cần giữ file ở vị trí bảo vệ. Nén không phải là mã hóa.

### Bài tập thực hành

**Bài 13.1.**

Backup `classicmodels` vào file `classicmodels_backup.sql`.

**Bài 13.2.**

Backup `classicmodels` bằng option `--databases` vào file riêng.

**Bài 13.3.**

Backup hai table `orders` và `orderdetails`.

**Bài 13.4.**

Viết command tạo file backup có timestamp trên hệ điều hành bạn đang dùng.

**Bài 13.5.**

Giải thích khác biệt chính giữa dump có và không có `--databases`.

---

## 14. Backup schema-only và data-only

### 14.1. Backup chỉ cấu trúc: `--no-data`

Dùng `--no-data` hoặc `-d` để dump DDL mà không dump dữ liệu:

```bash
mysqldump -u root -p --no-data classicmodels > classicmodels_schema.sql
```

File này thường chứa:

- `CREATE TABLE`.
- Index.
- Constraint.
- Có thể chứa view/routine/event theo option.
- Không chứa các `INSERT` cho dữ liệu table.

Dùng khi:

- Muốn version-control schema.
- Muốn so sánh cấu trúc.
- Muốn tạo database rỗng cho môi trường development.
- Muốn review DDL.

### 14.2. Backup chỉ dữ liệu: `--no-create-info`

Dùng `--no-create-info` hoặc `-t` để dump dữ liệu mà không dump `CREATE TABLE`:

```bash
mysqldump -u root -p --no-create-info classicmodels > classicmodels_data.sql
```

Dùng khi:

- Schema đã tồn tại ở môi trường đích.
- Cần nạp dữ liệu mẫu.
- Muốn tách schema migration và data seed.

### 14.3. Backup chỉ dữ liệu của một table

```bash
mysqldump -u root -p --no-create-info classicmodels orders > orders_data.sql
```

### 14.4. Backup chỉ schema của một table

```bash
mysqldump -u root -p --no-data classicmodels orders > orders_schema.sql
```

### 14.5. Kiểm tra nội dung file

Trên Linux/macOS:

```bash
head -n 40 classicmodels_schema.sql
```

Trên Windows PowerShell:

```powershell
Get-Content .\classicmodels_schema.sql -TotalCount 40
```

Bạn nên kiểm tra:

- File có đúng tên database/table mong muốn không.
- Có `CREATE TABLE` hay không.
- Có `INSERT INTO` hay không.
- Có `DROP TABLE`/`DROP DATABASE` hay không.
- Có thông tin `DEFINER` hoặc security context cần xem xét không.

### Bài tập thực hành

**Bài 14.1.**

Tạo file `classicmodels_schema.sql` chỉ chứa schema.

**Bài 14.2.**

Tạo file `classicmodels_data.sql` chỉ chứa dữ liệu.

**Bài 14.3.**

Tạo schema-only dump cho bảng `orders`.

**Bài 14.4.**

Tạo data-only dump cho bảng `orders`.

**Bài 14.5.**

Mở file schema-only và chỉ ra một dấu hiệu cho thấy file không chứa dữ liệu `INSERT`.

---

## 15. Backup routine, trigger và event

### 15.1. Vì sao cần quan tâm?

Database có thể chứa nhiều object ngoài table:

| Object | Ví dụ |
|---|---|
| Stored procedure | `sp_lab_list_customers_by_country` |
| Stored function | `fn_lab_order_total` |
| Trigger | Trigger kiểm tra hoặc log dữ liệu |
| Event | Tác vụ chạy theo lịch |
| View | View báo cáo |

Nếu chỉ backup table/data mà bỏ qua routine hoặc event, restore có thể thiếu logic nghiệp vụ hoặc automation.

### 15.2. Option thường dùng

Ví dụ backup đầy đủ database kèm stored programs:

```bash
mysqldump -u root -p \
  --single-transaction \
  --routines \
  --events \
  --triggers \
  --databases classicmodels \
  > classicmodels_full_backup.sql
```

Ý nghĩa:

| Option | Mục đích |
|---|---|
| `--single-transaction` | Tạo snapshot nhất quán cho các table transactional như InnoDB, trong điều kiện phù hợp |
| `--routines` | Bao gồm stored procedures và stored functions |
| `--events` | Bao gồm scheduled events |
| `--triggers` | Bao gồm triggers |
| `--databases` | Bao gồm statement tạo/chọn database |
| `>` | Redirect output vào file |

### 15.3. `--single-transaction`

`--single-transaction` thường phù hợp khi backup dữ liệu InnoDB vì nó tạo snapshot nhất quán mà không cần khóa table theo cách truyền thống trong toàn bộ thời gian dump.

Tuy nhiên:

- Nó không đảm bảo snapshot nhất quán tương tự cho non-transactional table như MyISAM.
- Không nên thực hiện DDL như `ALTER TABLE`, `CREATE TABLE`, `DROP TABLE`, `RENAME TABLE`, `TRUNCATE TABLE` đồng thời trong lúc dump nếu muốn tránh rủi ro về consistency.
- Cần đánh giá workload và chính sách backup của hệ thống thực.

### 15.4. Trigger

`mysqldump` có thể dump trigger; dùng `--triggers` một cách tường minh giúp script dễ đọc.

Nếu restore vào server khác, cần kiểm tra:

- DEFINER.
- Quyền tạo trigger.
- Charset/collation.
- Các dependency của trigger.

### 15.5. Routine và event

Dùng `--routines` để bao gồm stored procedures/functions.

Dùng `--events` để bao gồm scheduled events.

Nếu không có các options này, database restore có thể không có những object tương ứng.

### Bài tập thực hành

**Bài 15.1.**

Viết lệnh backup `classicmodels` có `--routines`, `--events`, `--triggers`.

**Bài 15.2.**

Giải thích mục đích của `--routines`.

**Bài 15.3.**

Giải thích mục đích của `--events`.

**Bài 15.4.**

Nêu hai lưu ý khi dùng `--single-transaction`.

**Bài 15.5.**

Mở file dump đầy đủ và tìm một từ khóa liên quan đến trigger, routine hoặc event nếu database có object tương ứng.

---

## 16. Restore database từ file dump

### 16.1. Restore dump không có `--databases`

Giả sử dump được tạo bằng:

```bash
mysqldump -u root -p classicmodels > classicmodels_backup.sql
```

Trước hết tạo database đích:

```sql
CREATE DATABASE IF NOT EXISTS classicmodels_restore_test;
```

Restore:

```bash
mysql -u root -p classicmodels_restore_test < classicmodels_backup.sql
```

Sau đó kiểm tra:

```bash
mysql -u root -p -e "SHOW TABLES FROM classicmodels_restore_test;"
```

### 16.2. Restore dump có `--databases`

Giả sử dump được tạo bằng:

```bash
mysqldump -u root -p --databases classicmodels > classicmodels_with_create_database.sql
```

Restore:

```bash
mysql -u root -p < classicmodels_with_create_database.sql
```

Vì file thường có `CREATE DATABASE`/`USE`, không cần chỉ schema đích trên command line.

> Trước restore, mở file để xác nhận database name và các statement có trong file. Không restore file chưa kiểm tra vào server production.

### 16.3. Restore schema-only

```bash
mysql -u root -p classicmodels_restore_test < classicmodels_schema.sql
```

Sau đó kiểm tra table:

```sql
SHOW TABLES FROM classicmodels_restore_test;
```

### 16.4. Restore data-only

Data-only dump chỉ restore được khi schema/table đích đã tồn tại và tương thích.

```bash
mysql -u root -p classicmodels_restore_test < classicmodels_data.sql
```

### 16.5. Restore file nén trên Linux/macOS

```bash
gunzip -c classicmodels_backup.sql.gz | mysql -u root -p
```

### Bài tập thực hành

**Bài 16.1.**

Tạo database `classicmodels_restore_test`.

**Bài 16.2.**

Restore file dump cơ bản của `classicmodels` vào `classicmodels_restore_test`.

**Bài 16.3.**

Dùng `SHOW TABLES FROM classicmodels_restore_test;` để kiểm tra table sau restore.

**Bài 16.4.**

Restore schema-only dump vào một database test rỗng.

**Bài 16.5.**

Giải thích vì sao data-only dump yêu cầu schema đích tồn tại trước.

---

## 17. Xác minh backup và restore

### 17.1. Kiểm tra object

Sau restore:

```sql
SHOW TABLES FROM classicmodels_restore_test;
```

Kiểm tra cấu trúc:

```sql
SHOW CREATE TABLE classicmodels_restore_test.orders;
```

Kiểm tra cột:

```sql
SHOW COLUMNS FROM classicmodels_restore_test.orders;
```

### 17.2. Kiểm tra số dòng mẫu

Ví dụ:

```sql
SELECT COUNT(*) AS totalCustomers
FROM classicmodels_restore_test.customers;
```

```sql
SELECT COUNT(*) AS totalOrders
FROM classicmodels_restore_test.orders;
```

```sql
SELECT COUNT(*) AS totalOrderDetails
FROM classicmodels_restore_test.orderdetails;
```

So sánh với database nguồn:

```sql
SELECT COUNT(*) AS totalCustomers
FROM classicmodels.customers;
```

### 17.3. Kiểm tra dữ liệu mẫu

```sql
SELECT customerNumber, customerName, country
FROM classicmodels_restore_test.customers
ORDER BY customerNumber
LIMIT 10;
```

```sql
SELECT orderNumber, orderDate, status, customerNumber
FROM classicmodels_restore_test.orders
ORDER BY orderNumber
LIMIT 10;
```

### 17.4. Kiểm tra routine/event/trigger nếu có

```sql
SHOW PROCEDURE STATUS
WHERE Db = 'classicmodels_restore_test';
```

```sql
SHOW FUNCTION STATUS
WHERE Db = 'classicmodels_restore_test';
```

```sql
SHOW TRIGGERS FROM classicmodels_restore_test;
```

```sql
SHOW EVENTS FROM classicmodels_restore_test;
```

### 17.5. Không chỉ dựa vào file size

File `.sql` có dung lượng lớn không đảm bảo:

- Nội dung đúng.
- Có đủ object.
- Không bị lỗi giữa chừng.
- Restore được.
- Dữ liệu khớp snapshot mong muốn.

Restore test và kiểm tra có chủ đích là bước quan trọng.

### Bài tập thực hành

**Bài 17.1.**

So sánh số dòng của `customers` giữa source và restore test.

**Bài 17.2.**

So sánh số dòng của `orders` giữa source và restore test.

**Bài 17.3.**

Dùng `SHOW CREATE TABLE` để so sánh DDL của `orders` ở source và restore test.

**Bài 17.4.**

Kiểm tra trigger, routine hoặc event trong restore test nếu source có các object này.

**Bài 17.5.**

Nêu ba kiểm tra cần thực hiện ngoài việc chỉ xem file dump có tồn tại.

---

## 18. Quyền cần thiết và các lưu ý thực tế

### 18.1. Quyền backup phụ thuộc object và option

Để dump table dữ liệu, user backup thường cần quyền đọc phù hợp như `SELECT`.

Tùy object và option, có thể cần thêm quyền, ví dụ:

| Nội dung dump | Quyền có thể cần |
|---|---|
| Table data | `SELECT` |
| View definition | `SHOW VIEW` |
| Trigger | `TRIGGER` |
| Lock table nếu không dùng snapshot phù hợp | `LOCK TABLES` |
| Routine/event hoặc metadata đặc biệt | Phụ thuộc server version, object và option |

Không nên cấp quyền quản trị toàn cục chỉ để backup nếu có thể tạo một backup account với quyền tối thiểu phù hợp.

### 18.2. Account backup riêng

Một cách thiết kế tốt là tạo account chuyên backup, ví dụ:

```text
backup_service@localhost
```

Account này:

- Chỉ có các quyền cần để dump phạm vi dữ liệu được chỉ định.
- Không có quyền thay đổi dữ liệu ứng dụng.
- Có password/secret được quản lý riêng.
- Được audit và xoay vòng credential theo policy.

### 18.3. Dump system databases cần thận trọng

Không dùng tùy tiện:

```bash
mysqldump -u root -p --all-databases > all_databases.sql
```

Vì dump này có thể bao gồm các schema hệ thống, metadata account và những thành phần không phù hợp để restore sang môi trường khác.

Chỉ dùng backup toàn server theo runbook đã được phê duyệt.

### 18.4. Backup không thay thế binlog/PITR

`mysqldump` là logical backup. Trong hệ thống cần phục hồi đến một thời điểm cụ thể (*point-in-time recovery*), thường còn cần binary logs và chiến lược backup/recovery đầy đủ.

Đây là chủ đề quản trị nâng cao; không tự giả định một dump hằng ngày là đủ cho mọi yêu cầu RPO/RTO.

### Bài tập thực hành

**Bài 18.1.**

Nêu quyền tối thiểu thường cần để dump dữ liệu table.

**Bài 18.2.**

Nêu một lý do backup account nên tách khỏi application account.

**Bài 18.3.**

Giải thích vì sao `--all-databases` cần thận trọng.

**Bài 18.4.**

Nêu khác biệt khái quát giữa logical backup bằng `mysqldump` và point-in-time recovery.

**Bài 18.5.**

Đề xuất ba đặc điểm của một backup account theo least privilege.

---

---

## 19. Các Lỗi Thường Gặp khi Giám sát Session & Sao lưu / Phục hồi

### Lỗi 3. Không dùng `FULL` khi cần đọc query dài

```sql
SHOW PROCESSLIST;
```

có thể không hiển thị hết câu SQL trong `Info`.

Dùng:

```sql
SHOW FULL PROCESSLIST;
```

---

### Lỗi 4. Kill session không rõ nguồn gốc

Không chạy:

```sql
KILL 12345;
```

chỉ vì thấy session có `Time` cao.

Cần xác định owner, application, transaction, lock và quy trình vận hành trước.

---

### Lỗi 5. Dùng password trên command line

Không nên:

```bash
mysqldump -u root -pMyPassword classicmodels > backup.sql
```

Nên:

```bash
mysqldump -u root -p classicmodels > backup.sql
```

---

### Lỗi 6. Restore nhầm database

Trước restore:

1. Kiểm tra database đích.
2. Kiểm tra file dump.
3. Restore vào test database trước.
4. Chỉ restore production theo runbook được phê duyệt.

---

### Lỗi 7. Quên `--routines` hoặc `--events`

Nếu database có procedure, function hoặc event, dump chỉ table/data có thể làm mất các object này khi restore sang môi trường mới.

Dùng option phù hợp:

```bash
--routines --events --triggers
```

---

### Lỗi 8. Không kiểm tra restore

Tạo dump thành công không đồng nghĩa restore thành công.

Cần ít nhất:

- Restore vào database test.
- Kiểm tra table.
- Kiểm tra row count mẫu.
- Kiểm tra object quan trọng.
- Ghi nhận thời điểm và kết quả test.

### Bài tập khắc phục lỗi
- **Bài 19.1.** Viết lệnh phù hợp để đọc trọn vẹn câu lệnh SQL dài không bị cắt ở 100 ký tự trong process list.
- **Bài 19.2.** Sửa lệnh `mysqldump -u root -pSecret123 classicmodels > backup.sql` cho đúng nguyên tắc bảo mật dòng lệnh.
- **Bài 19.3.** Nêu 4 bước kiểm tra an toàn bắt buộc trước khi nạp một file dump vào MySQL Server.

---

## 20. Bài tập Thực hành Tổng hợp

### Bài 20.3. Quan sát session

1. Mở Session A và chạy `SELECT SLEEP(20);`.
2. Mở Session B và chạy `SHOW FULL PROCESSLIST;`.
3. Tìm session đang sleep/query.
4. Ghi lại `Id`, `Command`, `Time`, `Info`.
5. Sau khi query kết thúc, chạy lại process list và mô tả thay đổi.

---

### Bài 20.4. Backup và restore cơ bản

1. Dùng `mysqldump` backup `classicmodels`.
2. Tạo `classicmodels_restore_test`.
3. Restore dump vào database test.
4. So sánh số dòng của `customers`, `orders`, `orderdetails`.
5. Dùng `SHOW CREATE TABLE` để kiểm tra DDL table `orders`.

---

### Bài 20.5. Thiết kế backup command

Viết command backup `classicmodels` theo yêu cầu:

1. Có timestamp trong tên file.
2. Bao gồm schema và data.
3. Bao gồm routines, triggers và events.
4. Dùng snapshot option phù hợp cho InnoDB.
5. Không ghi password trực tiếp trong command.

Sau đó, viết các command/SQL để restore vào môi trường test và xác minh một phần kết quả.

---

## 21. Đáp án Gợi ý & Kịch bản Tự động hóa (Bash / PowerShell)

### Bài 9.3

```sql
SELECT CONNECTION_ID() AS currentConnectionId;
```

### Bài 10.5

```sql
SELECT *
FROM INFORMATION_SCHEMA.PROCESSLIST
WHERE COMMAND <> 'Sleep';
```

### Bài 13.1

```bash
mysqldump -u root -p classicmodels > classicmodels_backup.sql
```

### Bài 13.2

```bash
mysqldump -u root -p --databases classicmodels > classicmodels_with_create_database.sql
```

### Bài 13.3

```bash
mysqldump -u root -p classicmodels orders orderdetails > orders_and_details_backup.sql
```

### Bài 14.1

```bash
mysqldump -u root -p --no-data classicmodels > classicmodels_schema.sql
```

### Bài 14.2

```bash
mysqldump -u root -p --no-create-info classicmodels > classicmodels_data.sql
```

### Bài 15.1

```bash
mysqldump -u root -p \
  --single-transaction \
  --routines \
  --events \
  --triggers \
  --databases classicmodels \
  > classicmodels_full_backup.sql
```

### Bài 16.2

```bash
mysql -u root -p classicmodels_restore_test < classicmodels_backup.sql
```

### Bài 17.1 và Bài 17.2

```sql
SELECT COUNT(*) AS totalCustomers
FROM classicmodels.customers;

SELECT COUNT(*) AS totalCustomers
FROM classicmodels_restore_test.customers;
```

```sql
SELECT COUNT(*) AS totalOrders
FROM classicmodels.orders;

SELECT COUNT(*) AS totalOrders
FROM classicmodels_restore_test.orders;
```

### Bài 20.5 — Linux/macOS

```bash
stamp=$(date +%Y%m%d_%H%M%S)

mysqldump -u root -p \
  --single-transaction \
  --routines \
  --events \
  --triggers \
  classicmodels \
  > "classicmodels_${stamp}.sql"
```

Restore test:

```sql
CREATE DATABASE IF NOT EXISTS classicmodels_restore_test;
```

```bash
mysql -u root -p classicmodels_restore_test \
  < "classicmodels_YYYYMMDD_HHMMSS.sql"
```

Verification:

```sql
SELECT COUNT(*) AS totalCustomers
FROM classicmodels_restore_test.customers;

SHOW CREATE TABLE classicmodels_restore_test.orders;
```

### Bài 20.5 — Windows PowerShell

```powershell
$stamp = Get-Date -Format "yyyyMMdd_HHmmss"

mysqldump -u root -p `
  --single-transaction `
  --routines `
  --events `
  --triggers `
  classicmodels `
  > "classicmodels_$stamp.sql"
```

Restore test:

```powershell
mysql -u root -p classicmodels_restore_test `
  < "classicmodels_YYYYMMDD_HHMMSS.sql"
```

---

## 22. Script dọn dẹp sau lab

Chỉ xóa database test, không xóa source database:

```sql
DROP DATABASE IF EXISTS classicmodels_restore_test;
```

Nếu đã tạo các file dump chỉ để thực hành, có thể xóa file theo quy định lab sau khi đã xác nhận không cần giữ lại.

Ví dụ PowerShell:

```powershell
Remove-Item .\classicmodels_backup.sql
```

Ví dụ Linux/macOS:

```bash
rm classicmodels_backup.sql
```

> Chỉ chạy lệnh xóa file sau khi kiểm tra đúng folder và đúng filename.

---

---

## 23. Tóm tắt & Từ khóa chính

- `SHOW PROCESSLIST` / `SHOW FULL PROCESSLIST` (cùng quyền `PROCESS`) giúp quan sát tức thì các luồng kết nối; kết hợp `KILL QUERY` và `KILL CONNECTION` một cách thận trọng để xử lý truy vấn treo.
- `mysqldump` xuất bản sao lưu logic dưới dạng văn bản SQL; dùng `--no-data` cho schema-only và `--no-create-info` cho data-only.
- Bản sao lưu đầy đủ chuẩn Production cho InnoDB cần kết hợp `--single-transaction --routines --triggers --events` và không bao giờ truyền mật khẩu trần trực tiếp trên command line.
- Mọi quy trình backup phải đi đôi với **diễn tập restore** vào database kiểm thử độc lập và đối chiếu số lượng bảng, số lượng dòng cùng các đối tượng lập trình.

**Từ khóa:** `SHOW PROCESSLIST`, `SHOW FULL PROCESSLIST`, `PROCESS` Privilege, `KILL QUERY`, `KILL CONNECTION`, `mysqldump`, Logical Backup, Restore Pipeline, `--single-transaction`, `--no-data`, `--no-create-info`, `--databases`, `--routines`, `--triggers`, `--events`.

---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)
