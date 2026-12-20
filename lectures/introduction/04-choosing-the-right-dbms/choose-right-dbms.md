---
layout: page
title: "Cách lựa chọn hệ quản trị cơ sở dữ liệu phù hợp"
author: "Tên giảng viên"
duration: "240m"
difficulty: "Intermediate"
prerequisites:
  - "Đã biết khái niệm database, DBMS, table, document và query cơ bản"
  - "Có kiến thức nhập môn về hệ thống phần mềm hoặc kiến trúc ứng dụng"
summary: "Khung lựa chọn DBMS theo dữ liệu, workload, tính nhất quán, độ trễ, khả năng mở rộng, chi phí vận hành và yêu cầu phục hồi; có phân tích relational, document, key-value, time-series, columnar và graph database."
---

[← Quay lại Trang chủ / Back to Homepage](../../../index.md)

# Cách lựa chọn hệ quản trị cơ sở dữ liệu phù hợp

> **Tài liệu học tập liên quan:**  
> **[Bài tập Tương tác & Phân tích Tình huống (HTML)](choose-right-dbms.html)** · **Slides Bài giảng:** **[Tiếng Việt](slides/choose-right-dbms-vi.pdf)** / **[English](slides/choose-right-dbms-en.pdf)** · **[Trung tâm Chương 1](../introduction.html)**

## Tài liệu tham khảo

- GeeksforGeeks – *How to Choose the Database*
- Tài liệu kiến trúc hệ thống và nguyên tắc thiết kế workload-driven
- Tài liệu chính thức của DBMS/dịch vụ được lựa chọn khi triển khai thực tế

> **Thông điệp chính:** Không tồn tại một DBMS “tốt nhất” cho mọi hệ thống. Một lựa chọn tốt là lựa chọn phù hợp với dữ liệu, truy vấn, quy tắc nhất quán, năng lực vận hành và lộ trình phát triển của hệ thống.

> **Lưu ý về thuật ngữ:**  
> - **Data model**: cách tổ chức dữ liệu, ví dụ relational, document, graph.  
> - **DBMS/database engine**: phần mềm hiện thực một hoặc nhiều data model, ví dụ PostgreSQL, MongoDB, Redis.  
> - **Deployment model**: cách vận hành, ví dụ self-managed hoặc managed service.  
>
> Không nên trộn ba khái niệm này. Ví dụ “managed PostgreSQL” là một relational DBMS được triển khai theo mô hình managed service.

---

## 1. Mục tiêu học tập

Sau bài học, người học có thể:

1. Phân biệt data model, DBMS và deployment model.
2. Phân tích workload trước khi chọn database.
3. Đánh giá trade-off giữa tính nhất quán, độ trễ, khả năng mở rộng và chi phí vận hành.
4. Nhận diện tình huống phù hợp với relational, document, key-value, time-series, columnar và graph database.
5. Phân biệt OLTP, OLAP, cache và search workload.
6. Giải thích khi nào managed database phù hợp hơn self-managed database.
7. Đánh giá đúng vai trò của polyglot persistence, CQRS, event sourcing và microservices.
8. Đề xuất phương án DBMS cho các bài toán thực tế, kèm lý do và rủi ro.
9. Biết cách thiết kế proof of concept trước khi cam kết kiến trúc dài hạn.

---

<a id="sec-workload"></a>

## 2. Lựa chọn Database là Quyết định Kiến trúc Dựa trên Workload

Database ảnh hưởng trực tiếp đến:

- Tính đúng đắn của dữ liệu.
- Khả năng đáp ứng truy vấn.
- Chi phí phát triển và vận hành.
- Cách mở rộng hệ thống.
- Khả năng audit, backup và recovery.
- Mức độ phụ thuộc của ứng dụng vào schema hoặc API dữ liệu.

Một lựa chọn thiếu phù hợp có thể dẫn tới:

```text
Query quan trọng chậm hoặc khó tối ưu.
Dữ liệu giao dịch bị sai lệch khi có lỗi đồng thời.
Schema khó tiến hóa.
Chi phí hạ tầng và nhân sự vận hành tăng.
Hệ thống phụ thuộc quá chặt vào công nghệ không phù hợp.
```

Tuy nhiên, “chọn sai database” thường không có nghĩa là một DBMS hoàn toàn không dùng được. Nhiều vấn đề có thể bắt nguồn từ:

```text
Schema chưa tốt.
Index chưa phù hợp.
Query không tối ưu.
Không phân tách OLTP và analytics.
Thiếu cache hoặc queue.
Không đo workload trước khi thiết kế.
```

> Vì vậy, câu hỏi tốt không phải là “DBMS nào mạnh nhất?”, mà là “DBMS nào đáp ứng tốt nhất các yêu cầu quan trọng của hệ thống với chi phí và rủi ro chấp nhận được?”.

![Tổng quan về việc lựa chọn cơ sở dữ liệu phù hợp](images/choose-your-right-database.webp)

*Hình 1. Lựa chọn database cần xuất phát từ yêu cầu hệ thống, không chỉ từ mức độ phổ biến.*

---

## 3. Phân biệt data model, DBMS và deployment model

Ba khái niệm sau thường bị nhầm lẫn.

| Khái niệm | Câu hỏi trả lời | Ví dụ |
|---|---|---|
| Data model | Dữ liệu được tổ chức và truy vấn theo cách nào? | Relational, document, graph |
| DBMS / engine | Phần mềm nào lưu trữ, truy vấn, bảo vệ dữ liệu? | MySQL, PostgreSQL, MongoDB, Redis |
| Deployment model | Ai vận hành hạ tầng và các tác vụ quản trị? | Self-managed, managed database |

