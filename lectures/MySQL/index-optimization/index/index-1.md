---
title: "Phần 1 (Cơ bản): Tạo, Quản lý, Metadata, Composite Index & EXPLAIN"
author: "Tên giảng viên"
duration: "150m"
difficulty: "Basic–Intermediate"
prerequisites:
  - "Đã biết SELECT, WHERE, ORDER BY, JOIN và CREATE TABLE"
  - "Đã cài đặt cơ sở dữ liệu mẫu classicmodels"
summary: "Phần Cơ bản về Index trong MySQL trên cơ sở dữ liệu classicmodels: khái niệm, trade-off đọc/ghi, index mặc định, CREATE/ALTER/DROP INDEX, SHOW INDEX, SHOW CREATE TABLE, INFORMATION_SCHEMA.STATISTICS, ANALYZE TABLE, Composite Index (Leftmost-Prefix) và đọc EXPLAIN cơ bản."
---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)

# Phần 1 (Cơ bản): Tạo, Quản lý, Metadata, Composite Index & `EXPLAIN`

> **Lộ trình 2 phần:** Tài liệu này trình bày **Phần Cơ bản** (tạo/xóa/kiểm tra index, composite index và đọc `EXPLAIN`). Các kỹ thuật chuyên sâu (`UNIQUE`, `Prefix`, `INVISIBLE`, `DESC`, InnoDB Clustered Index internals, Functional Index và `USE`/`FORCE`/`IGNORE INDEX` Hints) nằm ở [**Phần 2 (Nâng cao)**](index-2.md).

## Link tham khảo

