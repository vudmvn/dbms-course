---
title: "Bài giảng: Kiến trúc 3 mức ANSI/SPARC — Lược đồ và Tính độc lập dữ liệu"
author: "Khoa Công nghệ Thông tin"
duration: "150m"
difficulty: "Beginner"
prerequisites:
  - "Đã học bài Introduction to DBMS (Khái niệm Database, DBMS và File system)"
  - "Đã học bài DBMS System Architecture (Kiến trúc 1-tier, 2-tier, 3-tier)"
summary: "Trình bày toàn diện kiến trúc 3 mức ANSI/SPARC: Ba mức trừu tượng dữ liệu (Physical, Conceptual, External), phân biệt Database Schema và Database Instance, cơ chế ánh xạ mapping, tính độc lập dữ liệu vật lý và logic (Physical & Logical Data Independence), cùng các mô hình schema phổ biến (Relational, Hierarchical, Network, Star/Snowflake)."
---

[← Quay lại Trang chủ / Back to Homepage](../../../index.md)

# Bài giảng: Kiến trúc 3 mức ANSI/SPARC — Lược đồ và Tính độc lập dữ liệu

> **Tài liệu học tập liên quan:**  
> **[Bài tập Tương tác & Phân tích Tình huống (HTML)](three-schema-architecture.html)** · **Slides Bài giảng:** **[Tiếng Việt](slides/data_independence_beamer_pdflatex.pdf)** / **[English](slides/data_independence_beamer_english_pdflatex.pdf)** · **[Trung tâm Chương 1](../introduction.html)**

## Tài liệu tham khảo

- Elmasri, R., & Navathe, S. B. — *Fundamentals of Database Systems* (Chapter 2: Database System Concepts and Architecture).
- Silberschatz, A., Korth, H. F., & Sudarshan, S. — *Database System Concepts* (Chapter 1: Storage and Schema Abstraction).
- ANSI/X3/SPARC Study Group on Data Base Management Systems (1975) — *Three-Schema Architecture Framework*.
- GeeksforGeeks – *Data Abstraction and Data Independence in DBMS*.

---

## 1. Mục tiêu học tập

Sau khi hoàn thành bài học này, người học có thể:

1. **Hiểu bản chất kiến trúc 3 mức ANSI/SPARC:** Giải thích được vì sao hệ CSDL cần tách thành ba mức trừu tượng (Internal, Conceptual, External) thay vì lưu trữ đơn lớp như hệ thống tệp.
2. **Phân biệt rành mạch Schema và Instance:** Phân tích được sự khác nhau giữa lược đồ (cấu trúc / định nghĩa) và thể hiện (trạng thái dữ liệu tại một thời điểm).
3. **Hiểu sâu cơ chế ánh xạ (Mapping):** Trình bày vai trò của *Internal–Conceptual Mapping* và *External–Conceptual Mapping*.
4. **Nắm vững tính độc lập dữ liệu (Data Independence):** Phân biệt chính xác *Physical Data Independence* và *Logical Data Independence*; giải thích được vì sao độc lập dữ liệu mức logic khó đạt được hơn mức vật lý.
5. **Nắm vững các mô hình Schema:** Phân biệt và đánh giá ưu/nhược điểm của mô hình Quan hệ (Relational), mô hình phân cấp, mô hình mạng, và mô hình đa chiều (Star / Snowflake Schema trong Data Warehouse).
6. **Ứng dụng vào thực tiễn:** Biết cách thiết kế view tương thích (compatibility layer) khi tái cấu trúc CSDL để không làm hỏng các ứng dụng hiện có.

---

<a id="sec-abstraction"></a>

# Phần A. Ba Mức Trừu tượng Dữ liệu (ANSI/SPARC Data Abstraction)

## 2. Data Abstraction là gì?

**Data Abstraction** hay **trừu tượng hóa dữ liệu** là cách DBMS che giấu các chi tiết không cần thiết đối với một người dùng hoặc một ứng dụng, đồng thời chỉ cung cấp phần thông tin phù hợp với nhiệm vụ của họ.

Người dùng đặt hàng trực tuyến thường cần biết:

```text
Tên sản phẩm
Giá bán
Màu sắc
Kích thước
Tình trạng còn hàng
```

Người dùng thường không cần biết:

```text
Dữ liệu được lưu ở file vật lý nào
DBMS dùng index nào để tìm sản phẩm
Dữ liệu nằm ở page/block nào
Có bao nhiêu bản sao dữ liệu
Chiến lược tối ưu truy vấn đang được dùng
```

![Minh họa khái niệm trừu tượng hóa và lược đồ dữ liệu](images/image.png)
### 2.1. Mục đích

Data Abstraction giúp:

- Đơn giản hóa việc sử dụng dữ liệu.
- Che giấu phần kỹ thuật phức tạp không cần thiết.
- Hỗ trợ thiết kế giao diện dữ liệu khác nhau cho các nhóm vai trò.
- Hạn chế việc hiển thị dữ liệu không liên quan.
- Cho phép DBA và kỹ sư tối ưu hệ thống phía sau mà người dùng không phải biết chi tiết.

> Data Abstraction **hỗ trợ** bảo mật vì có thể giới hạn thông tin hiển thị. Tuy nhiên, bảo mật thực tế vẫn cần xác thực, phân quyền, policy, audit và các cơ chế kiểm soát khác.

---

## 3. Ba mức trừu tượng dữ liệu

DBMS thường mô tả dữ liệu theo ba mức:

```text
View / External Level
        ↑
Logical / Conceptual Level
        ↑
Physical / Internal Level
```

| Mức | Câu hỏi trọng tâm | Ai thường làm việc? |
|---|---|---|
| View / External | Mỗi nhóm người dùng cần nhìn thấy dữ liệu nào? | End users, application developers, analysts |
| Logical / Conceptual | Toàn bộ dữ liệu được tổ chức logic như thế nào? | Database designers, developers, analysts, DBA |
| Physical / Internal | Dữ liệu thực sự được lưu và truy cập như thế nào? | DBA, system engineers, DBMS engineers |

![Kiến trúc ba mức trừu tượng ANSI/SPARC và quan hệ Schema – Instance](images/image-1.png)

---

## 4. Physical / Internal Level

### 4.1. Khái niệm

Physical Level hoặc Internal Level là mức thấp nhất. Nó mô tả cách dữ liệu được lưu trữ và truy cập trong hệ thống.

Ví dụ các chi tiết ở mức này:

```text
Data files
Pages hoặc blocks
Indexes
Access paths
B+ tree hoặc hash structures
Nén dữ liệu
Phân vùng dữ liệu
Sao chép dữ liệu
Vị trí lưu trữ
```

### 4.2. Ví dụ

Khi một người tìm sinh viên theo mã số, họ chỉ yêu cầu hệ thống trả về thông tin sinh viên. DBMS có thể sử dụng index hoặc đọc một số page cụ thể để trả kết quả.

Người dùng không cần biết:

```text
Index có tồn tại hay không
Index dùng cấu trúc nào
Dữ liệu nằm trong file nào
Cần đọc bao nhiêu page
```