Ví dụ:

```text
PostgreSQL                 → DBMS
Relational model           → data model chính
Managed PostgreSQL service → deployment model
```

### 3.1. Một DBMS có thể hỗ trợ nhiều kiểu dữ liệu

Trong thực tế, ranh giới không luôn tuyệt đối:

- Relational DBMS có thể hỗ trợ JSON.
- Time-series workload có thể chạy trên relational extension.
- Graph-like query có thể thực hiện bằng SQL trong một số phạm vi.
- Document database có thể hỗ trợ query và index phức tạp hơn key-value store.

Do đó, không nên chọn công nghệ chỉ dựa trên nhãn “SQL” hoặc “NoSQL”. Cần bắt đầu từ query patterns và constraints.

### 3.2. NoSQL không có nghĩa “không có schema”

Nhiều NoSQL systems cho phép schema linh hoạt hơn, nhưng ứng dụng vẫn có schema ở một mức nào đó:

```text
Cấu trúc JSON được code giả định.
Validation rule có thể tồn tại trong database hoặc application.
API contract vẫn quy định fields cần có.
```

Schema-less thường là cách nói đơn giản hóa; chính xác hơn là **schema-on-read** hoặc **schema flexibility** trong một số hệ thống.

---

## 4. Bắt đầu từ workload, không bắt đầu từ sản phẩm

Trước khi chọn DBMS, cần mô tả workload bằng các câu hỏi có thể đo lường.

### 4.1. Các câu hỏi về dữ liệu

```text
Dữ liệu có cấu trúc ổn định hay thay đổi thường xuyên?
Có quan hệ nhiều-nhiều không?
Có cần lưu nested objects không?
Có dữ liệu theo timestamp, event hoặc log không?
Có cần truy vết lịch sử thay đổi không?
```

### 4.2. Các câu hỏi về truy vấn

```text
Các 5–10 truy vấn quan trọng nhất là gì?
Có cần JOIN nhiều bảng không?
Có cần aggregate theo thời gian/khu vực/sản phẩm không?
Có cần traversal nhiều bước qua quan hệ không?
Truy vấn chủ yếu là key lookup, full-text search hay scan analytics?
```

### 4.3. Các câu hỏi về ghi dữ liệu

```text
Tỷ lệ read/write là bao nhiêu?
Có cần transaction nhiều bản ghi không?
Có ghi theo batch hay stream liên tục không?
Có peak traffic theo giờ/sự kiện không?
Có yêu cầu idempotency hoặc ordering không?
```

### 4.4. Các câu hỏi về vận hành

```text
RPO và RTO là bao nhiêu?
Có cần multi-region không?
Dữ liệu có nhạy cảm hoặc chịu ràng buộc compliance không?
Đội ngũ có DBA/SRE chuyên trách không?
Ngân sách hạ tầng và vận hành là bao nhiêu?
```

> **RPO** là mức dữ liệu tối đa có thể mất chấp nhận được. **RTO** là thời gian khôi phục dịch vụ tối đa chấp nhận được.

### 4.5. Câu hỏi tự kiểm tra (Mục 2–4)

**Câu 4.1.** Hai chỉ số vận hành **RPO (*Recovery Point Objective*)** và **RTO (*Recovery Time Objective*)** phản ánh yêu cầu kỹ thuật nào khi đánh giá lựa chọn một hệ quản trị cơ sở dữ liệu?

- A. RPO là số lượng bảng tối đa được tạo; RTO là số lượng cột tối đa trong một bảng.
- B. RPO xác định khoảng dữ liệu tối đa (tính theo thời gian) có thể chấp nhận bị mất khi xảy ra sự cố; RTO xác định khoảng thời gian gián đoạn tối đa cho phép để khôi phục dịch vụ trở lại trạng thái hoạt động.
- C. RPO và RTO là hai giao thức truyền tệp thay thế cho ngôn ngữ truy vấn SQL.
- D. RPO đo tốc độ hiển thị giao diện người dùng, còn RTO đo dung lượng bộ nhớ đệm RAM.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Khi thiết kế kiến trúc CSDL, yêu cầu `RPO = 0` và `RTO` tính bằng giây đòi hỏi cơ chế nhân bản đồng bộ (*synchronous replication*) và chuyển đổi dự phòng tự động (*automated failover*), ảnh hưởng trực tiếp tới việc chọn DBMS và mô hình triển khai.

</details>

---

<a id="sec-consistency-scale"></a>

## 5. Tính Nhất quán, Độ trễ và Khả năng Mở rộng

### 5.1. ACID không phải chỉ dành cho “SQL”

ACID thường bao gồm:

| Thuật ngữ | Ý nghĩa ngắn |
|---|---|
| Atomicity | Giao dịch hoặc hoàn thành toàn bộ, hoặc không áp dụng gì |
| Consistency | Giao dịch đưa dữ liệu từ trạng thái hợp lệ sang trạng thái hợp lệ |
| Isolation | Các giao dịch đồng thời không gây hiệu ứng sai ngoài mức isolation đã chọn |
| Durability | Dữ liệu đã commit vẫn tồn tại sau lỗi phù hợp với cam kết hệ thống |

