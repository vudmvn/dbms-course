---
layout: page
title: "Kiến trúc Triển khai Hệ thống DBMS (1-Tier, 2-Tier, 3-Tier và N-Tier)"
---

[← Quay lại Trang chủ / Back to Homepage](../../../index.md)

# Bài giảng: Kiến trúc Triển khai Hệ thống DBMS (1-Tier, 2-Tier, 3-Tier và N-Tier)

**Cập nhật lần cuối:** 19/12/2026

> **Tài liệu học tập liên quan:**  
> **[Bài tập Tương tác & Phân tích Tình huống (HTML)](dbms-system-architecture.html)** · **Slides Bài giảng:** **[Tiếng Việt](slides/kien_truc_dbms_vi.pdf)** / **[English](slides/kien_truc_dbms_en.pdf)** · **[Trung tâm Chương 1](../introduction.html)**

**Nguồn tham khảo:**
- GeeksforGeeks — [DBMS Architecture 1-Level, 2-Level, 3-Level](https://www.geeksforgeeks.org/dbms-architecture-2-level-3-level/)
- Abraham Silberschatz, Henry F. Korth, S. Sudarshan — *Database System Concepts, 7th Edition* (Chapter 1 & Application Architectures)

---

<a id="sec-objectives"></a>

## 1. Mục tiêu học tập

Sau khi hoàn thành bài học này, người học có thể:

1. Trình bày được khái niệm **kiến trúc triển khai hệ thống DBMS (*DBMS Deployment Architecture*)** và phân biệt ba lớp chức năng cốt lõi (*Presentation*, *Business Logic*, *Data Management*).
2. Phân tích cấu trúc, luồng giao tiếp, ưu điểm và hạn chế kỹ thuật của các mô hình kiến trúc **1 tầng (*1-Tier*)**, **2 tầng (*2-Tier*)**, **3 tầng (*3-Tier*)** và **đa tầng (*N-Tier*)**.
3. Giải thích vai trò của giao diện kết nối (**ODBC / JDBC**), vùng quản lý kết nối dùng chung (**Connection Pooling**) và việc tách biệt tầng xử lý nghiệp vụ khỏi máy trạm người dùng.
4. Lựa chọn được mô hình kiến trúc triển khai phù hợp với quy mô người dùng đồng thời, biên giới bảo mật mạng và năng lực vận hành của tổ chức.

---

<a id="sec-overview"></a>

## 2. Khái niệm Kiến trúc Triển khai Hệ thống DBMS

**Kiến trúc triển khai DBMS (*DBMS System Architecture*)** xác định cách phân bổ và kết nối ba nhóm chức năng cơ bản của một hệ thống thông tin trên các thiết bị tính toán và hạ tầng mạng:

1. **Tầng trình bày (*Presentation Layer*):** Hiển thị giao diện tương tác và tiếp nhận thao tác từ người dùng cuối.
2. **Tầng xử lý nghiệp vụ (*Application / Business Logic Layer*):** Kiểm tra quy tắc nghiệp vụ, xác thực quyền hạn, tính toán và điều phối luồng công việc.
3. **Tầng quản trị dữ liệu (*Database / Data Management Layer*):** Thực thi truy vấn, đảm bảo tính toàn vẹn lược đồ, kiểm soát giao dịch đồng thời và lưu trữ bền vững.

![Tổng quan sự phân hóa các mô hình kiến trúc hệ thống DBMS](images/image.png)

Một kiến trúc triển khai hợp lý, kết hợp với **lược đồ cơ sở dữ liệu (*Database Schema*)** chuẩn mực, giúp hệ thống:
- Đảm bảo tính nhất quán và an toàn bảo mật dữ liệu trước các truy cập từ mạng bên ngoài.
- Tối ưu hóa việc cấp phát tài nguyên kết nối khi số lượng người dùng tăng cao.
- Giảm chi phí bảo trì và nâng cấp quy tắc nghiệp vụ mà không gây gián đoạn cho người dùng cuối.

> **Lưu ý phân biệt thuật ngữ:** *Kiến trúc triển khai hệ thống (1-Tier / 2-Tier / 3-Tier)* mô tả cách phân bổ các thành phần phần mềm trên máy trạm và máy chủ vật lý/mạng; khác với *Kiến trúc 3 mức trừu tượng dữ liệu ANSI/SPARC (Physical / Logical / External Schema)* sẽ được nghiên cứu chuyên sâu ở Bài 03.

---

<a id="sec-1tier"></a>

## 3. Kiến trúc 1 Tầng (1-Tier Architecture)

### 3.1. Khái niệm và Cấu trúc

Trong **kiến trúc 1 tầng (*1-Tier / Single-Tier Architecture*)**, người dùng hoặc chương trình làm việc trực tiếp với hệ quản trị cơ sở dữ liệu trên cùng một hệ thống tính toán cục bộ. Cả ba lớp chức năng — giao diện trình bày, xử lý nghiệp vụ và bộ máy quản trị dữ liệu — đều cùng cư trú trên một thiết bị duy nhất, không thông qua kết nối mạng tới máy chủ cơ sở dữ liệu tách rời.

![Mô hình kiến trúc DBMS 1 tầng](images/image-1.png)

### 3.2. Các Kịch bản Triển khai Điển hình

Kiến trúc 1 tầng xuất hiện phổ biến trong hai nhóm ứng dụng thực tế:
- **Hệ quản trị cơ sở dữ liệu nhúng (*Embedded DBMS*):** Bộ máy như **SQLite** được tích hợp trực tiếp dưới dạng thư viện bên trong ứng dụng di động (Android/iOS), trình duyệt Web hoặc thiết bị IoT để lưu trữ dữ liệu cục bộ ngoại tuyến (*offline*).
- **Công cụ quản trị và phát triển cục bộ:** Ứng dụng **Microsoft Access** chạy đơn lẻ trên máy cá nhân, hoặc môi trường máy trạm của lập trình viên/nhà phân tích cài đặt cả MySQL Server lẫn công cụ truy vấn trên cùng `localhost` để phát triển và kiểm thử.

### 3.3. Ưu điểm Kỹ thuật

1. **Độ trễ truy xuất cực thấp:** Mọi thao tác đọc/ghi diễn ra trực tiếp qua lời gọi tiến trình cục bộ hoặc bộ nhớ trong, loại bỏ hoàn toàn độ trễ truyền thông qua mạng (*zero network latency*).
2. **Triển khai đơn giản và chi phí tối thiểu:** Không đòi hỏi đầu tư máy chủ cơ sở dữ liệu chuyên dụng hay cấu hình hạ tầng mạng.
3. **Hoạt động độc lập với kết nối mạng:** Phù hợp cho các ứng dụng yêu cầu vận hành ngoại tuyến hoàn toàn.

### 3.4. Hạn chế Kỹ thuật

1. **Không hỗ trợ cộng tác đa người dùng đồng thời từ xa:** Dữ liệu bị cô lập trên từng thiết bị cục bộ, không thể chia sẻ trạng thái thống nhất theo thời gian thực cho nhiều người dùng ở các vị trí khác nhau.
2. **Rủi ro an toàn và bảo mật vật lý:** Nếu thiết bị người dùng bị mất, hỏng ổ đĩa hoặc bị truy cập trái phép, toàn bộ tệp cơ sở dữ liệu cục bộ có nguy cơ bị sao chép hoặc thất thoát do thiếu cơ chế sao lưu và kiểm soát tập trung.

### 3.5. Câu hỏi tự kiểm tra & Bài tập ngắn (Mục 3)

**Câu 3.1.** Đặc điểm kiến trúc cốt lõi nào nhận diện một hệ thống cơ sở dữ liệu đang vận hành theo mô hình **1 tầng (*1-Tier Architecture*)**?

- A. Trình duyệt Web gửi yêu cầu qua Internet tới cụm máy chủ ứng dụng trước khi truy cập cơ sở dữ liệu.
- B. Giao diện tương tác, logic xử lý ứng dụng và bộ máy lưu trữ dữ liệu cùng vận hành trực tiếp trên một thiết bị cục bộ, không sử dụng máy chủ cơ sở dữ liệu tách biệt qua mạng.
- C. Nhiều máy trạm trong mạng nội bộ kết nối đồng thời tới một máy chủ cơ sở dữ liệu trung tâm thông qua giao diện JDBC.
- D. Hệ thống bắt buộc sử dụng bộ cân bằng tải (*Load Balancer*) đứng trước tầng dữ liệu.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Trong kiến trúc 1 tầng (ví dụ ứng dụng tích hợp SQLite cục bộ hoặc MS Access đơn máy), toàn bộ các lớp trình bày, xử lý và lưu trữ đều đặt trên cùng một máy tính hoặc thiết bị duy nhất.

</details>

**Bài tập ngắn 3.1.** Một hộ kinh doanh nhỏ chỉ có duy nhất một nhân viên thu ngân làm việc cố định trên một máy tính cá nhân không kết nối Internet, cần phần mềm tra cứu danh mục 500 mặt hàng và ghi nhận doanh thu cuối ngày với chi phí thấp nhất. Hãy xác định mô hình kiến trúc phù hợp và nêu một biện pháp giảm thiểu rủi ro mất dữ liệu cho mô hình đó.

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

- **Mô hình phù hợp:** **Kiến trúc 1 tầng (*1-Tier*)** (ví dụ ứng dụng desktop dùng SQLite hoặc MS Access cục bộ) vì chỉ có 1 người dùng đơn lẻ, không cần truy cập mạng và tối ưu chi phí triển khai.
- **Biện pháp giảm rủi ro:** Do dữ liệu nằm hoàn toàn trên ổ đĩa máy cá nhân, cần thiết lập quy trình sao lưu định kỳ tệp cơ sở dữ liệu ra ổ cứng gắn ngoài hoặc thiết bị lưu trữ độc lập cuối mỗi ca làm việc.

</details>

---

<a id="sec-2tier"></a>

## 4. Kiến trúc 2 Tầng (2-Tier Client–Server Architecture)

### 4.1. Khái niệm và Cơ chế Giao tiếp

**Kiến trúc 2 tầng (*2-Tier Architecture*)** tổ chức hệ thống theo mô hình **Máy khách – Máy chủ (*Client–Server*)** trực tiếp gồm hai tầng vật lý/logic tách biệt:

- **Tầng máy khách (*Client Tier — Fat/Thick Client*):** Chạy trên máy trạm của người dùng, đảm nhận đồng thời cả **giao diện trình bày** lẫn phần lớn **logic xử lý nghiệp vụ** của ứng dụng.
- **Tầng máy chủ cơ sở dữ liệu (*Database Server Tier*):** Vận hành hệ quản trị cơ sở dữ liệu trung tâm (như MySQL, PostgreSQL, SQL Server), chịu trách nhiệm phân tích truy vấn SQL, kiểm soát khóa đồng thời, thực thi giao dịch và lưu trữ dữ liệu tập trung.

Ứng dụng phía máy khách thiết lập kết nối mạng trực tiếp tới máy chủ cơ sở dữ liệu thông qua các giao diện lập trình chuẩn như **ODBC** (*Open Database Connectivity*), **JDBC** (*Java Database Connectivity*) hoặc trình điều khiển gốc (*native driver*) của hệ quản trị.

![Mô hình kiến trúc DBMS 2 tầng Client-Server](images/image-2.png)

### 4.2. Kịch bản Điển hình: Hệ thống Quản lý Nội bộ qua Mạng LAN

Xét phần mềm quản lý thư viện hoặc phòng khám quy mô vừa vận hành trong mạng cục bộ (*Intranet / LAN*):
- **Tại tầng Client:** Các máy tính quầy thủ thư cài đặt phần mềm Desktop (C#/.NET hoặc Java) để quét mã sách, kiểm tra hạn mượn và tính phí quá hạn.
- **Tại tầng Database Server:** Một máy chủ MySQL nội bộ lưu trữ tập trung bảng đầu sách, độc giả và phiếu mượn–trả, cho phép 15–30 nhân viên làm việc đồng thời trên cùng nguồn dữ liệu chuẩn.

### 4.3. Ưu điểm Kỹ thuật

1. **Chia sẻ dữ liệu tập trung cho nhiều người dùng:** Khắc phục hoàn toàn hạn chế cô lập dữ liệu của mô hình 1 tầng trong phạm vi tổ chức vừa và nhỏ.
2. **Độ phức tạp triển khai vừa phải:** Ít thành phần hạ tầng hơn kiến trúc 3 tầng do chưa cần duy trì cụm máy chủ ứng dụng trung gian riêng biệt.
3. **Giao tiếp ít chặng mạng trong mạng LAN:** Máy khách gửi lệnh SQL trực tiếp tới máy chủ CSDL nội bộ với độ trễ thấp khi số lượng kết nối còn nhỏ.

### 4.4. Hạn chế Kỹ thuật

1. **Giới hạn khả năng mở rộng kết nối (*Connection Scalability Bottleneck*):** Mỗi máy khách thường duy trì kết nối phiên (*stateful connection*) trực tiếp tới máy chủ CSDL. Khi số lượng máy khách tăng lên hàng trăm hoặc hàng nghìn, máy chủ CSDL bị quá tải bộ nhớ và tiến trình quản lý kết nối.
2. **Rủi ro bảo mật nghiêm trọng nếu mở ra mạng công cộng:** Việc cho phép thiết bị đầu cuối kết nối trực tiếp tới cổng cơ sở dữ liệu (ví dụ cổng `3306` của MySQL) làm phơi bày máy chủ dữ liệu trước nguy cơ trích xuất thông tin xác thực từ phần mềm client và tấn công trực tiếp.
3. **Phụ thuộc chặt và chi phí bảo trì cao (*Tight Coupling & Maintenance Overhead*):** Vì logic nghiệp vụ nằm trong phần mềm cài đặt trên từng máy khách, mỗi khi thay đổi quy tắc nghiệp vụ hoặc cấu trúc bảng, đội ngũ kỹ thuật buộc phải đóng gói và cập nhật lại phiên bản phần mềm trên toàn bộ các máy trạm.

### 4.5. Câu hỏi tự kiểm tra & Bài tập ngắn (Mục 4)

**Câu 4.1.** Trong kiến trúc 2 tầng (*2-Tier Architecture*), vai trò chính xác của các chuẩn giao diện như **ODBC** và **JDBC** là gì?

- A. Là hệ quản trị cơ sở dữ liệu độc lập dùng để thay thế MySQL hoặc PostgreSQL.
- B. Là thư viện/giao diện lập trình chuẩn (*API / Driver*) cho phép ứng dụng ở tầng Client thiết lập kết nối, gửi câu lệnh SQL và nhận tập kết quả trả về từ Database Server.
- C. Là công cụ thiết kế giao diện đồ họa người dùng trên trình duyệt Web.
- D. Là thiết bị tường lửa phần cứng dùng để chặn mọi kết nối mạng nội bộ.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** ODBC và JDBC cung cấp lớp giao tiếp lập trình chuẩn hóa để mã nguồn ứng dụng phía Client truyền truy vấn SQL qua mạng tới máy chủ cơ sở dữ liệu và đọc dữ liệu phản hồi.

</details>

**Bài tập ngắn 4.1.** Một phần mềm kế toán nội bộ cài đặt trên 25 máy tính nhân viên trong mạng LAN kết nối trực tiếp tới một máy chủ SQL trung tâm. Khi quy định thuế suất và công thức chiết khấu thay đổi, bộ phận CNTT phải đi cập nhật lại tệp thực thi trên cả 25 máy trạm. Hãy giải thích nguyên nhân kiến trúc của bất cập này.

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

- Hệ thống đang sử dụng **kiến trúc 2 tầng với *Fat Client***: toàn bộ logic tính thuế suất và chiết khấu được biên dịch trực tiếp bên trong phần mềm máy khách thay vì đặt tại một tầng dịch vụ ứng dụng tập trung. Do đó, mọi thay đổi về quy tắc nghiệp vụ đều đòi hỏi phân phối lại bản cập nhật cho tất cả máy trạm.

</details>

---

<a id="sec-3tier"></a>

## 5. Kiến trúc 3 Tầng (3-Tier Architecture)

### 5.1. Khái niệm và Luồng Xử lý

Trong **kiến trúc 3 tầng (*3-Tier Architecture*)**, hệ thống bổ sung một tầng máy chủ trung gian tách biệt hoàn toàn máy khách của người dùng khỏi máy chủ cơ sở dữ liệu:

1. **Tầng trình bày (*Presentation Tier — Thin Client*):** Trình duyệt Web hoặc ứng dụng di động chỉ đảm nhận hiển thị giao diện và kiểm tra định dạng nhập liệu sơ bộ, tuyệt đối không chứa thông tin đăng nhập CSDL và không kết nối trực tiếp tới tầng dữ liệu.
2. **Tầng ứng dụng / Nghiệp vụ (*Application / Business Logic Tier*):** Hệ thống máy chủ Backend / API tiếp nhận yêu cầu HTTP/gRPC từ client, xác thực danh tính, kiểm tra quy tắc nghiệp vụ, quản lý **vùng kết nối dùng chung (*Connection Pool*)** và phát sinh truy vấn SQL chuẩn hóa xuống tầng dữ liệu.
3. **Tầng cơ sở dữ liệu (*Database Tier*):** Đặt trong vùng mạng nội bộ riêng tư (*Private Subnet*), chỉ chấp nhận kết nối từ địa chỉ IP của tầng máy chủ ứng dụng để thực thi truy vấn và bảo toàn giao dịch ACID.

![Mô hình kiến trúc DBMS 3 tầng](images/image-3.png)

### 5.2. Minh họa: Nền tảng Thương mại Điện tử

- **Presentation Tier:** Người dùng duyệt danh mục hàng hóa và gửi yêu cầu đặt hàng qua HTTPS từ trình duyệt hoặc ứng dụng di động.
- **Application Tier:** Máy chủ ứng dụng xác thực mã phiên người dùng, kiểm tra hiệu lực mã khuyến mãi, tính phí vận chuyển và mở một kết nối có sẵn từ *Connection Pool* để thực thi giao dịch đặt hàng.
- **Database Tier:** Cụm máy chủ RDBMS kiểm tra khóa dòng tồn kho, trừ số lượng hàng, ghi bản ghi đơn hàng và xác nhận `COMMIT` an toàn.

### 5.3. Ưu điểm Kỹ thuật

1. **Bảo mật theo chiều sâu (*Defense in Depth*):** Cơ sở dữ liệu được cách ly hoàn toàn khỏi Internet công cộng; mọi yêu cầu đều phải đi qua lớp kiểm duyệt xác thực, phân quyền và lọc đầu vào tại tầng ứng dụng.
2. **Khả năng mở rộng cao (*High Scalability*):** Tầng ứng dụng phi trạng thái (*stateless*) có thể nhân rộng ngang trên nhiều máy chủ, đồng thời kỹ thuật *Connection Pooling* giúp hàng chục nghìn người dùng chia sẻ hiệu quả một số lượng nhỏ kết nối vật lý tới CSDL.
3. **Bảo trì và tiến hóa độc lập:** Việc cập nhật công thức nghiệp vụ tại tầng ứng dụng có hiệu lực tức thì cho cả Web lẫn Mobile mà không buộc người dùng cài đặt lại phần mềm; đồng thời giảm sự phụ thuộc trực tiếp của giao diện vào lược đồ bảng bên dưới.

### 5.4. Hạn chế và Chi phí Đánh đổi

1. **Độ phức tạp kiến trúc và vận hành cao hơn:** Đòi hỏi thiết kế API rõ ràng, giám sát đa tầng và quản trị hạ tầng mạng/máy chủ phức tạp hơn so với mô hình 1–2 tầng.
2. **Phát sinh thêm chặng giao tiếp mạng (*Additional Network Hop*):** Yêu cầu phải truyền từ Client $\rightarrow$ Application Server $\rightarrow$ Database Server, đòi hỏi thiết kế truy vấn và tuần tự hóa dữ liệu hợp lý để kiểm soát độ trễ đầu–cuối.

### 5.5. Câu hỏi tự kiểm tra (Mục 5)

**Câu 5.1.** Trong kiến trúc 3 tầng (*3-Tier Architecture*), lợi ích cốt lõi của việc đặt **Tầng ứng dụng (*Application Tier*)** nằm chắn giữa máy khách và máy chủ cơ sở dữ liệu là gì?

- A. Giúp trình duyệt Web của người dùng cuối truy cập trực tiếp vào tệp dữ liệu vật lý trên ổ cứng máy chủ.
- B. Tập trung hóa logic nghiệp vụ để dễ bảo trì, cô lập máy chủ cơ sở dữ liệu khỏi truy cập trực tiếp từ mạng bên ngoài và tái sử dụng kết nối hiệu quả thông qua *Connection Pooling*.
- C. Loại bỏ hoàn toàn sự cần thiết của hệ quản trị cơ sở dữ liệu ở tầng lưu trữ.
- D. Đảm bảo chi phí phần cứng luôn thấp hơn mô hình 1 tầng cho các ứng dụng cá nhân đơn lẻ.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Tầng ứng dụng đóng vai trò chốt chặn bảo mật, điểm tập trung quy tắc nghiệp vụ dùng chung cho mọi loại thiết bị đầu cuối, và bộ điều tiết kết nối giúp bảo vệ máy chủ CSDL trước lượng truy cập lớn.

</details>

---

<a id="sec-ntier"></a>

## 6. Mở rộng lên Kiến trúc Đa tầng (N-Tier) & Đối chiếu Tổng hợp

### 6.1. Kiến trúc Đa tầng (N-Tier Architecture) trong Hệ thống Quy mô Lớn

Khi lưu lượng truy cập đạt quy mô hàng trăm nghìn đến hàng triệu người dùng, kiến trúc 3 tầng tiêu chuẩn thường được phân tách chuyên sâu hơn thành **kiến trúc đa tầng (*N-Tier Architecture*)** bằng cách bổ sung các lớp hạ tầng chuyên biệt:

- **Tầng cân bằng tải & Cổng API (*Load Balancer / API Gateway*):** Phân phối lưu lượng đều vào cụm máy chủ ứng dụng, kiểm soát giới hạn tốc độ (*rate limiting*) và chứng chỉ TLS.
- **Tầng dịch vụ nghiệp vụ phân tách (*Application Services / Microservices*):** Chia nhỏ các miền nghiệp vụ độc lập (tài khoản, đơn hàng, thanh toán, thông báo).
- **Tầng bộ nhớ đệm phân tán (*Distributed Cache Tier — ví dụ Redis*):** Giữ dữ liệu đọc tần suất cao trên RAM nhằm giảm tải truy vấn lặp lại xuống RDBMS.
- **Tầng dữ liệu phân tách Đọc/Ghi (*Primary – Read Replicas*):** Máy chủ *Primary* chuyên xử lý giao dịch ghi (`INSERT/UPDATE/DELETE`), trong khi các *Read Replicas* gánh tải truy vấn đọc và báo cáo.

### 6.2. Bảng Đối chiếu Học thuật các Mô hình Kiến trúc DBMS

| Tiêu chí đánh giá | Kiến trúc 1 Tầng (*1-Tier*) | Kiến trúc 2 Tầng (*2-Tier*) | Kiến trúc 3 Tầng / Đa tầng (*3-Tier / N-Tier*) |
|---|---|---|---|
| **Cấu trúc thành phần** | Giao diện, nghiệp vụ và DBMS cùng trên 1 thiết bị | Client (*Fat Client*) $\leftrightarrow$ Database Server | Thin Client $\leftrightarrow$ Application Tier (+ Cache/LB) $\leftrightarrow$ Database Tier |
| **Phương thức truy cập DB** | Truy xuất tiến trình/tệp cục bộ trực tiếp | Kết nối trực tiếp qua mạng (ODBC/JDBC) | Gián tiếp qua API tầng ứng dụng & *Connection Pool* |
| **Khả năng mở rộng** | Rất thấp (1 người dùng / 1 thiết bị) | Trung bình (giới hạn bởi số kết nối trực tiếp) | Cao / Rất cao (mở rộng ngang tầng ứng dụng & bản sao đọc) |
| **Mức độ bảo mật dữ liệu** | Phụ thuộc bảo mật vật lý của máy cá nhân | Trung bình (chỉ an toàn trong mạng LAN tin cậy) | Cao (cách ly hoàn toàn DB trong vùng mạng riêng tư) |
| **Bảo trì logic nghiệp vụ** | Cập nhật trực tiếp trên máy đơn lẻ | Phức tạp (phải cập nhật đồng loạt mọi máy trạm) | Thuận lợi (cập nhật tập trung tại tầng máy chủ ứng dụng) |
| **Chi phí & Độ phức tạp** | Thấp nhất | Trung bình | Cao hơn (đòi hỏi vận hành và giám sát đa tầng) |
| **Phạm vi áp dụng chuẩn** | Ứng dụng di động offline (SQLite), công cụ cá nhân | Phần mềm nghiệp vụ nội bộ LAN quy mô nhỏ/vừa | Hệ thống Web/Mobile thương mại điện tử, ngân hàng, doanh nghiệp lớn |

### 6.3. Câu hỏi tự kiểm tra & Bài tập ngắn (Mục 6)

**Câu 6.1.** Khi lựa chọn kiến trúc triển khai DBMS cho một dự án mới, nguyên tắc đánh giá kỹ thuật nào dưới đây là hợp lý nhất?

- A. Luôn mặc định triển khai kiến trúc N-Tier phức tạp nhất với nhiều cụm máy chủ cho mọi công cụ cá nhân để dự phòng tương lai.
- B. Dựa trên phân tích tổng thể về số lượng người dùng đồng thời, biên giới an toàn mạng (Offline, mạng LAN nội bộ hay Internet công cộng), tần suất thay đổi quy tắc nghiệp vụ và nguồn lực vận hành.
- C. Cho trình duyệt Web trên Internet kết nối thẳng vào cổng máy chủ cơ sở dữ liệu theo mô hình 2 tầng để tiết kiệm chi phí máy chủ ứng dụng.
- D. Chỉ căn cứ vào kích thước màn hình hiển thị của thiết bị người dùng cuối.

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Mỗi mô hình kiến trúc đều có sự đánh đổi giữa khả năng mở rộng/bảo mật và chi phí/độ phức tạp vận hành; kiến trúc tối ưu là kiến trúc đáp ứng trọn vẹn yêu cầu kỹ thuật và bảo mật thực tế của bài toán mà không gây lãng phí hạ tầng không cần thiết.

</details>

**Bài tập ngắn 6.1.** Hãy đề xuất mô hình kiến trúc triển khai (`1-Tier`, `2-Tier`, hoặc `3-Tier / N-Tier`) và nêu lập luận ngắn gọn cho ba hệ thống sau:
1. Ứng dụng ghi chú từ vựng cá nhân hoạt động ngoại tuyến hoàn toàn trên điện thoại thông minh.
2. Phần mềm quản lý mượn–trả thiết bị phòng thí nghiệm dành cho 12 kỹ thuật viên sử dụng trên máy tính để bàn trong cùng mạng LAN nội bộ đóng kín.
3. Cổng ngân hàng số phục vụ 200.000 khách hàng giao dịch đồng thời qua trình duyệt Web và ứng dụng di động trên Internet.

<details>
<summary>💡 Xem gợi ý hướng giải</summary>

1. **Ứng dụng từ vựng ngoại tuyến:** **Kiến trúc 1 tầng (*1-Tier*)** sử dụng CSDL nhúng (SQLite) ngay trên thiết bị di động — độ trễ bằng 0, không phụ thuộc kết nối mạng và không tốn chi phí máy chủ.
2. **Phần mềm phòng thí nghiệm 12 máy LAN kín:** **Kiến trúc 2 tầng (*2-Tier*)** (hoặc Web nội bộ 3 tầng nhẹ) — số lượng máy trạm ít, nằm hoàn toàn trong mạng LAN nội bộ có kiểm soát nên kết nối Client–Server đáp ứng nhanh với chi phí triển khai thấp.
3. **Cổng ngân hàng số 200.000 khách hàng Internet:** **Kiến trúc 3 tầng mở rộng lên Đa tầng (*3-Tier / N-Tier*)** — bắt buộc cách ly máy chủ CSDL trong vùng mạng riêng, tập trung kiểm soát xác thực/nghiệp vụ tại tầng ứng dụng, kết hợp cân bằng tải, *Connection Pooling* và cụm CSDL dự phòng cao.

</details>

---

## 7. Tóm tắt Bài học

- **Kiến trúc triển khai DBMS** quy định cách bố trí và giao tiếp giữa ba lớp chức năng: trình bày (*Presentation*), xử lý nghiệp vụ (*Business Logic*) và quản trị dữ liệu (*Database*).
- **Kiến trúc 1 tầng (*1-Tier*)** đặt toàn bộ ứng dụng và dữ liệu trên một thiết bị cục bộ, tối ưu cho CSDL nhúng ngoại tuyến và công cụ cá nhân nhưng không đáp ứng cộng tác đa người dùng qua mạng.
- **Kiến trúc 2 tầng (*2-Tier*)** kết nối trực tiếp *Fat Client* tới *Database Server* (qua ODBC/JDBC), phù hợp cho hệ thống mạng LAN nội bộ quy mô nhỏ/vừa nhưng bị giới hạn mở rộng kết nối và rủi ro bảo mật nếu phơi bày ra Internet.
- **Kiến trúc 3 tầng (*3-Tier*) và Đa tầng (*N-Tier*)** đặt tầng ứng dụng (kèm cân bằng tải, bộ nhớ đệm, *Connection Pool*) làm lớp trung gian kiểm soát nghiệp vụ và bảo vệ tầng dữ liệu, là kiến trúc chuẩn mực cho các hệ thống Web, Mobile và doanh nghiệp quy mô lớn.

---

## 8. Từ khóa Thuật ngữ

- `DBMS Deployment Architecture`
- `1-Tier Architecture` · `Embedded DBMS`
- `2-Tier Architecture` · `Client–Server` · `Fat Client`
- `3-Tier Architecture` · `Thin Client`
- `N-Tier Architecture`
- `Presentation Layer` · `Business Logic Layer` · `Database Layer`
- `ODBC` · `JDBC`
- `Connection Pooling`
- `Scalability` · `Defense in Depth`

---

[← Quay lại Trang chủ / Back to Homepage](../../../index.md)