### 4.3. Ai quan tâm đến mức này?

- DBA tối ưu hiệu năng và quản lý lưu trữ.
- Kỹ sư hệ thống giám sát tài nguyên.
- DBMS engineers phát triển cơ chế lưu trữ.
- Người dùng cuối thường không làm việc trực tiếp ở mức này.

---

## 5. Logical / Conceptual Level

### 5.1. Khái niệm

Logical Level hoặc Conceptual Level mô tả cấu trúc logic của toàn bộ database.

Nó trả lời các câu hỏi:

```text
Có những thực thể hoặc bảng nào?
Mỗi thực thể có dữ liệu gì?
Các thực thể có quan hệ gì?
Có quy tắc dữ liệu nào?
Thông tin nào cần được lưu?
```

Ví dụ trong hệ thống quản lý sinh viên:

```text
Sinh viên
Môn học
Lớp học phần
Đăng ký học
Điểm
Khoa
Giảng viên
```

Ở mức khái niệm, nhà thiết kế quan tâm đến ý nghĩa và cấu trúc dữ liệu; họ không cần biết bảng đang được lưu trong file nào.

### 5.2. Vai trò

- Là nền tảng để thiết kế database.
- Giúp thống nhất cách hiểu dữ liệu giữa nghiệp vụ và kỹ thuật.
- Cung cấp cấu trúc chung cho nhiều external views.
- Là mức gần nhất với các mô hình ERD và relational schema trong các bài học tiếp theo.

---

## 6. View / External Level

### 6.1. Khái niệm

View Level hoặc External Level là mức gần người dùng nhất. Nó mô tả dữ liệu nào được hiển thị cho một người dùng, một nhóm người dùng hoặc một ứng dụng cụ thể.

Trong một trường đại học:

| Nhóm | Thông tin thường cần |
|---|---|
| Sinh viên | Hồ sơ cá nhân, lịch học, điểm của chính mình |
| Giảng viên | Danh sách lớp, lịch giảng, điểm của lớp phụ trách |
| Phòng đào tạo | Dữ liệu học vụ rộng hơn |
| Phòng tài chính | Học phí, thanh toán, hỗ trợ tài chính |
| DBA | Metadata, quyền, cấu hình và giám sát hệ thống |

### 6.2. External Level không chỉ là SQL VIEW

External Level có thể được hiện thực bằng:

```text
SQL view
Form
Report
Dashboard
API response
Trang web hoặc mobile screen
Export file
Role-based interface
```

SQL `VIEW` là một cơ chế phổ biến, nhưng không phải là toàn bộ ý nghĩa của External Level.

![Ánh xạ mức vật lý – quan niệm và khung nhìn người dùng](images/image-2.png)

---

## 7. Ví dụ xuyên suốt: hệ thống quản lý sinh viên

### 7.1. Physical / Internal

```text
Dữ liệu được lưu trong data files.
DBMS có thể dùng index để tìm nhanh thông tin.
Có thể có backup, replication hoặc partition.
```

### 7.2. Logical / Conceptual

```text
Có các nhóm dữ liệu: sinh viên, môn học, lớp học phần, đăng ký, điểm.
Có các liên hệ và quy tắc nghiệp vụ giữa các nhóm dữ liệu.
```

### 7.3. View / External

```text
Sinh viên xem dữ liệu cá nhân.
Giảng viên xem lớp mình phụ trách.
Phòng đào tạo xem thông tin học vụ.
Phòng tài chính xem dữ liệu học phí.
```

![Ánh xạ mức ngoài – quan niệm và ví dụ ba mức trừu tượng](images/image-3.png)

---

## 8. Data Abstraction và Data Independence

Hai khái niệm liên quan nhưng không giống nhau.

| Khái niệm | Câu hỏi trung tâm |
|---|---|
| Data Abstraction | Người dùng hoặc ứng dụng cần nhìn dữ liệu ở mức nào? |
| Data Independence | Khi thay đổi một mức dữ liệu, mức cao hơn hoặc ứng dụng có cần thay đổi đáng kể không? |

Ví dụ:

```text
Sinh viên chỉ xem điểm của mình
→ Data Abstraction / External Level.

DBA thêm index để truy vấn nhanh hơn mà portal sinh viên không cần sửa
→ Physical Data Independence.
```

---

### Câu hỏi tự kiểm tra & Bài tập ngắn (Phần A)

**Câu A.1.** Trong kiến trúc ba mức ANSI/SPARC, thứ tự các mức từ gần với giao diện người dùng/ứng dụng nhất xuống gần với thiết bị lưu trữ vật lý nhất là gì?

- A. Internal Level $ightarrow$ Conceptual Level $ightarrow$ External Level.
- B. External (View) Level $ightarrow$ Conceptual (Logical) Level $ightarrow$ Internal (Physical) Level.
- C. Conceptual Level $ightarrow$ External Level $ightarrow$ Internal Level.
- D. Physical Level $ightarrow$ View Level $ightarrow$ Logical Level.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** *External Level* định nghĩa các khung nhìn dữ liệu chuyên biệt cho từng nhóm người dùng hoặc API ứng dụng; *Conceptual Level* mô tả cấu trúc logic và ràng buộc toàn cục của cơ sở dữ liệu; *Internal Level* quản lý cấu trúc lưu trữ tệp, khối dữ liệu và chỉ mục vật lý trên đĩa.

</details>

**Bài tập ngắn A.1.** Xét hệ thống thông tin bệnh viện, hãy phân loại bốn yếu tố sau vào đúng mức *Internal*, *Conceptual* hoặc *External*: (1) Màn hình tra cứu lịch khám chỉ hiển thị họ tên bác sĩ và khung giờ trống cho bệnh nhân; (2) Định nghĩa toàn cục các bảng `Patients`, `Doctors`, `Appointments`, `Prescriptions` cùng ràng buộc khóa ngoại; (3) Cấu trúc chỉ mục B+Tree trên cột `appointment_date` và thuật toán nén tệp dữ liệu; (4) Khung nhìn kế toán chỉ hiển thị mã hóa đơn và chi phí điều trị mà ẩn thông tin chẩn đoán bệnh lý.

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

- **External / View Level:** (1) Giao diện tra cứu lịch khám của bệnh nhân và (4) Khung nhìn viện phí của bộ phận kế toán.
- **Conceptual / Logical Level:** (2) Lược đồ quan hệ tổng thể gồm các bảng nghiệp vụ và ràng buộc khóa.
- **Internal / Physical Level:** (3) Tổ chức chỉ mục B+Tree và cơ chế nén dữ liệu trên thiết bị lưu trữ.

</details>

---

<a id="sec-schema-instance"></a>

# Phần B. Lược đồ (Database Schema) và Thể hiện (Database Instance)

## 2. Database Schema là gì?

**Database schema** là bản thiết kế mô tả cách dữ liệu được tổ chức, liên kết và kiểm soát trong một database.

Schema có thể bao gồm:

```text
Tables hoặc collections
Columns/fields và data types
Primary keys và foreign keys
Relationships
Constraints
Views
Indexes
Partitions
Access permissions
```

Ví dụ trong hệ thống đào tạo:

```text
Students(student_id, full_name, major_id)
Majors(major_id, major_name)
Courses(course_id, course_name, credits)
Enrollments(student_id, course_id, semester, grade)
```

Schema giúp trả lời:

```text
Cần lưu những loại dữ liệu nào?
Các dữ liệu liên hệ ra sao?
Dữ liệu nào là bắt buộc?
Giá trị nào là hợp lệ?
Ai được nhìn thấy phần dữ liệu nào?
DBMS nên lưu và truy cập dữ liệu như thế nào?
```

![Minh họa khái niệm trừu tượng hóa và lược đồ dữ liệu](images/image.png)

>  *Hình 1. Tổng quan Database Schema.*

### 2.1. Schema không phải dữ liệu thực tế

Schema là **bản thiết kế**; dữ liệu thực tế tại một thời điểm gọi là **database instance**.

| Thành phần | Ví dụ |
|---|---|
| Schema | `Students(student_id, full_name, major_id)` |
| Instance | `S001, Nguyen Van A, DS` |
| Schema | Cột `credits` có kiểu số nguyên |
| Instance | Môn “Cơ sở dữ liệu” có `credits = 3` |

---

## 3. Database Schema và Database Instance

| Tiêu chí | Database Schema | Database Instance |
|---|---|---|
| Bản chất | Cấu trúc hoặc quy tắc thiết kế | Trạng thái dữ liệu thực tế tại một thời điểm |
| Thay đổi | Tương đối ít | Thường xuyên khi insert, update hoặc delete |
| Ví dụ | Table definitions, constraints, views | Các rows hiện có trong tables |
| Người quan tâm | Designer, developer, DBA | Users, applications, analysts |
| Mục đích | Tổ chức và kiểm soát dữ liệu | Phục vụ nghiệp vụ và phân tích |

![Kiến trúc ba mức trừu tượng ANSI/SPARC và quan hệ Schema – Instance](images/image-1.png)
>*Hình 2. Schema và Database Instance.*

### Phân loại Lược đồ theo Mức Trừu tượng

## 4. Conceptual Schema

### 4.1. Mục đích

**Conceptual schema** mô tả dữ liệu ở mức nghiệp vụ và ý nghĩa chung của toàn hệ thống.

Nó tập trung vào:

```text
Entities
Attributes
Relationships
Business rules
Data requirements
```

Ví dụ trong hệ thống quản lý sinh viên:

```text
Student enrolls in Course
Lecturer teaches Course
Department manages Course
```

Conceptual schema thường được biểu diễn bằng ERD hoặc mô hình khái niệm tương đương.

### 4.2. Ưu điểm

- Dễ trao đổi với stakeholder nghiệp vụ.
- Ít phụ thuộc DBMS hay công nghệ cụ thể.
- Giúp phát hiện thiếu sót yêu cầu trước khi tạo tables.
- Là cầu nối giữa domain knowledge và thiết kế kỹ thuật.

### 4.3. Hạn chế

- Chưa đủ chi tiết để triển khai database.
- Không trả lời trực tiếp câu hỏi về data types, indexes, partitions hoặc SQL.
- Có thể mơ hồ nếu quy tắc nghiệp vụ chưa được làm rõ.

### 4.4. Khi nên bắt đầu từ conceptual schema?

```text
Yêu cầu nghiệp vụ còn chưa rõ.
Có nhiều stakeholder không chuyên kỹ thuật.
Hệ thống mới hoặc đang tái thiết kế.
Cần thống nhất ngôn ngữ nghiệp vụ trước khi triển khai.
```
![Ánh xạ mức vật lý – quan niệm và khung nhìn người dùng](images/image-2.png)
> *Hình 3. Conceptual Schema / ERD mức cao.*

---

## 5. Logical Schema

### 5.1. Mục đích

**Logical schema** chuyển mô hình khái niệm thành cấu trúc có thể triển khai trên một kiểu DBMS.

Trong relational DBMS, logical schema thường mô tả:

```text
Tables
Columns
Data types
Primary keys
Foreign keys
Unique constraints
Check constraints
Relationships
```

Ví dụ:

```text
Students(student_id PK, full_name, major_id FK)
Majors(major_id PK, major_name)
Courses(course_id PK, course_name, credits)
Enrollments(student_id FK, course_id FK, semester, grade)
```

### 5.2. Ưu điểm

- Cụ thể hơn conceptual schema.
- Giúp kiểm soát integrity và quan hệ dữ liệu.
- Là cơ sở để viết DDL, query và application logic.
- Dễ phát hiện dữ liệu bị thiếu, lặp hoặc mâu thuẫn.

### 5.3. Hạn chế

- Gắn nhiều hơn với data model đã chọn, ví dụ relational model.
- Schema quá chuẩn hóa có thể làm các báo cáo đọc dữ liệu phải join nhiều tables.
- Thay đổi logic có thể ảnh hưởng applications nếu không có compatibility layer.

### 5.4. Khi nên dùng logical schema?

```text
Đã xác định data model phù hợp.
Cần triển khai database thực tế.
Cần định nghĩa rules, keys và relationships.
Cần cho developer, DBA và analyst làm việc trên cùng cấu trúc rõ ràng.
```
![Minh họa cấu trúc lược đồ mức logic (Logical Schema)](images/image-11.png)
---

## 6. Physical Schema

### 6.1. Mục đích

**Physical schema** mô tả cách DBMS lưu trữ và truy cập dữ liệu thực tế.

Nó có thể gồm:

```text
Indexes
Partitions
Storage engine
File organization
Pages/blocks
Compression
Replication
Access paths
```

### 6.2. Ưu điểm

- Cải thiện hiệu năng cho workload cụ thể.
- Hỗ trợ mở rộng dữ liệu lớn.
- Giúp quản lý storage, backup và recovery.
- Có thể tối ưu truy vấn mà không đổi logical schema.

### 6.3. Hạn chế

- Phụ thuộc DBMS và hạ tầng.
- Tối ưu sai có thể làm write chậm, tăng storage hoặc tăng chi phí vận hành.
- Cần đo workload và theo dõi hiệu năng, không nên dựa vào cảm tính.

### 6.4. Khi điều chỉnh physical schema?

```text
Data volume tăng đáng kể.
Có query chậm lặp lại.
Có workload đọc/ghi thay đổi.
Cần archive hoặc partition dữ liệu theo thời gian.
Cần tăng khả năng phục hồi hoặc availability.
```
![Ánh xạ mức ngoài – quan niệm và ví dụ ba mức trừu tượng](images/image-3.png)
> *Hình 4. Physical Schema: Storage, Index và Partition.*

---

## 7. View / External Schema

### 7.1. Mục đích

**View schema** hoặc **external schema** mô tả phần dữ liệu được hiển thị cho một nhóm người dùng hoặc một ứng dụng.

Ví dụ:

| Vai trò | Phần dữ liệu cần thấy |
|---|---|
| Sinh viên | Hồ sơ cá nhân, lịch học, điểm cá nhân |
| Giảng viên | Danh sách lớp, điểm lớp phụ trách |
| Phòng đào tạo | Dữ liệu học vụ rộng hơn |
| Phòng tài chính | Học phí và thanh toán |
| Quản trị viên | Metadata, accounts, permissions, monitoring |

