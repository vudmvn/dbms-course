---
title: "Bài giảng: Introduction to DBMS – Hệ quản trị cơ sở dữ liệu"
author: "Tên giảng viên"
duration: "120m"
difficulty: "Beginner"
prerequisites:
  - "Biết sử dụng máy tính và khái niệm file/folder"
  - "Không yêu cầu kiến thức SQL trước đó"
summary: "Bài nhập môn về cơ sở dữ liệu và DBMS: khái niệm, vai trò, hạn chế của hệ thống file, thành phần của ứng dụng DBMS, các loại DBMS, nhóm ngôn ngữ dữ liệu ở mức khái quát và ứng dụng thực tế."
---

[← Quay lại Trang chủ / Back to Homepage](../../../index.md)

# Bài giảng: Introduction to DBMS – Hệ quản trị cơ sở dữ liệu

> **Tài liệu học tập liên quan:**  
> **[Bài tập Tương tác & Phân tích Tình huống (HTML)](introduction-to-dbms.html)** · **Slides Bài giảng:** **[Tiếng Việt](slides/gioi_thieu_csdl_vi_beamer.pdf)** / **[English](slides/gioi_thieu_csdl_en_beamer.pdf)** · **[Trung tâm Chương 1](../introduction.html)**

## Tài liệu tham khảo