Nhiều relational DBMS nổi tiếng về transaction ACID, nhưng không nên suy ra rằng mọi NoSQL system đều không hỗ trợ transaction hoặc mọi relational deployment đều luôn có consistency tuyệt đối trên nhiều vùng địa lý. Cần xem cơ chế và cấu hình cụ thể.

### 5.2. Strong consistency và eventual consistency

- **Strong consistency**: sau khi ghi thành công, các reads phù hợp với cam kết consistency sẽ nhìn thấy giá trị mới.
- **Eventual consistency**: nếu không có cập nhật mới, replicas có xu hướng hội tụ về cùng trạng thái sau một khoảng thời gian.

Không phải mọi phần của một ứng dụng đều cần cùng một mức consistency.

Ví dụ:

| Dữ liệu | Mức ưu tiên thường gặp |
|---|---|
| Số dư, thanh toán, tồn kho giới hạn | Strong consistency / transaction |
| Bộ đếm lượt xem, feed cache | Có thể chấp nhận eventual consistency |
| Log telemetry | Ưu tiên throughput và durability phù hợp |
| Báo cáo analytics | Có thể cập nhật trễ theo batch hoặc stream |

### 5.3. Vertical và horizontal scaling

- **Vertical scaling**: tăng CPU, RAM, storage hoặc IOPS cho một node.
- **Horizontal scaling**: thêm nodes, replicas hoặc shards để tăng năng lực.

Không nên nói relational database chỉ scale vertically hoặc NoSQL luôn scale horizontally. Cả hai hướng phụ thuộc vào engine, kiến trúc, replication, partitioning và cách ứng dụng dùng dữ liệu.

> Scale-out thường làm tăng độ phức tạp: partitioning, distributed transactions, replica lag, observability và vận hành.

---

## 6. Bản đồ các data model phổ biến

| Data model | Điểm mạnh chính | Workload tiêu biểu | Rủi ro khi dùng sai |
|---|---|---|---|
| Relational | Transactions, integrity, JOIN, SQL | OLTP, nghiệp vụ, reporting có cấu trúc | Schema/queries/index chưa tốt có thể làm chậm |
| Document | Nested records, schema flexibility | Profile, content, product catalog | Duplication và cross-document consistency |
| Key-value | Lookup độ trễ thấp | Cache, session, counters | Không phù hợp query ad hoc phức tạp |
| Time-series | Timestamp, retention, time-window aggregates | Telemetry, IoT, monitoring | Không thay thế system-of-record cho mọi dữ liệu |
| Columnar | Scan/aggregate lớn | Warehouse, BI, OLAP | Không tối ưu cho OLTP row-by-row |
| Graph | Traversal quan hệ nhiều bước | Fraud, recommendation, knowledge graph | Đưa vào quá sớm khi joins thông thường đã đủ |

![Các loại cơ sở dữ liệu phổ biến](images/types-of-databases.webp)

*Hình 2. Các data model phổ biến phục vụ các workload khác nhau.*

### 6.1. Không nhất thiết chọn “một loại duy nhất”

Một hệ thống nhỏ thường nên bắt đầu đơn giản, có thể chỉ với một relational DBMS. Khi workload thực sự đòi hỏi, có thể bổ sung cache, search index, warehouse hoặc specialized store.

> **Nguyên tắc:** Bắt đầu với ít thành phần nhất có thể đáp ứng yêu cầu; chỉ tăng tính đa dạng công nghệ khi lợi ích vượt chi phí vận hành.

### 6.2. Câu hỏi tự kiểm tra (Mục 5–6)

**Câu 6.1.** Sự đánh đổi cốt lõi giữa **Tính nhất quán mạnh (*Strong Consistency*)** và **Tính nhất quán cuối cùng (*Eventual Consistency*)** trong các hệ thống cơ sở dữ liệu phân tán là gì?

- A. Strong Consistency đảm bảo mọi thao tác đọc đều nhận được giá trị cập nhật mới nhất đã xác nhận nhưng có thể tăng độ trễ phối hợp mạng; Eventual Consistency cho phép phản hồi nhanh và chịu lỗi phân vùng tốt hơn nhưng dữ liệu đọc trên một số bản sao có thể trễ tạm thời trong khoảng thời gian ngắn.
- B. Eventual Consistency đảm bảo dữ liệu không bao giờ cần đồng bộ giữa các nút máy chủ.
- C. Strong Consistency chỉ áp dụng cho tệp văn bản tĩnh, không áp dụng cho giao dịch tài chính.
- D. Hai mô hình nhất quán này luôn cho cùng một độ trễ và hành vi giống hệt nhau khi mạng bị đứt kết nối.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **A**
- **Giải thích:** Lựa chọn mô hình nhất quán phải căn cứ vào hệ quả nghiệp vụ: số dư tài khoản và đặt chỗ duy nhất bắt buộc *Strong Consistency*, trong khi bộ đếm lượt xem bài viết hoặc danh mục gợi ý có thể chấp nhận *Eventual Consistency* để tối ưu độ trễ và độ sẵn sàng.

</details>

---

<a id="sec-rel-doc"></a>

# Phần A. Hệ Cơ sở dữ liệu Quan hệ (Relational) và Tài liệu (Document)

## 7. Relational Database

### 7.1. Điểm mạnh

Relational DBMS thường phù hợp khi hệ thống cần:

```text
Schema có cấu trúc rõ.
Transactions nhiều rows/tables.
Constraints, foreign keys và audit.
JOIN, reporting nghiệp vụ.
SQL và tooling trưởng thành.
```

Ví dụ:

```text
Order, OrderItem, Payment, Inventory, Customer
Student, Course, Enrollment, Grade
Employee, Department, Payroll
```

### 7.2. Điểm cần thận trọng

Relational database không tự động chậm hoặc khó scale. Các vấn đề thường xuất hiện khi:

- Schema không phản ánh business rules.
- Index không phù hợp query patterns.
- Transaction kéo dài.
- Dùng `SELECT *` hoặc truy vấn không giới hạn.
- Dùng database giao dịch để chạy analytics nặng.
- Scale-out mà không có chiến lược partitioning.

### 7.3. Khi relational là lựa chọn khởi đầu tốt

| Dấu hiệu | Lý do |
|---|---|
| Nhiều quan hệ rõ ràng | Keys và constraints mô tả tốt nghiệp vụ |
| Cần transaction | ACID và isolation hỗ trợ xử lý nhất quán |
| Cần truy vấn linh hoạt | SQL hỗ trợ join, aggregate, reporting |
| Team quen SQL | Giảm thời gian phát triển và vận hành |

---

## 8. Document Database

### 8.1. Điểm mạnh

Document database phù hợp khi một aggregate dữ liệu thường được đọc/ghi như một đơn vị:

```json
{
  "product_id": "P101",
  "title": "Running Shoes",
  "variants": [
    {"size": 39, "color": "Black"},
    {"size": 40, "color": "Blue"}
  ],
  "attributes": {
    "material": "mesh",
    "brand": "Example"
  }
}
```

Các use cases thường gặp:

- Product catalog.
- Content management.
- User profile.
- Form submissions đa dạng.
- Dữ liệu có nested objects.

### 8.2. Trade-off quan trọng

Document flexibility không loại bỏ nhu cầu thiết kế.

Cần đánh giá:

```text
Có duplicate dữ liệu giữa documents không?
Có cần transaction xuyên nhiều documents không?
Có query ad hoc hoặc join-like query không?
Một document có thể tăng quá lớn không?
Schema evolution được version như thế nào?
```

### 8.3. Không chọn document chỉ vì “schema thay đổi”

Schema thay đổi có thể được xử lý bằng migration, JSON column hoặc extension trong relational DBMS. Document database đáng cân nhắc khi aggregate boundaries, nested data và access patterns thật sự phù hợp với document model.

### 8.4. Câu hỏi tự kiểm tra (Phần A)

**Câu 8.1.** Khi nào mô hình **Cơ sở dữ liệu Tài liệu (*Document Database*)** mang lại lợi thế kiến trúc thực sự so với việc tách nhiều bảng trong cơ sở dữ liệu quan hệ?

- A. Bất cứ khi nào nhóm phát triển không muốn phân tích yêu cầu dữ liệu trước khi lập trình.
- B. Khi đơn vị truy xuất tự nhiên của ứng dụng là các tổ hợp dữ liệu lồng nhau (*nested aggregates*, ví dụ hồ sơ sản phẩm đa ngành có cấu trúc thuộc tính biến thiên) thường được đọc và ghi trọn gói theo định danh thực thể gốc, ít yêu cầu giao dịch nối chéo nhiều tập thực thể độc lập.
- C. Khi bài toán trọng tâm là hạch toán sổ cái kế toán kép đòi hỏi ràng buộc tham chiếu chéo nghiêm ngặt giữa hàng chục bảng.
- D. Khi dữ liệu chỉ gồm các chuỗi số đo cảm biến gửi định kỳ mỗi giây theo nhãn thời gian.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** *Document Database* tối ưu khi biên giới tài liệu JSON/BSON trùng khớp với biên giới đọc/ghi của đối tượng nghiệp vụ (*aggregate*). Nếu lạm dụng Document model cho dữ liệu có mối liên kết mạng lưới chằng chịt cần cập nhật chéo, hệ thống sẽ phải nhân bản dữ liệu và khó duy trì tính nhất quán.

</details>

---

<a id="sec-specialized"></a>

# Phần B. Các Hệ Lưu trữ Chuyên biệt (Specialized Data Stores)

## 9. Key-Value Store

Key-value store phù hợp khi ứng dụng cần:

```text
Lookup bằng key rõ ràng.
Độ trễ thấp.
TTL hoặc expiration.
Cache, session, rate limit, counters.
```

Ví dụ:

```text
session:8f2a... → session data
cart:customer:1001 → cart snapshot
rate-limit:user:1001 → counter
```

### 9.1. Cache không phải source of truth mặc định

Một cache có thể mất dữ liệu, hết hạn hoặc stale. Nếu dữ liệu quan trọng cần bền vững và nhất quán, system-of-record phải được xác định rõ, thường là transactional database hoặc durable event store.

### 9.2. Các câu hỏi cần trả lời

```text
Cache miss xử lý thế nào?
TTL bao lâu?
Có cache invalidation strategy không?
Có nguy cơ stale read không?
Cache có chịu tải lớn khi bị cold start không?
```

---

## 10. Time-Series Database

Time-series database được tối ưu cho dữ liệu có:

```text
Timestamp.
Series identifier hoặc tags.
Ghi liên tục theo thời gian.
Query theo time window.
Retention và downsampling.
```

Ví dụ:

```text
timestamp            device_id   metric       value
2026-06-01 10:00:00  truck_01    temperature  4.2
2026-06-01 10:00:10  truck_01    temperature  4.4
```

### 10.1. Use cases