### 7.2. Ưu điểm

- Đơn giản hóa thông tin cho từng vai trò.
- Hỗ trợ least privilege và giảm lộ dữ liệu không cần thiết.
- Giúp giữ interface ổn định khi logical schema thay đổi.
- Hữu ích cho reports, dashboards, APIs và exports.

### 7.3. Hạn chế

- Quá nhiều views có thể khó quản lý.
- View phức tạp có thể tạo vấn đề hiệu năng.
- View không thay thế toàn bộ access-control policy.
- Cần quản lý dependency khi base tables thay đổi.

### 7.4. Khi dùng view schema?

```text
Các nhóm người dùng cần các góc nhìn dữ liệu khác nhau.
Cần che giấu cột nhạy cảm.
Cần tạo báo cáo hoặc API có cấu trúc ổn định.
Cần giảm ảnh hưởng của thay đổi logical schema tới consumers cũ.
```

![Khung nhìn mức ngoài (View / External Schema) theo từng vai trò](images/image-4.png)
> *Hình 5. View / External Schema theo vai trò.*

---

## 8. So sánh bốn mức schema

| Mức schema | Câu hỏi chính | Mục tiêu chính | Người dùng chính | Rủi ro nếu thiết kế kém |
|---|---|---|---|---|
| Conceptual | Hệ thống cần lưu gì? | Hiểu nghiệp vụ và dữ liệu | Stakeholders, analysts, designers | Thiếu hoặc hiểu sai yêu cầu |
| Logical | Dữ liệu được cấu trúc logic ra sao? | Integrity và tổ chức dữ liệu | Designers, developers, DBA | Dư thừa, quan hệ sai, logic khó mở rộng |
| Physical | Dữ liệu được lưu/truy cập thế nào? | Hiệu năng và storage | DBA, engineers | Query chậm, chi phí cao, khó scale |
| View/External | Ai được thấy dữ liệu nào? | Usability và access scope | Users, applications, analysts | Lộ dữ liệu, interface khó dùng, dependency phức tạp |

---

### Câu hỏi tự kiểm tra (Phần B)

**Câu B.1.** Phát biểu nào phân biệt chính xác bản chất giữa **Lược đồ cơ sở dữ liệu (*Database Schema*)** và **Thể hiện cơ sở dữ liệu (*Database Instance*)**?

- A. Database Schema là tập hợp các dòng dữ liệu thay đổi liên tục mỗi giây, còn Database Instance là bản thiết kế cố định của bảng.
- B. Database Schema là định nghĩa cấu trúc, kiểu dữ liệu và ràng buộc toàn vẹn tương đối ổn định theo thời gian; còn Database Instance là trạng thái tập dữ liệu thực tế lưu trong cơ sở dữ liệu tại một thời điểm xác định.
- C. Khi thực thi câu lệnh `INSERT` thêm một đơn hàng mới, Database Schema sẽ thay đổi còn Database Instance giữ nguyên.
- D. Database Schema chỉ tồn tại ở tầng giao diện người dùng, không được lưu trong từ điển dữ liệu của DBMS.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Lược đồ (*Schema*, hay *intension*) đóng vai trò bản thiết kế khung được lưu trong *System Catalog*, chỉ biến đổi khi thực thi các lệnh `DDL`; ngược lại thể hiện (*Instance*, hay *extension*) là ảnh chụp các bản ghi hiện hữu tại một thời điểm và biến đổi liên tục qua các thao tác `DML` (`INSERT/UPDATE/DELETE`).

</details>

---

<a id="sec-data-independence"></a>

# Phần C. Cơ chế Ánh xạ (Mapping) & Tính Độc lập Dữ liệu (Data Independence)

## 2. Data Independence là gì?

**Data Independence** hay **độc lập dữ liệu** là khả năng thay đổi schema hoặc cách tổ chức dữ liệu ở một mức mà không buộc các mức cao hơn hay các chương trình sử dụng dữ liệu phải thay đổi đáng kể.

Nói cách khác:

```text
Thay đổi cách lưu trữ hoặc tổ chức dữ liệu
→ không nhất thiết làm hỏng application, report, API hoặc user view.
```

Ví dụ:

```text
DBA tạo thêm index để tăng tốc query.
Portal sinh viên vẫn dùng giao diện và truy vấn nghiệp vụ như trước.
```

![Kiến trúc ba mức trừu tượng ANSI/SPARC và quan hệ Schema – Instance](images/image-1.png)

### 2.1. Lợi ích

- Giảm chi phí bảo trì.
- Hỗ trợ tối ưu hiệu năng mà ít ảnh hưởng ứng dụng.
- Giúp schema phát triển theo yêu cầu nghiệp vụ.
- Hạn chế gián đoạn hệ thống.
- Tăng khả năng tái sử dụng application interfaces.
- Hỗ trợ hệ thống tồn tại lâu dài khi dữ liệu và workload thay đổi.

> Data Independence không phải lời hứa rằng **mọi** thay đổi đều không ảnh hưởng application. Nếu ứng dụng phụ thuộc trực tiếp vào thành phần bị đổi, vẫn cần sửa code hoặc duy trì compatibility layer.

---

## 3. Ôn lại ba mức kiến trúc

```text
View / External Level
        ↑
Logical / Conceptual Level
        ↑
Physical / Internal Level
```

| Mức | Mô tả ngắn |
|---|---|
| Internal | Chi tiết lưu trữ vật lý, file, index, access path |
| Conceptual | Cấu trúc logic tổng thể của database |
| External | Dữ liệu được nhìn thấy qua view, report, form, API hoặc giao diện vai trò |

Data Independence được hỗ trợ bởi các ánh xạ giữa các mức này.

---

## 4. Physical Data Independence

### 4.1. Khái niệm

**Physical Data Independence** là khả năng thay đổi internal schema mà không cần thay đổi conceptual schema.

Vì application và external views thường dựa trên conceptual schema hoặc interface ở mức cao hơn, chúng thường không cần thay đổi khi các tối ưu vật lý được thực hiện đúng cách.

### 4.2. Các thay đổi thường gặp

```text
Tạo hoặc thay đổi index
Thay đổi access path
Di chuyển data files
Chuyển dữ liệu từ HDD sang SSD
Nén dữ liệu
Partitioning hoặc reorganization
Thay đổi chiến lược lưu trữ
```

### 4.3. Ví dụ

```sql
CREATE INDEX idx_orders_customer
ON Orders(customer_id);
```

Application vẫn có thể thực hiện:

```sql
SELECT *
FROM Orders
WHERE customer_id = 101;
```

Việc thêm index thay đổi cách DBMS truy cập dữ liệu, nhưng không thay đổi ý nghĩa logic của dữ liệu trong `Orders`.

### 4.4. Internal–Conceptual Mapping

**Internal–Conceptual Mapping** là ánh xạ giữa:

```text
Internal schema
↕
Conceptual schema
```

Vai trò của ánh xạ này:

- DBMS biết cách biểu diễn cấu trúc conceptual bằng các cấu trúc lưu trữ vật lý.
- Khi storage organization thay đổi, DBMS có thể cập nhật mapping nội bộ.
- Conceptual schema và các application dùng nó ít bị ảnh hưởng.

![Ánh xạ mức vật lý – quan niệm và khung nhìn người dùng](images/image-2.png)

---

## 5. Logical Data Independence

### 5.1. Khái niệm

**Logical Data Independence** là khả năng thay đổi conceptual schema mà không buộc external schemas, views hoặc applications phải thay đổi đáng kể.

Đây là mục tiêu khó hơn vì logical schema gần với ý nghĩa dữ liệu mà application đang sử dụng.

### 5.2. Ví dụ thay đổi logic

```text
Thêm thuộc tính mới
Tạo quan hệ mới
Tách một cấu trúc dữ liệu thành nhiều cấu trúc
Gộp nhiều cấu trúc
Đổi tên thuộc tính
Loại bỏ thuộc tính
Thay đổi quy tắc dữ liệu
```

### 5.3. Ví dụ đơn giản

Ban đầu, application cần thông tin nhân viên:

```text
employee_id
full_name
department
```

Sau đó database bổ sung thêm `email`.

```sql
ALTER TABLE Employees
ADD email VARCHAR(100);
```

Nếu application không dùng `SELECT *`, không phụ thuộc vào số lượng cột cố định và không cần trường `email`, application cũ có thể tiếp tục hoạt động.

### 5.4. Compatibility view

Khi logical schema thay đổi, có thể duy trì một view hoặc interface tương thích.

```sql
CREATE VIEW EmployeeBasicView AS
SELECT employee_id,
       full_name,
       department
FROM Employees;
```

Application cũ sử dụng `EmployeeBasicView` có thể tiếp tục nhận tập dữ liệu quen thuộc.

### 5.5. External–Conceptual Mapping

**External–Conceptual Mapping** là ánh xạ giữa:

```text
External schemas / views
↕
Conceptual schema
```

Vai trò:

- Cho phép mỗi nhóm người dùng thấy cấu trúc phù hợp.
- Giúp duy trì interface tương thích khi conceptual schema thay đổi.
- Hỗ trợ giảm tác động của thay đổi logic lên reports, applications và APIs.

![Ánh xạ mức ngoài – quan niệm và ví dụ ba mức trừu tượng](images/image-3.png)

---

## 6. So sánh hai loại Data Independence

| Tiêu chí | Physical Data Independence | Logical Data Independence |
|---|---|---|
| Mức thay đổi | Internal schema | Conceptual schema |
| Mức cao hơn cần được bảo vệ | Conceptual schema, external views, applications | External views, applications |
| Ví dụ | Tạo index, đổi storage, nén dữ liệu | Thêm cột, tách/gộp cấu trúc, tạo compatibility view |
| Mục tiêu | Tối ưu lưu trữ và hiệu năng | Cho phép model dữ liệu tiến hóa |
| Độ khó | Thường dễ hơn | Thường khó hơn |
| Rủi ro ảnh hưởng application | Thấp hơn nếu DBMS che giấu tốt | Cao hơn nếu app phụ thuộc trực tiếp schema |

---

---

## 7. Vì sao Logical Data Independence khó hơn?

Logical changes thường có khả năng ảnh hưởng trực tiếp đến ý nghĩa hoặc hình dạng dữ liệu mà application dùng.

Ví dụ các tình huống rủi ro:

```text
Application dùng SELECT *
ORM mapping phụ thuộc chặt vào schema
Export file yêu cầu cột theo thứ tự cố định
API contract bị thay đổi
Tên cột bị đổi
Một table bị tách thành nhiều table
Quy tắc nghiệp vụ thay đổi ý nghĩa của dữ liệu
```

Do đó, Logical Data Independence thường cần thêm:

```text
Compatibility views
API versioning
Data transformation layer
Migration plan
Regression tests
Deprecation policy
```

---

---

### Câu hỏi tự kiểm tra & Bài tập ngắn (Phần C)

**Câu C.1.** Vì sao trong kỹ thuật cơ sở dữ liệu, việc đảm bảo **Tính độc lập dữ liệu mức logic (*Logical Data Independence*)** khó thực hiện hơn nhiều so với **Tính độc lập dữ liệu mức vật lý (*Physical Data Independence*)**?

- A. Vì các hệ quản trị cơ sở dữ liệu hiện đại không cho phép sửa đổi cấu trúc bảng sau khi đã khởi tạo.
- B. Vì thay đổi mức vật lý (như tạo chỉ mục, đổi ổ đĩa) được DBMS ẩn hoàn toàn bên dưới bộ tối ưu hóa truy vấn; trong khi thay đổi mức logic (như tách bảng, đổi tên/kiểu cột) tác động trực tiếp tới cấu trúc và ngữ nghĩa mà câu lệnh SQL của ứng dụng, ORM, báo cáo và API đang tham chiếu.
- C. Vì mức vật lý do người dùng cuối trực tiếp lập trình trên giao diện Web.
- D. Vì tính độc lập dữ liệu mức vật lý bắt buộc phải viết lại toàn bộ mã nguồn giao diện mỗi khi tạo thêm chỉ mục.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Khi thay đổi cấu trúc mức vật lý, chỉ cần cập nhật ánh xạ *Internal–Conceptual* bên trong DBMS và mọi câu lệnh SQL mức logic vẫn giữ nguyên hiệu lực. Ngược lại, khi thay đổi lược đồ mức quan niệm, nếu không xây dựng lớp khung nhìn tương thích (*Compatibility View*) hoặc điều chỉnh ánh xạ *External–Conceptual*, các truy vấn ứng dụng phụ thuộc trực tiếp vào tên bảng/cột cũ sẽ phát sinh lỗi.

</details>

**Bài tập ngắn C.1.** Hãy phân loại bốn thao tác quản trị sau thành thay đổi liên quan đến **Physical Data Independence** hoặc **Logical Data Independence**: (1) Bổ sung chỉ mục B+Tree trên cột `order_date`; (2) Di chuyển tệp dữ liệu từ ổ HDD sang phân vùng NVMe SSD; (3) Tách cột `full_address` của bảng `Customers` thành bảng mới `CustomerAddresses(address_id, customer_id, street, city)`; (4) Bật chế độ nén trang dữ liệu (*page compression*) cho bảng lịch sử giao dịch.

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

- **Physical Data Independence:** (1) Bổ sung chỉ mục B+Tree, (2) Di chuyển tệp dữ liệu sang ổ SSD, và (4) Nén trang dữ liệu vật lý — cả ba thao tác chỉ thay đổi tổ chức lưu trữ/đường dẫn truy xuất ở mức *Internal*, không làm thay đổi định nghĩa bảng và cột ở mức *Conceptual*.
- **Logical Data Independence:** (3) Tách thuộc tính địa chỉ thành bảng quan hệ mới — đây là thay đổi cấu trúc lược đồ mức *Conceptual*, đòi hỏi sử dụng *Compatibility View* hoặc cập nhật tầng truy cập dữ liệu để không làm gián đoạn ứng dụng cũ.

