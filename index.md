---
title: DBMS
---

<style>
  .language-switcher,
  .syllabus-switcher {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin: 1rem 0 1.25rem;
  }

  .tab-pill {
    position: relative;
    display: inline-flex;
    align-items: center;
    border: 1px solid #d0d7de;
    background: #f6f8fa;
    color: #24292f;
    border-radius: 6px;
    cursor: pointer;
    font: inherit;
    font-weight: 500;
    padding: 0.45rem 0.9rem;
    user-select: none;
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
  }

  .tab-pill:hover {
    background: #eaeef2;
  }

  .tab-pill input[type="radio"] {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
    margin: 0;
  }

  .tab-pill:has(input[type="radio"]:checked) {
    background: #0969da;
    border-color: #0969da;
    color: #ffffff;
  }

  .tab-pill:has(input[type="radio"]:focus-visible) {
    outline: 2px solid #0969da;
    outline-offset: 2px;
  }

  #content-vi,
  #content-en {
    display: none;
  }

  .language-switcher:has(input[value="vi"]:checked) ~ #content-vi {
    display: block;
  }

  .language-switcher:has(input[value="en"]:checked) ~ #content-en {
    display: block;
  }

  .syllabus-card {
    display: none;
    border: 1px solid #d0d7de;
    border-left: 4px solid #0969da;
    background: #f6f8fa;
    border-radius: 8px;
    padding: 0.85rem 1.1rem;
    margin: 0.5rem 0 1.1rem;
  }

  .syllabus-switcher:has(input[value="vnuis"]:checked) ~ .syllabus-vnuis {
    display: block;
  }

  .syllabus-switcher:has(input[value="neu"]:checked) ~ .syllabus-neu {
    display: block;
  }

  .syllabus-card p {
    margin: 0.35rem 0;
  }

  .syllabus-card ul {
    margin: 0.45rem 0 0.2rem;
    padding-left: 1.25rem;
  }

  .topic-roadmap {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 0.55rem;
    margin: 1rem 0 2rem;
  }

  .topic-roadmap a {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.55rem 0.75rem;
    border: 1px solid #d0d7de;
    border-radius: 6px;
    background: #ffffff;
    color: #24292f;
    text-decoration: none;
    font-size: 0.93rem;
  }

  .topic-roadmap a:hover {
    border-color: #0969da;
    background: #f6f8fa;
    color: #0969da;
  }

  .track-tag {
    font-size: 0.75rem;
    font-weight: 600;
    padding: 0.12rem 0.45rem;
    border-radius: 999px;
    white-space: nowrap;
  }

  .track-theory {
    background: #ddf4ff;
    color: #0969da;
  }

  .track-mysql {
    background: #dafbe1;
    color: #1a7f37;
  }

  .track-hybrid {
    background: #fbefff;
    color: #8250df;
  }

  .status-planned {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    padding: 0.1rem 0.45rem;
    border-radius: 4px;
    background: #fff8c5;
    color: #9a6700;
    border: 1px solid #d4a72c;
  }

  .book-cover {
    margin: 0.5rem 0;
  }

  .book-cover img {
    max-width: 180px;
    height: auto;
  }

  .language-panel table {
    width: 100%;
    border-collapse: collapse;
    margin: 1rem 0 2rem;
  }

  .language-panel table th,
  .language-panel table td {
    border: 1px solid #d0d7de;
    padding: 0.55rem 0.7rem;
    vertical-align: top;
  }

  .language-panel table th {
    background: #f6f8fa;
    text-align: left;
  }

  .language-panel table td:nth-child(1) {
    width: 28%;
  }

  .language-panel table td:nth-child(2),
  .language-panel table td:nth-child(3),
  .language-panel table td:nth-child(4) {
    width: 14%;
  }

  .missing {
    color: #6e7781;
  }
</style>

# DBMS

<div class="language-switcher" role="tablist" aria-label="Language switcher">
  <label class="tab-pill"><input type="radio" name="dbms-lang" value="vi" checked> Tiếng Việt</label>
  <label class="tab-pill"><input type="radio" name="dbms-lang" value="en"> English</label>
</div>

<section id="content-vi" class="language-panel" lang="vi" markdown="1">

Hệ thống học liệu về Thiết kế Cơ sở dữ liệu, Hệ quản trị Cơ sở dữ liệu (DBMS) và thực hành MySQL — được tổ chức theo các khối kiến thức đan xen song song giữa nền tảng lý thuyết và kỹ năng thực hành MySQL.

## Đề cương môn học

Chọn tên đề cương bên dưới để xem thông tin tóm tắt và truy cập tài liệu đề cương tương ứng:

<div class="syllabus-switcher" role="tablist" aria-label="Chọn đề cương môn học">
  <label class="tab-pill"><input type="radio" name="dbms-syllabus-vi" value="vnuis" checked> Đề cương VNUIS</label>
  <label class="tab-pill"><input type="radio" name="dbms-syllabus-vi" value="neu"> Đề cương NEU</label>
</div>

<div class="syllabus-card syllabus-vnuis" markdown="1">

**Đề cương VNUIS — Học phần Database (`INS2080`)** · Trường Quốc tế – ĐHQGHN (Ngành Hệ thống Thông tin Quản lý – MIS)

- **Khối lượng & Thời lượng:** 3 tín chỉ (30 tiết Lý thuyết · 30 tiết Thực hành · 90 tiết Tự học)
- **Tỷ trọng đánh giá:** Thường xuyên & Bài tập `10%` · Thi Giữa kỳ `30%` · Đồ án nhóm Cuối kỳ `60%`
- **Tài liệu đề cương:** [Xem bản Web chi tiết (Markdown)](syllabus/syllabus-vnuis.md) · [Tải bản gốc (PDF)](syllabus/Syllabus_Database_VNUIS.pdf)

</div>

<div class="syllabus-card syllabus-neu" markdown="1">

**Đề cương NEU — Học phần Database Management Systems (`EP03.CNTT1152`)** · Đại học Kinh tế Quốc dân (Chương trình Khoa học Dữ liệu trong Kinh tế & Kinh doanh – DSEB)

- **Khối lượng & Thời lượng:** 3 tín chỉ (30 giờ Lý thuyết · 15 giờ Thực hành/Tutorial · 90 giờ Tự học)
- **Tỷ trọng đánh giá:** Chuyên cần `10%` · Kiểm tra cá nhân trên máy `40%` · Thi Cuối kỳ `50%`
- **Tài liệu đề cương:** [Xem bản Web chi tiết (Markdown)](syllabus/syllabus-neu.md) · [Tải bản gốc (DOCX)](syllabus/27-DatabaseManagementSystem_221103.docx)

</div>

- Slide giới thiệu môn học & Lộ trình học tập chung: [VI](lectures/course-intro/course-intro-vn.pdf) / [EN](lectures/course-intro/course-intro-en.pdf)

## Sách tham khảo

