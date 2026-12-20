---
title: "Phần 2 (Nâng cao): Các loại Index chuyên sâu, InnoDB Internals & Index Hints"
author: "Tên giảng viên"
duration: "240m"
difficulty: "Intermediate–Advanced"
prerequisites:
  - "Đã hoàn thành Phần 1 (Cơ bản): CREATE/DROP/SHOW INDEX, Composite Index và EXPLAIN cơ bản trên classicmodels"
  - "Khuyến nghị MySQL 8.0+ / 8.4 (hỗ trợ invisible, descending, functional index và optimizer hints)"
summary: "Phần Nâng cao hợp nhất Index Types & Index Hints trên classicmodels: InnoDB Clustered Index internals, Unique, Prefix, Invisible, Descending, Functional Index & Query Rewrite, Cardinality sâu, EXPLAIN ANALYZE, USE INDEX, FORCE INDEX, IGNORE INDEX, phạm vi FOR JOIN/ORDER BY/GROUP BY và Optimizer Hints /*+ INDEX(...) */."
---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)

# Phần 2 (Nâng cao): Các loại Index chuyên sâu, InnoDB Internals & Index Hints

> **Lộ trình 2 phần:** Tiếp nối [**Phần 1 (Cơ bản)**](index-1.md), phần này đi sâu vào kiến trúc lưu trữ InnoDB, các loại index chuyên sâu (`UNIQUE`, `Prefix`, `INVISIBLE`, `DESC`, Functional Index), phân tích `Cardinality`/`EXPLAIN ANALYZE` và kiểm soát Query Optimizer bằng Index Hints (`USE`/`FORCE`/`IGNORE INDEX` và Optimizer Hints MySQL 8.0+). Toàn bộ thực hành chạy trên `classicmodels`.

## Link tham khảo