</details>

---

<a id="sec-schema-models"></a>

# Phần D. Các Mô hình Biểu diễn Lược đồ (Schema Models)

## 9. Các mô hình schema phổ biến

Các mô hình sau không phải luôn cạnh tranh trực tiếp. Chúng phục vụ các dạng dữ liệu và workload khác nhau:

```text
Flat model
Hierarchical model
Network/graph-oriented model
Relational model
Star schema
Snowflake schema
```

![Tổng quan các mô hình biểu diễn lược đồ dữ liệu](images/image-5.png)
>  *Hình 6. Bản đồ các mô hình schema.*

---

## 10. Flat Model

### 10.1. Đặc điểm

Flat model lưu dữ liệu trong một bảng phẳng hoặc file tabular.

Ví dụ:

```text
StudentID | FullName | Major | AdvisorName | AdvisorEmail
S001      | An       | IS    | Nguyen A    | a@example.edu
```

### 10.2. Ưu điểm

- Dễ hiểu và triển khai nhanh.
- Hợp với danh sách nhỏ, import/export CSV hoặc dữ liệu tạm.
- Ít cần join.
- Phù hợp cho prototype hoặc reporting snapshot đơn giản.

### 10.3. Hạn chế

- Dễ lặp dữ liệu.
- Dễ phát sinh inconsistency khi cùng thông tin được sửa ở nhiều rows.
- Khó biểu diễn many-to-many hoặc dữ liệu có quan hệ phức tạp.
- Khó kiểm soát integrity khi dữ liệu lớn lên.

### 10.4. Khi nên chọn?

```text
Dữ liệu nhỏ.
Quan hệ dữ liệu đơn giản.
Mục đích chính là import/export, staging hoặc snapshot.
Không cần cập nhật nhiều và không cần quản lý quan hệ phức tạp.
```

**Không nên chọn** làm schema vận hành chính khi hệ thống có nhiều thực thể, thay đổi thường xuyên hoặc nhiều quan hệ.

---

## 11. Hierarchical Model

### 11.1. Đặc điểm

Hierarchical model tổ chức dữ liệu theo cây cha–con. Mỗi node con thường có một parent chính.

Ví dụ:

```text
University
├── Faculty
│   ├── Department
│   │   ├── Lecturer
│   │   └── Course
```

### 11.2. Ưu điểm

- Tự nhiên cho dữ liệu có hierarchy cố định.
- Dễ điều hướng theo đường dẫn cha–con.
- Có thể hiệu quả cho các truy vấn dạng subtree.
- Phù hợp với menu, taxonomy, organizational chart hoặc category tree.

### 11.3. Hạn chế

- Không tự nhiên cho many-to-many.
- Khó khi một node cần nhiều parent.
- Thay đổi cấu trúc cây có thể phức tạp.
- Có thể tạo duplication hoặc logic đặc biệt để biểu diễn liên kết chéo.

### 11.4. Khi nên chọn?

```text
Quan hệ chủ yếu là one-to-many.
Cấu trúc có root và hierarchy ổn định.
Truy vấn thường đi từ parent xuống children hoặc ngược lại.
Quan hệ chéo ít quan trọng.
```

---

## 12. Network / Graph-oriented Model

### 12.1. Đặc điểm

Network/graph-oriented model biểu diễn nodes và các liên kết phức tạp. Một node có thể có nhiều parent và nhiều child.

### 12.2. Ưu điểm

- Biểu diễn many-to-many tự nhiên hơn hierarchical model.
- Phù hợp với dữ liệu có nhiều mối liên kết.
- Hỗ trợ các truy vấn traversal nhiều bước.
- Hữu ích khi relationships quan trọng hơn attributes đơn lẻ.

### 12.3. Hạn chế

- Khó hiểu và khó bảo trì nếu link structure phức tạp.
- Coupling cao với cách điều hướng dữ liệu.
- Không phải lựa chọn mặc định cho CRUD business applications.
- Cần cân nhắc graph database hiện đại nếu traversal là workload trung tâm.

### 12.4. Khi nên chọn?

```text
Mối quan hệ là dữ liệu trung tâm.
Có truy vấn nhiều bước theo liên kết.
Ví dụ: recommendation, fraud detection, knowledge graph, social network.
```

---

## 13. Relational Model

### 13.1. Đặc điểm

Relational model tổ chức dữ liệu thành tables có rows và columns, liên kết qua keys và constraints.

### 13.2. Ưu điểm

- Mô hình hóa rõ ràng, trưởng thành và phổ biến.
- Hỗ trợ transactions và integrity constraints tốt.
- SQL mạnh cho CRUD, reporting và joins.
- Hệ sinh thái tooling, backup, security và administration phong phú.
- Phù hợp nhiều hệ thống nghiệp vụ có dữ liệu có cấu trúc.

### 13.3. Hạn chế

- Schema rigidity có thể làm thay đổi cấu trúc cần migration cẩn thận.
- Join nhiều bảng lớn có thể cần thiết kế và indexing tốt.
- Không phải lựa chọn tự nhiên nhất cho graph traversal sâu hoặc document rất biến đổi.
- Scale-out có thể phức tạp hơn trong một số workload cực lớn.

### 13.4. Khi nên chọn?

Relational model thường là lựa chọn khởi đầu hợp lý khi:

```text
Cần giao dịch chính xác.
Có nhiều quy tắc và quan hệ dữ liệu.
Cần báo cáo, joins và SQL.
Cần audit, quyền truy cập và dữ liệu nhất quán.
Hệ thống là ERP, banking, order management, education hoặc HR.
```
![Mô hình lược đồ quan hệ chuẩn hóa (Relational Schema)](images/image-7.png)
>*Hình 7. Relational Schema cho hệ thống vận hành.*

---

## 14. Star Schema

### 14.1. Đặc điểm

Star schema dùng trong analytics/data warehouse:

```text
Fact table ở trung tâm
Dimension tables kết nối trực tiếp xung quanh
```

Ví dụ:

```text
             DimDate
                |
DimProduct — FactSales — DimCustomer
                |
             DimStore
```

### 14.2. Ưu điểm

- Dễ hiểu với analyst và BI tools.
- Query aggregate thường đơn giản.
- Ít join hơn snowflake schema.
- Phù hợp dashboard, OLAP và báo cáo theo dimensions.
- Dimension denormalized có thể giúp đọc nhanh hơn.

### 14.3. Hạn chế

- Dimension có thể bị lặp dữ liệu.
- Không nên dùng trực tiếp làm schema vận hành cho CRUD transactions.
- Cần ETL/ELT và governance để fact/dimension nhất quán.
- Nếu dimension rất lớn hoặc thay đổi phức tạp, cần thiết kế kỹ.

### 14.4. Khi nên chọn?

```text
Mục tiêu chính là phân tích và reporting.
Queries chủ yếu aggregate theo thời gian, sản phẩm, khách hàng, khu vực.
Người dùng cần hiểu mô hình nhanh.
Ưu tiên tốc độ đọc/dashboard hơn tối ưu hóa cập nhật transactional.
```

