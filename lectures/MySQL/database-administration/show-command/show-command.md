---
layout: page
title: "Tutorial: Lệnh SHOW và Khám phá Siêu dữ liệu trong MySQL"
permalink: /lectures/MySQL/database-administration/show-command/
author: "Tên giảng viên"
duration: "120m"
difficulty: "Beginner–Intermediate"
prerequisites:
  - "Đã biết database, table, column và các câu lệnh SELECT cơ bản"
  - "Đã biết kết nối bằng MySQL Workbench hoặc mysql command-line client"
  - "Đã nạp cơ sở dữ liệu mẫu classicmodels"
summary: "Thực hành SHOW DATABASES, SHOW TABLES, SHOW FULL TABLES, SHOW TABLE STATUS, SHOW CREATE TABLE, SHOW COLUMNS, SHOW VARIABLES/STATUS và truy vấn INFORMATION_SCHEMA / performance_schema trong MySQL."
---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)

# Tutorial: Lệnh `SHOW` và Khám phá Siêu dữ liệu trong MySQL

## Tài liệu tham khảo

- [MySQL Tutorial — MySQL Administration](https://www.mysqltutorial.org/mysql-administration/)
- [MySQL Tutorial — SHOW DATABASES](https://www.mysqltutorial.org/mysql-administration/mysql-show-databases/)
- [MySQL Tutorial — SHOW TABLES](https://www.mysqltutorial.org/mysql-show-tables/)
- [MySQL Tutorial — SHOW COLUMNS và DESCRIBE](https://www.mysqltutorial.org/mysql-administration/mysql-show-columns/)
- [MySQL 8.4 Reference Manual — SHOW Statements](https://dev.mysql.com/doc/refman/8.4/en/show.html)
- [MySQL 8.4 Reference Manual — INFORMATION_SCHEMA Tables](https://dev.mysql.com/doc/refman/8.4/en/information-schema.html)

> **Ghi chú lộ trình học tập:** Tài liệu này tập trung chuyên sâu vào **khám phá siêu dữ liệu (Metadata Discovery)** bằng họ lệnh `SHOW` và `INFORMATION_SCHEMA`. Phần **giám sát tiến trình (`SHOW PROCESSLIST` / `KILL`) và sao lưu – phục hồi với `mysqldump`** được trình bày trọn vẹn tại bài tiếp theo: **[Bài 03. Giám sát Tiến trình & Sao lưu Phục hồi CSDL MySQL](../backup-and-recovery/backup-and-recovery.md)**.

---

## 1. Mục tiêu học tập

Sau khi hoàn thành bài học này, người học có thể:

1. Dùng `SHOW DATABASES` (kèm bộ lọc `LIKE` và `WHERE`) để liệt kê các schema mà tài khoản được phép truy cập.
2. Dùng `SHOW TABLES`, `SHOW FULL TABLES`, `SHOW TABLE STATUS` và `SHOW CREATE TABLE` để phân biệt bảng vật lý (`BASE TABLE`), khung nhìn (`VIEW`), engine lưu trữ và DDL đầy đủ.
3. Dùng `SHOW COLUMNS`, `DESCRIBE` và `SHOW FULL COLUMNS` để phân tích cấu trúc cột (`Field`, `Type`, `Null`, `Key`, `Default`, `Extra`, `Collation`, `Comment`).
4. Dùng `SHOW VARIABLES` và `SHOW STATUS` để kiểm tra cấu hình và chỉ số vận hành cơ bản của MySQL Server.
5. Hiểu khi nào nên dùng lệnh `SHOW` ngắn gọn và khi nào cần viết truy vấn `SELECT` trên `INFORMATION_SCHEMA` hoặc `performance_schema`.

---

## 2. Tổng quan: `SHOW` Statements vs `INFORMATION_SCHEMA` & `performance_schema`

Trong quản trị MySQL, người quản trị có ba tầng công cụ chuẩn để quan sát cấu trúc và trạng thái máy chủ:

| Công cụ / Schema | Mục đích chính | Khi nào nên ưu tiên dùng |
|---|---|---|
| **Họ lệnh `SHOW`** | Kiểm tra nhanh danh sách DB, bảng, cột, DDL, biến cấu hình và chỉ số trạng thái | Thao tác tương tác hàng ngày trên CLI / Workbench nhờ cú pháp cực ngắn |
| **`INFORMATION_SCHEMA`** | Khung nhìn chuẩn SQL chứa siêu dữ liệu của mọi schema, bảng, cột, khóa, ràng buộc | Khi cần lọc nhiều điều kiện, `JOIN` siêu dữ liệu, sắp xếp, thống kê hoặc viết script kiểm toán tự động |
| **`performance_schema` & `sys`** | Giám sát hiệu năng thực thi thời gian thực (I/O, khóa, bộ nhớ, truy vấn chậm, kết nối) | Khi chẩn đoán nghẽn cổ chai hiệu năng và tải hệ thống ở mức vận hành |

Ví dụ đối chiếu giữa `SHOW` và `INFORMATION_SCHEMA`:

```sql
-- Kiểm tra nhanh trên CLI
SHOW FULL TABLES FROM classicmodels;

-- Truy vấn báo cáo có chọn lọc và sắp xếp trên INFORMATION_SCHEMA
SELECT TABLE_NAME, TABLE_TYPE, ENGINE, TABLE_ROWS
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = 'classicmodels'
ORDER BY TABLE_TYPE, TABLE_NAME;

-- Kiểm tra nhanh biến cấu hình và chỉ số hoạt động của server
SHOW GLOBAL VARIABLES LIKE 'character_set_server';
SHOW GLOBAL STATUS LIKE 'Threads_connected';
```

### Bài tập khởi động
- **Bài 2.1.** Nêu mục đích của `SHOW DATABASES` và `SHOW FULL TABLES`.
- **Bài 2.2.** Khi nào nên dùng `INFORMATION_SCHEMA.TABLES` thay vì `SHOW TABLES`?
- **Bài 2.3.** Phân biệt `SHOW VARIABLES` (tham số cấu hình) và `SHOW STATUS` (số liệu thống kê hoạt động).

---

## 3. Chuẩn bị môi trường thực hành

1. Kết nối vào MySQL Server bằng `mysql -u root -p` hoặc MySQL Workbench.
2. Xác nhận đã nạp cơ sở dữ liệu mẫu `classicmodels`:
   ```sql
   SHOW DATABASES LIKE 'classicmodels';
   USE classicmodels;
   SELECT VERSION(), DATABASE();
   ```

---

# Phần A. SHOW DATABASES

## 4. Hiển thị database bằng `SHOW DATABASES`

### 4.1. Cú pháp

```sql
SHOW DATABASES;
```

Lệnh hiển thị các database mà account hiện tại có quyền nhìn thấy.

Ví dụ:

```sql
SHOW DATABASES;
```

Trên server lab, kết quả có thể gồm:

```text
classicmodels
information_schema
mysql
performance_schema
sys
user_mgmt_lab
```

Danh sách thực tế phụ thuộc vào:

- Database có trên server.
- Phiên bản MySQL.
- Quyền của account đang kết nối.
- Cấu hình hệ thống.

### 4.2. Hiển thị database theo mẫu với `LIKE`

Cú pháp:

```sql
SHOW DATABASES LIKE 'pattern';
```

Ví dụ:

```sql
SHOW DATABASES LIKE 'classic%';
```

Ví dụ:

```sql
SHOW DATABASES LIKE '%lab%';
```

Trong pattern:

| Ký hiệu | Ý nghĩa |
|---|---|
| `%` | Khớp với 0 hoặc nhiều ký tự |
| `_` | Khớp với đúng một ký tự |

Ví dụ:

```sql
SHOW DATABASES LIKE 'test_';
```

có thể khớp `test1`, `testA`, nhưng không khớp `test` hoặc `test12`.

### 4.3. Hiển thị bằng `WHERE`

Một số `SHOW` statements hỗ trợ `WHERE`.

Ví dụ:

```sql
SHOW DATABASES
WHERE `Database` LIKE '%model%';
```

Tên cột kết quả thường là:

```text
Database
```

Khi dùng tên cột này trong `WHERE`, có thể đặt trong backticks:

```sql
SHOW DATABASES
WHERE `Database` = 'classicmodels';
```

### 4.4. Quyền và kết quả hiển thị

Nếu account không có `SHOW DATABASES` privilege, MySQL không nhất thiết hiển thị toàn bộ database trên server; danh sách có thể bị giới hạn ở các schema mà account có quyền truy cập nào đó.

Do đó, không suy luận rằng database không tồn tại chỉ vì user thường không nhìn thấy nó.

### 4.5. So sánh với `INFORMATION_SCHEMA.SCHEMATA`

```sql
SELECT SCHEMA_NAME
FROM INFORMATION_SCHEMA.SCHEMATA
ORDER BY SCHEMA_NAME;
```

`INFORMATION_SCHEMA.SCHEMATA` hữu ích khi cần:

- Chọn các cột metadata khác.
- Lọc phức tạp.
- Kết hợp với truy vấn metadata khác.
- Dùng trong view hoặc stored program.

### Bài tập thực hành

**Bài 4.1.**

Dùng `SHOW DATABASES` để liệt kê database nhìn thấy được trên server.

**Bài 4.2.**

Dùng `SHOW DATABASES LIKE 'classic%';` để tìm database bắt đầu bằng `classic`.

**Bài 4.3.**

Dùng `SHOW DATABASES LIKE '%lab%';` để tìm các database có chứa chuỗi `lab`.

**Bài 4.4.**

Dùng `SHOW DATABASES WHERE` để kiểm tra `classicmodels` có xuất hiện trong danh sách hay không.

**Bài 4.5.**

Viết truy vấn từ `INFORMATION_SCHEMA.SCHEMATA` để liệt kê database theo thứ tự alphabet.

---

# Phần B. SHOW TABLES

## 5. Liệt kê table bằng `SHOW TABLES`

### 5.1. Dùng database hiện tại

Trước hết chọn database:

```sql
USE classicmodels;
```

Sau đó:

```sql
SHOW TABLES;
```

Lệnh hiển thị table và có thể cả view trong schema hiện tại, tùy object và phiên bản/cấu hình.

Ví dụ các bảng thường gặp trong `classicmodels`:

```text
customers
employees
offices
orders
orderdetails
payments
productlines
products
```

### 5.2. Không cần `USE`: chỉ rõ schema

Có thể liệt kê table của một database mà không chuyển database hiện tại:

```sql
SHOW TABLES FROM classicmodels;
```

Hoặc:

```sql
SHOW TABLES IN classicmodels;
```

Hai cách trên tương đương về mục đích.

### 5.3. Lọc table bằng `LIKE`

```sql
SHOW TABLES FROM classicmodels
LIKE 'order%';
```

Ví dụ này thường tìm các table có tên bắt đầu bằng `order`, chẳng hạn:

```text
orders
orderdetails
```

Tìm các table kết thúc bằng `s`:

```sql
SHOW TABLES FROM classicmodels
LIKE '%s';
```

### 5.4. Dùng `SHOW FULL TABLES`

`SHOW FULL TABLES` thêm cột `Table_type`, giúp phân biệt:

```text
BASE TABLE
VIEW
```

Ví dụ:

```sql
SHOW FULL TABLES FROM classicmodels;
```

Lọc chỉ view:

```sql
SHOW FULL TABLES FROM classicmodels
WHERE Table_type = 'VIEW';
```

Lọc chỉ base table:

```sql
SHOW FULL TABLES FROM classicmodels
WHERE Table_type = 'BASE TABLE';
```

> Tên cột table-name ở output phụ thuộc schema. Ví dụ với `classicmodels`, cột có thể có tên `Tables_in_classicmodels`.

### 5.5. So sánh `SHOW TABLES` với `INFORMATION_SCHEMA.TABLES`

```sql
SELECT TABLE_NAME,
       TABLE_TYPE,
       ENGINE,
       TABLE_ROWS
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = 'classicmodels'
ORDER BY TABLE_NAME;
```

`INFORMATION_SCHEMA.TABLES` phù hợp hơn nếu cần:

- Lấy `ENGINE`.
- Xem `TABLE_TYPE`.
- Lọc theo metadata.
- Tổng hợp thông tin cho nhiều schema.

> `TABLE_ROWS` của một số storage engine có thể là ước lượng; không dùng nó thay cho `COUNT(*)` khi cần số dòng chính xác.

### Bài tập thực hành

**Bài 5.1.**

Chọn `classicmodels`, sau đó dùng `SHOW TABLES`.

**Bài 5.2.**

Dùng `SHOW TABLES FROM classicmodels;` mà không cần đổi database hiện tại.

**Bài 5.3.**

Dùng `SHOW TABLES FROM classicmodels LIKE 'order%';`.

**Bài 5.4.**

Dùng `SHOW FULL TABLES FROM classicmodels;` để xem loại object.

**Bài 5.5.**

Viết truy vấn từ `INFORMATION_SCHEMA.TABLES` để liệt kê tên table và table type trong `classicmodels`.

---

## 6. Các biến thể hữu ích của `SHOW TABLES`

### 6.1. `SHOW TABLES LIKE`

Ví dụ tìm các table chứa `product`:

```sql
SHOW TABLES FROM classicmodels
LIKE '%product%';
```

### 6.2. `SHOW FULL TABLES WHERE`

Ví dụ chỉ hiển thị base table:

```sql
SHOW FULL TABLES FROM classicmodels
WHERE Table_type = 'BASE TABLE';
```

### 6.3. `SHOW TABLE STATUS`

Lệnh sau không nằm trong phạm vi bắt buộc của phần Show Commands, nhưng hữu ích khi cần xem metadata table mở rộng:

```sql
SHOW TABLE STATUS FROM classicmodels;
```

Thông tin có thể bao gồm:

- Engine.
- Row format.
- Table rows.
- Data length.
- Index length.
- Create time.
- Update time.
- Collation.
- Comment.

Dùng cho mục đích khám phá nhanh; không coi mọi cột là số liệu tuyệt đối chính xác về dữ liệu hoặc kích thước, đặc biệt khi storage engine trả về giá trị ước lượng.

### 6.4. `SHOW CREATE TABLE`

Để xem DDL tạo một bảng:

```sql
SHOW CREATE TABLE classicmodels.orders;
```

Lệnh này rất hữu ích để kiểm tra:

- Cột.
- Data type.
- Primary key.
- Foreign key.
- Index.
- Engine.
- Charset/collation.
- Table options.

### Bài tập thực hành

**Bài 6.1.**

Dùng `SHOW TABLES FROM classicmodels LIKE '%product%';`.

**Bài 6.2.**

Dùng `SHOW FULL TABLES FROM classicmodels WHERE Table_type = 'BASE TABLE';`.

**Bài 6.3.**

Dùng `SHOW TABLE STATUS FROM classicmodels LIKE 'orders';`.

**Bài 6.4.**

Dùng `SHOW CREATE TABLE classicmodels.orders;`.

**Bài 6.5.**

Giải thích khi nào `SHOW CREATE TABLE` hữu ích hơn `SHOW COLUMNS`.

---

# Phần C. SHOW COLUMNS

## 7. Hiển thị cấu trúc table bằng `SHOW COLUMNS`

### 7.1. Cú pháp cơ bản

```sql
SHOW COLUMNS FROM table_name;
```

Ví dụ:

```sql
USE classicmodels;

SHOW COLUMNS FROM orders;
```

Hoặc chỉ rõ database:

```sql
SHOW COLUMNS FROM orders FROM classicmodels;
```

Cũng có thể dùng dạng định danh đầy đủ:

```sql
SHOW COLUMNS FROM classicmodels.orders;
```

### 7.2. `DESCRIBE` và `DESC`

`DESCRIBE` hoặc `DESC` cung cấp thông tin tương tự:

```sql
DESCRIBE orders;
```

```sql
DESC orders;
```

Trong thực hành, `DESC orders;` là dạng ngắn thường dùng; `SHOW COLUMNS` linh hoạt hơn khi cần `FULL`, `LIKE` hoặc `WHERE`.

### 7.3. Ý nghĩa các cột output

Ví dụ output của `SHOW COLUMNS` thường có các trường:

| Cột output | Ý nghĩa |
|---|---|
| `Field` | Tên cột |
| `Type` | Kiểu dữ liệu |
| `Null` | `YES` nếu cột có thể chứa `NULL`; `NO` nếu không |
| `Key` | Thông tin index chính: `PRI`, `UNI`, `MUL` hoặc trống |
| `Default` | Giá trị mặc định |
| `Extra` | Thông tin bổ sung, ví dụ `auto_increment` |

Ý nghĩa thường gặp của `Key`:

| Giá trị | Ý nghĩa |
|---|---|
| `PRI` | Cột là primary key hoặc thuộc composite primary key |
| `UNI` | Cột là cột đầu của unique index |
| `MUL` | Cột là cột đầu của non-unique index, cho phép lặp giá trị |
| Trống | Không có thông tin index chính ở vị trí này hoặc chỉ là cột sau trong composite index |

> Với composite key/index, `SHOW COLUMNS` không thay thế hoàn toàn `SHOW INDEX` hoặc `SHOW CREATE TABLE` để phân tích đầy đủ thứ tự và cấu trúc index.

### 7.4. `SHOW FULL COLUMNS`

Dùng `FULL` để có thêm thông tin như collation, column privileges và comment:

```sql
SHOW FULL COLUMNS FROM products;
```

Ví dụ có thể cung cấp thêm:

| Cột output thêm | Ý nghĩa |
|---|---|
| `Collation` | Collation cho các cột chuỗi không nhị phân |
| `Privileges` | Quyền mà account hiện tại có trên cột |
| `Comment` | Comment được khai báo cho cột |

### 7.5. Lọc cột bằng `LIKE`

```sql
SHOW COLUMNS FROM customers
LIKE '%Name%';
```

Ví dụ này có thể tìm:

```text
customerName
contactLastName
contactFirstName
```

### 7.6. Lọc cột bằng `WHERE`

```sql
SHOW COLUMNS FROM orders
WHERE `Key` = 'PRI';
```

Ví dụ tìm các cột không cho phép `NULL`:

```sql
SHOW COLUMNS FROM orders
WHERE `Null` = 'NO';
```

### 7.7. So sánh với `INFORMATION_SCHEMA.COLUMNS`

```sql
SELECT COLUMN_NAME,
       COLUMN_TYPE,
       IS_NULLABLE,
       COLUMN_KEY,
       COLUMN_DEFAULT,
       EXTRA,
       COLUMN_COMMENT
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'classicmodels'
  AND TABLE_NAME = 'orders'
ORDER BY ORDINAL_POSITION;
```

Cách này phù hợp khi cần:

- Lọc nhiều điều kiện.
- Lấy metadata của nhiều table.
- Kết hợp metadata với constraints/indexes.
- Xuất report.

### Bài tập thực hành

**Bài 7.1.**

Dùng `SHOW COLUMNS FROM classicmodels.orders;`.

**Bài 7.2.**

Dùng `DESC classicmodels.customers;`.

**Bài 7.3.**

Dùng `SHOW FULL COLUMNS FROM classicmodels.products;`.

**Bài 7.4.**

Dùng `SHOW COLUMNS FROM classicmodels.orders WHERE \`Key\` = 'PRI';`.

**Bài 7.5.**

Viết truy vấn `INFORMATION_SCHEMA.COLUMNS` để hiển thị cấu trúc `classicmodels.orderdetails` theo thứ tự cột.

---

## 8. Đọc cấu trúc `classicmodels` bằng SHOW COLUMNS

### 8.1. Bảng `orders`

```sql
SHOW COLUMNS FROM classicmodels.orders;
```

Khi đọc output, cần chú ý:

- `orderNumber` thường là định danh đơn hàng.
- `customerNumber` liên kết logic tới khách hàng.
- `status` thể hiện trạng thái đơn hàng.
- `orderDate`, `requiredDate`, `shippedDate` là các cột ngày.

### 8.2. Bảng `orderdetails`

```sql
SHOW COLUMNS FROM classicmodels.orderdetails;
```

Bảng này thường có khóa chính ghép từ:

```text
orderNumber + productCode
```

Để xác nhận đúng DDL và key, dùng:

```sql
SHOW CREATE TABLE classicmodels.orderdetails;
```

### 8.3. Bảng `products`

```sql
SHOW COLUMNS FROM classicmodels.products;
```

Các cột đáng chú ý:

- `productCode`.
- `productName`.
- `productLine`.
- `quantityInStock`.
- `buyPrice`.
- `MSRP`.

### 8.4. Bảng `customers`

```sql
SHOW COLUMNS FROM classicmodels.customers;
```

Khi xem `customers`, có thể xác định:

- Các cột có thể `NULL`.
- Cột contact info.
- Hạn mức tín dụng.
- Cột liên kết nhân viên bán hàng.

### Bài tập thực hành

**Bài 8.1.**

Dùng `SHOW COLUMNS` để xác định các cột của bảng `orders`.

**Bài 8.2.**

Dùng `SHOW CREATE TABLE` để kiểm tra composite key trong `orderdetails`.

**Bài 8.3.**

Dùng `SHOW FULL COLUMNS` để xác định comment hoặc collation của các cột trong `products`, nếu server/schema có khai báo.

**Bài 8.4.**

Dùng `SHOW COLUMNS FROM classicmodels.customers WHERE \`Null\` = 'YES';` để tìm các cột có thể nhận `NULL`.

**Bài 8.5.**

Dùng `SHOW COLUMNS FROM classicmodels.products LIKE '%Price%';` để tìm các cột liên quan đến giá.

---

---

## 9. Một số lỗi thường gặp khi tra cứu Metadata

### Lỗi 1. Không chọn database trước khi `SHOW TABLES`

Sai nếu không có database hiện tại:

```sql
SHOW TABLES;
```

Có thể báo lỗi:

```text
No database selected
```

Khắc phục:

```sql
USE classicmodels;

SHOW TABLES;
```

Hoặc:

```sql
SHOW TABLES FROM classicmodels;
```

---

### Lỗi 2. Nhầm `SHOW COLUMNS` với `SHOW CREATE TABLE`

`SHOW COLUMNS` tốt để xem nhanh danh sách cột.

```sql
SHOW COLUMNS FROM orders;
```

`SHOW CREATE TABLE` tốt để xem DDL đầy đủ:

```sql
SHOW CREATE TABLE orders;
```

Không dùng `SHOW COLUMNS` để suy luận đầy đủ thứ tự mọi cột trong composite index hoặc toàn bộ foreign-key definition.

---

### Bài tập khắc phục lỗi
- **Bài 9.1.** Sửa câu lệnh `SHOW TABLES;` để chạy được ngay cả khi phiên hiện tại chưa gọi `USE`.
- **Bài 9.2.** Viết lệnh phù hợp để xem trọn vẹn định nghĩa `FOREIGN KEY` và `ENGINE` của bảng `classicmodels.orderdetails`.

---

## 10. Bài tập tổng hợp

### Bài 20.1. Khám phá schema

Với database `classicmodels`:

1. Liệt kê database nhìn thấy được.
2. Kiểm tra `classicmodels` có tồn tại.
3. Liệt kê tất cả table trong `classicmodels`.
4. Chỉ liệt kê table bắt đầu bằng `order`.
5. Xem DDL đầy đủ của `orderdetails`.

---

### Bài 20.2. Phân tích cấu trúc bảng

Với `customers`, `orders`, `orderdetails`:

1. Dùng `SHOW COLUMNS` để xem cấu trúc từng table.
2. Xác định primary key hoặc các cột liên quan đến key.
3. Xác định các cột có thể chứa `NULL`.
4. Dùng `SHOW FULL COLUMNS` cho một table.
5. Dùng `SHOW CREATE TABLE` để xác minh foreign key/index.

---

## 11. Đáp án gợi ý

### Bài 4.2

```sql
SHOW DATABASES LIKE 'classic%';
```

### Bài 4.5

```sql
SELECT SCHEMA_NAME
FROM INFORMATION_SCHEMA.SCHEMATA
ORDER BY SCHEMA_NAME;
```

### Bài 5.3

```sql
SHOW TABLES FROM classicmodels
LIKE 'order%';
```

### Bài 5.5

```sql
SELECT TABLE_NAME,
       TABLE_TYPE
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = 'classicmodels'
ORDER BY TABLE_NAME;
```

### Bài 7.4

```sql
SHOW COLUMNS FROM classicmodels.orders
WHERE `Key` = 'PRI';
```

### Bài 7.5

```sql
SELECT COLUMN_NAME,
       COLUMN_TYPE,
       IS_NULLABLE,
       COLUMN_KEY,
       COLUMN_DEFAULT,
       EXTRA,
       COLUMN_COMMENT
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'classicmodels'
  AND TABLE_NAME = 'orderdetails'
ORDER BY ORDINAL_POSITION;
```

---

## 12. Tóm tắt & Từ khóa chính

- `SHOW DATABASES` liệt kê các schema mà tài khoản hiện tại có quyền nhìn thấy.
- `SHOW TABLES` liệt kê bảng/view; `SHOW FULL TABLES` phân biệt rõ `BASE TABLE` và `VIEW`.
- `SHOW COLUMNS` / `DESCRIBE` giúp đọc nhanh cấu trúc cột; `SHOW FULL COLUMNS` hiển thị thêm Collation, Privileges và Comment.
- `SHOW TABLE STATUS` và `SHOW CREATE TABLE` cung cấp thông tin Storage Engine cùng toàn bộ câu lệnh DDL tạo bảng, khóa và chỉ mục.
- `SHOW VARIABLES` và `SHOW STATUS` hỗ trợ tra cứu nhanh cấu hình và trạng thái vận hành, trong khi `INFORMATION_SCHEMA` và `performance_schema` cho phép truy vấn phân tích sâu bằng SQL chuẩn.

**Từ khóa:** `SHOW DATABASES`, `SHOW TABLES`, `SHOW FULL TABLES`, `SHOW TABLE STATUS`, `SHOW CREATE TABLE`, `SHOW COLUMNS`, `SHOW FULL COLUMNS`, `DESCRIBE`, `SHOW VARIABLES`, `SHOW STATUS`, `INFORMATION_SCHEMA`, `performance_schema`.

---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)