- [MySQL Tutorial — UNIQUE / Prefix / Invisible / Descending / Clustered / Cardinality / Functional Index](https://www.mysqltutorial.org/mysql-index/mysql-unique-index/)
- [MySQL Tutorial — USE INDEX & FORCE INDEX](https://www.mysqltutorial.org/mysql-index/mysql-use-index/)
- [MySQL 8.4 Reference Manual — Clustered and Secondary Indexes (InnoDB)](https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html)
- [MySQL 8.4 Reference Manual — Invisible, Descending & Functional Key Parts](https://dev.mysql.com/doc/refman/8.4/en/invisible-indexes.html)
- [MySQL 8.4 Reference Manual — Index Hints & Optimizer Hints](https://dev.mysql.com/doc/refman/8.4/en/index-hints.html)

> **Lưu ý phiên bản & Hints:** Các tính năng `INVISIBLE`, `DESC` key part, Functional Index (`8.0.13+`) và `EXPLAIN ANALYZE` (`8.0.18+`) phụ thuộc phiên bản MySQL (`SELECT VERSION();`). Đồng thời trong MySQL 8.4+, comment-based Optimizer Hints (`/*+ INDEX(...) */`, `JOIN_INDEX`, `ORDER_INDEX`, `GROUP_INDEX`) được khuyến nghị thay thế dần các legacy hints (`USE`/`FORCE`/`IGNORE INDEX`).

## 1. Mục tiêu học tập

Sau khi hoàn thành Phần 2 (Nâng cao), người học có thể:

1. Hiểu sâu kiến trúc **Clustered Index vs Secondary Index** trong InnoDB và lý do chọn `PRIMARY KEY` ngắn gọn, ổn định.
2. Phân biệt và sử dụng đúng **Unique Index**, **Prefix Index**, **Invisible Index**, **Descending Index** và **Functional Index** (cũng như ưu tiên **Query Rewrite**).
3. Đánh giá **Cardinality / Selectivity** (`COUNT(DISTINCT ...)` vs `SHOW INDEX` / `ANALYZE TABLE`), tránh bẫy `SELECT *` và dùng `EXPLAIN ANALYZE` an toàn.
4. Kiểm soát optimizer có chừng mực bằng `USE INDEX`, `FORCE INDEX`, `IGNORE INDEX` kèm scope `FOR JOIN`, `FOR ORDER BY`, `FOR GROUP BY`.
5. Hiểu chuyển dịch sang **Optimizer Hints hiện đại** (`/*+ INDEX(...) */`) và áp dụng quy trình cải thiện gốc rễ trước khi dùng hint.

---

## 2. Clustered Index Internals trong InnoDB

### 2.1. Khái niệm & Mục đích của Clustered Index

Trong storage engine **InnoDB**, bảng được tổ chức theo mô hình **Index-Organized Table (IOT)** chứ không lưu rời rạc kiểu *Heap Table*:

- **Clustered Index (Chỉ mục gom cụm)** là cây B+Tree **chứa trực tiếp toàn bộ dữ liệu các cột của từng dòng tại nút lá (leaf page)**, được sắp xếp vật lý theo một khóa thứ tự duy nhất.
- **Mục đích / Mục tiêu chính:**
  1. **Tối ưu truy xuất theo khóa chính (`PRIMARY KEY`):** Tìm một dòng (`WHERE id = ...`) hay quét một dải khóa liên tiếp (`BETWEEN`, `ORDER BY PK`) chỉ cần duyệt **1 cây B+Tree duy nhất**, các dòng kề nhau về giá trị PK cũng nằm liền kề trên các trang đĩa (16KB/page), tận dụng tối đa RAM **Buffer Pool** và giảm disk I/O.
  2. **Ổn định tham chiếu cho Secondary Index:** Khi dữ liệu tách trang (**page split**), vị trí vật lý của dòng trên đĩa có thể thay đổi. Nhờ Secondary Index lưu **giá trị PK** thay vì con trỏ địa chỉ vật lý cố định (`RID`), InnoDB không phải cập nhật hàng loạt secondary index mỗi khi dòng di chuyển trang.

### 2.2. Vì sao mỗi bảng chỉ có 1 Clustered Index & Thứ tự chọn mặc định

Vì các bản ghi vật lý trên đĩa chỉ có thể sắp xếp theo **một thứ tự duy nhất**, mỗi bảng InnoDB chỉ có **đúng một Clustered Index** theo thứ tự ưu tiên:

1. `PRIMARY KEY` được khai báo tường minh (`customers.customerNumber`, `orders.orderNumber`, `products.productCode`).
2. `UNIQUE INDEX` đầu tiên có tất cả các cột đều `NOT NULL`.
3. Hidden clustered index 6-byte do InnoDB tự sinh âm thầm (**`GEN_CLUST_INDEX`**) — ứng dụng không đọc hay dùng khóa ẩn này để tối ưu truy vấn hay khóa ngoại được.

### 2.3. Cơ chế Double Lookup & Hệ quả chọn Primary Key

Mỗi nút lá của **Secondary Index** trong InnoDB chỉ lưu cặp: **`(Index Key Columns, Primary Key Columns)`**.
- Khi truy vấn lấy thêm cột không nằm trong Secondary Index (vd `SELECT customerName, creditLimit FROM customers WHERE country = 'USA'`), InnoDB phải đi qua **2 bước (Double / Bookmark Lookup)**:
  1. Duyệt cây Secondary Index (`country`) để lấy danh sách `customerNumber` (PK).
  2. Dùng `customerNumber` tra ngược vào **Clustered Index** để đọc trọn vẹn các cột còn lại của dòng.

**Hệ quả thiết kế quan trọng:** Vì **mọi** secondary index trên bảng đều gắn kèm giá trị Primary Key vào từng bản ghi lá, PK quá dài (như `VARCHAR(15)` trên `products.productCode` hay chuỗi UUID 36 ký tự so với `INT 4 byte` / `BIGINT 8 byte`) sẽ làm **toàn bộ secondary indexes phình to theo** — giảm số khóa vừa trên mỗi page, tăng chiều cao cây B-tree và tốn RAM Buffer Pool. Ngoài ra, PK tăng tuần tự (như `AUTO_INCREMENT`) giúp các `INSERT` mới nối vào cuối cây thay vì chèn ngẫu nhiên gây phân mảnh/page split. Do bảng chỉ có 1 Clustered Index, nó không tự động tối ưu mọi thứ tự `ORDER BY` khác (cần secondary/composite index hỗ trợ).

### Bài tập thực hành

**Bài 2.1.** Xác định Clustered Index của `customers` và nêu thứ tự chọn Clustered Index của InnoDB khi thiếu Primary Key.

**Bài 2.2.** Giải thích vì sao Primary Key dài làm phình kích thước secondary indexes và đề xuất thiết kế PK cho bảng giao dịch lớn.

---

## 3. Unique Indexes

**Khái niệm & Mục đích:** Unique index vừa là **ràng buộc toàn vẹn dữ liệu (Data Integrity)** bảo vệ tính duy nhất (distinctness) cho **business key** ở tầng storage engine, vừa giúp optimizer tối ưu hóa kế hoạch thực thi (với phép so sánh bằng `=` qua `const`/`eq_ref`, optimizer biết chắc chỉ có **tối đa 1 bản ghi khớp** nên dừng tìm kiếm ngay). Kiểm tra trùng bằng `UNIQUE INDEX` an toàn tuyệt đối trước **race condition** (hai request cùng kiểm tra `SELECT` thấy chưa có rồi đồng thời `INSERT`), điều mà code ứng dụng khó đảm bảo hoàn toàn.

Trong `classicmodels.customers`, 122 khách hàng có `customerName` hoàn toàn phân biệt:

```sql
CREATE UNIQUE INDEX uq_customers_name ON customers (customerName);
SHOW INDEX FROM customers WHERE Key_name = 'uq_customers_name'; -- Non_unique = 0
```

Chèn thêm dòng trùng `'Atelier graphique'` sẽ bị từ chối với lỗi `Duplicate entry`. Ngược lại, không đặt `UNIQUE` cho cột có dữ liệu trùng hoặc chỉ nhằm mục đích tăng tốc: ví dụ thử tạo `UNIQUE INDEX` trên `employees(email)` trong `classicmodels` sẽ lỗi vì nhân viên `1076` (Jeff Firrelli) và `1188` (Julie Firrelli) đang dùng chung `jfirrelli@classicmodelcars.com`. *(Lưu ý: `UNIQUE` thường cho phép nhiều giá trị `NULL` vì theo chuẩn SQL, `NULL` nghĩa là "chưa biết" nên không bị coi là trùng với một `NULL` khác.)*

| Đặc điểm | PRIMARY KEY | UNIQUE index |
|---|---|---|
| Số lượng trên bảng | Tối đa 1 | Có thể nhiều |
| Giá trị `NULL` | Không cho phép | Thường cho phép nhiều `NULL` nếu cột nullable |
| Vai trò | Clustered index định danh dòng | Bảo đảm duy nhất business key |

### Bài tập thực hành

**Bài 3.1.** Tạo `uq_customers_name` trên `customers(customerName)` và kiểm tra `Non_unique` bằng `SHOW INDEX`.

**Bài 3.2.** Phân biệt `PRIMARY KEY` với `UNIQUE`, nêu tác dụng khi chèn trùng `'Atelier graphique'` và vì sao `employees.email` không thể tạo UNIQUE trực tiếp trên `classicmodels`.

---

## 4. Prefix Indexes

**Khái niệm & Mục đích:** Thay vì đưa toàn bộ chuỗi dài (`VARCHAR(255)`, `TEXT`, `BLOB`) vào cây B-tree, Prefix index **chỉ lập chỉ mục `N` ký tự đầu** (bắt buộc với `TEXT`/`BLOB` như `productDescription`, `comments`; cần tính giới hạn byte với `utf8mb4`).
- **Mục tiêu (Space vs Selectivity):** Giảm mạnh dung lượng cây index giúp **nhiều khóa hơn nằm vừa trên một trang B-tree 16KB**, từ đó giữ cây nông hơn, giảm disk I/O và tiết kiệm RAM Buffer Pool. Đổi lại, `N` phải đủ lớn để tỷ lệ phân biệt (**Prefix Selectivity**) tiệm cận toàn cột, tránh nhiều giá trị trùng phần đầu làm optimizer phải đọc nhiều dòng thừa để hậu kiểm.

```sql
CREATE INDEX idx_products_name_prefix ON products (productName(12));
SHOW INDEX FROM products WHERE Key_name = 'idx_products_name_prefix'; -- Sub_part = 12
```

Đo độ phân biệt prefix trên `classicmodels.products` (110 dòng):

```sql
SELECT COUNT(*) AS totalRows,
       COUNT(DISTINCT LEFT(productName, 4)) AS distinctPrefix4,
       COUNT(DISTINCT LEFT(productName, 8)) AS distinctPrefix8,
       COUNT(DISTINCT LEFT(productName, 12)) AS distinctPrefix12
FROM products;
-- Kết quả: 64 / 102 / 105 giá trị phân biệt trên 110 sản phẩm.
```

- **Hỗ trợ tốt:** `SELECT productCode, productName FROM products WHERE productName LIKE '1969%';`.
- **Hạn chế:** Không dùng được cho leading wildcard `LIKE '%Ford%'` (cần Full-Text Search); **không hỗ trợ Covering Index hay `ORDER BY` toàn chuỗi** (vì cây không lưu phần ký tự sau vị trí `N`); và **không dùng `UNIQUE` trên prefix** vì chỉ kiểm tra N ký tự đầu, không bảo đảm toàn chuỗi duy nhất.

### Bài tập thực hành

**Bài 4.1.** Tạo `idx_products_name_prefix` trên `products(productName(12))` và kiểm tra `Sub_part` bằng `SHOW INDEX`.

**Bài 4.2.** Chạy `EXPLAIN` kiểm tra tìm kiếm `LIKE '1969%'` với prefix index và giải thích cảnh báo vì sao không nên dùng `UNIQUE prefix`.

---

## 5. Invisible & Descending Indexes (MySQL 8.0+)

### 5.1. Invisible Indexes

**Khái niệm & Mục đích (Zero-downtime Rollback Testing):** Trên bảng hàng chục triệu dòng, xóa nhầm một index rồi tạo lại (`CREATE INDEX`) có thể mất hàng giờ và tiêu tốn lượng lớn I/O. Invisible Index cho phép **ẩn index khỏi Query Optimizer** (optimizer coi như index đó không tồn tại) để kiểm thử tác động hiệu năng trước khi quyết định `DROP INDEX`. Nếu phát hiện truy vấn bị chậm, chỉ cần bật lại `VISIBLE` trong **tích tắc (chỉ cập nhật metadata)** mà không cần xây dựng lại cây B-tree.

```sql
CREATE INDEX idx_customers_country ON customers (country);
ALTER TABLE customers ALTER INDEX idx_customers_country INVISIBLE;

SELECT INDEX_NAME, IS_VISIBLE
FROM INFORMATION_SCHEMA.STATISTICS
WHERE TABLE_SCHEMA = 'classicmodels' AND TABLE_NAME = 'customers';
```

**Giới hạn:** `PRIMARY KEY` không thể `INVISIBLE`; index ẩn vẫn chiếm storage và **vẫn phải cập nhật khi DML (`INSERT`/`UPDATE`/`DELETE`)**; unique invisible index vẫn kiểm tra trùng lặp.

### 5.2. Descending Indexes

**Khái niệm & Mục đích (Mixed Sort Order):** Trước MySQL 8.0, từ khóa `DESC` trong `CREATE INDEX` bị bỏ qua (khóa luôn lưu tăng dần `ASC`). Với một cột đơn lẻ `ORDER BY col DESC`, InnoDB vốn đã đọc ngược được nhờ danh sách liên kết đôi giữa các nút lá (**Backward Index Scan**). Tuy nhiên, khi truy vấn cần **sắp xếp ngược chiều nhau giữa nhiều cột** (`ORDER BY status ASC, orderDate DESC`), một cây `(status ASC, orderDate ASC)` không thể đồng thời duyệt xuôi ở `status` và duyệt ngược ở `orderDate`, dẫn tới `Using filesort`. Descending Index lưu key part giảm dần thực sự trong B-tree để loại bỏ filesort cho **mixed sort order** (`ASC` kết hợp `DESC`).

```sql
CREATE INDEX idx_orders_status_date_desc
ON orders (status ASC, orderDate DESC);

EXPLAIN
SELECT orderNumber, orderDate, status
FROM orders
WHERE status = 'Shipped'
ORDER BY orderDate DESC;
```

Không cần tạo `DESC` index cho mọi `ORDER BY col DESC` đơn lẻ vì InnoDB hỗ trợ backward index scan; chỉ dùng khi có mixed order (`ORDER BY status ASC, orderDate DESC`) hoặc benchmark xác nhận cần thiết.

### Bài tập thực hành

**Bài 5.1.** Chuyển `idx_customers_country` sang `INVISIBLE`, kiểm tra `IS_VISIBLE` trong `INFORMATION_SCHEMA.STATISTICS`, và giải thích chi phí ghi DML của invisible index.

**Bài 5.2.** Tạo `idx_orders_status_date_desc (status ASC, orderDate DESC)`, chạy `EXPLAIN` cho `WHERE status = 'Shipped' ORDER BY orderDate DESC` và giải thích khi nào cần `DESC` key part.

---

## 6. Functional Indexes, Query Rewrite & Cardinality nâng cao

### 6.1. Sargable Query Rewrite trước Functional Index

**Khái niệm Sargable vs Non-Sargable:** Một điều kiện lọc được gọi là **SARGable** (*Search ARGument-able*) khi cột được giữ độc lập ở một vế phép so sánh để optimizer tra thẳng nhánh trên cây B-tree. Khi bọc hàm lên cột trong `WHERE` (`YEAR(orderDate) = 2004`), giá trị `orderDate` gốc không khớp trực tiếp với giá trị sau hàm → điều kiện trở thành **Non-Sargable** và B-tree thường trên `orderDate` bị vô hiệu.

**Mục đích ưu tiên Query Rewrite:** Viết lại thành điều kiện khoảng ngày half-open (sargable) giúp **tái sử dụng ngay index sẵn có** trên `orderDate` mà không tốn thêm dung lượng lưu trữ hay chi phí cập nhật thêm một index mới:

```sql
CREATE INDEX idx_orders_date ON orders (orderDate);

-- Thay thế WHERE YEAR(orderDate) = 2004:
SELECT COUNT(*) FROM orders
WHERE orderDate >= '2004-01-01' AND orderDate < '2005-01-01';
```

**Mục đích của Functional Index (`((expr))`, MySQL 8.0.13+):** Chỉ dùng khi không thể sửa câu truy vấn gốc (legacy app/ORM) hoặc biểu thức không thể chuyển sang range (vd `LOWER(email)` hay trích xuất JSON):

```sql
CREATE INDEX idx_orders_year ON orders ((YEAR(orderDate)));
EXPLAIN SELECT COUNT(*) FROM orders WHERE YEAR(orderDate) = 2004;
```

*(Giới hạn: hiện thực qua hidden virtual generated column, không dùng làm `PRIMARY KEY`/FK, không hỗ trợ subquery hoặc prefix trực tiếp.)*

### 6.2. Cardinality sâu, Selectivity & Covering Index

- **Cardinality & Data Skew:** `SHOW INDEX` hiển thị `Cardinality` ước lượng bằng lấy mẫu trang — có thể sai khác so với `SELECT COUNT(DISTINCT customerNumber) FROM orders;` (98/326) tùy thời điểm. Ngoài ra, high cardinality tự thân cũng không đủ nếu predicate không khớp leftmost-prefix hoặc dữ liệu bị lệch phân phối (**Data Skew**: một giá trị chiếm đa số dòng, giá trị khác rất hiếm).
- **Mục tiêu của Covering Index (`Extra: Using index`):** Tránh `SELECT *` khi không cần thiết. Nếu toàn bộ các cột truy vấn cần (`SELECT`, `WHERE`, `ORDER BY`) đều đã nằm sẵn trong Secondary Index (bao gồm cả giá trị PK đi kèm), InnoDB lấy kết quả **ngay tại nút lá của Secondary Index**, loại bỏ hoàn toàn bước **Double Lookup** quay về Clustered Index.

### Bài tập thực hành

**Bài 6.1.** Tạo `idx_orders_date`, chạy `EXPLAIN` cho `WHERE YEAR(orderDate) = 2004`, viết lại `EXPLAIN` với range `>= '2004-01-01' AND < '2005-01-01'`, rồi tạo `idx_orders_year` bằng `((YEAR(orderDate)))`.

**Bài 6.2.** So sánh Cardinality ước lượng (`SHOW INDEX`) với `SELECT *` vs Covering Index, và giải thích vì sao ưu tiên range rewrite trước Functional Index.

---

## 7. Đọc `EXPLAIN ANALYZE` & Nguyên tắc trước khi dùng Hint

**Bản chất & Mục đích của `EXPLAIN ANALYZE` (MySQL 8.0.18+):** `EXPLAIN` thông thường chỉ hiển thị kế hoạch *dự kiến* và số dòng *ước lượng* của optimizer. `EXPLAIN ANALYZE` thực sự **chạy câu truy vấn**, đo thời gian thực (`actual time`), số dòng trả về thực (`rows`) và số vòng lặp (`loops`) tại từng nút của cây thực thi. Mục đích chính là phát hiện chỗ **ước lượng sai của optimizer** (khi `estimated rows` chênh lệch lớn so với `actual rows`) hoặc xác định chính xác nút nào tốn nhiều thời gian nhất.

Trước khi thêm bất kỳ Index Hint nào, luôn theo trình tự: **Xem `EXPLAIN` → Kiểm tra `ANALYZE TABLE` & thiết kế index → Rewrite query → Benchmark với nhiều input khác nhau** (nhằm tránh bẫy **Data Skew**, ví dụ `customerNumber = 103` chỉ có 3 đơn vs `141` có 26 đơn).

```sql
EXPLAIN ANALYZE
SELECT orderNumber, orderDate, status
FROM orders
WHERE customerNumber = 103 AND orderDate >= '2004-01-01'
ORDER BY orderDate;
```

> **Cẩn trọng:** Khác với `EXPLAIN` chỉ ước lượng, **`EXPLAIN ANALYZE` thực sự chạy câu truy vấn** để đo timing/actual rows — không dùng tùy tiện với query nặng hoặc DML trên production.

### Bài tập thực hành

**Bài 7.1.** Chạy `EXPLAIN ANALYZE` cho truy vấn `orders` (`customerNumber = 103 AND orderDate >= '2004-01-01'`) và giải thích vì sao cần cẩn trọng hơn `EXPLAIN` thường.

**Bài 7.2.** Nêu quy trình chuẩn trước khi nghĩ đến `FORCE INDEX` và vì sao cần benchmark với nhiều input values (data skew).

---

## 8. `USE INDEX`, `FORCE INDEX`, `IGNORE INDEX` & Scope

**Bản chất Cost-Based Optimizer & Mục đích Index Hints:** MySQL sử dụng bộ tối ưu dựa trên chi phí (**Cost-Based Optimizer — CBO**) để tự chọn index tốt nhất từ thống kê mẫu. Index Hint là **"van an toàn" (escape hatch)** khi optimizer chọn nhầm plan kém hiệu quả do data skew, join nhiều bảng hoặc thống kê chưa phản ánh đúng phân phối. Mỗi loại hint có mục tiêu can thiệp khác nhau:

### 8.1. `USE INDEX` — Giới hạn tập ứng viên

Thu hẹp danh sách index để optimizer cân nhắc (optimizer vẫn có thể chọn Full Table Scan nếu tính thấy rẻ hơn). Luôn truyền **tên index** (`PRIMARY`, `idx_orders_customer`, `idx_orders_customer_date`), **không truyền tên cột**:

```sql
EXPLAIN SELECT orderNumber, orderDate, status
FROM orders USE INDEX (idx_orders_customer_date)
WHERE customerNumber = 103 AND orderDate >= '2004-01-01';

-- Không dùng index nào để tra row (chỉ dùng cho thử nghiệm):
EXPLAIN SELECT * FROM orders USE INDEX () WHERE customerNumber = 103;
```

### 8.2. `FORCE INDEX` — Ép cost table scan rất cao

```sql
EXPLAIN SELECT orderNumber, orderDate, status
FROM orders FORCE INDEX (idx_orders_customer_date)
WHERE customerNumber = 103 AND orderDate >= '2004-01-01';
```

- Khác với `USE INDEX` (vẫn cho phép table scan nếu rẻ hơn), `FORCE INDEX` coi table scan rất đắt và chỉ scan khi index không áp dụng được.
- **Rủi ro:** Đóng băng kế hoạch có thể trở nên tệ khi dữ liệu thay đổi, đồng thời `FORCE INDEX` không sửa được index thiết kế sai (vd dùng `(status, orderDate)` cho query lọc `customerNumber`).

### 8.3. Scope: `FOR JOIN`, `FOR ORDER BY`, `FOR GROUP BY` & `IGNORE INDEX`

```sql
-- FOR JOIN áp dụng cho pha tìm dòng/lookup (không bắt buộc câu SQL phải có từ khóa JOIN):
EXPLAIN SELECT orderNumber, orderDate FROM orders USE INDEX FOR JOIN (idx_orders_customer_date) WHERE customerNumber = 103 AND orderDate >= '2004-01-01';

-- Giới hạn riêng cho sắp xếp / gom nhóm:
EXPLAIN SELECT orderNumber, status, orderDate FROM orders USE INDEX FOR ORDER BY (idx_orders_status_date) ORDER BY status, orderDate;
EXPLAIN SELECT status, COUNT(*) AS totalOrders FROM orders USE INDEX FOR GROUP BY (idx_orders_status) GROUP BY status;

-- Loại bỏ một index khỏi cân nhắc để kiểm thử giả thuyết:
EXPLAIN SELECT orderNumber, orderDate FROM orders IGNORE INDEX (idx_orders_customer_date) WHERE customerNumber = 103 AND orderDate >= '2004-01-01';
```

> **Quy tắc cú pháp:** Không được trộn `USE INDEX` và `FORCE INDEX` trên cùng một bảng và cùng một scope (ví dụ đều `FOR JOIN`).

### Bài tập thực hành

**Bài 8.1.** Viết `EXPLAIN` với `USE INDEX (idx_orders_customer_date)`, sửa lỗi `USE INDEX(customerNumber)` thành `idx_orders_customer`, và thử `USE INDEX ()`.

**Bài 8.2.** Viết `EXPLAIN` với `FORCE INDEX (idx_orders_customer_date)` và so sánh 3 plan: không hint, `USE INDEX`, `FORCE INDEX`.

**Bài 8.3.** Thực hành `USE INDEX FOR JOIN`, `FOR ORDER BY`, `FOR GROUP BY`, `IGNORE INDEX (idx_orders_customer_date)` và sửa lỗi trộn `USE` + `FORCE` cùng scope `FOR JOIN`.

---

## 9. Optimizer Hints hiện đại (MySQL 8.0/8.4+) & Checklist tối ưu

**Mục đích chuyển sang Comment-based Optimizer Hints:** Từ MySQL 8.x/8.4+, nhóm hint đặt trong comment `/*+ ... */` được khuyến nghị thay thế dần legacy index hints (`USE`/`FORCE`/`IGNORE`) vì phạm vi kiểm soát rõ ràng tới từng query block/subquery (dễ đọc, kết hợp được nhiều hint và giảm technical debt khi nâng cấp phiên bản MySQL):

```sql
EXPLAIN
SELECT /*+ INDEX(o idx_orders_customer_date) */
       o.orderNumber, o.orderDate
FROM orders AS o
WHERE o.customerNumber = 103 AND o.orderDate >= '2004-01-01';
```

Các optimizer hint liên quan gồm: `INDEX`, `JOIN_INDEX`, `ORDER_INDEX`, `GROUP_INDEX` và nhóm loại trừ `NO_INDEX`, `NO_JOIN_INDEX`, `NO_ORDER_INDEX`, `NO_GROUP_INDEX`.

| Nhu cầu nâng cao | Phương án ưu tiên |
|---|---|
| Business key bắt buộc distinct | `UNIQUE INDEX` (sau khi chắc chắn dữ liệu sạch) |
| Chuỗi dài chỉ lọc tiền tố / `TEXT` | `Prefix Index` (`col(N)`) |
| Kiểm thử bỏ index trước khi `DROP` | `ALTER INDEX ... INVISIBLE` |
| `ORDER BY` ngược chiều (`ASC, DESC`) | Descending composite index |
| Điều kiện bọc hàm (`YEAR(orderDate)`) | Query rewrite range trước; sau đó mới xét Functional Index `((expr))` |
| Ép/giới hạn index tạm thời khi optimizer chọn sai | Benchmark với nhiều input, ưu tiên `/*+ INDEX(...) */` theo đúng docs version |

### Bài tập thực hành

**Bài 9.1.** Viết `EXPLAIN` dùng comment optimizer hint `/*+ INDEX(o idx_orders_customer_date) */` trên `orders AS o`.

**Bài 9.2.** Giải thích vì sao cần đọc docs đúng MySQL version, rủi ro technical debt của legacy hint và điều kiện để giữ hint trong code.

---

## 10. Tóm tắt & Từ khóa chính

- **InnoDB & Kiến trúc:** 1 Clustered Index (`PRIMARY KEY`); secondary index mang theo PK; giữ PK ngắn gọn cho bảng giao dịch lớn.
- **Loại Index chuyên sâu:** `UNIQUE` (integrity), `Prefix` (tiết kiệm kích thước), `INVISIBLE` (rollback an toàn khi test drop), `DESC` (mixed sort), `Functional ((expr))` (khi không rewrite được).
- **Hints & Kỷ luật tối ưu:** `USE`/`FORCE`/`IGNORE INDEX` và `/*+ INDEX(...) */` là công cụ sau cùng sau khi đã rà soát query rewrite, composite index, `ANALYZE TABLE`, `EXPLAIN ANALYZE` và benchmark đa dữ liệu.
- **Từ khóa:** Clustered Index, `GEN_CLUST_INDEX`, `UNIQUE`, Prefix Index, `INVISIBLE`, Descending Index, Functional Index, Query Rewrite, Covering Index, `EXPLAIN ANALYZE`, `USE INDEX`, `FORCE INDEX`, `IGNORE INDEX`, `FOR JOIN / ORDER BY / GROUP BY`, `/*+ INDEX(...) */`.

---

[← Quay lại Trang chủ / Back to Homepage](../../../../index.md)