- [GeeksforGeeks – Introduction of DBMS](https://www.geeksforgeeks.org/dbms/introduction-of-dbms-database-management-system-set-1/)
- [MySQL Reference Manual – Introduction](https://dev.mysql.com/doc/refman/8.4/en/introduction.html)

> Đây là **bài giới thiệu DBMS**. Bài không đi sâu vào thiết kế table, primary key, foreign key, ERD, chuẩn hóa, SQL syntax, transaction implementation hay index. Các nội dung này được học ở các bài tiếp theo.
>
> Đây là một bài giảng nhập môn duy nhất cho phần Introduction to DBMS.

---

<a id="sec-objectives"></a>

## 1. Mục tiêu học tập

Sau khi hoàn thành bài này, sinh viên có thể:

1. Mô tả database và DBMS bằng ngôn ngữ của mình.
2. Giải thích DBMS là lớp trung gian giữa người dùng/ứng dụng và dữ liệu.
3. Phân tích các hạn chế của hệ thống lưu dữ liệu bằng file rời rạc.
4. Nhận diện sáu thành phần của một ứng dụng dựa trên DBMS.
5. Phân biệt ở mức khái quát các loại DBMS phổ biến.
6. Biết các nhóm thao tác dữ liệu cơ bản: định nghĩa dữ liệu, cập nhật dữ liệu, truy vấn, kiểm soát quyền và transaction.
7. Liên hệ DBMS với các lĩnh vực như ngân hàng, thương mại điện tử, giáo dục, y tế và phân tích dữ liệu.
8. Chuẩn bị kiến thức nền cho các bài học sau về mô hình dữ liệu và SQL.

---

## 2. Đặt vấn đề: Vai trò của dữ liệu trong các hệ thống thông tin

Trong hoạt động vận hành hằng ngày, người dùng và tổ chức liên tục tương tác với các hệ thống thông tin dựa trên dữ liệu:

```text
Đăng nhập hệ thống học tập
-> kiểm tra tài khoản và quyền sử dụng.

Đăng ký học phần
-> tra cứu thông tin sinh viên, lớp học phần và tình trạng đăng ký.

Mua hàng trực tuyến
-> xem sản phẩm, giỏ hàng, đơn hàng và thanh toán.

Chuyển tiền
-> kiểm tra thông tin tài khoản và ghi nhận giao dịch.

Đặt lịch khám
-> tra cứu bệnh nhân, bác sĩ, lịch hẹn và hồ sơ khám.
```

Các hệ thống thông tin trên đặt ra những yêu cầu kỹ thuật vượt quá khả năng lưu trữ của các tệp đơn lẻ:

- Lưu dữ liệu có tổ chức.
- Cho nhiều người sử dụng cùng lúc.
- Kiểm soát ai được xem hoặc thay đổi thông tin.
- Giữ dữ liệu đúng và nhất quán.
- Hỗ trợ khôi phục khi xảy ra lỗi.
- Tìm kiếm thông tin nhanh khi dữ liệu tăng lên.

Đó là lý do DBMS xuất hiện.


---

<a id="sec-concepts"></a>

## 3. Database, DBMS và RDBMS

### 3.1. Database là gì?

**Database** hay **cơ sở dữ liệu** là tập dữ liệu có tổ chức, được lưu trữ để có thể tìm kiếm, cập nhật và quản lý.

Ví dụ trong hệ thống quản lý sinh viên, database có thể lưu:

```text
Thông tin sinh viên
Thông tin môn học
Thông tin lớp học phần
Thông tin lịch học
Thông tin đăng ký
Thông tin điểm
Thông tin học phí
```

Database không chỉ là một file đơn lẻ. Nó là một tập dữ liệu được tổ chức theo quy tắc và được DBMS quản lý.

### 3.2. DBMS là gì?

**DBMS – Database Management System** là phần mềm hỗ trợ tạo, lưu trữ, truy vấn, cập nhật, bảo vệ và quản lý database.

Ví dụ:

```text
MySQL
PostgreSQL
Oracle Database
Microsoft SQL Server
SQLite
MongoDB
Redis
Cassandra
```

DBMS đóng vai trò cầu nối:

```text
Người dùng / Ứng dụng
        |
        v
      DBMS
        |
        v
    Database / Storage
```

![DBMS là cầu nối giữa ứng dụng và dữ liệu](images/image.png)

### 3.3. DBMS làm gì?

| Năng lực | Ý nghĩa khái quát |
|---|---|
| Lưu trữ dữ liệu | Tổ chức dữ liệu để có thể sử dụng lâu dài |
| Cập nhật dữ liệu | Thêm, sửa hoặc xóa thông tin khi nghiệp vụ thay đổi |
| Truy vấn dữ liệu | Tìm kiếm, lọc, tổng hợp và báo cáo |
| Quản lý đồng thời | Điều phối nhiều người/ứng dụng cùng truy cập |
| Bảo mật | Quản lý tài khoản, vai trò và quyền |
| Khôi phục | Hỗ trợ backup, recovery và vận hành khi xảy ra sự cố |
| Quản lý metadata | Lưu thông tin mô tả cấu trúc và đối tượng dữ liệu |
| Hỗ trợ hiệu năng | Tối ưu cách truy cập dữ liệu khi quy mô tăng |

### 3.4. RDBMS là gì?

**RDBMS – Relational Database Management System** là một nhóm DBMS tổ chức dữ liệu chủ yếu theo các bảng có hàng và cột.

Ví dụ RDBMS:

```text
MySQL
PostgreSQL
Oracle Database
Microsoft SQL Server
SQLite
```

RDBMS phù hợp với nhiều hệ thống nghiệp vụ có dữ liệu rõ ràng và cần báo cáo, quản lý giao dịch hoặc kiểm soát dữ liệu chặt chẽ.

### 3.5. Phân biệt nhanh

| Khái niệm | Là gì? | Ví dụ |
|---|---|---|
| Data | Thông tin được lưu và sử dụng | Tên sinh viên, đơn hàng, điểm |
| Database | Tập dữ liệu có tổ chức | `university_db` |
| DBMS | Phần mềm quản lý database | MySQL |
| RDBMS | DBMS theo mô hình bảng/quan hệ | PostgreSQL, MySQL |
| Application | Phần mềm người dùng tương tác | Cổng thông tin sinh viên |
| DB server | Máy/chương trình chạy DBMS | MySQL Server |

### 3.6. Câu hỏi tự kiểm tra (Mục 3)

**Câu 3.1.** Sự khác biệt cốt lõi giữa **Dữ liệu (*Data*)**, **Thông tin (*Information*)** và **Cơ sở dữ liệu (*Database*)** được xác định như thế nào?

- A. Data là phần mềm quản trị; Information là thiết bị lưu trữ vật lý; Database là giao diện người dùng cuối.
- B. Data là các sự kiện, ký hiệu thô chưa qua xử lý; Information là dữ liệu đã được xử lý và đặt trong ngữ cảnh có ý nghĩa; Database là tập hợp dữ liệu có tổ chức và liên kết logic được lưu trữ lâu dài.
- C. Ba thuật ngữ này hoàn toàn đồng nghĩa và có thể sử dụng thay thế nhau trong mọi tài liệu kỹ thuật.
- D. Database chỉ lưu trữ văn bản thuần túy, trong khi Data và Information chỉ áp dụng cho dữ liệu đa phương tiện.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Các giá trị đơn lẻ như `9.2` hoặc `SV01` là *Data*; khi được xử lý và gắn ngữ cảnh thành *"Sinh viên SV01 đạt điểm tổng kết 9.2"* thì tạo thành *Information*; còn tập hợp có cấu trúc gồm hồ sơ sinh viên, học phần và kết quả học tập được quản lý thống nhất là *Database*.

</details>


---

# Phần A. Vì sao không chỉ dùng file?

<a id="sec-file-vs-dbms"></a>

## 4. Hệ thống quản lý dữ liệu bằng file truyền thống

Trước khi dùng DBMS, tổ chức có thể lưu dữ liệu trong các file riêng:

```text
students.xlsx
student_scores.xlsx
hostel_students.csv
tuition_payment.xlsx
teachers.docx
courses.csv
```

Ví dụ trong một trường đại học:

```text
Phòng đào tạo:
    students.csv
    courses.csv
    enrollments.csv

Phòng tài chính:
    tuition.xlsx
    scholarships.xlsx

Ký túc xá:
    residents.csv
    rooms.csv

Khoa:
    class_list.xlsx
    grades.xlsx
```

Cách này có thể phù hợp khi dữ liệu rất nhỏ, ít người sử dụng và ít thay đổi. Khi quy mô tăng, nó tạo ra nhiều vấn đề.

### 4.1. Dư thừa dữ liệu

Cùng thông tin có thể xuất hiện ở nhiều file:

```text
students.csv:
    student_id, full_name, email, phone

tuition.xlsx:
    student_id, full_name, email, tuition_status

hostel_students.csv:
    student_id, full_name, phone, room_id
```

Hậu quả:

```text
- Tốn công cập nhật.
- Dễ tạo nhiều bản sao khác nhau.
- Khó biết đâu là nguồn thông tin chính xác.
- Tăng nguy cơ dữ liệu lỗi thời.
```

### 4.2. Dữ liệu không nhất quán

Giả sử sinh viên đổi email:

```text
students.csv:
    minh.new@example.edu.vn

tuition.xlsx:
    minh.old@example.edu.vn

hostel_students.csv:
    minh.personal@example.com
```

Câu hỏi đặt ra:

```text
Email nào đúng?
Bộ phận nào cần cập nhật?
Báo cáo nào đang dùng dữ liệu cũ?
```

### 4.3. Khó truy cập và tổng hợp dữ liệu

Một câu hỏi nghiệp vụ có thể cần dữ liệu từ nhiều nơi:

```text
“Tất cả sinh viên năm 3 chưa hoàn tất học phí
và đang đăng ký học phần Cơ sở dữ liệu là ai?”
```

Với file rời rạc, người dùng phải mở nhiều file, ghép thông tin thủ công, kiểm tra dòng bị lặp và xử lý dữ liệu thiếu.

DBMS hỗ trợ tổ chức dữ liệu để các yêu cầu tổng hợp như vậy có thể được xử lý nhất quán hơn.

### 4.4. Bảo mật yếu

File có thể bị:

```text
- Copy sang USB.
- Gửi qua email.
- Chỉnh sửa không có kiểm soát.
- Mở bởi người không có nhiệm vụ liên quan.
- Đặt password yếu hoặc không có password.
```

DBMS có thể hỗ trợ kiểm soát tài khoản, vai trò và quyền truy cập.

### 4.5. Khó hỗ trợ nhiều người dùng

Nhiều người cùng sửa một file có thể gây:

```text
- Ghi đè thay đổi của nhau.
- Nhiều phiên bản file khác nhau.
- Không biết ai đã sửa nội dung nào.
- File bị khóa hoặc lỗi.
```

### 4.6. Backup và recovery hạn chế

Nếu file bị xóa, hỏng hoặc ghi đè:

```text
- Có thể không có bản sao lưu.
- Có thể không rõ file nào cần khôi phục.
- Có thể chỉ còn bản backup cũ.
- Có thể mất dữ liệu cập nhật gần nhất.
```

### 4.7. Phụ thuộc vào định dạng file

Nếu application giả định một cột luôn nằm ở vị trí cố định trong file CSV, thay đổi cấu trúc file có thể làm application đọc sai dữ liệu.

DBMS giúp quản lý dữ liệu theo cấu trúc và metadata rõ hơn, giảm phụ thuộc trực tiếp vào layout file.


### 4.8. Trường hợp nào hệ thống tệp truyền thống vẫn phù hợp?

Mặc dù DBMS vượt trội trong việc quản lý dữ liệu nghiệp vụ phức tạp, hệ thống tệp (File System) vẫn giữ vai trò thiết yếu trong một số trường hợp chuyên biệt:

1. **Lưu trữ cá nhân và hệ điều hành:** Quản lý tài liệu, hình ảnh, video hằng ngày của người dùng (ví dụ: NTFS trên Windows, ext4 trên Linux, APFS trên macOS).
2. **Hệ thống nhúng và IoT:** Ghi nhật ký (log) thô của firmware trên bộ nhớ flash giới hạn tài nguyên mà không đòi hỏi engine SQL phức tạp.
3. **Phân phối nội dung tĩnh (Static Content & Media):** Lưu trữ và phục vụ streaming tệp video dung lượng lớn, tệp hình ảnh tĩnh (ví dụ: qua NFS, S3/Object Storage) nơi không đòi hỏi giao dịch ACID hay truy vấn liên kết bảng.

### 4.9. Bảng so sánh

| Tiêu chí | File-based system | DBMS |
|---|---|---|
| Nơi lưu data | Nhiều file rời rạc | Database có tổ chức |
| Dữ liệu lặp | Dễ cao | Có thể kiểm soát tốt hơn |
| Tính nhất quán | Khó kiểm soát | Có cơ chế hỗ trợ |
| Truy vấn phức tạp | Thường thủ công | Có query engine |
| Nhiều người dùng | Dễ xung đột | Có cơ chế điều phối |
| Security | File permissions đơn giản | User, role, privilege |
| Backup/recovery | Thường rời rạc | Có cơ chế DB-level |
| Mở rộng | Hạn chế | Tốt hơn tùy DBMS/architecture |

![So sánh file-based system với DBMS](images/image-1.png)

### 4.10. Câu hỏi tự kiểm tra & Bài tập ngắn (Mục 4)

**Câu 4.1.** Trong hệ thống xử lý tệp truyền thống, mối quan hệ nhân quả giữa **Dư thừa dữ liệu (*Data Redundancy*)** và **Không nhất quán dữ liệu (*Data Inconsistency*)** diễn ra như thế nào?

- A. Dư thừa dữ liệu là hiện tượng cùng một thông tin được lưu lặp lại trên nhiều tệp độc lập; điều này dẫn tới Không nhất quán dữ liệu khi một tệp được cập nhật nhưng các bản sao còn lại vẫn giữ giá trị cũ.
- B. Không nhất quán dữ liệu là giải pháp kỹ thuật nhằm triệt tiêu hiện tượng dư thừa dữ liệu trên ổ đĩa.
- C. Dư thừa dữ liệu biểu thị lỗi hỏng vật lý của thiết bị lưu trữ, còn Không nhất quán dữ liệu biểu thị lỗi xác thực mật khẩu.
- D. Hai hiện tượng này chỉ phát sinh trong hệ quản trị cơ sở dữ liệu quan hệ, không xuất hiện khi lưu trữ bằng tệp bảng tính rời rạc.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **A**
- **Giải thích:** Khi thông tin của cùng một thực thể bị nhân bản tại nhiều tệp thuộc các bộ phận khác nhau (*Redundancy*), bất kỳ thao tác cập nhật cục bộ nào không đồng bộ trên toàn bộ các tệp đều làm phát sinh trạng thái dữ liệu mâu thuẫn (*Inconsistency*).

</details>

**Bài tập ngắn 4.1.** Một cơ sở đào tạo đang lưu trữ ba tệp bảng tính độc lập gồm `student_info.xlsx`, `tuition.xlsx` và `dormitory.xlsx`; cả ba tệp đều chứa các cột `student_id`, `full_name`, `email` và `phone`. Hãy phân tích ngắn gọn:
1. Hai rủi ro kỹ thuật phát sinh khi cùng một nhóm thuộc tính xuất hiện trên cả ba tệp.
2. Hệ quả xảy ra khi sinh viên thay đổi địa chỉ `email` nhưng chỉ cập nhật tại tệp `student_info.xlsx`.
3. Cách thức DBMS khắc phục hạn chế trên khi hợp nhất quản lý dữ liệu.

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

1. **Hai rủi ro chính:** Phát sinh *dư thừa dữ liệu* (tốn tài nguyên và công sức nhập liệu lặp) và nguy cơ *truy cập đồng thời ghi đè* hoặc lộ thông tin do khó phân quyền chi tiết trên từng tệp.
2. **Hệ quả khi cập nhật cục bộ:** Gây *không nhất quán dữ liệu* — Phòng Tài vụ và Ban Quản lý Ký túc xá tiếp tục gửi thông báo học phí/nội trú về địa chỉ email cũ đã ngừng sử dụng.
3. **Giải pháp với DBMS:** Chuẩn hóa thông tin định danh sinh viên vào một bảng trung tâm duy nhất, liên kết với nghiệp vụ học phí và nội trú qua mã định danh `student_id`, kết hợp phân quyền truy xuất theo từng vai trò.

</details>


---

## 5. DBMS hỗ trợ giải quyết vấn đề như thế nào?

DBMS không tự động giải quyết mọi vấn đề, nhưng cung cấp nền tảng để tổ chức và vận hành dữ liệu tốt hơn.

| Vấn đề | DBMS có thể hỗ trợ |
|---|---|
| Dữ liệu bị lặp | Tổ chức dữ liệu tập trung hơn |
| Dữ liệu sai lệch | Quy tắc kiểm tra và quản lý thay đổi |
| Khó tìm thông tin | Ngôn ngữ truy vấn và query processing |
| Nhiều người cùng dùng | Concurrency control và transaction management |
| Quyền truy cập không rõ | User, role và privilege |
| Mất dữ liệu | Backup, recovery và logs |
| Hệ thống chậm | Tối ưu truy vấn và cơ chế hỗ trợ hiệu năng |

### 5.1. DBMS không thay thế thiết kế tốt

DBMS là hệ thống phần mềm thực thi các cơ chế quản trị dữ liệu, nhưng không thể tự động xác định thay con người các yêu cầu nghiệp vụ sau:

```text
- Tổ chức cần lưu dữ liệu nào.
- Dữ liệu nào nhạy cảm.
- Ai được quyền xem dữ liệu.
- Quy tắc nghiệp vụ nào cần áp dụng.
- Báo cáo nào thật sự cần thiết.
```

Những nội dung này cần được phân tích từ yêu cầu thực tế.

### 5.2. DBMS không tự tạo business rule đúng

Ví dụ một trường có thể có rule:

```text
Sinh viên không được đăng ký hai lớp bị trùng giờ.
```

DBMS có thể hỗ trợ triển khai rule, nhưng con người vẫn phải xác định rule rõ ràng trước.

### 5.3. Centralized control không nhất thiết là một máy

“Centralized control” nghĩa là dữ liệu được quản lý theo các quy tắc thống nhất. Hệ thống vẫn có thể dùng nhiều server, cloud service, bản sao dữ liệu hoặc cluster tùy nhu cầu.

### 5.4. Câu hỏi tự kiểm tra (Mục 5)

**Câu 5.1.** Nhận định nào phản ánh chính xác nhất khái niệm **Kiểm soát tập trung (*Centralized Control*)** và phạm vi vai trò của phần mềm DBMS?

- A. Centralized Control bắt buộc toàn bộ hệ thống phải triển khai trên một máy chủ vật lý duy nhất, đồng thời DBMS sẽ tự động xác lập mọi quy tắc nghiệp vụ cho tổ chức.
- B. Centralized Control biểu thị việc dữ liệu được quản trị theo lược đồ, quy tắc toàn vẹn và chính sách bảo mật thống nhất (dù hạ tầng vật lý có thể phân bổ trên nhiều máy chủ); đồng thời DBMS không thay thế vai trò phân tích và xác định quy tắc nghiệp vụ của con người.
- C. Khi đã triển khai DBMS thì tổ chức không cần xây dựng quy trình sao lưu dự phòng (*backup*) hay bố trí quản trị viên cơ sở dữ liệu (*DBA*).
- D. DBMS có khả năng tự động hiệu chỉnh mọi sai lệch về ngữ nghĩa nghiệp vụ mà không cần khai báo ràng buộc toàn vẹn.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** DBMS cung cấp cơ chế kỹ thuật tin cậy để cưỡng chế thực thi các quy tắc đã khai báo, nhưng chất lượng của hệ thống vẫn phụ thuộc trực tiếp vào tính đúng đắn của lược đồ dữ liệu, quy tắc nghiệp vụ và chính sách phân quyền do con người thiết kế.

</details>


---

# Phần B. Các thành phần của ứng dụng DBMS

<a id="sec-components"></a>

## 6. Sáu thành phần của một ứng dụng DBMS

Một ứng dụng database thường có sáu thành phần:

```text
1. Hardware
2. Software
3. Data
4. Procedures
5. Database access language
6. People
```

### 6.1. Hardware

Hardware là các thiết bị vật lý hỗ trợ lưu trữ, xử lý và truyền dữ liệu.

Ví dụ:

```text
- Máy chủ.
- CPU.
- RAM.
- SSD/HDD.
- Thiết bị mạng.
- Backup storage.
- Máy tính hoặc điện thoại của người dùng.
```

### 6.2. Software

Software gồm:

```text
- DBMS.
- Operating system.
- Application hoặc backend service.
- Client tools.
- Network software.
- Backup và monitoring tools.
```

### 6.3. Data

Data là lý do chính để DBMS tồn tại.

| Loại | Ý nghĩa | Ví dụ |
|---|---|---|
| Operational data | Dữ liệu nghiệp vụ dùng hằng ngày | Tên sinh viên, đơn hàng, số dư |
| Metadata | Dữ liệu mô tả dữ liệu | Tên đối tượng, kiểu dữ liệu, mô tả cấu trúc |

### 6.4. Procedures

Trong thành phần DBMS application, **procedures** là quy trình/hướng dẫn để sử dụng hệ thống đúng và nhất quán.

Ví dụ:

```text
- Quy trình tạo tài khoản.
- Quy trình reset password.
- Quy trình backup.
- Quy trình khôi phục thử nghiệm.
- Quy trình xử lý sự cố.
- Quy trình cấp và thu hồi quyền.
```

### 6.5. Database access language

Đây là tập lệnh/ngôn ngữ để ứng dụng hoặc người quản trị tương tác với database. Với hệ quản trị quan hệ, SQL là ngôn ngữ phổ biến.

Trong bài nhập môn này, chỉ cần hiểu rằng ngôn ngữ dữ liệu cho phép:

```text
- Định nghĩa dữ liệu.
- Thêm, sửa, xóa dữ liệu.
- Truy vấn dữ liệu.
- Quản lý quyền.
- Điều khiển transaction.
```

### 6.6. People

| Vai trò | Trách nhiệm chính |
|---|---|
| DBA | Cấu hình, backup, recovery, security, monitoring, performance |
| Database designer | Phân tích yêu cầu và tổ chức dữ liệu |
| Developer | Xây application và chức năng làm việc với dữ liệu |
| Data analyst | Reporting, dashboard và phân tích dữ liệu |
| End user | Sử dụng application để thực hiện nghiệp vụ |
| Security/operations team | Hỗ trợ hạ tầng, security và xử lý sự cố |

![Sáu thành phần của ứng dụng DBMS](images/image-2.png)


---

## 7. Mini case: hệ thống đăng ký học phần

Một hệ thống đăng ký học phần có thể được nhìn theo sáu thành phần.

### 7.1. Hardware

```text
- Application server.
- Database server.
- Network.
- Storage.
- Backup storage.
```

### 7.2. Software

```text
- Student portal.
- DBMS.
- Operating system.
- Backup tool.
- Monitoring tool.
```

### 7.3. Data

```text
Thông tin sinh viên
Thông tin môn học
Thông tin lớp học phần
Thông tin lịch học
Thông tin đăng ký
Thông tin điểm
```

### 7.4. Procedures

```text
- Mở và đóng đợt đăng ký.
- Backup trước giai đoạn cao điểm.
- Hỗ trợ người dùng khi gặp lỗi.
- Cấp quyền cho các nhóm người dùng.
- Khôi phục khi có sự cố.
```

### 7.5. People

```text
- Student.
- Lecturer.
- Registrar.
- DBA.
- Developer.
- Support staff.
```

### 7.6. Câu hỏi tự kiểm tra & Bài tập ngắn (Phần B)

**Câu 7.1.** Trong thành phần **Data** của môi trường hệ thống DBMS, **Siêu dữ liệu (*Metadata*)** khác biệt với **Dữ liệu nghiệp vụ (*Operational Data*)** ở phương diện nào?

- A. Metadata là tập hợp các bản sao lưu lịch sử đã hết hiệu lực, còn Operational Data là dữ liệu phát sinh trong ngày hiện tại.
- B. Metadata là dữ liệu mô tả cấu trúc lược đồ, kiểu dữ liệu, khóa và ràng buộc toàn vẹn (*"dữ liệu về dữ liệu"*), trong khi Operational Data là các bản ghi phản ánh giao dịch nghiệp vụ thực tế của tổ chức.
- C. Metadata do người dùng cuối nhập trực tiếp qua biểu mẫu giao diện, còn Operational Data do hệ điều hành tự động sinh ra.
- D. Metadata chỉ tồn tại trong hệ thống xử lý tệp truyền thống và không được sử dụng trong các hệ quản trị cơ sở dữ liệu.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** DBMS lưu trữ tập trung *Metadata* trong *Data Dictionary / System Catalog* (ví dụ lược đồ `INFORMATION_SCHEMA`) để quản lý định nghĩa bảng, cột, kiểu dữ liệu và quyền truy cập, tách biệt với *Operational Data* lưu trong các bảng nghiệp vụ.

</details>

**Bài tập ngắn 7.1.** Xét hệ thống thông tin quản lý **Thư viện Đại học**, hãy xác định ngắn gọn: (1) Hai thành phần thuộc *Hardware*; (2) Hai thành phần thuộc *Software*; (3) Hai ví dụ thuộc *Operational Data* và một ví dụ thuộc *Metadata*; (4) Hai quy trình thuộc *Procedures*; và (5) Ba nhóm vai trò thuộc *People*.

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

- **Hardware:** Máy chủ cơ sở dữ liệu lưu trữ danh mục sách; thiết bị quét mã vạch / RFID tại quầy mượn trả.
- **Software:** Hệ quản trị CSDL (MySQL/PostgreSQL); phần mềm cổng tra cứu thư viện trực tuyến (OPAC).
- **Data:** *Operational Data* gồm thông tin đầu sách và phiếu mượn–trả của độc giả; *Metadata* gồm định nghĩa cột `isbn VARCHAR(13) NOT NULL` và ràng buộc khóa ngoại trong từ điển dữ liệu.
- **Procedures:** Quy trình sao lưu định kỳ cơ sở dữ liệu hằng đêm; quy trình thu hồi quyền truy cập đối với tài khoản thủ thư chuyển công tác.
- **People:** Quản trị viên CSDL (*DBA*), Thủ thư vận hành quầy mượn trả (*End User*), và Lập trình viên phát triển cổng thư viện (*Application Developer*).

</details>


---

# Phần C. Các loại DBMS

<a id="sec-types"></a>

## 8. Phân loại DBMS

Có nhiều cách phân loại DBMS, chẳng hạn theo:

```text
- Data model.
- Architecture.
- Deployment model.
- Workload.
- Storage model.
```

Trong bài nhập môn, tập trung vào các nhóm sau:

```text
1. Relational DBMS.
2. NoSQL DBMS.
3. Object-oriented DBMS.
4. Hierarchical database.
5. Network database.
6. Cloud database.
```

> “Cloud database” chủ yếu mô tả cách triển khai hoặc cung cấp dịch vụ; nó không phải một data model tương đương hoàn toàn với relational, document hay graph.

### 8.1. Relational DBMS

Relational DBMS tổ chức dữ liệu chủ yếu theo bảng gồm hàng và cột.

Ví dụ:

```text
MySQL
PostgreSQL
Oracle Database
Microsoft SQL Server
SQLite
```

RDBMS thường phù hợp với hệ thống có dữ liệu rõ ràng, cần báo cáo, cần quản lý giao dịch và cần kiểm soát dữ liệu tốt.

### 8.2. NoSQL DBMS

NoSQL là nhóm DBMS không nhất thiết dùng mô hình bảng quan hệ truyền thống.

Một số mô hình thường gặp:

| Loại | Cách tổ chức | Ví dụ use case |
|---|---|---|
| Key-value | Key → value | Cache, session |
| Document | Tài liệu JSON-like | Product catalog, profile |
| Wide-column | Column families | Workload phân tán quy mô lớn |
| Graph | Nodes và edges | Social network, recommendation |

Ví dụ:

```text
MongoDB
Redis
Cassandra
Neo4j
DynamoDB
```

NoSQL không có nghĩa là “không cần thiết kế dữ liệu”. Vẫn cần validation, access control, backup/recovery và hiểu rõ query patterns.

### 8.3. Object-oriented DBMS

Object-oriented DBMS lưu dữ liệu theo object-oriented concepts. Nó có thể phù hợp với dữ liệu kỹ thuật, mô phỏng hoặc object graph phức tạp.

Ví dụ:

```text
ObjectDB
db4o
```

### 8.4. Hierarchical database

Hierarchical database tổ chức dữ liệu theo cấu trúc cây.

Ví dụ trực giác:

```text
Company
  -> Department
      -> Team
          -> Employee
```

Mô hình này phù hợp khi hierarchy khá cố định, nhưng khó linh hoạt với các mối quan hệ phức tạp.

### 8.5. Network database

Network database cho phép các record có nhiều liên kết với nhau, phù hợp hơn hierarchical model khi quan hệ phức tạp.

Ví dụ lịch sử:

```text
Integrated Data Store (IDS)
TurboIMAGE
```

### 8.6. Cloud database

Cloud database là database được triển khai hoặc cung cấp qua cloud platform.

Ví dụ:

```text
Amazon RDS
Azure SQL Database
Google Cloud SQL
MongoDB Atlas
Google BigQuery
```

Cloud database có thể là relational, document, key-value, graph hoặc analytic warehouse.

![RDBMS và các mô hình NoSQL](images/image-3.png)

### 8.7. Câu hỏi tự kiểm tra & Bài tập ngắn (Mục 8)

**Câu 8.1.** Vì sao trong phân loại hệ quản trị cơ sở dữ liệu, **Cloud Database** được xếp vào nhóm **Mô hình triển khai (*Deployment Model*)** thay vì đặt đối lập với RDBMS hay NoSQL?

- A. Vì Cloud Database hoạt động hoàn toàn không cần thiết bị lưu trữ vật lý ở tầng hạ tầng.
- B. Vì trên nền tảng đám mây có thể triển khai cả RDBMS (như Amazon RDS for MySQL, Cloud SQL) lẫn NoSQL (như MongoDB Atlas, DynamoDB); khái niệm Cloud phản ánh phương thức cung cấp hạ tầng dịch vụ chứ không quy định cấu trúc biểu diễn dữ liệu.
- C. Vì Cloud Database không hỗ trợ ngôn ngữ truy vấn có cấu trúc.
- D. Vì Cloud Database tự động loại bỏ yêu cầu thiết kế lược đồ và phân quyền người dùng.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Tiêu chí *Data Model* phân loại theo cấu trúc tổ chức dữ liệu (bảng quan hệ, tài liệu JSON, khóa–giá trị, đồ thị), trong khi tiêu chí *Deployment Model* phân loại theo môi trường vận hành (*On-Premise* tự quản lý tại chỗ hay *Cloud Managed* trên hạ tầng đám mây).

</details>

**Bài tập ngắn 8.1.** Hãy lựa chọn nhóm/mô hình DBMS phù hợp nhất cho từng bài toán dưới đây:

| Bài toán ứng dụng | Nhóm / Mô hình cần đối chiếu |
|---|---|
| 1. Quản lý đơn đặt hàng, hóa đơn kế toán và giao dịch thanh toán | RDBMS / Key-Value / Document / Graph / Cloud Deployment? |
| 2. Lưu trữ bộ nhớ đệm phiên đăng nhập (session cache) độ trễ cực thấp | RDBMS / Key-Value / Document / Graph / Cloud Deployment? |
| 3. Danh mục sản phẩm đa ngành có tập thuộc tính biến đổi linh hoạt | RDBMS / Key-Value / Document / Graph / Cloud Deployment? |
| 4. Truy vấn mạng lưới kết nối bạn bè hoặc phát hiện vòng tròn gian lận | RDBMS / Key-Value / Document / Graph / Cloud Deployment? |
| 5. Vận hành MySQL dưới dạng dịch vụ được quản trị tự động hạ tầng từ xa | RDBMS / Key-Value / Document / Graph / Cloud Deployment? |

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

1. **Đơn hàng, hóa đơn, thanh toán:** **Relational DBMS (RDBMS)** — dữ liệu có cấu trúc rõ ràng, đòi hỏi ràng buộc khóa và giao dịch ACID nghiêm ngặt.
2. **Session cache ứng dụng Web:** **NoSQL Key-Value** (ví dụ Redis) — tối ưu hóa cho thao tác đọc/ghi trực tiếp theo khóa trên bộ nhớ RAM.
3. **Danh mục sản phẩm thuộc tính biến thiên:** **NoSQL Document** (ví dụ MongoDB) — linh hoạt lưu trữ các cấu trúc tài liệu JSON khác nhau theo từng nhóm hàng.
4. **Mạng lưới kết nối xã hội / gian lận:** **NoSQL Graph** (ví dụ Neo4j) — biểu diễn trực tiếp thực thể bằng đỉnh và mối liên hệ bằng cạnh để duyệt đồ thị nhiều bậc hiệu quả.
5. **MySQL dưới dạng dịch vụ quản trị từ xa:** **Relational DBMS triển khai theo mô hình Cloud Managed Service** (ví dụ Amazon RDS / Google Cloud SQL).

</details>



---

# Phần D. Nhóm thao tác dữ liệu ở mức khái quát

<a id="sec-languages"></a>

## 9. Database languages

Khi làm việc với database, hệ thống cần hỗ trợ các nhóm thao tác khác nhau.

| Nhóm | Mục đích khái quát |
|---|---|
| Data definition | Xác định hoặc thay đổi cấu trúc đối tượng dữ liệu |
| Data manipulation | Thêm, sửa, xóa dữ liệu |
| Data query | Đọc, lọc, tổng hợp và báo cáo dữ liệu |
| Data control | Cấp và thu hồi quyền truy cập |
| Transaction control | Xác nhận hoặc hoàn tác một chuỗi thay đổi |

Các nhóm này thường được gọi tắt là:

```text
DDL
DML
DQL
DCL
TCL
```

Trong bài này, sinh viên chỉ cần hiểu **mục đích của từng nhóm**, chưa cần học chi tiết cú pháp hay viết câu lệnh.

### 9.1. Data Definition

Dùng để mô tả hoặc thay đổi các đối tượng/cấu trúc dữ liệu.

Ví dụ ở mức khái niệm:

```text
Tạo database mới.
Tạo nơi lưu thông tin sinh viên.
Thay đổi cấu trúc lưu thông tin.
Xóa một đối tượng dữ liệu không còn dùng.
```

### 9.2. Data Manipulation

Dùng để thay đổi nội dung dữ liệu.

Ví dụ:

```text
Thêm sinh viên mới.
Cập nhật email sinh viên.
Xóa bản ghi nhập nhầm.
```

### 9.3. Data Query

Dùng để lấy thông tin phục vụ vận hành và báo cáo.

Ví dụ:

```text
Tìm sinh viên chưa hoàn thành học phí.
Xem danh sách lớp.
Tổng hợp số lượng sinh viên theo khoa.
```

### 9.4. Data Control

Dùng để quản lý ai có thể xem hoặc thay đổi dữ liệu.

Ví dụ:

```text
Sinh viên chỉ xem hồ sơ của mình.
Giảng viên xem lớp mình phụ trách.
Phòng tài chính xem thông tin học phí.
```

### 9.5. Transaction Control

Dùng để điều phối một chuỗi thay đổi liên quan đến nhau.

Ví dụ:

```text
Khi chuyển tiền:
- ghi nhận giảm tiền ở tài khoản gửi;
- ghi nhận tăng tiền ở tài khoản nhận.

Hai thay đổi cần được xử lý như một công việc thống nhất.
```

![Năm phân hệ thao tác trong ngôn ngữ cơ sở dữ liệu](images/image-5.png)

### 9.6. Câu hỏi tự kiểm tra (Mục 9)

**Câu 9.1.** Tổ hợp nào dưới đây mô tả chính xác chức năng của **5 phân hệ thao tác/ngôn ngữ dữ liệu** trong hệ quản trị cơ sở dữ liệu quan hệ?

- A. `DDL`: cấp quyền người dùng · `DML`: định nghĩa cấu trúc bảng · `DCL`: xác nhận giao dịch.
- B. `DDL`: định nghĩa cấu trúc lược đồ · `DML`: thêm, sửa, xóa bản ghi · `DQL`: truy vấn trích xuất thông tin · `DCL`: kiểm soát phân quyền truy cập · `TCL`: điều khiển giao dịch (`COMMIT`/`ROLLBACK`).
- C. `DQL`: xóa cấu trúc cơ sở dữ liệu · `TCL`: thiết kế giao diện phần mềm phía máy trạm.
- D. Năm ký hiệu trên chỉ là các tên gọi tương đương của câu lệnh truy vấn `SELECT`.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Năm phân hệ chuẩn của SQL phân tách rõ phạm vi tác động: `DDL` tác động lên lược đồ và Metadata, `DML` biến đổi bản ghi nghiệp vụ, `DQL` truy xuất dữ liệu chỉ đọc, `DCL` quản trị đặc quyền bảo mật, và `TCL` bảo đảm tính nguyên tử của đơn vị giao dịch.

</details>


---

# Phần E. Ứng dụng của DBMS

<a id="sec-applications"></a>

## 10. DBMS trong thực tế

### 10.1. Banking

Database có thể quản lý:

```text
Khách hàng
Tài khoản
Giao dịch
Khoản vay
Thẻ
Chi nhánh
Lịch sử hoạt động
```

Điểm quan trọng:

```text
Tính chính xác
Bảo mật
Khả năng khôi phục
Kiểm soát truy cập
```

### 10.2. E-commerce

Database có thể quản lý:

```text
Sản phẩm
Khách hàng
Đơn hàng
Thanh toán
Giao hàng
Khuyến mãi
Đánh giá
Tồn kho
```

### 10.3. Healthcare

Database có thể quản lý:

```text
Bệnh nhân
Lịch hẹn
Bác sĩ
Chẩn đoán
Đơn thuốc
Kết quả xét nghiệm
Hồ sơ khám
```

Điểm quan trọng:

```text
Tính bí mật
Tính toàn vẹn
Kiểm soát truy cập
Audit
Khả năng sẵn sàng
```

### 10.4. Education

Database có thể quản lý:

```text
Sinh viên
Giảng viên
Môn học
Lớp học phần
Lịch học
Đăng ký
Điểm
Học phí
```

### 10.5. Social media

Database có thể quản lý:

```text
Hồ sơ
Bài viết
Bình luận
Tương tác
Tin nhắn
Thông báo
Nội dung đa phương tiện
```

### 10.6. Data science và analytics

Data platforms có thể lưu:

```text
Sự kiện hoạt động
Giao dịch
Hành vi khách hàng
Dữ liệu lịch sử
Chỉ số tổng hợp
Kết quả phân tích
```

![Ứng dụng của DBMS trong thực tế](images/image-4.png)

### 10.7. Câu hỏi tự kiểm tra (Mục 10)

**Câu 10.1.** Khi đối chiếu ứng dụng DBMS trong lĩnh vực **Y tế / Ngân hàng** với lĩnh vực **Phân tích dữ liệu & Khoa học dữ liệu (*Analytics*)**, sự khác biệt về trọng tâm quản trị dữ liệu thể hiện rõ nhất ở điểm nào?

- A. Y tế và Ngân hàng không yêu cầu kiểm soát quyền truy cập, trong khi hệ thống Analytics chỉ lưu trữ dữ liệu trong một ngày duy nhất.
- B. Hệ thống tác nghiệp Y tế / Ngân hàng ưu tiên tính chính xác giao dịch tức thời, bảo mật quyền riêng tư và kiểm toán truy cập trên từng hồ sơ; trong khi nền tảng Analytics tập trung lưu trữ và tổng hợp chuỗi dữ liệu lịch sử quy mô lớn theo thời gian để phát hiện xu hướng.
- C. Hệ thống Analytics chỉ cho phép nhập dữ liệu thủ công bằng giấy, không sử dụng phần mềm DBMS.
- D. Cả hai nhóm hệ thống đều không cần cơ chế sao lưu và phục hồi dữ liệu.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Các hệ thống giao dịch tác nghiệp (*OLTP*) đòi hỏi độ tin cậy giao dịch, tính bảo mật và tính toàn vẹn mức bản ghi theo thời gian thực, trong khi các nền tảng phân tích (*OLAP / Analytics*) khai thác khối lượng lớn dữ liệu tích lũy theo thời gian phục vụ thống kê và dự báo.

</details>


---

# Phần F. Tổng kết Bài học

## 11. Tóm tắt Bài học

- Database là tập dữ liệu có tổ chức; DBMS là phần mềm quản lý database.
- DBMS là cầu nối giữa ứng dụng/người dùng và dữ liệu.
- File rời rạc dễ gây dữ liệu lặp, sai lệch, khó tổng hợp, bảo mật yếu và khó hỗ trợ nhiều người.
- Một ứng dụng DBMS gồm hardware, software, data, procedures, database access language và people.
- Các nhóm DBMS có thể khác nhau về data model hoặc deployment model.
- Các nhóm thao tác dữ liệu ở mức khái quát gồm định nghĩa dữ liệu, cập nhật, truy vấn, quản lý quyền và transaction control.
- DBMS xuất hiện trong ngân hàng, thương mại điện tử, y tế, giáo dục, mạng xã hội và analytics.
- DBMS không thay thế requirement analysis, security policy, backup procedure hay vận hành có trách nhiệm.
- Các nội dung kỹ thuật như thiết kế bảng, relationships, SQL và transaction implementation sẽ được học ở các bài sau.

---

## 12. Từ khóa Thuật ngữ

- Data
- Database
- DBMS
- RDBMS
- File-based system
- Data redundancy
- Data inconsistency
- Metadata
- Operational data
- Hardware
- Software
- Procedures
- Database access language
- People
- DBA
- Concurrency
- Backup
- Recovery
- Security
- Access control
- Relational DBMS
- NoSQL
- Key-value
- Document database
- Graph database
- Hierarchical database
- Network database
- Cloud database
- Data definition
- Data manipulation
- Data query
- Data control
- Transaction control

---

[← Quay lại Trang chủ / Back to Homepage](../../../index.md)