- [MySQL Tutorial — MySQL Index](https://www.mysqltutorial.org/mysql-index/)
- [MySQL Tutorial — CREATE / DROP / SHOW INDEX](https://www.mysqltutorial.org/mysql-index/mysql-create-index/)
- [MySQL 8.4 Reference Manual — Optimization and Indexes](https://dev.mysql.com/doc/refman/8.4/en/optimization-indexes.html)
- [MySQL 8.4 Reference Manual — EXPLAIN Statement](https://dev.mysql.com/doc/refman/8.4/en/explain.html)

## 1. Mục tiêu học tập

Sau khi hoàn thành Phần 1 (Cơ bản), người học có thể:

1. Giải thích index là gì, phép toán B-tree hỗ trợ và trade-off giữa tốc độ đọc với chi phí ghi/lưu trữ.
2. Kiểm tra các `PRIMARY KEY` và foreign key index mặc định trên `classicmodels`.
3. Tạo và xóa secondary index bằng `CREATE INDEX`, `ALTER TABLE` và `DROP INDEX` đúng quy ước đặt tên.
4. Đọc metadata và thống kê index qua `SHOW INDEX`, `SHOW CREATE TABLE`, `INFORMATION_SCHEMA.STATISTICS` và `ANALYZE TABLE`.
5. Thiết kế composite index cơ bản theo **Leftmost-Prefix Principle** và đọc các cột chính của `EXPLAIN`.

---

## 2. Index là gì, Mục tiêu & Trade-off đọc / ghi

### 2.1. Khái niệm, mục đích và cơ chế B-tree

**Index (Chỉ mục)** là cấu trúc dữ liệu bổ trợ (trong InnoDB mặc định là **B+Tree / B-Tree**) lưu giá trị cột đã sắp xếp kèm tham chiếu tới bản ghi trong bảng. Hãy hình dung index giống như **mục lục ở cuối một cuốn sách**:

- **Không có index:** MySQL phải thực hiện **Full Table Scan** — đọc tuần tự từng trang dữ liệu từ đầu đến cuối bảng (chi phí $O(N)$) để kiểm tra điều kiện lọc.
- **Có index phù hợp:** MySQL duyệt theo cây B-Tree ($O(\log N)$) để đi thẳng tới các trang dữ liệu chứa bản ghi thỏa mãn.

**Mục đích / Mục tiêu chính của Index:**
1. **Tăng tốc truy xuất dữ liệu:** Giảm số lượng trang đĩa (I/O) và số dòng CPU phải kiểm tra khi lọc (`WHERE`), nối bảng (`JOIN`), sắp xếp (`ORDER BY`), gom nhóm (`GROUP BY`) hoặc tìm cực trị (`MIN`/`MAX`).
2. **Đảm bảo tính toàn vẹn dữ liệu:** Thực thi tính duy nhất (`PRIMARY KEY`, `UNIQUE`) và tăng tốc kiểm tra ràng buộc khóa ngoại (`FOREIGN KEY`).

**Vì sao B-tree hỗ trợ đúng một số phép toán?** Vì các khóa trong cây B-tree được **lưu có thứ tự tăng/giảm liên tiếp ở nút lá**, nên B-tree hỗ trợ hiệu quả:
- So sánh chính xác: `=`, `IN (...)`
- Lọc theo khoảng liên tiếp: `>`, `>=`, `<`, `<=`, `BETWEEN`
- Khớp tiền tố chuỗi: `LIKE 'prefix%'` (biết phần đầu nên định vị được điểm bắt đầu trên cây; ngược lại `LIKE '%mit'` có wildcard `%` ở đầu làm mất thứ tự tiền tố nên không tra nhánh cây được).

### 2.2. Clustered Index vs Secondary Index & Chi phí đánh đổi

Trong storage engine **InnoDB** của MySQL, có hai khái niệm index cốt lõi với vai trò khác nhau:

- **Clustered Index (Chỉ mục gom cụm — mặc định gắn với `PRIMARY KEY`):** Không phải chỉ mục tách rời mà là **chính cách dữ liệu bảng được lưu trữ vật lý**. Toàn bộ dữ liệu các cột của mỗi dòng được đặt ngay tại **nút lá (leaf node)** của cây B-tree sắp xếp theo `PRIMARY KEY`.
  - *Mục tiêu:* Khi tìm hoặc quét dải theo `PRIMARY KEY`, MySQL chỉ cần duyệt đúng 1 cây B-tree là lấy được trọn vẹn cả dòng dữ liệu.
- **Secondary Index (Chỉ mục phụ / Non-clustered Index):** Là cây B-tree tách biệt lưu giá trị cột cần tra cứu kèm theo **giá trị `PRIMARY KEY`** (không lưu toàn bộ dòng).
  - *Mục tiêu:* Tạo thêm lối truy cập nhanh theo cột ngoài khóa chính (ví dụ `country` hay `(country, creditLimit)`). Nếu truy vấn cần thêm các cột không nằm trong secondary index, InnoDB thực hiện thêm bước **tra ngược (bookmark lookup)** dùng giá trị PK quay về Clustered Index để đọc phần dữ liệu còn lại *(kiến trúc chi tiết xem ở Phần 2)*.

Index không tự động làm mọi query nhanh hơn và đi kèm chi phí đánh đổi (**Read vs Write Trade-off**):

| Thành phần | Tác động |
|---|---|
| **Storage & Buffer Pool** | Mỗi index chiếm thêm dung lượng đĩa và bộ nhớ đệm RAM (Buffer Pool) |
| **INSERT / UPDATE / DELETE** | Mọi thao tác ghi làm thay đổi cột khóa đều phải cập nhật lại các cây index liên quan |
| **Optimizer complexity** | Quá nhiều index làm bộ tối ưu tốn thời gian ước lượng chọn plan hơn |
| **DDL impact** | Tạo/xóa index trên bảng lớn tốn thời gian, I/O và có thể ảnh hưởng tải hệ thống |

Vì vậy, **mục tiêu thiết kế index** là tối ưu theo **workload thực tế**, cân bằng giữa tốc độ đọc và chi phí ghi/lưu trữ, không tạo index tràn lan cho mọi cột.

### Bài tập thực hành

**Bài 2.1.** Giải thích index là gì và nêu các phép toán B-tree hỗ trợ (vì sao `LIKE '%mit'` không tận dụng tra tiền tố).

**Bài 2.2.** Nêu hai lợi ích và hai chi phí khi thêm secondary index; giải thích vì sao không nên tạo index cho mọi cột.

---

## 3. Cơ sở dữ liệu `classicmodels` & Index mặc định

### 3.1. Các bảng trọng tâm

Toàn bộ bài tập thực hành trực tiếp trên 8 bảng chuẩn của **`classicmodels`** (tổng 3.864 bản ghi):

| Bảng | Số dòng | Khóa chính (PK) | Khóa ngoại có index mặc định |
|---|---|---|---|
| `customers` | 122 | `customerNumber` | `salesRepEmployeeNumber` |
| `orders` | 326 | `orderNumber` | `customerNumber` |
| `products` | 110 | `productCode` | `productLine` |
| `orderdetails` | 2.996 | `(orderNumber, productCode)` | `productCode` |
| `payments` | 273 | `(customerNumber, checkNumber)` | — |

### 3.2. Kiểm tra index mặc định & Quy ước đặt tên

```sql
SHOW INDEX FROM customers;
SHOW INDEX FROM orders;
SHOW INDEX FROM products;
```

- **Mục đích của index mặc định:** `PRIMARY KEY` vừa bảo đảm định danh duy nhất vừa đóng vai trò **Clustered Index** của bảng; các `FOREIGN KEY` cũng được InnoDB tự động tạo index để tăng tốc kiểm tra toàn vẹn tham chiếu (khi xóa/sửa bản ghi bảng cha) và tăng tốc thao tác `JOIN` giữa bảng con–cha.
- **Quy ước đặt tên (Naming Convention):** Đặt `idx_<table_or_feature>_<cols>` cho index thường (vd `idx_customers_country`, `idx_orders_customer_date`) và `uq_<table>_<col>` cho unique index. Mục tiêu là giúp nhìn tên index trong `EXPLAIN` hoặc `SHOW INDEX` biết ngay phạm vi tác dụng, tránh tạo nhiều index trùng lặp với tên mơ hồ (`idx1`, `temp`).
- **Lưu ý quy mô dữ liệu:** `classicmodels` nhỏ (chỉ vài chục tới vài nghìn dòng, nằm gọn trong 1–vài trang đĩa) nên optimizer có thể chọn Full Table Scan dù index tồn tại vì đọc cả bảng trong 1 lần ít tốn kém hơn duyệt index. Mục tiêu của lab là nắm DDL, metadata và đọc `EXPLAIN` (để đo ms trên toàn bộ dữ liệu thực, dùng thêm trang Benchmark).
- **An toàn dữ liệu gốc:** Chỉ xóa các index tự tạo; giữ nguyên PK và FK index gốc của `classicmodels`.

### Bài tập thực hành

**Bài 3.1.** Dùng `SHOW INDEX` kiểm tra các index mặc định trên `customers`, `orders`, `products`.

**Bài 3.2.** Giải thích vì sao bảng nhỏ như `classicmodels` có thể vẫn chọn full scan dù đã có index, và nêu lợi ích của quy ước đặt tên `idx_`/`uq_`.

---

## 4. Tạo và Xóa Secondary Index

### 4.1. `CREATE INDEX` và `ALTER TABLE ... ADD INDEX`

Cả hai cú pháp đều tạo **Secondary Index** bổ sung lối truy cập dữ liệu: `CREATE INDEX` ngắn gọn khi chỉ thêm một index; `ALTER TABLE` hữu ích khi cần gộp nhiều thay đổi cấu trúc bảng hoặc thêm nhiều index trong cùng một lần thao tác.

```sql
CREATE INDEX idx_customers_country ON customers (country);
CREATE INDEX idx_orders_status ON orders (status);

-- Tương đương bằng ALTER TABLE:
ALTER TABLE products ADD INDEX idx_products_line (productLine);
```

### 4.2. `DROP INDEX` và `ALTER TABLE ... DROP INDEX`

```sql
DROP INDEX idx_customers_country ON customers;
-- MySQL 8.0+: DROP INDEX IF EXISTS idx_customers_country ON customers;

ALTER TABLE products DROP INDEX idx_products_line;
```

- **Không dùng `DROP INDEX` cho `PRIMARY KEY`:** Để xóa khóa chính phải dùng `ALTER TABLE table_name DROP PRIMARY KEY;` (chỉ làm khi thực sự cần và đã xử lý FK liên quan).
- **DDL và Transaction:** `CREATE INDEX` và `DROP INDEX` là DDL (có thể gây implicit commit), không thể giả định `ROLLBACK` lại như `INSERT`. Trước khi xóa trên hệ thống thật cần kiểm tra query plan phụ thuộc, FK constraints và chuẩn bị script khôi phục.

### Bài tập thực hành

**Bài 4.1.** Tạo `idx_customers_country` trên `customers(country)` và `idx_orders_status` trên `orders(status)`.

**Bài 4.2.** Dùng `ALTER TABLE` tạo `idx_products_line` trên `products(productLine)`.

**Bài 4.3.** Xóa `idx_customers_country` bằng `DROP INDEX` và xóa `idx_products_line` bằng `ALTER TABLE ... DROP INDEX`.

**Bài 4.4.** Nêu lệnh xóa `PRIMARY KEY`, đặc tính transaction (implicit commit) của DDL và các kiểm tra trước khi drop index.

---

## 5. Kiểm tra Metadata & `ANALYZE TABLE`

### 5.1. `SHOW INDEX` & `SHOW CREATE TABLE`

```sql
SHOW INDEX FROM orders;
SHOW INDEX FROM orders WHERE Key_name = 'idx_orders_customer_date';
SHOW CREATE TABLE orders;
```

*(Alias tương đương: `SHOW INDEXES`, `SHOW KEYS`.)*

| Cột output | Ý nghĩa |
|---|---|
| `Non_unique` | `0` nếu là `PRIMARY`/`UNIQUE`; `1` nếu cho phép trùng giá trị |
| `Key_name` | Tên index |
| `Seq_in_index` | Vị trí cột trong index (`1, 2, ...` với composite index) |
| `Column_name` | Tên cột key part |
| `Collation` | Chiều lưu khóa (`A` = tăng dần, `D` = giảm dần) |
| `Cardinality` | Ước lượng số giá trị phân biệt trong index |
| `Sub_part` / `Visible` | Độ dài prefix (nếu có) và trạng thái hiển thị với optimizer (`YES`/`NO`) |

### 5.2. `INFORMATION_SCHEMA.STATISTICS` & `ANALYZE TABLE`

```sql
SELECT INDEX_NAME, NON_UNIQUE, SEQ_IN_INDEX, COLUMN_NAME,
       COLLATION, CARDINALITY, SUB_PART, INDEX_TYPE, IS_VISIBLE
FROM INFORMATION_SCHEMA.STATISTICS
WHERE TABLE_SCHEMA = 'classicmodels'
  AND TABLE_NAME = 'products'
ORDER BY INDEX_NAME, SEQ_IN_INDEX;
```

Khi dữ liệu thay đổi nhiều khiến thống kê ước lượng cũ, dùng:

```sql
ANALYZE TABLE orders;
```

- **Khái niệm Cardinality & Selectivity:** `Cardinality` là số lượng giá trị phân biệt ước lượng trong index; **Selectivity** = `Cardinality / Tổng số dòng`. Selectivity càng gần `1` (ít giá trị trùng lặp), index càng thu hẹp kết quả hiệu quả.
- **Mục đích của Metadata & `ANALYZE TABLE`:** Query Optimizer là bộ tối ưu dựa trên chi phí (Cost-Based Optimizer) — nó dựa vào `Cardinality` để ước lượng số dòng phải đọc (`rows`) trước khi chọn index hay Full Table Scan. `ANALYZE TABLE` tính lại thống kê mẫu (trả về bảng `Table | Op | Msg_type | Msg_text` với `status = OK`) giúp optimizer không ra quyết định sai do thống kê lỗi thời; còn `SHOW INDEX` / `INFORMATION_SCHEMA.STATISTICS` giúp rà soát cấu trúc và index trùng lặp trước khi thay đổi schema.

### Bài tập thực hành

**Bài 5.1.** Dùng `SHOW INDEX FROM orders WHERE Key_name = 'idx_orders_customer_date';` và `SHOW CREATE TABLE orders;`.

**Bài 5.2.** Viết `SELECT` lấy 9 cột metadata của bảng `products` từ `INFORMATION_SCHEMA.STATISTICS`.

**Bài 5.3.** Chạy `ANALYZE TABLE orders;` và giải thích ý nghĩa các cột `Non_unique = 0`, `Seq_in_index = 2`, `Cardinality`.

---

## 6. Composite Index & Leftmost-Prefix Principle

**Khái niệm & Mục đích:** Composite Index `(a, b, c)` gộp nhiều cột vào **một cây B-tree duy nhất**, sắp xếp phân cấp từ trái sang phải (sắp theo `a` trước; với các dòng cùng giá trị `a` thì sắp tiếp theo `b`; cùng `a, b` thì sắp tiếp theo `c`). Mục tiêu là vừa giảm số lượng cây index phải bảo trì (một composite index `(a, b)` có thể phục vụ cả truy vấn chỉ lọc `a` lẫn lọc `(a, b)`), vừa tối ưu truy vấn có nhiều điều kiện lọc hoặc kết hợp lọc + sắp xếp (`WHERE a = ... ORDER BY b`).

```sql
CREATE INDEX idx_orders_customer_date ON orders (customerNumber, orderDate);
CREATE INDEX idx_customers_country_credit ON customers (country, creditLimit);
```

**Bản chất nguyên tắc Leftmost-Prefix:** Giống như danh bạ sắp theo `(Họ, Tên)` — tìm theo `Họ` hoặc `(Họ, Tên)` thì các dòng nằm liền kề nhau thành một khối; nếu bỏ qua `Họ` và chỉ tìm theo `Tên`, các giá trị `Tên` nằm rải rác khắp cây nên không tra nhánh trực tiếp được.

Với `idx_customers_country_credit (country, creditLimit)`:
- **Dùng được index:** `WHERE country = 'USA'` và `WHERE country = 'USA' AND creditLimit >= 50000`.
- **Không dùng trực tiếp:** `WHERE creditLimit >= 50000` (bỏ qua cột ngoài cùng bên trái `country`).

**Vì sao đặt cột lọc bằng (`=`) trước cột lọc khoảng/sắp xếp:** Lọc `country = 'USA'` giúp thu hẹp vào đúng một nhóm con duy nhất nơi giá trị `creditLimit` đã được sắp liên tiếp tăng dần. Ngược lại, nếu cột đứng trước là điều kiện khoảng (`country > 'F'`), các giá trị `creditLimit` thuộc nhiều nước khác nhau sẽ không còn nằm theo một dải thứ tự chung để tận dụng B-tree hiệu quả cho cột sau.

### Bài tập thực hành

**Bài 6.1.** Tạo `idx_orders_customer_date` trên `orders(customerNumber, orderDate)` và `idx_customers_country_credit` trên `customers(country, creditLimit)`.

**Bài 6.2.** Chạy `EXPLAIN` trên `customers` chỉ lọc `creditLimit >= 50000` (bỏ qua cột đầu `country`) để quan sát `key = NULL`, sau đó giải thích nguyên tắc Leftmost-Prefix của `INDEX(a, b)`.

---

## 7. Đọc `EXPLAIN` cơ bản & Thiết kế Index theo Workload

**Mục đích của `EXPLAIN`:** Cho phép xem **kế hoạch thực thi (Execution Plan)** mà Query Optimizer dự kiến áp dụng *mà không cần chạy thật câu truy vấn*, từ đó kiểm chứng xem index mới tạo có thực sự được cân nhắc hay đang bị Full Table Scan / sắp xếp ngoài bộ nhớ (`Using filesort`).

```sql
EXPLAIN
SELECT orderNumber, orderDate, status
FROM orders
WHERE customerNumber = 103
ORDER BY orderDate;
```

| Cột EXPLAIN | Cách đọc cơ bản |
|---|---|
| `possible_keys` | Danh sách index ứng viên optimizer nhìn thấy |
| `key` | Index optimizer thực sự chọn (`NULL` nếu Full Table Scan `type = ALL`) |
| `key_len` | Độ dài byte phần khóa được dùng (cho biết dùng được bao nhiêu cột trong composite index) |
| `rows` & `filtered` | Số dòng ước lượng cần đọc và tỷ lệ % còn lại sau khi lọc điều kiện |
| `Extra` | `Using where`, `Using index` (**Covering Index** — lấy đủ cột ngay trên lá index, không cần tra ngược bảng), `Using filesort`... |

- **Không coi `key = NULL` luôn là lỗi:** Đọc từng dòng qua secondary index rồi tra ngược về Clustered Index tốn **Random I/O**. Khi điều kiện lọc có độ chọn lọc thấp — ví dụ `WHERE status = 'Shipped'` khớp 303/326 (~93%) dòng bảng `orders` — thì đọc tuần tự cả bảng (**Sequential I/O**, Full Table Scan) rẻ hơn nhiều nên optimizer chủ động bỏ qua index.
- **Thiết kế từ workload (mục tiêu tránh dư thừa):** Tìm cột ứng viên từ `WHERE`, `JOIN`, `ORDER BY`, `GROUP BY`. Nếu đã có `(customerNumber, orderDate)`, index đơn `(customerNumber)` thường dư cho truy vấn lọc nhưng vẫn cần giữ nếu đang phục vụ ràng buộc khóa ngoại (`FK`) hoặc workload riêng.

### Bài tập thực hành

**Bài 7.1.** Chạy `EXPLAIN` cho `orders` lọc `customerNumber = 103 ORDER BY orderDate` và cho `WHERE status = 'Shipped'`.

**Bài 7.2.** Tạo `idx_orders_customer_date_desc` cho `customerNumber, orderDate DESC` và `idx_products_line_msrp_desc` cho `productLine, MSRP DESC`.

**Bài 7.3.** Chạy `EXPLAIN SELECT productCode, productName, MSRP FROM products WHERE productLine = 'Motorcycles' ORDER BY MSRP DESC;` và giải thích câu hỏi về `possible_keys`/`key`, `key = NULL` và index dư thừa.

---

## 8. Tóm tắt & Bước tiếp theo

- Index giúp tăng tốc truy vấn chọn lọc nhưng tốn storage và làm chậm thao tác ghi.
- Luôn kiểm tra metadata (`SHOW INDEX`, `INFORMATION_SCHEMA.STATISTICS`, `ANALYZE TABLE`) và kế hoạch `EXPLAIN`, đặt thứ tự composite index theo **Leftmost-Prefix**.
- Tiếp tục sang [**Phần 2 (Nâng cao): Các loại Index chuyên sâu, InnoDB Internals & Index Hints**](index-2.md) để học `UNIQUE`, `Prefix`, `INVISIBLE`, `DESC`, Functional Index, `EXPLAIN ANALYZE` và `USE`/`FORCE`/`IGNORE INDEX`.

---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)