![Mô hình lược đồ hình sao (Star Schema) trong kho dữ liệu](images/image-8.png)

>*Hình 8. Star Schema cho phân tích doanh thu.*

---

## 15. Snowflake Schema

### 15.1. Đặc điểm

Snowflake schema cũng có fact table ở trung tâm nhưng chuẩn hóa dimensions thành nhiều bảng liên quan.

Ví dụ:

```text
FactSales
  ├── DimProduct
  │      ├── DimCategory
  │      └── DimBrand
  ├── DimCustomer
  └── DimDate
```

### 15.2. Ưu điểm

- Giảm redundancy trong dimensions.
- Giúp quản trị các hierarchy dùng chung rõ hơn.
- Hữu ích khi dimension lớn, có nhiều cấp hoặc được tái sử dụng.
- Có thể hỗ trợ data governance tốt hơn cho master data.

### 15.3. Hạn chế

- Nhiều joins hơn star schema.
- Khó hiểu hơn với người mới và analyst.
- BI query có thể phức tạp hơn.
- Tối ưu hiệu năng cần cẩn thận nếu dashboard dày đặc.

### 15.4. Khi nên chọn?

```text
Dimensions có hierarchy phức tạp hoặc dùng chung.
Cần giảm redundancy ở dimensions.
Có yêu cầu governance/master-data rõ.
Team có năng lực quản lý mô hình nhiều tables hơn.
Tăng số joins là trade-off chấp nhận được.
```

![Mô hình lược đồ bông tuyết (Snowflake Schema)](images/image-9.png)

> *Hình 9. So sánh Star Schema và Snowflake Schema.*

---

## 16. Bảng so sánh và chọn schema

| Mô hình | Điểm mạnh | Hạn chế chính | Chọn khi | Không nên chọn khi |
|---|---|---|---|---|
| Flat | Đơn giản, nhanh, ít join | Dễ lặp và sai lệch dữ liệu | Dữ liệu nhỏ, staging, snapshot | Nghiệp vụ nhiều quan hệ/cập nhật |
| Hierarchical | Tự nhiên cho tree | Khó many-to-many | Taxonomy, menu, org chart | Quan hệ chéo phức tạp |
| Network/graph-oriented | Mạnh cho liên kết nhiều bước | Khó quản lý nếu graph phức tạp | Social, fraud, recommendation | CRUD/reporting thông thường |
| Relational | Integrity, transactions, SQL, ecosystem | Migration/join/scale cần thiết kế kỹ | OLTP, nghiệp vụ, reporting có cấu trúc | Graph traversal sâu hoặc schema rất biến đổi |
| Star | Dễ BI/OLAP, đọc aggregate tốt | Redundancy dimension, không phải OLTP model | Warehouse, dashboards | Ghi transaction thường xuyên |
| Snowflake | Giảm redundancy, hierarchy rõ | Nhiều joins, phức tạp hơn | Warehouse với dimensions phức tạp | Dashboard đơn giản cần ít joins |

---

## 17. Khung ra quyết định: tại sao chọn schema này?

Không nên chọn schema chỉ vì “đây là mô hình phổ biến”. Hãy trả lời theo thứ tự.

### 17.1. Workload chính là gì?

```text
OLTP: nhiều insert/update, cần transactions và integrity
OLAP: nhiều aggregate, scan lịch sử, dashboard
Graph traversal: đi theo nhiều tầng quan hệ
Staging/import: xử lý file hoặc dữ liệu tạm
```

### 17.2. Dữ liệu có cấu trúc và quan hệ ra sao?

```text
Mostly tabular, có rules rõ → relational
Tree rõ, parent-child ổn định → hierarchical
Relationships là trung tâm → graph/network-oriented
Facts + dimensions cho analytics → star/snowflake
```

### 17.3. Query pattern nào quan trọng?

```text
Nhiều joins + transactions → relational
Aggregate theo dimensions → star
Dimension hierarchy sâu + governance → snowflake
Traversal nhiều bước → graph-oriented
```

### 17.4. Trade-off nào chấp nhận được?

| Ưu tiên | Hướng lựa chọn thường gặp |
|---|---|
| Data integrity và transactions | Relational |
| Dễ hiểu cho BI users | Star |
| Giảm redundancy dimension | Snowflake |
| Điều hướng parent-child | Hierarchical |
| Phân tích liên kết sâu | Network/graph |
| Đơn giản cho file tạm | Flat |

### 17.5. Câu hỏi kiểm tra cuối

1. Schema có hỗ trợ các query quan trọng nhất không?
2. Schema có kiểm soát được dữ liệu sai hoặc mâu thuẫn không?
3. Team có đủ năng lực vận hành schema này không?
4. Việc mở rộng 12–24 tháng tới có làm schema khó quản lý không?
5. Có cần tách OLTP schema khỏi analytics schema không?

> Một hệ thống lớn thường dùng **nhiều schema cho nhiều mục đích**: relational schema cho vận hành và star/snowflake schema cho warehouse/analytics.

![Khung tiêu chí lựa chọn mô hình lược đồ theo đặc trưng tải](images/image-10.png)
> *Hình 10. Khung ra quyết định chọn schema.*

---

### Câu hỏi tự kiểm tra (Phần D)

**Câu D.1.** Sự khác biệt cấu trúc cơ bản giữa **Lược đồ Hình sao (*Star Schema*)** và **Lược đồ Bông tuyết (*Snowflake Schema*)** trong thiết kế kho dữ liệu phân tích (*Data Warehouse*) là gì?

- A. Star Schema không có bảng sự kiện trung tâm (*Fact Table*), còn Snowflake Schema chỉ gồm duy nhất một bảng phẳng.
- B. Trong Star Schema, các bảng chiều (*Dimension Tables*) được phi chuẩn hóa thành một cấp kết nối trực tiếp với bảng Fact để giảm số phép nối (`JOIN`); trong khi ở Snowflake Schema, các bảng chiều được chuẩn hóa phân tách thành nhiều cấp phân nhánh nhằm giảm dư thừa thuộc tính chiều.
- C. Star Schema chỉ dùng cho giao dịch rút tiền ATM (OLTP), còn Snowflake Schema chỉ dùng cho tệp cấu hình văn bản.
- D. Snowflake Schema luôn yêu cầu ít phép nối bảng hơn Star Schema trong cùng một truy vấn báo cáo.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** *Star Schema* ưu tiên tốc độ truy vấn tổng hợp và tính trực quan cho công cụ BI nhờ giữ các bảng chiều phẳng (1 bước `JOIN` từ bảng Fact); *Snowflake Schema* chuẩn hóa các bảng chiều phân cấp (ví dụ `Product` $ightarrow$ `Category` $ightarrow$ `Department`) giúp tiết kiệm không gian và dễ quản trị chiều phức tạp nhưng phát sinh nhiều phép `JOIN` hơn.

</details>

---

<a id="sec-case-study"></a>

# Phần E. Phân tích Tình huống Tiến hóa Lược đồ trong Hệ thống Thực tiễn

## 8. Ví dụ tổng hợp: hệ thống bán hàng

### 8.1. Physical change