- IoT telemetry.
- Infrastructure metrics.
- GPS location stream.
- Energy consumption.
- Market price series.
- Application logs/observability metrics.

### 10.2. Lưu ý thiết kế

Time-series system không tự động thay thế relational system-of-record. Ví dụ, metadata về xe, tài xế, hợp đồng hoặc người dùng vẫn có thể cần relation model và transactional integrity.

---

## 11. Columnar Database và OLAP

Columnar database hoặc column-oriented warehouse thường phù hợp với:

```text
Scan dữ liệu lớn.
Aggregate theo nhiều dimensions.
BI dashboards.
Historical analytics.
Ad hoc analytical queries.
```

Ví dụ:

```text
SUM(revenue)
GROUP BY month, region, product_category
```

### 11.1. OLTP và OLAP

| Tiêu chí | OLTP | OLAP |
|---|---|---|
| Mục tiêu | Xử lý giao dịch hằng ngày | Phân tích dữ liệu lịch sử |
| Query | Ngắn, có chọn lọc, read/write | Scan/aggregate lớn, thường read-heavy |
| Schema thường gặp | Normalized relational | Star/snowflake/columnar |
| Ví dụ | Order checkout | Revenue dashboard |

### 11.2. Không dùng warehouse như nguồn giao dịch chính

Warehouse thường được tối ưu cho analytics, không phải để xử lý từng transaction có ràng buộc nghiệp vụ chặt trong thời gian thực.

---

## 12. Graph Database

Graph database phù hợp khi các relationships là trung tâm của workload.

Các thành phần cơ bản:

```text
Node: đối tượng
Edge: quan hệ
Property: thuộc tính
```

Ví dụ:

```text
Customer ──BOUGHT──> Product
Customer ──FOLLOWS──> Customer
Account ──TRANSFERRED_TO──> Account
```

### 12.1. Khi graph có lợi thế

- Truy vấn nhiều bước trên quan hệ.
- Tìm đường đi, cộng đồng, vòng lặp.
- Fraud ring detection.
- Recommendation dựa trên mạng liên kết.
- Knowledge graph.

### 12.2. Khi relational database vẫn đủ

Nếu use case chủ yếu là:

```text
CRUD.
Join nông 1–3 cấp.
Reporting chuẩn.
Transactions nghiệp vụ.
```

thì relational database thường đơn giản hơn để bắt đầu.

### 12.3. Câu hỏi tự kiểm tra & Bài tập ngắn (Phần B)

**Câu 12.1.** Vì sao một hệ lưu trữ **Key-Value trên bộ nhớ RAM** (như Redis) được sử dụng rất phổ biến làm tầng bộ nhớ đệm (*Cache*) hoặc quản lý phiên, nhưng thông thường **không được dùng đơn độc làm nguồn dữ liệu gốc duy nhất (*System of Record*)** cho các giao dịch tài chính cốt lõi?

- A. Vì mô hình Key-Value có thời gian tra cứu theo khóa chậm hơn ổ đĩa từ truyền thống.
- B. Vì dữ liệu trên bộ nhớ đệm thường có cơ chế hết hạn (*TTL*), trục xuất khi đầy RAM (*eviction*) và không hỗ trợ đầy đủ lược đồ ràng buộc quan hệ phức hợp cũng như kiểm toán giao dịch bền vững như RDBMS.
- C. Vì hệ thống Key-Value không cho phép lưu trữ chuỗi ký tự định danh.
- D. Vì tầng ứng dụng không thể kết nối tới Key-Value store qua mạng nội bộ.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Tầng *Cache* được thiết kế để tăng tốc truy xuất dữ liệu tạm thời; nguồn chân lý bền vững (*Source of Truth*) cho dữ liệu nghiệp vụ quan trọng vẫn phải đặt trên hệ cơ sở dữ liệu đảm bảo tính bền vững (*Durability*) và ràng buộc toàn vẹn.

</details>

**Bài tập ngắn 12.1.** Một hệ thống vận tải lạnh gắn thiết bị trên mỗi xe tải gửi tọa độ GPS và nhiệt độ thùng hàng định kỳ mỗi 5 giây; đồng thời hệ thống cần quản lý hợp đồng vận chuyển, hóa đơn khách hàng và bảng tổng hợp hiệu suất giao hàng hằng quý. Hãy đề xuất mô hình cơ sở dữ liệu phù hợp cho từng nhóm dữ liệu trên.

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

- **Hợp đồng vận chuyển, khách hàng và hóa đơn:** **Relational DBMS** (PostgreSQL / MySQL) để đảm bảo toàn vẹn khóa ngoại và giao dịch ACID.
- **Chuỗi dữ liệu GPS và nhiệt độ mỗi 5 giây:** **Time-Series Database** (kết hợp chính sách nén và lưu giữ *retention policy* theo thời gian) vì tải ghi tuần tự theo mốc thời gian rất lớn và truy vấn chủ yếu theo cửa sổ thời gian.
- **Báo cáo tổng hợp hiệu suất hằng quý:** **Columnar Data Warehouse / OLAP store** được đồng bộ định kỳ để quét và tổng hợp dữ liệu lịch sử mà không gây nghẽn hệ thống vận hành.

</details>

---

<a id="sec-polyglot"></a>

# Phần C. Mô hình Vận hành và Kiến trúc Đa Lưu trữ (Polyglot Persistence)

## 13. Managed Database và Self-managed Database

### 13.1. Managed database

Managed service thường hỗ trợ một phần hoặc nhiều phần sau:

```text
Provisioning.
Patching.
Backup và point-in-time recovery.
Monitoring cơ bản.
Replication/failover theo gói dịch vụ.
Scaling options.
Encryption integration.
```

Tuy nhiên, managed không có nghĩa nhà cung cấp chịu toàn bộ trách nhiệm.

Đội ngũ ứng dụng vẫn thường chịu trách nhiệm về:

```text
Schema và query design.
Access policy.
Data classification.
Application-level security.
Cost control.
Backup/restore validation.
Incident response process.
```

### 13.2. Self-managed database

Self-managed phù hợp hơn khi cần:

- Kiểm soát sâu OS, storage, extensions hoặc version.
- Môi trường on-premises/air-gapped.
- Tích hợp hạ tầng đặc thù.
- Đội ngũ có năng lực DBA/SRE rõ ràng.
- Tối ưu chi phí theo workload ổn định và có quy mô phù hợp.

### 13.3. Không có lựa chọn mặc định cho mọi tổ chức

| Yếu tố | Managed thường thuận lợi | Self-managed thường thuận lợi |
|---|---|---|
| Đội ngũ nhỏ | Giảm tác vụ vận hành lặp lại | Có thể quá tải |
| Custom engine/config | Có giới hạn | Kiểm soát sâu |
| On-premises bắt buộc | Không phải lựa chọn mặc định | Phù hợp hơn |
| Backup/patch/failover | Thường có công cụ tích hợp | Cần tự xây dựng/vận hành |
| Chi phí dài hạn | Thuận tiện nhưng cần theo dõi | Có thể tối ưu nếu vận hành tốt |

---

## 14. Polyglot Persistence, CQRS, Event Sourcing và Microservices

### 14.1. Polyglot persistence

Một hệ thống dùng nhiều data stores cho các nhu cầu khác nhau.

Ví dụ:

```text
Relational DB   → orders, payments, inventory
Key-value store → cache, sessions, rate limiting
Search index    → full-text product search
Warehouse       → analytics
```

Điều này có thể hợp lý, nhưng đi kèm chi phí:

```text
Nhiều pipelines dữ liệu.
Nhiều cơ chế backup/monitoring.
Nhiều quyền truy cập và rủi ro consistency.
Nhiều kỹ năng vận hành.
```

### 14.2. CQRS

CQRS tách mô hình ghi và mô hình đọc khi nhu cầu đọc/ghi rất khác nhau.

Ví dụ:

```text
Write model: transactional relational database
Read model: denormalized view hoặc analytical store
```

CQRS không bắt buộc phải dùng hai DBMS khác nhau. Có thể bắt đầu bằng một DBMS với read model riêng.

### 14.3. Event sourcing

Event sourcing lưu các events thay vì chỉ trạng thái cuối:

```text
OrderCreated
PaymentAuthorized
OrderShipped
OrderDelivered
```

Nó hỗ trợ audit và tái dựng trạng thái, nhưng làm tăng độ phức tạp về event versioning, replay, projections và idempotency.

### 14.4. Microservices

“Database per service” là nguyên tắc tránh shared database coupling giữa services, không có nghĩa mỗi service phải dùng một DBMS khác nhau.

> Đừng dùng polyglot persistence như một mục tiêu. Chỉ dùng khi từng data store giải quyết một yêu cầu cụ thể mà một lựa chọn đơn giản hơn không đáp ứng tốt.

### 14.5. Câu hỏi tự kiểm tra & Bài tập ngắn (Phần C)

**Câu 14.1.** Nguyên tắc kiến trúc **Đa lưu trữ (*Polyglot Persistence*)** trong thiết kế hệ thống hiện đại cần được vận dụng như thế nào để tránh phức tạp hóa vận hành?

- A. Bắt buộc mỗi bảng dữ liệu trong ứng dụng phải cài đặt trên một phần mềm DBMS của một hãng khác nhau.
- B. Khởi đầu với kiến trúc tối giản nhất đáp ứng được yêu cầu (thường là một RDBMS chuẩn), và chỉ bổ sung thêm hệ lưu trữ chuyên biệt (như Cache, Search Engine, Time-Series hoặc Warehouse) khi có bằng chứng định lượng rằng tải chuyên biệt đó vượt quá giới hạn tối ưu của hệ thống hiện hữu.
- C. Không bao giờ cho phép sử dụng quá một cơ sở dữ liệu trong toàn bộ vòng đời doanh nghiệp.
- D. Dùng tầng bộ nhớ đệm để thay thế hoàn toàn quy trình sao lưu dữ liệu.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Mỗi hệ lưu trữ bổ sung vào kiến trúc đều làm phát sinh chi phí đồng bộ dữ liệu, giám sát, bảo mật và khôi phục sự cố; do đó *Polyglot Persistence* chỉ hiệu quả khi lợi ích hiệu năng/nghiệp vụ đã được kiểm chứng vượt trội so với chi phí vận hành tăng thêm.

</details>

**Bài tập ngắn 14.1.** Một doanh nghiệp khởi nghiệp chỉ có 2 lập trình viên Backend và chưa có quản trị viên cơ sở dữ liệu (*DBA*) chuyên trách, cần triển khai hệ thống quản lý đơn hàng khu vực. Hãy phân tích lợi ích của việc chọn **Managed Relational DBMS** trên đám mây và nêu 3 trách nhiệm kỹ thuật mà nhóm 2 lập trình viên vẫn bắt buộc phải tự đảm nhận.

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