| Bìa sách | Tài liệu | Tác giả | Nhà xuất bản | ISBN | Liên kết |
|---|---|---|---|---|---|
| <img src="assets/images/database-systems-14th-cover.jpg" alt="Bìa sách Database Systems: Design, Implementation, and Management, 14th Edition" width="90"> | **Database Systems: Design, Implementation, & Management, 14th Edition** | Carlos Coronel, Steven Morris | Cengage, 2023 | 9780357673034 | [Thông tin sách](https://www.cengageasia.com/title/default/detail?isbn=9780357673034) |
| <img src="assets/images/database-systems-pragmatic-approach-3rd-cover.jpg" alt="Bìa sách Database Systems: A Pragmatic Approach, 3rd edition" width="90"> | **Database Systems: A Pragmatic Approach, 3rd Edition** | Elvis C. Foster, Shripad Godbole | CRC Press / Taylor & Francis, 2022 | 9781032202020 | [Thông tin sách](https://www.routledge.com/Database-Systems-A-Pragmatic-Approach-3rd-edition/Foster-Godbole/p/book/9781032202020) |
| <span class="missing">—</span> | **Database System Concepts, 7th Edition** | Abraham Silberschatz, Henry F. Korth, S. Sudarshan | McGraw-Hill, 2019 | 9780078022159 | [Trang sách](https://www.db-book.com/) |

## Lộ trình 12 Khối Kiến thức (Lý thuyết song song MySQL)

Các chủ đề được sắp xếp theo từng khối kiến thức liên kết chặt chẽ với nhau, giới thiệu dần MySQL và các kỹ năng thực hành song hành cùng lý thuyết thiết kế và vận hành CSDL:

<div class="topic-roadmap">
  <a href="#vi-topic-1"><span><strong>01.</strong> Tổng quan Hệ CSDL &amp; Kiến trúc DBMS</span><span class="track-tag track-theory">Lý thuyết</span></a>
  <a href="#vi-topic-2"><span><strong>02.</strong> MySQL Server &amp; Môi trường Thực hành</span><span class="track-tag track-mysql">MySQL</span></a>
  <a href="#vi-topic-3"><span><strong>03.</strong> Mô hình hóa Dữ liệu &amp; ER / EER Model</span><span class="track-tag track-theory">Lý thuyết + Lab</span></a>
  <a href="#vi-topic-4"><span><strong>04.</strong> Mô hình Quan hệ &amp; Phụ thuộc Hàm</span><span class="track-tag track-theory">Lý thuyết</span></a>
  <a href="#vi-topic-5"><span><strong>05.</strong> Định nghĩa Dữ liệu &amp; Tạo Bảng (SQL DDL)</span><span class="track-tag track-mysql">MySQL</span></a>
  <a href="#vi-topic-6"><span><strong>06.</strong> Chuẩn hóa Cơ sở dữ liệu (1NF–5NF)</span><span class="track-tag track-theory">Lý thuyết</span></a>
  <a href="#vi-topic-7"><span><strong>07.</strong> Truy vấn &amp; Phân tích với SELECT (SQL DQL)</span><span class="track-tag track-mysql">MySQL</span></a>
  <a href="#vi-topic-8"><span><strong>08.</strong> Cập nhật Dữ liệu (DML), Giao dịch &amp; Khóa</span><span class="track-tag track-hybrid">Lý thuyết + MySQL</span></a>
  <a href="#vi-topic-9"><span><strong>09.</strong> Chỉ mục (Index) &amp; Tối ưu Truy vấn</span><span class="track-tag track-hybrid">Lý thuyết + MySQL</span></a>
  <a href="#vi-topic-10"><span><strong>10.</strong> Views, Procedures, Triggers &amp; Events</span><span class="track-tag track-mysql">MySQL</span></a>
  <a href="#vi-topic-11"><span><strong>11.</strong> Quản trị CSDL &amp; Bảo mật MySQL (DBA)</span><span class="track-tag track-hybrid">Lý thuyết + MySQL</span></a>
  <a href="#vi-topic-12"><span><strong>12.</strong> CSDL Phân tán, Kho Dữ liệu / BI &amp; NoSQL</span><span class="track-tag track-hybrid">Mở rộng + MySQL</span></a>
</div>

<a id="vi-topic-1"></a>

## 1. Tổng quan Hệ CSDL & Kiến trúc DBMS (Introduction to DBMS)

Khối mở đầu trình bày các khái niệm nền tảng của CSDL và DBMS, sự tiến hóa từ hệ thống file, kiến trúc triển khai nhiều tầng, kiến trúc 3 mức ANSI/SPARC và khung lựa chọn DBMS theo bài toán thực tế. Trải nghiệm học tập tương tác theo chặng tại [Trung tâm Bài học Tương tác Nhập môn DBMS](lectures/introduction/introduction.html).

| Bài học | Bài giảng Markdown | Bản Web Tương tác (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| Giới thiệu môn học & Lộ trình học tập | <span class="missing">—</span> | <span class="missing">—</span> | [VI](lectures/course-intro/course-intro-vn.pdf) / [EN](lectures/course-intro/course-intro-en.pdf) | Lộ trình môn học, chuẩn đầu ra và bức tranh tổng thể các khối kiến thức |
| 🎯 **Trung tâm Bài học Tương tác Nhập môn DBMS (Master Hub)** | <span class="missing">—</span> | [HTML Tương tác](lectures/introduction/introduction.html) | <span class="missing">—</span> | Hub tổng hợp 4 bài học, theo dõi tiến độ thời gian thực & cấp chứng nhận |
| 01. Giới thiệu CSDL và Hệ quản trị CSDL (Introduction to DBMS) | [Markdown](lectures/introduction/01-introduction-to-dbms/introduction-to-dbms.md) | [HTML Tương tác](lectures/introduction/01-introduction-to-dbms/introduction-to-dbms.html) | [VI](lectures/introduction/01-introduction-to-dbms/slides/gioi_thieu_csdl_vi_beamer.pdf) / [EN](lectures/introduction/01-introduction-to-dbms/slides/gioi_thieu_csdl_en_beamer.pdf) / [EN AnnArbor](lectures/introduction/01-introduction-to-dbms/slides/gioi_thieu_csdl_en_beamer_annarbor.pdf) | Khái niệm CSDL, DBMS, File system vs DBMS, thành phần và chức năng |
| 02. Kiến trúc hệ thống DBMS (DBMS System Architecture) | [Markdown](lectures/introduction/02-dbms-system-architecture/dbms-system-architecture.md) | [HTML Tương tác](lectures/introduction/02-dbms-system-architecture/dbms-system-architecture.html) | [VI](lectures/introduction/02-dbms-system-architecture/slides/kien_truc_dbms_vi.pdf) / [EN](lectures/introduction/02-dbms-system-architecture/slides/kien_truc_dbms_en.pdf) / [EN AnnArbor](lectures/introduction/02-dbms-system-architecture/slides/kien_truc_dbms_en_annarbor.pdf) | Kiến trúc 1-tier, 2-tier, 3-tier và N-tier |
| 03. Kiến trúc 3 mức ANSI/SPARC: Schema & Độc lập dữ liệu | [Markdown](lectures/introduction/03-three-schema-architecture/three-schema-architecture.md) | [HTML Tương tác](lectures/introduction/03-three-schema-architecture/three-schema-architecture.html) | [VI](lectures/introduction/03-three-schema-architecture/slides/data_independence_beamer_pdflatex.pdf) / [EN](lectures/introduction/03-three-schema-architecture/slides/data_independence_beamer_english_pdflatex.pdf) / [EN AnnArbor](lectures/introduction/03-three-schema-architecture/slides/data-independence-en_annarbor.pdf) | Trừu tượng hóa, Schema vs Instance, Độc lập dữ liệu vật lý/logic |
| 04. Cách lựa chọn DBMS phù hợp (Choosing the Right DBMS) | [Markdown](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.md) | [HTML Tương tác](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.html) | [VI](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-vi.pdf) / [EN](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-en.pdf) / [EN AnnArbor](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-en_annarbor.pdf) | Phân tích Workload OLTP/OLAP, RDBMS vs NoSQL, Định lý CAP, Cloud |

<a id="vi-topic-2"></a>

## 2. Hệ quản trị MySQL Server & Môi trường Thực hành (MySQL Server)

Ngay sau nền tảng kiến trúc DBMS, khối này giúp người học cài đặt, kết nối, vận hành MySQL Server và nạp sẵn CSDL mẫu `classicmodels` (8 bảng kinh doanh thực tế) để có môi trường thực hành trực quan xuyên suốt các khối thiết kế và truy vấn tiếp theo. Trải nghiệm tại [Trung tâm Bài học Tương tác MySQL Server](lectures/MySQL/mysql-server/mysql-server.html).

| Bài học | Bài giảng Markdown | Bản Web Tương tác (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| 🎯 **Trung tâm Bài học Tương tác MySQL Server (Master Hub)** | <span class="missing">—</span> | [HTML Tương tác](lectures/MySQL/mysql-server/mysql-server.html) | <span class="missing">—</span> | Hub tổng hợp 5 bài học, 25 chặng, 50 câu hỏi & cấp chứng nhận Master |
| 01. Tổng quan & Kiến trúc MySQL Server (Overview & Architecture) | [Lý thuyết](lectures/MySQL/mysql-server/gioi-thieu-mysql/gioi-thieu-mysql.md) / [Lab Kiến trúc](lectures/MySQL/mysql-server/gioi-thieu-mysql/exploring-mysqld-architecture.md) | [HTML Tương tác](lectures/MySQL/mysql-server/gioi-thieu-mysql/gioi-thieu-mysql.html) | [PDF](lectures/MySQL/mysql-server/gioi-thieu-mysql/gioi-thieu-mysql.pdf) | RDBMS, mô hình Client-Server, 3 tầng kiến trúc, daemon `mysqld` và InnoDB Buffer Pool |
| 02. Cài đặt, Công cụ Phát triển & Kết nối MySQL (Installation & Tools) | [Markdown](lectures/MySQL/mysql-server/installation-and-connection/installation-and-connection.md) | [HTML Tương tác](lectures/MySQL/mysql-server/installation-and-connection/installation-and-connection.html) | <span class="missing">—</span> | Windows Installer, MySQL Workbench GUI, CLI client, tích hợp VS Code và xử lý lỗi kết nối |
| 03. Vòng đời Server & Quản lý Dịch vụ (Server Lifecycle & Service) | [Lý thuyết](lectures/MySQL/mysql-server/start-stop-MySQL/start-stop-MySQL.md) / [Lab Vòng đời](lectures/MySQL/mysql-server/start-stop-MySQL/server-lifecycle-lab.md) | [HTML Tương tác](lectures/MySQL/mysql-server/start-stop-MySQL/start-stop-MySQL.html) | <span class="missing">—</span> | Start, Stop, Restart trên Windows/Linux, Graceful Shutdown, flush dirty pages và Error Log |
| 04. Cấu hình Hệ thống & Thư mục Dữ liệu (Configuration & Data Directory) | [Markdown](lectures/MySQL/mysql-server/configuration-and-datadir/configuration-and-datadir.md) | [HTML Tương tác](lectures/MySQL/mysql-server/configuration-and-datadir/configuration-and-datadir.html) | <span class="missing">—</span> | File `my.ini`/`my.cnf`, Option Groups, biến động/tĩnh, thư mục `datadir`, Redo & Undo Log |
| 05. MySQL Storage Engines & CSDL Mẫu `classicmodels` (Storage & Sample DB) | [Storage Engines](lectures/MySQL/mysql-server/storage-engine/storage-engine.md) / [CSDL `classicmodels`](lectures/MySQL/mysql-server/mysql-sample-database/mysql-sample-database.md) | [HTML Tương tác](lectures/MySQL/mysql-server/storage-engine/storage-engine.html) | [Engines VI](lectures/MySQL/mysql-server/storage-engine/mysql_storage_engines.pdf) / [EN](lectures/MySQL/mysql-server/storage-engine/mysql_storage_engines_en.pdf) · [Sample DB VI](lectures/MySQL/mysql-server/mysql-sample-database/mysql-sample-database.pdf) / [EN](lectures/MySQL/mysql-server/mysql-sample-database/mysql-sample-database-en.pdf) | Pluggable Storage Engine, InnoDB ACID vs MyISAM/Memory, lược đồ 8 bảng `classicmodels` & lệnh `SOURCE` |

<a id="vi-topic-3"></a>

## 3. Mô hình hóa Dữ liệu & Mô hình Thực thể – Liên kết (Data Modeling & ER / EER Model)

Khối này trình bày quy tắc nghiệp vụ (*Business Rules*), 3 mức mô hình hóa dữ liệu, thiết kế khái niệm bằng sơ đồ ER và mở rộng lên Enhanced ER (EER) cho các bài toán phân cấp phức tạp. Người học có thể đối chiếu trực tiếp với sơ đồ ERD 8 bảng của `classicmodels` trên MySQL Workbench. Trải nghiệm tại [Trung tâm Bài học Tương tác ER & EER Model](lectures/entity-relationship-model/entity-relationship-model.html).

| Bài học | Bài giảng Markdown | Bản Web Tương tác (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| 🎯 **Trung tâm Bài học Tương tác ER & EER Model (Master Hub)** | <span class="missing">—</span> | [HTML Tương tác](lectures/entity-relationship-model/entity-relationship-model.html) | <span class="missing">—</span> | Hub tổng hợp 5 bài học, 23 chặng, 46 câu hỏi & cấp chứng nhận Master |
| 01. Mô hình hóa dữ liệu trong DBMS | [Markdown](lectures/entity-relationship-model/data-modeling/data-modeling.md) | [HTML Tương tác](lectures/entity-relationship-model/data-modeling/data-modeling.html) | <span class="missing">—</span> | Quy tắc nghiệp vụ, 3 mức mô hình hóa, tiến hóa các mô hình dữ liệu & SDLC |
| 02. Giới thiệu ER Model trong DBMS | [Markdown](lectures/entity-relationship-model/er-model/er-model.md) | [HTML Tương tác](lectures/entity-relationship-model/er-model/er-model.html) | [VI](lectures/entity-relationship-model/er-model/er-model-vi.pdf) / [EN](lectures/entity-relationship-model/er-model/er-model-en.pdf) | Thực thể mạnh/yếu, thuộc tính, liên kết, bội số, mức tham gia & thực thể kết hợp |
| 03. Quan hệ đệ quy trong sơ đồ ER | [Markdown](lectures/entity-relationship-model/recursive-relationship/recursive-relationship.md) | [HTML Tương tác](lectures/entity-relationship-model/recursive-relationship/recursive-relationship.html) | <span class="missing">—</span> | Quan hệ Unary, Role Names, đệ quy 1:1, 1:N, M:N & liên hệ tự tham chiếu |
| 04. Generalization, Specialization và Aggregation trong ER Model | [Markdown](lectures/entity-relationship-model/generalization-specialization-aggregation/generalization-specialization-aggregation.md) | [HTML Tương tác](lectures/entity-relationship-model/generalization-specialization-aggregation/generalization-specialization-aggregation.html) | <span class="missing">—</span> | Bottom-up Generalization, Top-down Specialization, kế thừa IS-A & Aggregation |
| 05. Mô hình Enhanced ER (EER) trong DBMS | [Markdown](lectures/entity-relationship-model/enhanced-er-model/enhanced-er-model.md) | [HTML Tương tác](lectures/entity-relationship-model/enhanced-er-model/enhanced-er-model.html) | [VI](lectures/entity-relationship-model/enhanced-er-model/enhance-er-model-beamer-vi.pdf) / [VI 51 trang](lectures/entity-relationship-model/enhanced-er-model/eer_model_beamer_pdflatex.pdf) | 4 tổ hợp ràng buộc (Disjoint/Overlapping × Total/Partial), Category/Union, Lattice & ánh xạ EER |

### Bài thực hành ER Model (ER Model Labs)

| Lab | Markdown | PDF | Ghi chú |
|---|---|---|---|
| Lab 1: ER model basics | [Markdown](lectures/entity-relationship-model/lab-er-model-1.md) / [Solution](lectures/entity-relationship-model/lab-er-model-1-hot-water-solution.md) | [Solution PDF](lectures/entity-relationship-model/lab-er-model-1-hot-water-solution.pdf) | Xác định Entities, Attributes, Keys và Relationships từ yêu cầu nghiệp vụ |
| Lab 2: United Helpers ER model | [Markdown](lectures/entity-relationship-model/lab-er-model-2-united-helpers.md) / [Solution](lectures/entity-relationship-model/lab-er-model-2-united-helpers-solution.md) | [Lab PDF](lectures/entity-relationship-model/lab-er-model-2-united-helpers.pdf) / [Solution PDF](lectures/entity-relationship-model/lab-er-model-2-united-helpers-solution.pdf) | Bài thực hành thiết kế ERD mở rộng cho bài toán tổ chức thực tế |

<a id="vi-topic-4"></a>

## 4. Mô hình Quan hệ & Phụ thuộc Hàm (Relational Model & Functional Dependencies)

Khối này trình bày cách tổ chức dữ liệu theo bảng quan hệ, các ràng buộc toàn vẹn, hệ thống khóa, quy trình 7 bước ánh xạ từ ER/EER sang lược đồ quan hệ và lý thuyết phụ thuộc hàm làm nền tảng cho thiết kế bảng. Trải nghiệm tại [Trung tâm Bài học Tương tác Mô hình Quan hệ & Phụ thuộc Hàm](lectures/relational-model-and-functional-dependencies/relational-model-and-functional-dependencies.html).

| Bài học | Bài giảng Markdown | Bản Web Tương tác (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| 🎯 **Trung tâm Bài học Tương tác Mô hình Quan hệ & Phụ thuộc Hàm (Master Hub)** | <span class="missing">—</span> | [HTML Tương tác](lectures/relational-model-and-functional-dependencies/relational-model-and-functional-dependencies.html) | <span class="missing">—</span> | Hub tổng hợp 5 bài học, 25 chặng, 50 câu hỏi & cấp chứng nhận Master |
| 01. Mô hình Quan hệ & Lược đồ Quan hệ (Relational Schema) | [Markdown](lectures/relational-model-and-functional-dependencies/relational-schema/relational-schema.md) | [HTML Tương tác](lectures/relational-model-and-functional-dependencies/relational-schema/relational-schema.html) | <span class="missing">—</span> | Relation, Tuple, Attribute, Domain, Schema vs Instance & 4 ràng buộc toàn vẹn |
| 02. Các loại Khóa trong CSDL Quan hệ (Keys in Relational Model) | [Markdown](lectures/relational-model-and-functional-dependencies/key/key.md) | [HTML Tương tác](lectures/relational-model-and-functional-dependencies/key/key.html) | <span class="missing">—</span> | Super key, Candidate key, Primary key, Foreign key, Natural vs Surrogate key |
| 03. Ánh xạ từ ER/EER sang Lược đồ Quan hệ (Mapping ER to Relational) | [Markdown](lectures/relational-model-and-functional-dependencies/er-2-relational/er-2-relational.md) | [HTML Tương tác](lectures/relational-model-and-functional-dependencies/er-2-relational/er-2-relational.html) | <span class="missing">—</span> | Quy trình 7 bước: thực thể mạnh/yếu, 1:1, 1:N, M:N, đa trị & phân cấp kế thừa IS-A |
| 04. Phụ thuộc Hàm & Hệ Tiên đề Armstrong (Functional Dependency) | [Markdown](lectures/relational-model-and-functional-dependencies/functional-dependency/functional-dependency.md) | [HTML Tương tác](lectures/relational-model-and-functional-dependencies/functional-dependency/functional-dependency.html) | <span class="missing">—</span> | Định nghĩa FD, Tiên đề Armstrong, luật thứ cấp, Bao đóng `X+` và thuật toán tìm Khóa |
| 05. Phân loại Phụ thuộc Hàm & Phủ Tối thiểu (FD Types & Minimal Cover) | [Markdown](lectures/relational-model-and-functional-dependencies/functional-dependency-types/functional-dependency-types.md) | [HTML Tương tác](lectures/relational-model-and-functional-dependencies/functional-dependency-types/functional-dependency-types.html) | <span class="missing">—</span> | Trivial, Full vs Partial, Transitive FD, MVD, Phủ tối thiểu & cầu nối chuẩn hóa |

<a id="vi-topic-5"></a>

## 5. Định nghĩa Dữ liệu & Cấu trúc Bảng trong MySQL (SQL DDL: Data Types, Tables & Constraints)

Ngay sau khi nắm vững lược đồ quan hệ và các loại khóa, khối thực hành MySQL này hướng dẫn chuyển bản thiết kế logic thành cấu trúc bảng vật lý bằng nhóm lệnh DDL: chọn kiểu dữ liệu tối ưu, khai báo bảng với ràng buộc toàn vẹn (`PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `CHECK`) và quản lý tiến hóa bảng bằng `ALTER TABLE` *(xem thêm thao tác khởi tạo không gian làm việc tại bài [Quản lý Vòng đời Database: CREATE / USE / DROP](lectures/MySQL/database-administration/database/create-use-drop-database.md))*.

| Bài học | Bài giảng Markdown | Bản Web (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| Kiểu dữ liệu SQL trong MySQL | [Markdown](lectures/MySQL/data-definition/sql-data-types/sql-data-types.md) | [HTML](lectures/MySQL/data-definition/sql-data-types/sql-data-types.html) | [PDF](lectures/MySQL/data-definition/sql-data-types/sql-data-types.pdf) | Numeric, String, Date/Time, JSON và nguyên tắc chọn kiểu dữ liệu vừa khít miền giá trị |
| `CREATE TABLE` và ràng buộc toàn vẹn trong MySQL | [Markdown](lectures/MySQL/data-definition/create-table-statement.md) | [HTML](lectures/MySQL/data-definition/create-table-statement.html) | [PDF](lectures/MySQL/data-definition/create-table-statement.pdf) | `PRIMARY KEY`, `AUTO_INCREMENT`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`, `CHECK` và `DEFAULT` |
| Quản lý vòng đời Table trong MySQL | [Markdown](lectures/MySQL/data-definition/table/tables.md) | [HTML](lectures/MySQL/data-definition/table/tables.html) | [PDF](lectures/MySQL/data-definition/table/tables.pdf) | `CREATE`, `ALTER`, `RENAME`, `DROP`, `TRUNCATE`, Temporary Table và Generated Columns |

<a id="vi-topic-6"></a>

## 6. Chuẩn hóa Cơ sở dữ liệu (Database Normalization)

Khối này trình bày phương pháp đánh giá và tinh chỉnh cấu trúc bảng thông qua các dạng chuẩn (1NF đến 5NF) nhằm loại bỏ dư thừa dữ liệu và các dị thường chèn/sửa/xóa, đồng thời biết khi nào cần phi chuẩn hóa có kiểm soát (*Denormalization*). Trải nghiệm tại [Trung tâm Bài học Tương tác Chuẩn hóa Dữ liệu](lectures/normalization/normalization.html).

| Bài học | Bài giảng Markdown | Bản Web Tương tác (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| 🎯 **Trung tâm Bài học Tương tác Chuẩn hóa Dữ liệu (Normalization Master Hub)** | <span class="missing">—</span> | [HTML Tương tác](lectures/normalization/normalization.html) | <span class="missing">—</span> | Hub tổng hợp 5 bài học, 25 chặng, 50 câu hỏi & cấp chứng nhận Master |
| 01. Tổng quan Chuẩn hóa & Các Dạng chuẩn (Normal Forms Overview) | [Markdown](lectures/normalization/normal-forms/normal-forms.md) | [HTML Tương tác](lectures/normalization/normal-forms/normal-forms.html) | <span class="missing">—</span> | 3 dị thường (Insert/Update/Delete), Lossless-join, phân cấp 1NF–5NF, Normalization vs Denormalization |
| 02. Dạng chuẩn 1 – First Normal Form (1NF) | [Markdown](lectures/normalization/1st-normal-form/1st-normal-form.md) | [HTML Tương tác](lectures/normalization/1st-normal-form/1st-normal-form.html) | <span class="missing">—</span> | Tính nguyên tử (Atomic values), loại bỏ nhóm lặp, mảng/danh sách trong ô và kỹ thuật tách bảng |
| 03. Dạng chuẩn 2 – Second Normal Form (2NF) | [Markdown](lectures/normalization/2nd-normal-form/2nd-normal-form.md) | [HTML Tương tác](lectures/normalization/2nd-normal-form/2nd-normal-form.html) | <span class="missing">—</span> | Phụ thuộc hàm đầy đủ vào khóa chính, triệt tiêu phụ thuộc bộ phận (Partial FD) trên khóa ghép |
| 04. Dạng chuẩn 3 & Boyce–Codd (3NF & BCNF) | [Markdown](lectures/normalization/3rd-normal-form/3rd-normal-form.md) | [HTML Tương tác](lectures/normalization/3rd-normal-form/3rd-normal-form.html) | <span class="missing">—</span> | Triệt tiêu phụ thuộc bắc cầu (Transitive FD), điều kiện Super Key vs Prime Attribute & phân rã BCNF |
| 05. Dạng chuẩn 4 & Dạng chuẩn 5 (4NF & 5NF) | [Markdown](lectures/normalization/4th-normal-form/4th-normal-form.md) | [HTML Tương tác](lectures/normalization/4th-normal-form/4th-normal-form.html) | <span class="missing">—</span> | Phụ thuộc đa trị (MVD), khử dư thừa tích Đề-các trong 4NF, Join Dependency & 5NF |

<a id="vi-topic-7"></a>

## 7. Truy vấn & Phân tích Dữ liệu với SELECT trong MySQL (Querying & Analyzing Data with SELECT)

Khi dữ liệu đã được tách thành nhiều bảng chuẩn hóa (như 8 bảng của CSDL mẫu `classicmodels`), khối thực hành này hướng dẫn toàn diện cách trích xuất, kết nối đa bảng và phân tích dữ liệu: từ `SELECT` cơ bản, `JOIN`, hàm xử lý dữ liệu, `GROUP BY/HAVING`, `Subquery`, `CTE` đến phép toán tập hợp và `Window Functions`.

| Bài học | Bài giảng Markdown | Bản Web (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| Câu lệnh `SELECT` cơ bản trong MySQL | [Markdown](lectures/MySQL/querying-data/select/select-statement-1.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_interactive_v8_fixed_schema_commands.html) | [VI](lectures/MySQL/querying-data/select/sql-select-slide-vn-1.pdf) / [EN](lectures/MySQL/querying-data/select/sql-select-slide-en-1.pdf) | Thứ tự thực thi logic, `WHERE`, `DISTINCT`, `ORDER BY`, `LIMIT` trên `classicmodels` |
| `SELECT` và `JOIN` trong MySQL | [Markdown](lectures/MySQL/querying-data/select/select-statement-2.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_join_interactive_quiz_v4.html) | [PDF](lectures/MySQL/querying-data/select/select_statement_2_beamer.pdf) | `INNER`, `LEFT`, `RIGHT`, `CROSS` và `SELF JOIN` trên `classicmodels` |
| Hàm SQL trong MySQL | [Markdown](lectures/MySQL/querying-data/select/select-statement-3.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_statement_3_interactive_lab.html) | <span class="missing">—</span> | Hàm chuỗi, số, ngày giờ, `CASE WHEN` và xử lý `NULL` trên `classicmodels` |
| `GROUP BY`, `HAVING` và truy vấn tổng hợp trong MySQL | [Markdown](lectures/MySQL/querying-data/select/select-statement-4.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_statement_4_interactive_lab.html) | <span class="missing">—</span> | `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `GROUP BY`, `ROLLUP` và `HAVING` |
| Subquery trong MySQL | [Markdown](lectures/MySQL/querying-data/select/select-statement-5.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_statement_5_interactive_lab_v2_columns.html) | [PDF](lectures/MySQL/querying-data/select/dbms_select_5_subqueries_beamer.pdf) | Scalar, Row, Column, Derived Table và Correlated Subqueries |
| `CTE` và `WITH` trong MySQL | [Markdown](lectures/MySQL/querying-data/select/select-statement-6.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_statement_6_interactive_lab_v2_columns.html) | [PDF](lectures/MySQL/querying-data/select/dbms_select_6_cte_beamer.pdf) | Biểu thức bảng chung `WITH` và truy vấn đệ quy `WITH RECURSIVE` |
| Subquery với `EXISTS`, `NOT EXISTS`, `ALL` và `ANY` trong MySQL | [Markdown](lectures/MySQL/querying-data/select/select-statement-7.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_statement_7_interactive_lab_v2.html) | <span class="missing">—</span> | Tối ưu kiểm tra tồn tại và toán tử lượng từ trên `classicmodels` |
| Các phép toán tập hợp `UNION`, `EXCEPT` và `INTERSECT` trong MySQL | [Markdown](lectures/MySQL/querying-data/set-operations.md) | [HTML](lectures/MySQL/querying-data/set-operations-interactive-lab.html) | <span class="missing">—</span> | Hiện thực hóa các phép toán tập hợp của Đại số quan hệ trên MySQL 8.0+ |
| Window Functions trong MySQL | [Markdown](lectures/MySQL/querying-data/window-functions/window-functions.md) | [HTML](lectures/MySQL/querying-data/select/sql_window_functions_interactive_lab.html) | [PDF](lectures/MySQL/querying-data/window-functions/MySQL_Window_Functions_Beamer.pdf) | `OVER`, `PARTITION BY`, Frame, `ROW_NUMBER`, `RANK`, `LAG/LEAD` & Running Total |
| Lab: Kết nối nhiều bảng bằng `WHERE` và `JOIN ON` trong MySQL | [Markdown](lectures/MySQL/querying-data/select/select-statement-note-1.md) | <span class="missing">—</span> | <span class="missing">—</span> | Ghi chú thực hành về Implicit Join, Explicit Join và điều kiện lọc `ON` vs `WHERE` |
| Tutorial: `CTE` vs `Subquery` trong MySQL | [Markdown](lectures/MySQL/querying-data/select/select-statement-note-2.md) | <span class="missing">—</span> | <span class="missing">—</span> | Ghi chú đối chiếu chiến lược sử dụng Subquery và CTE |

<a id="vi-topic-8"></a>

## 8. Thao tác Dữ liệu (DML), Giao dịch & Điều khiển Đồng thời (Data Modification, Transactions & Concurrency Control)

Khối này kết hợp kỹ năng thay đổi dữ liệu bằng nhóm lệnh DML (`INSERT`, `UPDATE`, `DELETE` từ cơ bản đến cập nhật liên bảng) với lý thuyết quản lý giao dịch **ACID**, kiểm soát `COMMIT/ROLLBACK/SAVEPOINT`, các mức cô lập và cơ chế khóa đồng thời (*Locking & Deadlock*) trên InnoDB.

| Bài học | Bài giảng Markdown | Bản Web (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| Lab cơ bản: `INSERT`, `UPDATE` và `DELETE` trên `classicmodels` | [Markdown](lectures/MySQL/data-modification-transactions/dml/insert-update-delete.md) | <span class="missing">—</span> | <span class="missing">—</span> | Thực hành chèn, sửa, xóa dòng cơ bản, cập nhật theo `CASE` và kiểm tra khóa ngoại trên `classicmodels` |
| `INSERT`, `UPDATE`, `DELETE` và thao tác dữ liệu nâng cao trong MySQL | [Markdown](lectures/MySQL/data-modification-transactions/modifying-data.md) | <span class="missing">—</span> | <span class="missing">—</span> | `INSERT`, `INSERT ... SELECT`, `UPDATE ... JOIN`, `DELETE ... JOIN`, `ON DELETE CASCADE` và `REPLACE` |
| Transaction trong MySQL | [Markdown](lectures/MySQL/data-modification-transactions/transaction.md) | [Lý thuyết & Lab tương tác](lectures/MySQL/data-modification-transactions/transaction.html) | [PDF Slides](lectures/MySQL/data-modification-transactions/transaction_beamer.pdf) | `START TRANSACTION`, `COMMIT`, `ROLLBACK`, `SAVEPOINT`, `autocommit`, ACID và bẫy Implicit Commit |
| MySQL Table Locking và InnoDB Locks | [Markdown](lectures/MySQL/data-modification-transactions/locking/locking.md) | <span class="missing">—</span> | <span class="missing">—</span> | `LOCK TABLES`, `READ`/`WRITE` locks, Row-level locks, Metadata locks, Isolation và Deadlocks |

<a id="vi-topic-9"></a>

## 9. Chỉ mục & Tối ưu Hiệu năng Truy vấn (Indexes & Query Optimization)

Khối này trình bày cách bộ tối ưu truy vấn của DBMS xử lý câu lệnh SQL, cấu trúc B+Tree / Clustered Index của InnoDB, đánh đổi hiệu năng Đọc vs Ghi, cách đọc kế hoạch thực thi `EXPLAIN` và đo kiểm tăng tốc truy vấn thực tế.

| Bài học | Bài giảng Markdown | Bản Web (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| Phần 1 — Index Cơ bản: Tạo, Quản lý, Composite & `EXPLAIN` | [Markdown](lectures/MySQL/index-optimization/index/index-1.md) | [HTML](lectures/MySQL/index-optimization/index/dbms_index_1_interactive_lab.html) | [PDF](lectures/MySQL/index-optimization/index/dbms_index_1_beamer.pdf) | `CREATE`/`DROP`/`SHOW INDEX`, Metadata, `ANALYZE TABLE`, Composite Index (Leftmost-Prefix) và đọc `EXPLAIN` |
| Phần 2 — Index Nâng cao: Index Types, InnoDB & Optimizer Hints | [Markdown](lectures/MySQL/index-optimization/index/index-2.md) | [HTML](lectures/MySQL/index-optimization/index/dbms_index_2_interactive_lab.html) | [PDF 2](lectures/MySQL/index-optimization/index/dbms_index_2_beamer.pdf) · [PDF 3](lectures/MySQL/index-optimization/index/dbms_index_3_beamer.pdf) | Clustered Internals, Unique, Prefix, Invisible, Descending, Functional Index, `EXPLAIN ANALYZE` & Index Hints |
| Benchmark Hiệu năng Index trên Full Dataset `classicmodels` | <span class="missing">—</span> | [Lab Benchmark Hiệu năng (Classicmodels)](lectures/MySQL/index-optimization/index/classicmodels-index-performance-lab.html) | <span class="missing">—</span> | Đo lường thời gian (ms) trước/sau khi có index, `EXPLAIN QUERY PLAN`, Covering Index, khử filesort trên 3.864 dòng |

<a id="vi-topic-10"></a>

## 10. Đóng gói Logic & Lập trình trong CSDL (Views, Stored Procedures, Functions, Triggers & Events)

Khối lập trình trong CSDL (*Procedural SQL / Programmability*) trình bày cách đóng gói truy vấn và tự động hóa quy tắc nghiệp vụ ngay tại tầng MySQL Server thông qua `View`, `Stored Procedure`, `Stored Function`, `Trigger` và `Event Scheduler`.

| Bài học | Bài giảng Markdown | Bản Web (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| Views trong MySQL | [Markdown](lectures/MySQL/programmability/view/view.md) | [Lab SQL](lectures/MySQL/programmability/view/view-interactive-lab.html) | [PDF](lectures/MySQL/programmability/view/view.pdf) | `CREATE VIEW`, thuật toán xử lý, Updatable View và `WITH CHECK OPTION` |
| Stored Procedures cơ bản trong MySQL | [Markdown](lectures/MySQL/programmability/stored-procedure/stored-procedure-1.md) | [Lab SQL](lectures/MySQL/programmability/stored-procedure/stored-procedure-interactive-lab.html) | <span class="missing">—</span> | `DELIMITER`, `CREATE PROCEDURE`, `CALL`, biến và tham số `IN`/`OUT`/`INOUT` |
| Điều kiện và vòng lặp trong MySQL Stored Procedures | [Markdown](lectures/MySQL/programmability/stored-procedure/stored-procedure-2.md) | <span class="missing">—</span> | <span class="missing">—</span> | `IF`, `CASE`, `LOOP`, `WHILE`, `REPEAT`, `LEAVE` và `ITERATE` |
| Cursors và Prepared Statements trong MySQL Stored Procedures | [Markdown](lectures/MySQL/programmability/stored-procedure/stored-procedure-3.md) | <span class="missing">—</span> | <span class="missing">—</span> | Duyệt kết quả bằng Cursor, Dynamic SQL và xử lý lỗi Handler |
| Stored Functions trong MySQL | [Markdown](lectures/MySQL/programmability/stored-procedure/stored-procedure-4.md) | <span class="missing">—</span> | <span class="missing">—</span> | `CREATE FUNCTION`, `DETERMINISTIC`, `DROP FUNCTION` và `SHOW FUNCTION STATUS` |
| MySQL Triggers: nền tảng, `CREATE/DROP/SHOW` và `INSERT` triggers | [Markdown](lectures/MySQL/programmability/trigger/triggers-1.md) | [Lab SQL](lectures/MySQL/programmability/trigger/triggers-interactive-lab.html) | <span class="missing">—</span> | `BEFORE INSERT`, `AFTER INSERT`, bản ghi `NEW`, Audit Log và bảng tổng hợp |
| MySQL Triggers: `UPDATE`, `DELETE`, validation và audit | [Markdown](lectures/MySQL/programmability/trigger/triggers-2.md) | <span class="missing">—</span> | <span class="missing">—</span> | `BEFORE/AFTER UPDATE`, `BEFORE/AFTER DELETE`, `OLD` vs `NEW` và kiểm tra hợp lệ |
| MySQL Triggers: multiple triggers, metadata và best practices | [Markdown](lectures/MySQL/programmability/trigger/triggers-3.md) | <span class="missing">—</span> | <span class="missing">—</span> | `PRECEDES`, `FOLLOWS`, `INFORMATION_SCHEMA.TRIGGERS` và các giới hạn kỹ thuật |
| MySQL Events và Event Scheduler | [Markdown](lectures/MySQL/programmability/events/event.md) | <span class="missing">—</span> | <span class="missing">—</span> | `CREATE EVENT`, tác vụ định kỳ, `ALTER EVENT`, `SHOW EVENTS` và `DROP EVENT` |

<a id="vi-topic-11"></a>

## 11. Quản trị CSDL & Bảo mật MySQL (Database Administration & Security)

Khối này tổng hợp các quy trình vận hành hệ thống ở góc nhìn Quản trị viên CSDL (DBA): quản lý vòng đời Database trên Production, khám phá siêu dữ liệu hệ thống, giám sát tiến trình & sao lưu/phục hồi bằng `mysqldump`, phân quyền truy cập theo vai trò (RBAC) và mã hóa bảo vệ dữ liệu nhạy cảm. Trải nghiệm tại [Trung tâm Bài học Tương tác Quản trị CSDL MySQL](lectures/MySQL/database-administration/database-administration.html).

| Bài học | Bài giảng Markdown | Bản Web Tương tác (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| 🎯 **Trung tâm Bài học Tương tác Quản trị CSDL MySQL (DBA Master Hub)** | <span class="missing">—</span> | [HTML Tương tác](lectures/MySQL/database-administration/database-administration.html) | <span class="missing">—</span> | Hub tổng hợp 5 bài học, 25 chặng, 50 câu hỏi, 5 SQL Labs & cấp chứng nhận Master DBA |
| 01. Quản lý Vòng đời Database trong MySQL | [Markdown](lectures/MySQL/database-administration/database/create-use-drop-database.md) | [Lý thuyết](lectures/MySQL/database-administration/database/create-use-drop-database.html) / [Bài tập SQL](lectures/MySQL/database-administration/database/database-lifecycle-sql-lab.html) | <span class="missing">—</span> | `CREATE DATABASE`, `USE`, `DROP DATABASE`, Charset `utf8mb4`, Collation và Checklist an toàn Production |
| 02. Lệnh `SHOW` & Khám phá Siêu dữ liệu trong MySQL | [Markdown](lectures/MySQL/database-administration/show-command/show-command.md) | [Lý thuyết](lectures/MySQL/database-administration/show-command/show-command.html) / [Bài tập SQL](lectures/MySQL/database-administration/show-command/show-command-sql-lab.html) | <span class="missing">—</span> | `SHOW DATABASES/TABLES/COLUMNS/STATUS/VARIABLES`, `LIKE`, `information_schema` & `performance_schema` |
| 03. Giám sát Tiến trình & Sao lưu Phục hồi CSDL MySQL | [Markdown](lectures/MySQL/database-administration/backup-and-recovery/backup-and-recovery.md) | [Lý thuyết](lectures/MySQL/database-administration/backup-and-recovery/backup-and-recovery.html) / [Bài tập SQL](lectures/MySQL/database-administration/backup-and-recovery/backup-recovery-sql-lab.html) | <span class="missing">—</span> | `SHOW PROCESSLIST`, `KILL query/connection`, sao lưu logic `mysqldump --single-transaction` & phục hồi CLI |
| 04. Quản lý Người dùng, Phân quyền & Role trong MySQL | [Markdown](lectures/MySQL/database-administration/user-administration/user-administration.md) | [Lý thuyết](lectures/MySQL/database-administration/user-administration/user-administration.html) / [Bài tập SQL](lectures/MySQL/database-administration/user-administration/user-administration-sql-lab.html) | <span class="missing">—</span> | Định danh Host `@'%'` vs `@'localhost'`, `CREATE USER`, `GRANT/REVOKE`, `mysql.user`, RBAC Roles & Least Privilege |
| 05. An toàn Dữ liệu & Các hàm Mã hóa trong MySQL | [Markdown](lectures/MySQL/database-administration/security/encryption-decryption.md) | [Lý thuyết](lectures/MySQL/database-administration/security/encryption-decryption.html) / [Bài tập SQL](lectures/MySQL/database-administration/security/security-encryption-sql-lab.html) | <span class="missing">—</span> | Base64 Encoding vs Băm 1 chiều (`SHA2` + Salt), Mã hóa đối xứng AES-256 (`AES_ENCRYPT/DECRYPT`), Quản lý khóa & TDE |

<a id="vi-topic-12"></a>

## 12. Kiến trúc Dữ liệu Hiện đại: CSDL Phân tán, Kho Dữ liệu / BI & Big Data / NoSQL

Khối mở rộng cuối lộ trình hoàn thiện các chủ đề kiến trúc dữ liệu hiện đại (bao phủ các chuẩn đầu ra về Hệ CSDL Phân tán, Business Intelligence / Data Warehouses và Big Data / NoSQL trong Đề cương VNUIS), đồng thời kết nối trực tiếp với các kỹ thuật phân vùng, truy vấn phân tích OLAP và xử lý JSON bán cấu trúc trên MySQL.

| Bài học | Bài giảng Markdown | Bản Web Tương tác (HTML) | Slides PDF | Ghi chú |
|---|---|---|---|---|
| 01. Hệ Quản trị CSDL Phân tán (Distributed Database Systems — DDBMS) | <span class="status-planned">Đang biên soạn</span> · [Nền tảng CAP & Scale](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.md) | [HTML Nền tảng](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.html) | [VI](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-vi.pdf) / [EN](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-en.pdf) | Kiến trúc DDBMS, trong suốt phân tán, phân mảnh (Fragmentation), nhân bản (Replication), 2PC, CAP & MySQL Partitioning/Replication |
| 02. Business Intelligence & Kho Dữ liệu (BI & Data Warehouses) | <span class="status-planned">Đang biên soạn</span> · [Nền tảng OLAP](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.md) / [Phân tích SQL](lectures/MySQL/querying-data/window-functions/window-functions.md) | [Lab Phân tích Window](lectures/MySQL/querying-data/select/sql_window_functions_interactive_lab.html) | [Slides Phân tích](lectures/MySQL/querying-data/window-functions/MySQL_Window_Functions_Beamer.pdf) | Kiến trúc BI, OLTP vs OLAP, Data Warehouse/Data Mart, ETL/ELT, Star & Snowflake Schema, SCD, OLAP Cube & `GROUP BY WITH ROLLUP` trên MySQL |
| 03. Big Data & Hệ sinh thái NoSQL (Big Data, NoSQL & MySQL JSON) | <span class="status-planned">Đang biên soạn</span> · [Nền tảng NoSQL](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.md) | [HTML So sánh NoSQL](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.html) | [VI](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-vi.pdf) / [EN](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-en.pdf) | Big Data 3Vs/5Vs, Data Lake/Lakehouse, ACID vs BASE, 4 họ NoSQL (Key-Value, Document, Columnar, Graph), Polyglot Persistence & MySQL 8.0+ `JSON` / `JSON_TABLE` |

## Tài liệu tham khảo trực tuyến

- GeeksforGeeks: [Database Management System Tutorial](https://www.geeksforgeeks.org/dbms/dbms/)
- GeeksforGeeks: [SQL Tutorial](https://www.geeksforgeeks.org/sql/sql-tutorial/)
- MySQL Tutorial: [MySQL Tutorial](https://www.mysqltutorial.org/)
- GeeksforGeeks: [30 Days of SQL - From Basic to Advanced Level](https://www.geeksforgeeks.org/sql/30-days-of-sql-from-basic-to-advanced-level/)
- Roadmap.sh: [SQL Roadmap](https://roadmap.sh/sql?fl=1)

</section>

<section id="content-en" class="language-panel" lang="en" markdown="1">

Learning materials for Database Design, Database Management Systems (DBMS), and hands-on MySQL — structured into cohesive thematic blocks where MySQL practice is introduced gradually in parallel with theoretical foundations.

## Course Syllabus

Select a syllabus below to view its overview and access the corresponding syllabus documents:

<div class="syllabus-switcher" role="tablist" aria-label="Select course syllabus">
  <label class="tab-pill"><input type="radio" name="dbms-syllabus-en" value="vnuis" checked> VNUIS Syllabus</label>
  <label class="tab-pill"><input type="radio" name="dbms-syllabus-en" value="neu"> NEU Syllabus</label>
</div>

<div class="syllabus-card syllabus-vnuis" markdown="1">

**VNUIS Syllabus — Database (`INS2080`)** · VNU International School (Management Information System – MIS Program)

- **Credits & Workload:** 3 credits (30 Theory periods · 30 Practice periods · 90 Self-study periods)
- **Assessment Weights:** Regular & Homework `10%` · Midterm Exam `30%` · Final Group Project `60%`
- **Syllabus Documents:** [View Detailed Web Version (Markdown)](syllabus/syllabus-vnuis.md) · [Download Original (PDF)](syllabus/Syllabus_Database_VNUIS.pdf)

</div>

<div class="syllabus-card syllabus-neu" markdown="1">

**NEU Syllabus — Database Management Systems (`EP03.CNTT1152`)** · National Economics University (Data Science in Economics & Business – DSEB Program)

- **Credits & Workload:** 3 credits (30 Lecture hours · 15 Tutorial hours · 90 Self-study hours)
- **Assessment Weights:** Participation `10%` · Individual Computer Tests `40%` · Final Exam `50%`
- **Syllabus Documents:** [View Detailed Web Version (Markdown)](syllabus/syllabus-neu.md) · [Download Original (DOCX)](syllabus/27-DatabaseManagementSystem_221103.docx)

</div>

- Course Introduction & Learning Roadmap Slides: [VI](lectures/course-intro/course-intro-vn.pdf) / [EN](lectures/course-intro/course-intro-en.pdf)

## Reference Books

| Cover | Reference | Authors | Publisher | ISBN | Link |
|---|---|---|---|---|---|
| <img src="assets/images/database-systems-14th-cover.jpg" alt="Cover of Database Systems: Design, Implementation, and Management, 14th Edition" width="90"> | **Database Systems: Design, Implementation, & Management, 14th Edition** | Carlos Coronel, Steven Morris | Cengage, 2023 | 9780357673034 | [Book information](https://www.cengageasia.com/title/default/detail?isbn=9780357673034) |
| <img src="assets/images/database-systems-pragmatic-approach-3rd-cover.jpg" alt="Cover of Database Systems: A Pragmatic Approach, 3rd edition" width="90"> | **Database Systems: A Pragmatic Approach, 3rd Edition** | Elvis C. Foster, Shripad Godbole | CRC Press / Taylor & Francis, 2022 | 9781032202020 | [Book information](https://www.routledge.com/Database-Systems-A-Pragmatic-Approach-3rd-edition/Foster-Godbole/p/book/9781032202020) |
| <span class="missing">—</span> | **Database System Concepts, 7th Edition** | Abraham Silberschatz, Henry F. Korth, S. Sudarshan | McGraw-Hill, 2019 | 9780078022159 | [Book website](https://www.db-book.com/) |

## 12-Topic Learning Roadmap (Theory Parallel with MySQL)

Course topics are organized into interconnected thematic blocks, introducing MySQL and practical database engineering skills progressively alongside core database theory:

<div class="topic-roadmap">
  <a href="#en-topic-1"><span><strong>01.</strong> Introduction to DBMS &amp; Architecture</span><span class="track-tag track-theory">Theory</span></a>
  <a href="#en-topic-2"><span><strong>02.</strong> MySQL Server &amp; Practice Environment</span><span class="track-tag track-mysql">MySQL</span></a>
  <a href="#en-topic-3"><span><strong>03.</strong> Data Modeling &amp; ER / EER Model</span><span class="track-tag track-theory">Theory + Lab</span></a>
  <a href="#en-topic-4"><span><strong>04.</strong> Relational Model &amp; Functional Dependencies</span><span class="track-tag track-theory">Theory</span></a>
  <a href="#en-topic-5"><span><strong>05.</strong> Data Definition &amp; Tables (SQL DDL)</span><span class="track-tag track-mysql">MySQL</span></a>
  <a href="#en-topic-6"><span><strong>06.</strong> Database Normalization (1NF–5NF)</span><span class="track-tag track-theory">Theory</span></a>
  <a href="#en-topic-7"><span><strong>07.</strong> Querying &amp; Analytics with SELECT (SQL DQL)</span><span class="track-tag track-mysql">MySQL</span></a>
  <a href="#en-topic-8"><span><strong>08.</strong> Data Modification (DML), Transactions &amp; Locks</span><span class="track-tag track-hybrid">Theory + MySQL</span></a>
  <a href="#en-topic-9"><span><strong>09.</strong> Indexes &amp; Query Optimization</span><span class="track-tag track-hybrid">Theory + MySQL</span></a>
  <a href="#en-topic-10"><span><strong>10.</strong> Views, Procedures, Triggers &amp; Events</span><span class="track-tag track-mysql">MySQL</span></a>
  <a href="#en-topic-11"><span><strong>11.</strong> Database Administration &amp; Security (DBA)</span><span class="track-tag track-hybrid">Theory + MySQL</span></a>
  <a href="#en-topic-12"><span><strong>12.</strong> Distributed DB, BI / Warehouses &amp; NoSQL</span><span class="track-tag track-hybrid">Advanced + MySQL</span></a>
</div>

<a id="en-topic-1"></a>

## 1. Introduction to DBMS & Architecture

This opening block introduces foundational database concepts, the evolution from file systems to DBMS, multi-tier deployment architectures, the ANSI/SPARC three-schema architecture, and workload-driven DBMS selection. Stage-locked interactive learning is available at the [Introduction to DBMS Interactive Learning Hub](lectures/introduction/introduction.html).

| Lesson | Markdown Lecture | Interactive Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| Course Introduction: Roadmap & Learning Overview | <span class="missing">—</span> | <span class="missing">—</span> | [VI](lectures/course-intro/course-intro-vn.pdf) / [EN](lectures/course-intro/course-intro-en.pdf) | Course roadmap, learning objectives, and overview of thematic blocks |
| 🎯 **Introduction to DBMS Interactive Learning Center (Master Hub)** | <span class="missing">—</span> | [Interactive HTML](lectures/introduction/introduction.html) | <span class="missing">—</span> | Aggregated 4 lessons, real-time progress tracking & Master certificate |
| 01. Introduction to DBMS: Database & DBMS | [Markdown](lectures/introduction/01-introduction-to-dbms/introduction-to-dbms.md) | [Interactive HTML](lectures/introduction/01-introduction-to-dbms/introduction-to-dbms.html) | [VI](lectures/introduction/01-introduction-to-dbms/slides/gioi_thieu_csdl_vi_beamer.pdf) / [EN](lectures/introduction/01-introduction-to-dbms/slides/gioi_thieu_csdl_en_beamer.pdf) / [EN AnnArbor](lectures/introduction/01-introduction-to-dbms/slides/gioi_thieu_csdl_en_beamer_annarbor.pdf) | Core concepts, File system vs DBMS, components, and DBMS functions |
| 02. DBMS System Architecture | [Markdown](lectures/introduction/02-dbms-system-architecture/dbms-system-architecture.md) | [Interactive HTML](lectures/introduction/02-dbms-system-architecture/dbms-system-architecture.html) | [VI](lectures/introduction/02-dbms-system-architecture/slides/kien_truc_dbms_vi.pdf) / [EN](lectures/introduction/02-dbms-system-architecture/slides/kien_truc_dbms_en.pdf) / [EN AnnArbor](lectures/introduction/02-dbms-system-architecture/slides/kien_truc_dbms_en_annarbor.pdf) | 1-tier, 2-tier, 3-tier, and N-tier client-server architectures |
| 03. Three-Schema Architecture, Schemas & Data Independence | [Markdown](lectures/introduction/03-three-schema-architecture/three-schema-architecture.md) | [Interactive HTML](lectures/introduction/03-three-schema-architecture/three-schema-architecture.html) | [VI](lectures/introduction/03-three-schema-architecture/slides/data_independence_beamer_pdflatex.pdf) / [EN](lectures/introduction/03-three-schema-architecture/slides/data_independence_beamer_english_pdflatex.pdf) / [EN AnnArbor](lectures/introduction/03-three-schema-architecture/slides/data-independence-en_annarbor.pdf) | ANSI/SPARC 3 levels, Schema vs Instance, Physical & Logical Independence |
| 04. Choosing the Right DBMS | [Markdown](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.md) | [Interactive HTML](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.html) | [VI](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-vi.pdf) / [EN](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-en.pdf) / [EN AnnArbor](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-en_annarbor.pdf) | Workload analysis (OLTP/OLAP), RDBMS vs NoSQL, CAP theorem, and Cloud deployment |

<a id="en-topic-2"></a>

## 2. MySQL Server & Practice Environment

Immediately following DBMS architecture concepts, this hands-on block guides learners through MySQL Server architecture, installation, client tools, service management, configuration files, storage engines, and loading the `classicmodels` sample database for continuous practice across subsequent topics. Explore the [MySQL Server Interactive Learning Hub](lectures/MySQL/mysql-server/mysql-server.html).

| Lesson | Markdown Lecture | Interactive Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| 🎯 **MySQL Server Interactive Learning Center (Master Hub)** | <span class="missing">—</span> | [Interactive HTML](lectures/MySQL/mysql-server/mysql-server.html) | <span class="missing">—</span> | Aggregated 5 lessons, 25 stages, 50 questions & Master certificate |
| 01. Overview & MySQL Server Architecture | [Lecture](lectures/MySQL/mysql-server/gioi-thieu-mysql/gioi-thieu-mysql.md) / [Architecture Lab](lectures/MySQL/mysql-server/gioi-thieu-mysql/exploring-mysqld-architecture.md) | [Interactive HTML](lectures/MySQL/mysql-server/gioi-thieu-mysql/gioi-thieu-mysql.html) | [PDF](lectures/MySQL/mysql-server/gioi-thieu-mysql/gioi-thieu-mysql.pdf) | RDBMS concepts, Client-Server model, 3 architectural layers, `mysqld` daemon, and Buffer Pool |
| 02. Installation, Development Tools & Client Connections | [Markdown](lectures/MySQL/mysql-server/installation-and-connection/installation-and-connection.md) | [Interactive HTML](lectures/MySQL/mysql-server/installation-and-connection/installation-and-connection.html) | <span class="missing">—</span> | Windows Installer setup, MySQL Workbench GUI, CLI client, VS Code extension, and troubleshooting |
| 03. Server Lifecycle & Service Management | [Lecture](lectures/MySQL/mysql-server/start-stop-MySQL/start-stop-MySQL.md) / [Lifecycle Lab](lectures/MySQL/mysql-server/start-stop-MySQL/server-lifecycle-lab.md) | [Interactive HTML](lectures/MySQL/mysql-server/start-stop-MySQL/start-stop-MySQL.html) | <span class="missing">—</span> | Managing Windows/Linux services, Graceful Shutdown, flushing dirty pages, and error log diagnosis |
| 04. System Configuration & Data Directory | [Markdown](lectures/MySQL/mysql-server/configuration-and-datadir/configuration-and-datadir.md) | [Interactive HTML](lectures/MySQL/mysql-server/configuration-and-datadir/configuration-and-datadir.html) | <span class="missing">—</span> | Option files (`my.ini`/`my.cnf`), Option Groups, dynamic/static variables, `datadir`, Redo & Undo logs |
| 05. MySQL Storage Engines & `classicmodels` Sample Database | [Storage Engines](lectures/MySQL/mysql-server/storage-engine/storage-engine.md) / [`classicmodels` Guide](lectures/MySQL/mysql-server/mysql-sample-database/mysql-sample-database.md) | [Interactive HTML](lectures/MySQL/mysql-server/storage-engine/storage-engine.html) | [Engines VI](lectures/MySQL/mysql-server/storage-engine/mysql_storage_engines.pdf) / [EN](lectures/MySQL/mysql-server/storage-engine/mysql_storage_engines_en.pdf) · [Sample DB VI](lectures/MySQL/mysql-server/mysql-sample-database/mysql-sample-database.pdf) / [EN](lectures/MySQL/mysql-server/mysql-sample-database/mysql-sample-database-en.pdf) | Pluggable engines, InnoDB ACID vs MyISAM/Memory, `classicmodels` 8-table schema, and `SOURCE` command |

<a id="en-topic-3"></a>

## 3. Data Modeling & Entity-Relationship (ER / EER) Model

This block covers business rules, levels of data modeling abstraction, conceptual design with Entity-Relationship (ER) diagrams, and Enhanced ER (EER) constructs for complex inheritance hierarchies. Learners can inspect the live 8-table ERD of `classicmodels` in MySQL Workbench alongside these lessons. Practice interactively at the [ER & EER Interactive Learning Hub](lectures/entity-relationship-model/entity-relationship-model.html).

| Lesson | Markdown Lecture | Interactive Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| 🎯 **ER & EER Interactive Learning Center (Master Hub)** | <span class="missing">—</span> | [Interactive HTML](lectures/entity-relationship-model/entity-relationship-model.html) | <span class="missing">—</span> | Aggregated 5 lessons, 23 stages, 46 questions & Master certificate |
| 01. Data Modeling in DBMS | [Markdown](lectures/entity-relationship-model/data-modeling/data-modeling.md) | [Interactive HTML](lectures/entity-relationship-model/data-modeling/data-modeling.html) | <span class="missing">—</span> | Business rules, 3 modeling levels, evolution of data models, and SDLC |
| 02. Introduction to ER Model in DBMS | [Markdown](lectures/entity-relationship-model/er-model/er-model.md) | [Interactive HTML](lectures/entity-relationship-model/er-model/er-model.html) | [VI](lectures/entity-relationship-model/er-model/er-model-vi.pdf) / [EN](lectures/entity-relationship-model/er-model/er-model-en.pdf) | Strong/weak entities, attributes, relationships, cardinalities, participation, associative entities |
| 03. Recursive Relationships in ER Diagrams | [Markdown](lectures/entity-relationship-model/recursive-relationship/recursive-relationship.md) | [Interactive HTML](lectures/entity-relationship-model/recursive-relationship/recursive-relationship.html) | <span class="missing">—</span> | Unary relationships, Role Names, 1:1, 1:N, M:N recursive patterns & self-referencing tables |
| 04. Generalization, Specialization, and Aggregation in the ER Model | [Markdown](lectures/entity-relationship-model/generalization-specialization-aggregation/generalization-specialization-aggregation.md) | [Interactive HTML](lectures/entity-relationship-model/generalization-specialization-aggregation/generalization-specialization-aggregation.html) | <span class="missing">—</span> | Bottom-up Generalization, Top-down Specialization, IS-A inheritance, and Aggregation |
| 05. Enhanced ER (EER) Model in DBMS | [Markdown](lectures/entity-relationship-model/enhanced-er-model/enhanced-er-model.md) | [Interactive HTML](lectures/entity-relationship-model/enhanced-er-model/enhanced-er-model.html) | [VI](lectures/entity-relationship-model/enhanced-er-model/enhance-er-model-beamer-vi.pdf) / [VI 51 slides](lectures/entity-relationship-model/enhanced-er-model/eer_model_beamer_pdflatex.pdf) | 4 constraint combinations (Disjoint/Overlapping × Total/Partial), Category/Union, Lattice, EER mapping |

### ER Model Labs

| Lab | Markdown | PDF | Notes |
|---|---|---|---|
| Lab 1: ER model basics | [Markdown](lectures/entity-relationship-model/lab-er-model-1.md) / [Solution](lectures/entity-relationship-model/lab-er-model-1-hot-water-solution.md) | [Solution PDF](lectures/entity-relationship-model/lab-er-model-1-hot-water-solution.pdf) | Identifying entities, attributes, keys, and relationships from business requirements |
| Lab 2: United Helpers ER model | [Markdown](lectures/entity-relationship-model/lab-er-model-2-united-helpers.md) / [Solution](lectures/entity-relationship-model/lab-er-model-2-united-helpers-solution.md) | [Lab PDF](lectures/entity-relationship-model/lab-er-model-2-united-helpers.pdf) / [Solution PDF](lectures/entity-relationship-model/lab-er-model-2-united-helpers-solution.pdf) | Extended ER modeling practice for a real-world non-profit operational scenario |

<a id="en-topic-4"></a>

## 4. Relational Model & Functional Dependencies

This block covers logical data organization in relational tables, integrity rules, key classifications, the 7-step ER/EER-to-relational mapping procedure, and functional dependency theory for schema analysis. Stage-locked interactive learning is available at the [Relational Model & Functional Dependencies Interactive Learning Hub](lectures/relational-model-and-functional-dependencies/relational-model-and-functional-dependencies.html).

| Lesson | Markdown Lecture | Interactive Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| 🎯 **Relational Model & Functional Dependencies Interactive Learning Center (Master Hub)** | <span class="missing">—</span> | [Interactive HTML](lectures/relational-model-and-functional-dependencies/relational-model-and-functional-dependencies.html) | <span class="missing">—</span> | Aggregated 5 lessons, 25 stages, 50 questions & Master certificate |
| 01. Relational Model & Relational Schema | [Markdown](lectures/relational-model-and-functional-dependencies/relational-schema/relational-schema.md) | [Interactive HTML](lectures/relational-model-and-functional-dependencies/relational-schema/relational-schema.html) | <span class="missing">—</span> | Relations, Tuples, Attributes, Domains, Schema vs Instance, and 4 core integrity constraints |
| 02. Types of Keys in the Relational Model | [Markdown](lectures/relational-model-and-functional-dependencies/key/key.md) | [Interactive HTML](lectures/relational-model-and-functional-dependencies/key/key.html) | <span class="missing">—</span> | Super keys, candidate keys, primary keys, foreign keys, and natural vs surrogate keys |
| 03. Mapping ER/EER to Relational Schema | [Markdown](lectures/relational-model-and-functional-dependencies/er-2-relational/er-2-relational.md) | [Interactive HTML](lectures/relational-model-and-functional-dependencies/er-2-relational/er-2-relational.html) | <span class="missing">—</span> | 7-step mapping: strong/weak entities, 1:1, 1:N, M:N, multivalued attributes, and IS-A hierarchies |
| 04. Functional Dependency & Armstrong's Axioms | [Markdown](lectures/relational-model-and-functional-dependencies/functional-dependency/functional-dependency.md) | [Interactive HTML](lectures/relational-model-and-functional-dependencies/functional-dependency/functional-dependency.html) | <span class="missing">—</span> | Formal FD definition, Armstrong's axioms, secondary rules, attribute closure `X+`, candidate keys |
| 05. FD Types & Minimal Cover | [Markdown](lectures/relational-model-and-functional-dependencies/functional-dependency-types/functional-dependency-types.md) | [Interactive HTML](lectures/relational-model-and-functional-dependencies/functional-dependency-types/functional-dependency-types.html) | <span class="missing">—</span> | Trivial, full vs partial, transitive FD, MVD, minimal cover algorithm, and normalization bridge |

<a id="en-topic-5"></a>

## 5. Data Definition & Table Structures in MySQL (SQL DDL)

Building directly on relational schemas and keys, this hands-on MySQL block translates logical table designs into physical MySQL structures using DDL statements: selecting appropriate data types, enforcing constraints (`PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `CHECK`), and evolving table schemas with `ALTER TABLE` *(for workspace creation, see also [Database Lifecycle Management: CREATE / USE / DROP](lectures/MySQL/database-administration/database/create-use-drop-database.md))*.

| Lesson | Markdown Lecture | Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| SQL Data Types in MySQL | [Markdown](lectures/MySQL/data-definition/sql-data-types/sql-data-types.md) | [HTML](lectures/MySQL/data-definition/sql-data-types/sql-data-types.html) | [PDF](lectures/MySQL/data-definition/sql-data-types/sql-data-types.pdf) | Numeric, string, date/time, JSON, and domain-aligned data type selection |
| `CREATE TABLE` and Integrity Constraints in MySQL | [Markdown](lectures/MySQL/data-definition/create-table-statement.md) | [HTML](lectures/MySQL/data-definition/create-table-statement.html) | [PDF](lectures/MySQL/data-definition/create-table-statement.pdf) | `PRIMARY KEY`, `AUTO_INCREMENT`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, and `DEFAULT` |
| Managing the Table Lifecycle in MySQL | [Markdown](lectures/MySQL/data-definition/table/tables.md) | [HTML](lectures/MySQL/data-definition/table/tables.html) | [PDF](lectures/MySQL/data-definition/table/tables.pdf) | `CREATE`, `ALTER`, `RENAME`, `DROP`, `TRUNCATE`, temporary tables, and generated columns |

<a id="en-topic-6"></a>

## 6. Database Normalization

This block covers database normalization methodology, normal forms (1NF through 5NF), and decomposition techniques to eliminate data redundancy and update anomalies, alongside practical trade-offs with controlled denormalization. Stage-locked interactive learning is available at the [Database Normalization Interactive Learning Hub](lectures/normalization/normalization.html).

| Lesson | Markdown Lecture | Interactive Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| 🎯 **Database Normalization Interactive Learning Center (Master Hub)** | <span class="missing">—</span> | [Interactive HTML](lectures/normalization/normalization.html) | <span class="missing">—</span> | Aggregated 5 lessons, 25 stages, 50 questions & Master certificate |
| 01. Normal Forms Overview in DBMS | [Markdown](lectures/normalization/normal-forms/normal-forms.md) | [Interactive HTML](lectures/normalization/normal-forms/normal-forms.html) | <span class="missing">—</span> | 3 anomalies (Insert/Update/Delete), lossless-join, 1NF–5NF hierarchy, Normalization vs Denormalization |
| 02. First Normal Form (1NF) in DBMS | [Markdown](lectures/normalization/1st-normal-form/1st-normal-form.md) | [Interactive HTML](lectures/normalization/1st-normal-form/1st-normal-form.html) | <span class="missing">—</span> | Atomic values, removing repeating groups and array/list cells, table decomposition techniques |
| 03. Second Normal Form (2NF) in DBMS | [Markdown](lectures/normalization/2nd-normal-form/2nd-normal-form.md) | [Interactive HTML](lectures/normalization/2nd-normal-form/2nd-normal-form.html) | <span class="missing">—</span> | Full functional dependency on primary key, eliminating partial dependencies on composite keys |
| 04. Third Normal Form & Boyce–Codd (3NF & BCNF) | [Markdown](lectures/normalization/3rd-normal-form/3rd-normal-form.md) | [Interactive HTML](lectures/normalization/3rd-normal-form/3rd-normal-form.html) | <span class="missing">—</span> | Eliminating transitive dependencies, Super Key vs Prime Attribute conditions, BCNF decomposition |
| 05. Fourth & Fifth Normal Forms (4NF & 5NF) | [Markdown](lectures/normalization/4th-normal-form/4th-normal-form.md) | [Interactive HTML](lectures/normalization/4th-normal-form/4th-normal-form.html) | <span class="missing">—</span> | Multivalued dependencies (MVD), eliminating Cartesian redundancy in 4NF, Join Dependency & 5NF |

<a id="en-topic-7"></a>

## 7. Querying & Analyzing Data with SELECT in MySQL (SQL DQL)

Once tables are normalized into multi-table schemas (such as the 8-table `classicmodels` database), this hands-on block teaches comprehensive data retrieval and analytics: progressing from core `SELECT` filtering, multi-table `JOIN`s, built-in SQL functions, and `GROUP BY/HAVING` aggregations to subqueries, `CTE`s, relational set operations, and analytical `Window Functions`.

| Lesson | Markdown Lecture | Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| Basic MySQL `SELECT` Statement | [Markdown](lectures/MySQL/querying-data/select/select-statement-1.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_interactive_v8_fixed_schema_commands.html) | [VI](lectures/MySQL/querying-data/select/sql-select-slide-vn-1.pdf) / [EN](lectures/MySQL/querying-data/select/sql-select-slide-en-1.pdf) | Logical execution order, `WHERE`, `DISTINCT`, `ORDER BY`, and `LIMIT` on `classicmodels` |
| MySQL `SELECT` and `JOIN` | [Markdown](lectures/MySQL/querying-data/select/select-statement-2.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_join_interactive_quiz_v4.html) | [PDF](lectures/MySQL/querying-data/select/select_statement_2_beamer.pdf) | `INNER`, `LEFT`, `RIGHT`, `CROSS`, and `SELF JOIN` queries on `classicmodels` |
| MySQL SQL Functions | [Markdown](lectures/MySQL/querying-data/select/select-statement-3.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_statement_3_interactive_lab.html) | <span class="missing">—</span> | String, numeric, date/time, `CASE WHEN`, and `NULL`-handling functions on `classicmodels` |
| MySQL `GROUP BY`, `HAVING`, and Aggregate Queries | [Markdown](lectures/MySQL/querying-data/select/select-statement-4.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_statement_4_interactive_lab.html) | <span class="missing">—</span> | `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `GROUP BY`, `ROLLUP`, and `HAVING` |
| MySQL Subqueries | [Markdown](lectures/MySQL/querying-data/select/select-statement-5.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_statement_5_interactive_lab_v2_columns.html) | [PDF](lectures/MySQL/querying-data/select/dbms_select_5_subqueries_beamer.pdf) | Scalar, row, column, derived table, and correlated subqueries |
| MySQL `CTE` and `WITH` | [Markdown](lectures/MySQL/querying-data/select/select-statement-6.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_statement_6_interactive_lab_v2_columns.html) | [PDF](lectures/MySQL/querying-data/select/dbms_select_6_cte_beamer.pdf) | Common Table Expressions (`WITH`) and hierarchical `WITH RECURSIVE` queries |
| MySQL Subqueries with `EXISTS`, `NOT EXISTS`, `ALL`, and `ANY` | [Markdown](lectures/MySQL/querying-data/select/select-statement-7.md) | [HTML](lectures/MySQL/querying-data/select/sql_select_statement_7_interactive_lab_v2.html) | <span class="missing">—</span> | Existence testing and quantified comparison operators on `classicmodels` |
| MySQL Set Operations: `UNION`, `EXCEPT`, and `INTERSECT` | [Markdown](lectures/MySQL/querying-data/set-operations.md) | [HTML](lectures/MySQL/querying-data/set-operations-interactive-lab.html) | <span class="missing">—</span> | Implementing relational algebra set operators in MySQL 8.0+ |
| Window Functions in MySQL | [Markdown](lectures/MySQL/querying-data/window-functions/window-functions.md) | [HTML](lectures/MySQL/querying-data/select/sql_window_functions_interactive_lab.html) | [PDF](lectures/MySQL/querying-data/window-functions/MySQL_Window_Functions_Beamer.pdf) | `OVER`, `PARTITION BY`, frames, `ROW_NUMBER`, `RANK`, `LAG/LEAD`, and running totals |
| Lab: Joining Tables with `WHERE` and `JOIN ON` in MySQL | [Markdown](lectures/MySQL/querying-data/select/select-statement-note-1.md) | <span class="missing">—</span> | <span class="missing">—</span> | Supplementary practice on implicit joins, explicit joins, and `ON` vs `WHERE` predicates |
| Tutorial: `CTE` vs `Subquery` in MySQL | [Markdown](lectures/MySQL/querying-data/select/select-statement-note-2.md) | <span class="missing">—</span> | <span class="missing">—</span> | Supplementary comparison of Subquery and CTE refactoring strategies |

<a id="en-topic-8"></a>

## 8. Data Modification (DML), Transactions & Concurrency Control

This block pairs SQL data modification commands (`INSERT`, `UPDATE`, `DELETE`, including cross-table DML and cascading foreign keys) with **ACID** transaction management, `COMMIT/ROLLBACK/SAVEPOINT` control, isolation levels, and InnoDB concurrency locking mechanisms.

| Lesson | Markdown Lecture | Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| Basic Lab: `INSERT`, `UPDATE`, and `DELETE` on `classicmodels` | [Markdown](lectures/MySQL/data-modification-transactions/dml/insert-update-delete.md) | <span class="missing">—</span> | <span class="missing">—</span> | Beginner hands-on practice with row insertion, `CASE` updates, safe `WHERE` deletes, and foreign key checks on `classicmodels` |
| `INSERT`, `UPDATE`, `DELETE`, and Advanced Data Modification in MySQL | [Markdown](lectures/MySQL/data-modification-transactions/modifying-data.md) | <span class="missing">—</span> | <span class="missing">—</span> | `INSERT`, `INSERT ... SELECT`, `UPDATE ... JOIN`, `DELETE ... JOIN`, `ON DELETE CASCADE`, and `REPLACE` |
| Transactions in MySQL | [Markdown](lectures/MySQL/data-modification-transactions/transaction.md) | [Theory & Interactive Lab](lectures/MySQL/data-modification-transactions/transaction.html) | [PDF Slides](lectures/MySQL/data-modification-transactions/transaction_beamer.pdf) | `START TRANSACTION`, `COMMIT`, `ROLLBACK`, `SAVEPOINT`, `autocommit`, ACID, and implicit commits |
| MySQL Table Locking and InnoDB Locks | [Markdown](lectures/MySQL/data-modification-transactions/locking/locking.md) | <span class="missing">—</span> | <span class="missing">—</span> | `LOCK TABLES`, `READ`/`WRITE` locks, row-level locks, metadata locks, isolation, and deadlocks |

<a id="en-topic-9"></a>

## 9. Indexes & Query Optimization

This block examines how a DBMS processes and optimizes SQL queries, InnoDB B+Tree and Clustered Index internals, read-versus-write trade-offs, execution plan inspection with `EXPLAIN` / `EXPLAIN ANALYZE`, optimizer hints, and empirical query benchmarking.

| Lesson | Markdown Lecture | Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| Part 1 — Basic Indexes: Create, Manage, Composite & `EXPLAIN` | [Markdown](lectures/MySQL/index-optimization/index/index-1.md) | [HTML](lectures/MySQL/index-optimization/index/dbms_index_1_interactive_lab.html) | [PDF](lectures/MySQL/index-optimization/index/dbms_index_1_beamer.pdf) | `CREATE`/`DROP`/`SHOW INDEX`, Metadata, `ANALYZE TABLE`, Composite Index (Leftmost-Prefix), and basic `EXPLAIN` |
| Part 2 — Advanced Indexes: Index Types, InnoDB & Optimizer Hints | [Markdown](lectures/MySQL/index-optimization/index/index-2.md) | [HTML](lectures/MySQL/index-optimization/index/dbms_index_2_interactive_lab.html) | [PDF 2](lectures/MySQL/index-optimization/index/dbms_index_2_beamer.pdf) · [PDF 3](lectures/MySQL/index-optimization/index/dbms_index_3_beamer.pdf) | Clustered Internals, Unique, Prefix, Invisible, Descending, Functional Index, `EXPLAIN ANALYZE` & Index Hints |
| `classicmodels` Full Dataset Index Performance Benchmark | <span class="missing">—</span> | [Performance Benchmark Lab](lectures/MySQL/index-optimization/index/classicmodels-index-performance-lab.html) | <span class="missing">—</span> | Real-time execution speed comparison (ms), `EXPLAIN QUERY PLAN`, covering index, filesort elimination on 3,864 rows |

<a id="en-topic-10"></a>

## 10. Database Programmability: Views, Stored Procedures, Functions, Triggers & Events

This programmability block covers server-side database objects used to encapsulate query logic, enforce business rules, and automate recurring tasks directly inside MySQL: `Views`, `Stored Procedures`, `Stored Functions`, `Triggers`, and the `Event Scheduler`.

| Lesson | Markdown Lecture | Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| Views in MySQL | [Markdown](lectures/MySQL/programmability/view/view.md) | [SQL Lab](lectures/MySQL/programmability/view/view-interactive-lab.html) | [PDF](lectures/MySQL/programmability/view/view.pdf) | `CREATE VIEW`, processing algorithms, updatable views, and `WITH CHECK OPTION` |
| Basic Stored Procedures in MySQL | [Markdown](lectures/MySQL/programmability/stored-procedure/stored-procedure-1.md) | [SQL Lab](lectures/MySQL/programmability/stored-procedure/stored-procedure-interactive-lab.html) | <span class="missing">—</span> | `DELIMITER`, `CREATE PROCEDURE`, `CALL`, variables, and `IN`/`OUT`/`INOUT` parameters |
| Conditions and Loops in MySQL Stored Procedures | [Markdown](lectures/MySQL/programmability/stored-procedure/stored-procedure-2.md) | <span class="missing">—</span> | <span class="missing">—</span> | `IF`, `CASE`, `LOOP`, `WHILE`, `REPEAT`, `LEAVE`, and `ITERATE` control flow |
| Cursors and Prepared Statements in MySQL Stored Procedures | [Markdown](lectures/MySQL/programmability/stored-procedure/stored-procedure-3.md) | <span class="missing">—</span> | <span class="missing">—</span> | Row-by-row cursor iteration, dynamic SQL, and error handlers |
| Stored Functions in MySQL | [Markdown](lectures/MySQL/programmability/stored-procedure/stored-procedure-4.md) | <span class="missing">—</span> | <span class="missing">—</span> | `CREATE FUNCTION`, `DETERMINISTIC`, `DROP FUNCTION`, and `SHOW FUNCTION STATUS` |
| MySQL Triggers: Foundations, `CREATE/DROP/SHOW`, and `INSERT` Triggers | [Markdown](lectures/MySQL/programmability/trigger/triggers-1.md) | [SQL Lab](lectures/MySQL/programmability/trigger/triggers-interactive-lab.html) | <span class="missing">—</span> | `BEFORE INSERT`, `AFTER INSERT`, `NEW` row references, audit logs, and summary tables |
| MySQL Triggers: `UPDATE`, `DELETE`, Validation, and Audit | [Markdown](lectures/MySQL/programmability/trigger/triggers-2.md) | <span class="missing">—</span> | <span class="missing">—</span> | `BEFORE/AFTER UPDATE`, `BEFORE/AFTER DELETE`, `OLD` vs `NEW`, and input validation |
| MySQL Triggers: Multiple Triggers, Metadata, and Best Practices | [Markdown](lectures/MySQL/programmability/trigger/triggers-3.md) | <span class="missing">—</span> | <span class="missing">—</span> | `PRECEDES`, `FOLLOWS`, `INFORMATION_SCHEMA.TRIGGERS`, and technical restrictions |
| MySQL Events and Event Scheduler | [Markdown](lectures/MySQL/programmability/events/event.md) | <span class="missing">—</span> | <span class="missing">—</span> | `CREATE EVENT`, recurring schedules, `ALTER EVENT`, `SHOW EVENTS`, and `DROP EVENT` |

<a id="en-topic-11"></a>

## 11. Database Administration & Security in MySQL (DBA)

This block consolidates production administration workflows: database lifecycle safeguards, metadata discovery via `SHOW` statements and system schemas, thread monitoring and logical backup/recovery with `mysqldump`, user/role access control (RBAC), and cryptographic data protection. Explore the [MySQL Database Administration Interactive Learning Hub](lectures/MySQL/database-administration/database-administration.html).

| Lesson | Markdown Lecture | Interactive Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| 🎯 **MySQL DBA Interactive Learning Center (Master Hub)** | <span class="missing">—</span> | [Interactive HTML](lectures/MySQL/database-administration/database-administration.html) | <span class="missing">—</span> | Aggregated 5 lessons, 25 stages, 50 questions, 5 SQL Labs & Master DBA certificate |
| 01. Database Lifecycle Management in MySQL | [Markdown](lectures/MySQL/database-administration/database/create-use-drop-database.md) | [Theory & Quiz](lectures/MySQL/database-administration/database/create-use-drop-database.html) / [SQL Lab](lectures/MySQL/database-administration/database/database-lifecycle-sql-lab.html) | <span class="missing">—</span> | `CREATE DATABASE`, `USE`, `DROP DATABASE`, `utf8mb4` charset, collation rules, and production safety checklist |
| 02. `SHOW` Commands & Metadata Discovery | [Markdown](lectures/MySQL/database-administration/show-command/show-command.md) | [Theory & Quiz](lectures/MySQL/database-administration/show-command/show-command.html) / [SQL Lab](lectures/MySQL/database-administration/show-command/show-command-sql-lab.html) | <span class="missing">—</span> | `SHOW DATABASES/TABLES/COLUMNS/STATUS/VARIABLES`, `LIKE` filters, `information_schema`, and `performance_schema` |
| 03. Process Monitoring & Backup/Recovery | [Markdown](lectures/MySQL/database-administration/backup-and-recovery/backup-and-recovery.md) | [Theory & Quiz](lectures/MySQL/database-administration/backup-and-recovery/backup-and-recovery.html) / [SQL Lab](lectures/MySQL/database-administration/backup-and-recovery/backup-recovery-sql-lab.html) | <span class="missing">—</span> | `SHOW PROCESSLIST`, `KILL query/connection`, `mysqldump --single-transaction` backups, and CLI restore |
| 04. User Administration, Privileges & Roles | [Markdown](lectures/MySQL/database-administration/user-administration/user-administration.md) | [Theory & Quiz](lectures/MySQL/database-administration/user-administration/user-administration.html) / [SQL Lab](lectures/MySQL/database-administration/user-administration/user-administration-sql-lab.html) | <span class="missing">—</span> | Host matching `@'%'` vs `@'localhost'`, `CREATE USER`, `GRANT/REVOKE`, `mysql.user`, RBAC Roles & Least Privilege |
| 05. Data Security, Hashing & Cryptography | [Markdown](lectures/MySQL/database-administration/security/encryption-decryption.md) | [Theory & Quiz](lectures/MySQL/database-administration/security/encryption-decryption.html) / [SQL Lab](lectures/MySQL/database-administration/security/security-encryption-sql-lab.html) | <span class="missing">—</span> | Base64 Encoding vs One-way Hashing (`SHA2` + Salt), Two-way AES-256 (`AES_ENCRYPT/DECRYPT`), Key Management & TDE |

<a id="en-topic-12"></a>

## 12. Modern Data Architectures: Distributed Databases, BI / Data Warehouses & Big Data / NoSQL

This concluding block covers modern enterprise data architectures (fulfilling the Distributed DBMS, Business Intelligence / Data Warehouses, and Big Data / NoSQL learning outcomes in the VNUIS Syllabus), while connecting these paradigms directly to partitioning, dimensional OLAP queries, and semi-structured `JSON` document processing in MySQL.

| Lesson | Markdown Lecture | Interactive Web (HTML) | Slides PDF | Notes |
|---|---|---|---|---|
| 01. Distributed Database Management Systems (DDBMS) | <span class="status-planned">In preparation</span> · [CAP & Scaling Foundations](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.md) | [Foundations HTML](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.html) | [VI](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-vi.pdf) / [EN](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-en.pdf) | DDBMS architecture, distribution transparency, fragmentation, replication, 2PC, CAP & MySQL Partitioning/Replication |
| 02. Business Intelligence & Data Warehouses | <span class="status-planned">In preparation</span> · [OLAP Foundations](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.md) / [SQL Analytics](lectures/MySQL/querying-data/window-functions/window-functions.md) | [Window Analytics Lab](lectures/MySQL/querying-data/select/sql_window_functions_interactive_lab.html) | [Analytics Slides](lectures/MySQL/querying-data/window-functions/MySQL_Window_Functions_Beamer.pdf) | BI framework, OLTP vs OLAP, Data Warehouse/Data Mart, ETL/ELT, Star & Snowflake schemas, SCD, OLAP Cube & MySQL `WITH ROLLUP` |
| 03. Big Data, NoSQL Ecosystems & MySQL Native JSON | <span class="status-planned">In preparation</span> · [NoSQL Foundations](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.md) | [NoSQL Comparison HTML](lectures/introduction/04-choosing-the-right-dbms/choose-right-dbms.html) | [VI](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-vi.pdf) / [EN](lectures/introduction/04-choosing-the-right-dbms/slides/choose-right-dbms-en.pdf) | Big Data 3Vs/5Vs, Data Lake/Lakehouse, ACID vs BASE, 4 NoSQL families (Key-Value, Document, Columnar, Graph), Polyglot Persistence & MySQL 8.0+ `JSON` / `JSON_TABLE` |

## Online References

- GeeksforGeeks: [Database Management System Tutorial](https://www.geeksforgeeks.org/dbms/dbms/)
- GeeksforGeeks: [SQL Tutorial](https://www.geeksforgeeks.org/sql/sql-tutorial/)
- MySQL Tutorial: [MySQL Tutorial](https://www.mysqltutorial.org/)
- GeeksforGeeks: [30 Days of SQL - From Basic to Advanced Level](https://www.geeksforgeeks.org/sql/30-days-of-sql-from-basic-to-advanced-level/)
- Roadmap.sh: [SQL Roadmap](https://roadmap.sh/sql?fl=1)

</section>