DBA thêm index để tối ưu tìm đơn hàng theo khách hàng.

```text
Thay đổi: index/access path
Loại: Physical Data Independence
Application: thường không cần thay đổi
```

### 8.2. Logical change

Hệ thống tách địa chỉ khách hàng thành một cấu trúc riêng để quản lý nhiều địa chỉ.

```text
Thay đổi: conceptual schema
Loại: Logical Data Independence
Application: có thể cần sửa nếu đang đọc trực tiếp cấu trúc cũ
Giảm ảnh hưởng: tạo compatibility view hoặc API adapter
```

### 8.3. Cách đánh giá trước khi thay đổi

1. Thành phần nào đang dùng schema bị thay đổi?
2. Có report, API, ETL hoặc export nào phụ thuộc không?
3. Có thể giữ interface cũ qua view hoặc adapter không?
4. Có cần chạy migration dữ liệu không?
5. Có regression tests cho application không?

---

### Câu hỏi tự kiểm tra & Bài tập ngắn (Phần E)

**Câu E.1.** Khi đội ngũ kỹ thuật cần tách một bảng nghiệp vụ lớn thành hai bảng chuẩn hóa hơn nhưng chưa thể nâng cấp đồng thời các dịch vụ báo cáo cũ đang truy vấn tên bảng cũ, kỹ thuật nào ở mức *External / View* giúp duy trì hoạt động liên tục trong giai đoạn chuyển tiếp?

- A. Xóa ngay bảng cũ và ngừng toàn bộ dịch vụ báo cáo cho tới khi viết lại xong mã nguồn.
- B. Xây dựng một **Khung nhìn tương thích (*Compatibility View*)** mang tên giao diện cũ, bên trong thực hiện phép nối (`JOIN`) hai bảng mới để trả về đúng tập cột mà các báo cáo cũ đang kỳ vọng.
- C. Chỉ thay đổi dung lượng bộ nhớ RAM của máy chủ mà không định nghĩa ánh xạ dữ liệu.
- D. Chuyển toàn bộ cơ sở dữ liệu về các tệp văn bản rời rạc.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** *Compatibility View* hiện thực hóa trực tiếp ánh xạ *External–Conceptual*, cho phép giữ ổn định hợp đồng dữ liệu đầu ra cho các hệ thống tiêu thụ chỉ đọc (*read-only consumers*) trong khi lược đồ mức quan niệm bên dưới đã được tái cấu trúc.

</details>

**Bài tập ngắn E.1.** Một hệ thống đang vận hành có các thành phần viết câu lệnh `SELECT * FROM Customers` và xuất tệp CSV cố định theo đúng thứ tự 8 cột. Khi nhóm phát triển thực hiện `ALTER TABLE Customers ADD email_verified BOOLEAN`, hãy chỉ ra rủi ro phát sinh và quy tắc viết truy vấn chuẩn để nâng cao tính độc lập dữ liệu mức logic.

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

- **Rủi ro phát sinh:** Truy vấn `SELECT *` sẽ tự động trả về 9 cột thay vì 8 cột, làm lệch cấu trúc hoặc gây lỗi bộ phân tích tệp CSV cố định 8 cột ở hệ thống tích hợp phía sau.
- **Quy tắc khắc phục:** Tuyệt đối tránh dùng `SELECT *` trong mã nguồn ứng dụng và tiến trình tích hợp dữ liệu; luôn liệt kê tường minh danh sách tên cột cần lấy hoặc truy xuất thông qua `VIEW` / hợp đồng API có kiểm soát phiên bản.

</details>

---

# Phần F. Tổng kết Bài học

## Tóm tắt Bài học

1. **Kiến trúc ba mức ANSI/SPARC** là nền tảng cốt lõi của mọi hệ quản trị CSDL hiện đại, giải quyết triệt để bài toán phụ thuộc dữ liệu của hệ thống tệp truyền thống.
2. **Ba mức trừu tượng:**
   - **Internal / Physical Level:** Trả lời *"Dữ liệu được lưu trữ như thế nào trên đĩa?"* (file, block, b-tree index, compression). Do DBA và Storage Engine quản lý.
   - **Conceptual / Logical Level:** Trả lời *"Dữ liệu nào được lưu và quan hệ giữa chúng là gì?"* (bảng, cột, khóa chính, khóa ngoại, ràng buộc toàn vẹn). Do Database Designer và Backend Developer quản lý.
   - **External / View Level:** Trả lời *"Người dùng và ứng dụng cần nhìn thấy dữ liệu dưới dạng nào?"* (views, forms, reports, API responses). Phục vụ người dùng cuối và lập trình viên Frontend/API.
3. **Schema vs Instance:**
   - **Schema (Lược đồ):** Là bản vẽ thiết kế cấu trúc, hiếm khi thay đổi.
   - **Instance (Thể hiện / Trạng thái):** Là dữ liệu cụ thể tại một thời điểm, liên tục biến đổi qua các thao tác INSERT/UPDATE/DELETE.
4. **Data Independence (Tính độc lập dữ liệu):**
   - **Physical Data Independence:** Thay đổi ở Physical Schema (thêm index, phân vùng ổ đĩa) không làm thay đổi Conceptual Schema hay mã nguồn ứng dụng.
   - **Logical Data Independence:** Thay đổi ở Conceptual Schema (thêm bảng, tách cột) không làm gián đoạn External Schemas hay ứng dụng cũ nếu dùng view tương thích.
   - **Tính độc lập logic khó hơn nhiều** vì liên quan trực tiếp đến ngữ nghĩa nghiệp vụ và logic truy vấn của ứng dụng.
5. **Mô hình Schema:** Tùy thuộc vào Workload (OLTP cần chuẩn hóa với Relational Model; OLAP cần tối ưu truy vấn tổng hợp với Star/Snowflake Schema).

## Từ khóa Thuật ngữ

- `ANSI/SPARC Architecture`: Kiến trúc 3 mức chuẩn của hệ quản trị CSDL.
- `Internal / Physical Level`: Mức vật lý, lưu trữ thực tế trên thiết bị phần cứng.
- `Conceptual / Logical Level`: Mức quan niệm / logic của toàn bộ CSDL.
- `External / View Level`: Mức ngoài / khung nhìn dành riêng cho từng đối tượng sử dụng.
- `Database Schema`: Lược đồ CSDL (cấu trúc cố định).
- `Database Instance`: Thể hiện CSDL (dữ liệu biến thiên theo thời gian).
- `Internal–Conceptual Mapping`: Ánh xạ vật lý - quan niệm.
- `External–Conceptual Mapping`: Ánh xạ ngoài - quan niệm.
- `Physical Data Independence`: Độc lập dữ liệu vật lý.
- `Logical Data Independence`: Độc lập dữ liệu logic.
- `Compatibility View`: View tương thích giữ giao diện cũ cho ứng dụng khi sửa đổi bảng gốc.
- `Star Schema / Snowflake Schema`: Lược đồ hình sao và bông tuyết dùng trong kho dữ liệu (Data Warehouse).

---

[← Quay lại Trang chủ / Back to Homepage](../../../index.md)