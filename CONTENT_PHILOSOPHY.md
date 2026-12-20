# Triết lý & Kiến trúc Học liệu 3 Định dạng (`.md` · `.html` · `Slides`)

**Cập nhật lần cuối:** 19/12/2026  
**Áp dụng cho:** Toàn bộ hệ thống học liệu **DBMS & MySQL** (`lectures/`)

Tài liệu này định nghĩa quy chuẩn thiết kế **Tam giác Học liệu Trực giao (Orthogonal Learning Triad — "Read · Do · Teach")** nhằm đảm bảo mỗi bài học phát huy tối đa thế mạnh riêng của từng định dạng (`.md`, `.html`, `Slides Beamer`), **loại bỏ hoàn toàn sự trùng lặp nội dung văn xuôi, câu hỏi trắc nghiệm và mã nguồn kỹ thuật**.

---

## 1. Triết lý Cốt lõi: "Một Bài học — Ba Vai trò Không Giao nhau"

Thay vì sao chép cùng một nội dung chữ sang 3 file khiến người học nhàm chán và giảng viên phải sửa 3 nơi khi cập nhật, mỗi định dạng đảm nhận **đúng 1 khâu trong chu trình nhận thức**:

| Tiêu chí | `Slides` (`.tex` $\rightarrow$ `.pdf`) | `Bài giảng Markdown` (`.md`) | `Bản Web Tương tác` (`.html`) |
|---|---|---|---|
| **Vai trò cốt lõi** | **TEACH — Kịch bản Giảng trên lớp** | **READ — Giáo trình Đọc sâu & Tra cứu** | **DO — Mô phỏng, SQL Lab & Đánh giá** |
| **Thời điểm sử dụng** | Giảng viên trình chiếu trên lớp (45–90 phút) | Tự đọc sâu trước/sau giờ học, tra cứu, ôn thi | Thực hành tại lớp hoặc tự luyện tập có chấm điểm |
| **Mật độ chữ** | **Ít chữ — Giàu hình khối** ($\le 6$ ý/slide, $\le 12$ từ/ý) | **Đầy đủ — Chuẩn xác** (Nguồn chân lý duy nhất — *Single Source of Truth*) | **Tối giản chữ** (*Quick Cheat-Sheet* $\le 4$ dòng/chặng + link neo về `.md`) |
| **Nội dung ĐỘC QUYỀN** | Đặt vấn đề học thuật (*Problem Motivation*), sơ đồ **TikZ**, bảng đối chiếu 2 cột, *Câu hỏi Thảo luận* trên lớp & **Slide Tổng kết Bài học** | Định nghĩa học thuật đầy đủ, phân tích sâu, bảng cú pháp toàn diện, hướng dẫn cài đặt nhiều ảnh chụp màn hình, phân tích lỗi kỹ thuật | Mô phỏng trực quan, trình chạy SQL trực tiếp (`sql.js` WASM / Sandbox), đánh giá theo chặng, chấm điểm tự động & xuất báo cáo `.PNG`/`.CSV` |
| **Nội dung CẤM đưa vào** | Đoạn văn dài > 2 dòng; chép câu hỏi trắc nghiệm từ `.md`; slide quảng bá/dẫn link định dạng ngoài chuyên môn; ngôn từ khẩu ngữ/giật tít | Chép lại bộ câu hỏi tình huống chấm điểm của `.html`; để mục đáp án lộ rời rạc cuối trang; văn phong khẩu ngữ thiếu tính học thuật | Viết lại hàng trăm dòng văn xuôi định nghĩa từ `.md`; copy-paste hàng trăm dòng CSS/JS nội tuyến; từ ngữ trò chơi hóa (*vượt ải, bắt bệnh...*) |
| **Quy mô mục tiêu** | **16 – 22 frames** (tỉ lệ `16:9`) | Đầy đủ theo độ sâu chủ đề, có thẻ neo `<a id="sec-..."></a>` | **~150 – 300 dòng** cấu hình chặng + Widget tương tác (nạp CSS/JS dùng chung) |

---

## 2. Chiến lược Phân tầng Câu hỏi theo Thang Bloom (Zero-Overlap Quiz)