- **Lợi ích của Managed RDBMS:** Tự động hóa cấp phát máy chủ, bản vá bảo mật hệ điều hành/DBMS, sao lưu tự động theo lịch và chuyển đổi dự phòng đa vùng (*Multi-AZ failover*), giúp nhóm nhỏ tập trung vào phát triển sản phẩm.
- **3 trách nhiệm vẫn thuộc về nhóm phát triển:** (1) Thiết kế lược đồ bảng, khóa ràng buộc và đánh chỉ mục truy vấn tối ưu; (2) Quản lý phân quyền tài khoản ứng dụng theo nguyên tắc đặc quyền tối thiểu; (3) Kiểm soát chi phí tài nguyên và định kỳ diễn tập khôi phục dữ liệu (*restore drill*).

</details>

---

<a id="sec-decision-process"></a>

## 15. Quy trình Lựa chọn DBMS và Các Sai lầm Thường gặp

### Bước 1. Liệt kê non-negotiable requirements

Ví dụ:

```text
Không được mất committed payment.
Phải khôi phục trong tối đa 30 phút.
P95 API read dưới 100 ms.
Dữ liệu cần lưu trong 5 năm.
Không được lưu dữ liệu nhạy cảm ngoài khu vực được phép.
```

### Bước 2. Lập workload matrix

| Workload | Tần suất | Độ trễ mục tiêu | Consistency | Dữ liệu |
|---|---:|---:|---|---|
| Create order | cao | thấp | strong | transactional |
| Product search | cao | thấp | có thể stale ngắn | text/document |
| Revenue dashboard | trung bình | giây/phút | batch acceptable | analytical |
| Session lookup | rất cao | rất thấp | TTL acceptable | key-value |

### Bước 3. Chọn phương án tối giản có thể đáp ứng

Ban đầu có thể là:

```text
Relational DBMS + object storage backup
```

Chỉ bổ sung:

```text
Cache / search / warehouse / specialized DB
```

khi workload cụ thể chứng minh cần thiết.

### Bước 4. Đánh giá failure modes

```text
Node lỗi thì sao?
Region lỗi thì sao?
Cache miss hàng loạt thì sao?
Backup restore có thật sự hoạt động không?
Replica lag ảnh hưởng business rule nào?
```

### Bước 5. Làm proof of concept

POC nên dùng:

- Dữ liệu gần thực tế.
- Query quan trọng.
- Concurrency gần thực tế.
- Failure/recovery test cơ bản.
- Ước lượng cost và operational effort.

### Bước 6. Ghi quyết định kiến trúc

Nên lưu lại:

```text
Requirements.
Alternatives đã xem xét.
Trade-offs chấp nhận.
Assumptions.
Kế hoạch review lại khi workload thay đổi.
```

---

## 16. Các tình huống lựa chọn điển hình

### 16.1. Hệ thống quản lý học vụ

**Yêu cầu:**

```text
Sinh viên, học phần, lớp học phần, điểm, học phí.
Nhiều business rules.
Transaction và referential integrity quan trọng.
Reporting nghiệp vụ thường xuyên.
```

**Lựa chọn khởi đầu hợp lý:**

```text
Relational DBMS.
```

**Lý do:**

```text
Quan hệ rõ ràng.
Keys, constraints và transactions quan trọng.
SQL phù hợp với truy vấn nghiệp vụ.
```

**Bổ sung có thể cần về sau:**

```text
Warehouse/columnar store cho analytics lớn.
Cache cho đọc dữ liệu phổ biến.
Search service nếu cần tìm kiếm văn bản phong phú.
```

### 16.2. Theo dõi nhiệt độ kho lạnh

**Yêu cầu:**

```text
Thiết bị gửi dữ liệu mỗi vài giây.
Query theo cửa sổ thời gian.
Dashboard và alert gần thời gian thực.
Lưu metadata thiết bị, kho, hợp đồng.
```

**Lựa chọn thường hợp lý:**

```text
Time-series store cho telemetry
+
Relational DBMS cho metadata và nghiệp vụ.
```

### 16.3. Thương mại điện tử

**Yêu cầu:**

```text
Checkout cần transaction.
Catalog có attributes linh hoạt.
Search sản phẩm quan trọng.
Cache cần độ trễ thấp.
Analytics doanh thu lớn.
```

**Kiến trúc có thể phát triển theo từng bước:**

```text
Bước đầu: relational DBMS cho orders, payment, inventory.
Khi cần: document model hoặc JSON cho catalog phức tạp.
Khi cần: cache cho session/reads.
Khi cần: search index cho full-text search.
Khi cần: warehouse cho BI.
```

### 16.4. Fraud detection theo mạng giao dịch

**Yêu cầu:**

```text
Tìm vòng chuyển tiền.
Phân tích các paths nhiều bước.
Tìm clusters bất thường.
```

**Lựa chọn cần đánh giá:**

```text
Relational system-of-record cho giao dịch
+
Graph database hoặc graph processing cho traversal/fraud analytics nếu workload chứng minh cần thiết.
```

---

## 17. Các lỗi lựa chọn DBMS thường gặp

### 17.1. Chọn theo xu hướng

Một công nghệ đang phổ biến không chứng minh nó phù hợp với workload của hệ thống.

### 17.2. Tối ưu trước khi có số đo

Đừng thêm sharding, nhiều replicas, nhiều database hoặc CQRS khi chưa có query/load/failure evidence.

### 17.3. Dùng cache để che lỗi dữ liệu