Cả 3 định dạng đều có yếu tố tương tác/câu hỏi, nhưng được **phân tách triệt để theo cấp độ tư duy (Bloom's Taxonomy)** để **0% câu hỏi bị lặp lại**:

### Tầng 1 — Trên `Slides`: *Câu hỏi Thảo luận Học thuật* (Đặt ngay sau mục kiến thức tương ứng)
- **Số lượng & Vị trí:** 1–2 slide câu hỏi thảo luận tình huống đặt **ngay sau cụm kiến thức vừa trình bày** (tuyệt đối không dồn câu hỏi thảo luận xuống cuối bài trước slide Tổng kết).
- **Mục đích:** Củng cố tức thì nguyên lý kỹ thuật vừa giảng thông qua trao đổi học thuật trên lớp.

### Tầng 2 — Trong `.md`: *Câu hỏi Tự kiểm tra & Bài tập Ngắn theo Mục* (Bloom L1–L2: Nhớ & Hiểu)
- **Vị trí bắt buộc (In-Section Placement):** Mọi câu hỏi tự kiểm tra đọc hiểu (*Concept Check*) và bài tập ngắn (nếu có) **bắt buộc đặt trực tiếp ở cuối từng mục kiến thức tương ứng** ngay sau khi trình bày xong khái niệm/cơ chế đó. **Tuyệt đối không gom thành một mục Quiz hoặc Bài tập riêng ở cuối tài liệu** (phần cuối bài giảng chỉ dành cho *Tóm tắt bài học / Từ khóa chính*).
- **Số lượng:** 1 câu tự kiểm tra (kèm 1 bài tập ngắn nếu cần) chốt lại mỗi mục kiến thức lớn (tổng ~5–7 câu trên toàn bài).
- **Quy chuẩn trình bày bắt buộc:** Dùng thẻ HTML5 gốc `<details><summary>💡 Xem đáp án & giải thích</summary>...</details>` ngay dưới mỗi câu hỏi hoặc bài tập ngắn:
  - Không làm lộ đáp án khi đang đọc đề.
  - Không bắt người đọc cuộn xuống cuối trang tìm mục `# Đáp án`.
  - Hoạt động 100% không cần JavaScript (không gây cảnh báo bảo mật CSP trên VS Code Preview).

```markdown
**Câu 1.** Trong hệ thống cơ sở dữ liệu, **Metadata** (siêu dữ liệu) được hiểu chính xác là gì?

- A. Toàn bộ bản sao lưu dự phòng trên đám mây
- B. Dữ liệu mô tả cấu trúc, kiểu dữ liệu và ràng buộc của dữ liệu nghiệp vụ (*Data about data*)
- C. Dữ liệu giao dịch thô chưa qua kiểm tra
- D. Mật khẩu đăng nhập của quản trị viên hệ thống

<details>
<summary>💡 Xem đáp án & giải thích</summary>

- **Đáp án đúng:** **B**
- **Giải thích:** Metadata được DBMS lưu trong *Data Dictionary / System Catalog* (ví dụ `INFORMATION_SCHEMA` trong MySQL) để mô tả tên bảng, cột, kiểu dữ liệu, khóa và quyền truy cập.

</details>
```

### Tầng 3 — Trong `.html`: *Applied & Diagnostic Checkpoints + Interactive Lab* (Bloom L3–L5: Vận dụng, Phân tích & Bắt lỗi)
- **Số lượng:** **10 câu Checkpoint tình huống** (chia đều 5 chặng $\times$ 2 câu) + **Bài tập tương tác trên Widget / SQL Sandbox**.
- **Mục đích:** Đánh giá năng lực giải quyết bài toán thực tế, chẩn đoán sự cố (*debugging*), phân tích xung đột đồng thời, lựa chọn kiến trúc hoặc viết truy vấn SQL thực thi trực tiếp.
- **Nguyên tắc bắt buộc:**
  - **Không tái sử dụng bất kỳ câu hỏi L1–L2 nào từ `.md`.**
  - Cung cấp phản hồi giải thích rõ **vì sao đúng / vì sao phương án vừa chọn chưa chính xác** (*distractor feedback*).
  - Lưu tiến độ vào `localStorage` để đồng bộ trực tiếp với **Chapter Master Hub** và xuất báo cáo `.CSV` / chứng nhận `.PNG` 2x High-DPI.

---

## 3. Giao thức Liên kết Chéo 3 Chiều & Dùng chung Tài nguyên

### 3.1. Cấu trúc chuẩn của một thư mục bài học

Mọi tài nguyên của cùng một bài học nằm gọn trong một thư mục duy nhất và **dùng chung thư mục ảnh `images/`** (tuyệt đối không nhân bản file ảnh ra nhiều nơi):

```text
lectures/<topic>/<lesson-slug>/
├── <lesson-slug>.md               # Giáo trình chuẩn (Single Source of Truth)
├── <lesson-slug>.html             # Bản Web Tương tác (Cheat-sheet + Simulator + Checkpoints)
├── images/                        # Thư mục hình minh họa DÙNG CHUNG cho cả .md, .html và .tex
│   ├── architecture-overview.png
│   └── ...
└── slides/                        # Nguồn LaTeX Beamer & PDF đã biên dịch (0 file rác .aux/.log)
    ├── <slide-name>-vi.tex
    ├── <slide-name>-vi.pdf
    ├── <slide-name>-en.tex        # (Nếu có bản song ngữ)
    └── <slide-name>-en.pdf
```

*(Với các bài đặt `.tex`/`.pdf` trực tiếp cùng cấp `<lesson-slug>.md`, vẫn tham chiếu trực tiếp vào `images/`).*

### 3.2. Liên kết chéo bắt buộc giữa 3 định dạng

1. **Từ `.md` sang `.html` & `Slides`:** Ngay dưới tiêu đề `# H1` của `.md`, đặt khối dẫn hướng đa định dạng:
   ```markdown
   > **Tài liệu học tập liên quan:**  
   > **[Bài tập Tương tác & Phân tích Tình huống (HTML)](<lesson-slug>.html)** · **Slides Bài giảng:** **[Tiếng Việt](slides/<slide-vi>.pdf)** / **[English](slides/<slide-en>.pdf)**
   ```
2. **Từ `.html` neo sâu về đúng mục của `.md`:** Mỗi chặng trong `.html` chỉ hiển thị hộp **Tóm tắt Kiến thức Trọng tâm (3–5 ý cốt lõi)** và đặt nút `Đọc chi tiết trong Giáo trình` trỏ thẳng tới `<lesson-slug>.md#sec-...` tương ứng (được gắn bằng `<a id="sec-..."></a>` trong `.md`).
3. **Kết thúc bộ `Slides` bằng Slide `Tổng kết Bài học` thuần học thuật:** Slide cuối cùng của mọi bộ `Slides` bắt buộc là **Tổng kết Bài học (*Lecture Summary*)** hệ thống hóa cô đọng các luận điểm lý thuyết và nguyên lý kỹ thuật trọng tâm của bài. **Tuyệt đối không đặt các slide ngoài lề** (như hướng dẫn mở file `.html`/`.md`, xuất ảnh chứng nhận...) vào trong bộ slide giảng dạy.

---

## 3.3. Chuẩn mực Văn phong Học thuật (Academic Writing Standard)

Toàn bộ câu chữ tiếng Việt trên cả 3 định dạng (`Slides`, `.md`, `.html`) bắt buộc tuân thủ văn phong khoa học – sư phạm bậc đại học:

- **Chính xác, khách quan và chuẩn thuật ngữ:** Sử dụng thuật ngữ chuyên ngành nhất quán (kèm thuật ngữ tiếng Anh chuẩn trong ngoặc ở lần xuất hiện đầu tiên khi cần thiết, ví dụ: *Dư thừa dữ liệu (Data Redundancy)*, *Kiểm soát truy cập đồng thời (Concurrency Control)*).
- **Loại bỏ khẩu ngữ, ẩn dụ giật tít và từ ngữ trò chơi hóa:** Không dùng các từ như *"tử huyệt"*, *"bắt bệnh"*, *"vượt ải"*, *"chinh phục"*, *"thực chiến"*, *"bốc hơi"*, *"nhét"*, *"làm đơ"*; thay bằng diễn đạt học thuật chuẩn mực (*hạn chế cấu trúc*, *phân tích và chẩn đoán sự cố*, *câu hỏi đánh giá theo chặng*, *ứng dụng thực tiễn*, *bị ghi đè mất hiệu lực*, *lưu trữ trực tiếp*, *gây suy giảm hiệu năng*).
- **Trình bày mệnh đề cô đọng trên Slides:** Mỗi ý trên slide là một mệnh đề khẳng định hoặc phân tích súc tích, hạn chế dấu chấm than (`!`) và câu cảm thán.

---

## 4. Kiến trúc Kỹ thuật Chống Trùng lặp Mã nguồn (Technical DRY)

### 4.1. Thư viện Web Tương tác Dùng chung (`assets/interactive/`)
Thay vì copy-paste ~800 dòng CSS/JS vào từng file `.html`, các trang bài học tương tác theo chặng sử dụng chung:
- **CSS chuẩn:** `assets/interactive/dbms-interactive.css`
- **Engine JS chuẩn:** `assets/interactive/dbms-interactive.js`
  - Quản lý mở khóa tuần tự theo chặng (`unlockedUntil` / `unlockedStage`, `completedStages`).
  - Chấm điểm câu hỏi kèm phản hồi riêng theo từng đáp án nhiễu (`optionFeedback`).
  - **Tương thích ngược 100% với cả 6 Chapter Master Hubs** (`introduction.html`, `entity-relationship-model.html`, `relational-model-and-functional-dependencies.html`, `normalization.html`, `mysql-server.html`, `database-administration.html`) qua `localStorage[storageKey]`.
  - Tích hợp sẵn bộ xuất bảng điểm `.CSV` (UTF-8 BOM) và bộ vẽ Báo cáo Kết quả `.PNG` 2x High-DPI trên Canvas.
  - Cung cấp hook `renderWidget(stage, container)` hoặc HTML slot để mỗi bài học gắn **Interactive Simulator / SQL Sandbox** riêng biệt mà không phải viết lại khung sườn trang!

### 4.2. Gói Giao diện LaTeX Beamer Dùng chung (`assets/beamer/dbmsbeamer.sty`)
Thay vì copy-paste ~70 dòng khai báo màu sắc, font XeLaTeX, cấu hình `listings` SQL và TikZ ở đầu mỗi file `.tex`:
- Nạp gói dùng chung bằng đường dẫn tương đối từ thư mục chứa `.tex`, ví dụ:
  ```latex
  \documentclass[aspectratio=169,11pt]{beamer}
  \usepackage{../../../../assets/beamer/dbmsbeamer}
  \graphicspath{{../images/}{images/}}
  ```
- Biên dịch bằng `xelatex` và **luôn xóa sạch file tạm** (`*.aux`, `*.log`, `*.nav`, `*.out`, `*.snm`, `*.toc`, `*.vrb`) ngay sau khi tạo xong `.pdf`.

---

## 5. Checklist Kiểm duyệt Nhanh trước khi Publish Bài mới

- [ ] **Nút điều hướng:** Có nút `← Quay lại Trang chủ` ở đầu/cuối `.md` và trên thanh header của `.html`.
- [ ] **Không lặp văn xuôi:** Mỗi chặng trong `.html` chỉ dùng *Quick Cheat-Sheet* $\le 5$ ý + deep-link `file.md#sec-...` có thật; không copy-paste cả trang chữ từ `.md`.
- [ ] **Đặt đúng vị trí theo mục & Không lặp câu hỏi:** Mọi câu hỏi tự kiểm tra (`<details>`) và bài tập ngắn trong `.md` (cũng như slide thảo luận trong `Slides` và câu hỏi đánh giá trong `.html`) đều **đặt ngay tại mục kiến thức tương ứng, không dồn xuống cuối bài**; đồng thời câu hỏi L1–L2 trong `.md` **không trùng câu nào** với 10 câu phân tích tình huống (L3–L5) trong `.html`.
- [ ] **Có giá trị tương tác thật trong `.html`:** Có ít nhất 1 *Interactive Simulator / Diagnostic Widget* hoặc *Live SQL Sandbox* giúp người học thao tác trực quan.
- [ ] **Văn phong học thuật & Slide Tổng kết:** Ngôn ngữ chuẩn mực bậc đại học (không khẩu ngữ/trò chơi hóa); slide cuối cùng của bộ `Slides` là **Tổng kết Bài học** thuần chuyên môn (không chứa nội dung điều hướng ngoài lề); độ dài `Slides` từ **16 – 22 frames**, không còn file rác `.aux/.log/.nav/.toc` trong Git.
- [ ] **Cập nhật trang chủ:** Đã gắn đủ liên kết song ngữ Việt – Anh đối xứng trên [index.md](index.md).