Cache giải quyết độ trễ trong một số trường hợp; nó không thay thế constraints, transaction design, schema tốt hoặc source-of-truth rõ ràng.

### 17.4. Đưa analytics nặng vào OLTP

Nếu dashboard chạy scan lớn trên cùng database giao dịch, nó có thể gây ảnh hưởng checkout, order processing hoặc các tác vụ quan trọng.

### 17.5. Quên chi phí vận hành

Mỗi data store mới cần:

```text
Backup.
Monitoring.
Patch.
Access control.
Incident runbook.
Cost tracking.
Data lifecycle management.
```

### 17.6. Không kiểm tra restore

Backup chưa được restore thử không phải là bằng chứng recovery thực sự hoạt động.

### 17.7. Câu hỏi tự kiểm tra & Bài tập ngắn (Mục 15–17)

**Câu 17.1.** Trong quy trình 6 bước lựa chọn hệ quản trị cơ sở dữ liệu, mục đích chính của việc thực hiện **Thử nghiệm kiểm chứng khái niệm (*Proof of Concept — PoC*)** và ghi lại **Bản ghi Quyết định Kiến trúc (*Architectural Decision Record — ADR*)** trước khi cam kết dài hạn là gì?

- A. Để bỏ qua hoàn toàn bước phân tích yêu cầu bảo mật và phục hồi dữ liệu.
- B. PoC giúp kiểm nghiệm thực tế hiệu năng, hành vi khi gặp lỗi (*failure modes*) trên dữ liệu/truy vấn đại diện thay vì tin vào thông số quảng cáo; trong khi ADR lưu giữ minh bạch bối cảnh, các phương án đã xét và sự đánh đổi kỹ thuật cho đội ngũ kế nhiệm.
- C. Để đảm bảo hệ thống không bao giờ cần nâng cấp phiên bản phần mềm trong tương lai.
- D. Chỉ nhằm mục đích trang trí tài liệu báo cáo mà không liên quan đến vận hành kỹ thuật.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Các bài đo chuẩn tổng quát (*generic benchmarks*) thường không phản ánh đúng phân phối dữ liệu và mẫu truy vấn thực của tổ chức; thực hiện *PoC* có định lượng kết hợp lưu vết *ADR* giúp giảm thiểu rủi ro chọn sai kiến trúc tốn kém về sau.

</details>

**Bài tập ngắn 17.1.** Xét nền tảng đặt vé hàng không gồm bốn nhóm chức năng: (1) Đặt vé và thanh toán; (2) Giữ ghế tạm thời trong 10 phút chờ thanh toán; (3) Tìm kiếm linh hoạt chuyến bay theo nhiều bộ lọc văn bản; (4) Báo cáo phân tích doanh thu theo quý cho ban điều hành. Hãy xác định hệ lưu trữ chính (*System of Record*) và cách phối hợp các tầng dữ liệu để đảm bảo không bán trùng ghế.

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

- **System of Record cho đặt vé, trạng thái ghế và thanh toán:** **Relational DBMS** tuân thủ ACID nghiêm ngặt để khóa bản ghi ghế và chống cấp phát trùng (*double-booking*).
- **Giữ ghế tạm thời 10 phút:** Có thể kết hợp trạng thái đặt giữ có thời hạn (`expires_at`) trong RDBMS với bộ nhớ đệm thời gian sống (*TTL*) trên **Key-Value Store (Redis)** để giải phóng nhanh phiên hết hạn, nhưng bước chốt xuất vé cuối cùng bắt buộc xác thực nguyên tử tại RDBMS.
- **Báo cáo doanh thu theo quý:** Đồng bộ sang **Read Replica / Columnar Data Warehouse** để tách hoàn toàn tải quét lịch sử khỏi luồng đặt vé trực tuyến.

</details>

---

## 18. Tóm tắt Bài học

- Chọn database là quyết định kiến trúc dựa trên workload và trade-offs.
- Cần phân biệt data model, DBMS và deployment model.
- Không có phân chia tuyệt đối giữa SQL/NoSQL, vertical/horizontal scaling hoặc consistency model; phải xem engine và cấu hình cụ thể.
- Relational database thường phù hợp với transactions, constraints và quan hệ nghiệp vụ rõ.
- Document model hợp với nested aggregates và schema flexibility có kiểm soát.
- Key-value store phù hợp cache/session/lookup độ trễ thấp, nhưng không mặc định là source of truth.
- Time-series, columnar và graph database giải quyết những workload chuyên biệt.
- Managed database giảm gánh nặng vận hành nhưng không loại bỏ trách nhiệm về schema, access, cost và recovery test.
- Polyglot persistence, CQRS và event sourcing là công cụ kiến trúc có chi phí; không nên dùng chỉ vì xu hướng.
- Bắt đầu đơn giản, đo workload, làm POC và review quyết định khi hệ thống thay đổi.

## 19. Từ khóa Thuật ngữ

- DBMS
- Data Model
- Deployment Model
- Workload
- OLTP
- OLAP
- ACID
- Strong Consistency
- Eventual Consistency
- RPO
- RTO
- Vertical Scaling
- Horizontal Scaling
- Relational Database
- Document Database
- Key-Value Store
- Time-Series Database
- Columnar Database
- Graph Database
- Managed Database
- Self-managed Database
- Polyglot Persistence
- CQRS
- Event Sourcing
- Proof of Concept
- Architectural Decision Record

---

[← Quay lại Trang chủ / Back to Homepage](../../../index.md)
