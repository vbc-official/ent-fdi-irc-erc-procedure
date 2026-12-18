# Thủ tục đầu tư nước ngoài cấp IRC và ERC tại Việt Nam

> **Nhóm chuyên môn:** Pháp lý Doanh nghiệp & Đăng ký Kinh doanh | **Kho độc lập:** `vbc-official/ent-fdi-irc-erc-procedure` | **Giấy phép:** MIT

Hướng dẫn quy trình thành lập doanh nghiệp có vốn đầu tư nước ngoài (FDI) theo lộ trình 2 giấy phép: Giấy chứng nhận đăng ký đầu tư (IRC) và Giấy chứng nhận đăng ký doanh nghiệp (ERC), kèm mở tài khoản vốn đầu tư trực tiếp (DICA).

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Thủ tục đầu tư nước ngoài cấp IRC và ERC tại Việt Nam** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Nhà đầu tư nước ngoài (cá nhân hoặc tổ chức) muốn thành lập công ty 100% vốn nước ngoài hoặc liên doanh với đối tác Việt Nam tại Việt Nam.
- Cần kiểm tra điều kiện tiếp cận thị trường (cam kết WTO, CPTPP, EVFTA và Nghị định 31/2021/NĐ-CP) đối với ngành nghề dự kiến.
- Cần chuẩn bị hồ sơ xin cấp IRC tại Sở Tài chính / Ban quản lý KCN và ERC tại Phòng Đăng ký kinh doanh.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ent-fdi-irc-erc-procedure` để thực hiện: Thủ tục đầu tư nước ngoài cấp IRC và ERC tại Việt Nam."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Thủ tục đầu tư nước ngoài cấp IRC và ERC tại Việt Nam."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Thủ tục đầu tư nước ngoài cấp IRC và ERC tại Việt Nam."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Đầu tư số 61/2020/QH14 và Nghị định 31/2021/NĐ-CP hướng dẫn thi hành Luật Đầu tư.
- Luật Doanh nghiệp số 59/2020/QH14 và Nghị định hướng dẫn về đăng ký doanh nghiệp.
- Thông tư 06/2019/TT-NHNN hướng dẫn quản lý ngoại hối đối với hoạt động đầu tư trực tiếp nước ngoài vào Việt Nam.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin Nhà đầu tư nước ngoài** | Hộ chiếu (cá nhân) hoặc Giấy phép ĐKDN, Báo cáo tài chính 2 năm gần nhất đã kiểm toán/xác nhận số dư ngân hàng (tổ chức), đã hợp pháp hóa lãnh sự. |
| **Thông tin Dự án đầu tư** | Tên dự án, mục tiêu, quy mô vốn đầu tư (vốn góp + vốn huy động), thời hạn hoạt động và tiến độ thực hiện. |
| **Địa điểm thực hiện dự án** | Hợp đồng thuê văn phòng/nhà xưởng kèm giấy tờ chứng minh quyền cho thuê hợp pháp của bên cho thuê (Giấy chứng nhận QSDĐ, chức năng thương mại). |
| **Ngành nghề kinh doanh** | Danh mục mã ngành VSIC và mã ngành CPC tương ứng để đối chiếu điều kiện tiếp cận thị trường. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin Nhà đầu tư nước ngoài": "<Hộ chiếu (cá nhân) hoặc Giấy phép ĐKDN, Báo cáo >",
  "Thông tin Dự án đầu tư": "<Tên dự án, mục tiêu, quy mô vốn đầu tư (vốn góp >",
  "Địa điểm thực hiện dự án": "<Hợp đồng thuê văn phòng/nhà xưởng kèm giấy tờ ch>",
  "Ngành nghề kinh doanh": "<Danh mục mã ngành VSIC và mã ngành CPC tương ứng>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra điều kiện tiếp cận thị trường và hợp pháp hóa lãnh sự
  - Đối chiếu ngành nghề dự kiến với Danh mục ngành, nghề hạn chế tiếp cận thị trường (Phụ lục I NĐ 31/2021/NĐ-CP) và các hiệp định WTO/FTA.
  - Hướng dẫn nhà đầu tư hợp pháp hóa lãnh sự và dịch thuật công chứng các tài liệu pháp lý, chứng minh năng lực tài chính từ nước ngoài.

### Bước 2: Lập hồ sơ xin cấp Giấy chứng nhận đăng ký đầu tư (IRC)
  - Soạn Văn bản đề nghị thực hiện dự án đầu tư, Đề xuất dự án đầu tư, giải trình năng lực tài chính và giải trình đáp ứng điều kiện đầu tư (nếu có).
  - Kê khai trực tuyến trên Hệ thống thông tin quốc gia về đầu tư nước ngoài và nộp hồ sơ tại Sở Tài chính (hoặc Ban quản lý KCN/KCX/CNC).

### Bước 3: Nhận IRC và nộp hồ sơ cấp Giấy chứng nhận ĐKDN (ERC)
  - Nhận IRC trong thời hạn 15 ngày kể từ ngày nhận đủ hồ sơ hợp lệ (nếu dự án không thuộc diện chấp thuận chủ trương đầu tư).
  - Soạn và nộp hồ sơ thành lập doanh nghiệp (Giấy đề nghị, Điều lệ, Danh sách thành viên/cổ đông, Danh sách UBO, bản sao IRC) để nhận ERC trong 3 ngày làm việc.

### Bước 4: Mở tài khoản vốn đầu tư trực tiếp (DICA) và góp vốn đúng hạn
  - Khắc dấu, đăng ký chữ ký số và mở Tài khoản vốn đầu tư trực tiếp (DICA) bằng ngoại tệ hoặc VNĐ tại một ngân hàng thương mại được phép.
  - Nhà đầu tư chuyển vốn góp từ nước ngoài vào đúng tài khoản DICA trong thời hạn góp vốn ghi trên IRC và ERC (tối đa 90 ngày kể từ ngày cấp ERC).

### Bước 5: Xin giấy phép con chuyên ngành và thực hiện chế độ báo cáo đầu tư
  - Nếu kinh doanh phân phối bán lẻ (lập cơ sở bán lẻ), logistics, lữ hành..., tiếp tục xin Giấy phép kinh doanh tại Sở Công Thương hoặc giấy phép chuyên ngành.
  - Thực hiện báo cáo giám sát, đánh giá đầu tư định kỳ hằng quý/hằng năm trên Hệ thống thông tin quốc gia về đầu tư.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Lộ trình chuẩn 2 bước cho dự án mới: Bước 1 xin IRC (15 ngày) -> Bước 2 xin ERC (03 ngày làm việc).
- Nguyên tắc chuyển vốn FDI: Toàn bộ tiền góp vốn của nhà đầu tư nước ngoài và việc chuyển lợi nhuận ra nước ngoài BẮT BUỘC phải đi qua Tài khoản vốn đầu tư trực tiếp (DICA).
- Lưu ý phân biệt Vốn đầu tư (ghi trên IRC = Vốn góp + Vốn huy động) và Vốn điều lệ (ghi trên ERC = Vốn góp của các nhà đầu tư).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Nhà đầu tư chuyển tiền góp vốn vào tài khoản thanh toán VNĐ thông thường thay vì tài khoản DICA, dẫn đến sau này không thể chuyển lợi nhuận hợp pháp ra nước ngoài.
- [!] Tài liệu nước ngoài thiếu dấu hợp pháp hóa lãnh sự hoặc hết hạn xác nhận số dư ngân hàng.
- [!] Thuê văn phòng đặt dự án nhưng bên cho thuê không có chức năng cho thuê văn phòng hoặc đất thuê trả tiền hằng năm chưa đủ điều kiện cho thuê lại.

### Checklist đầu ra bắt buộc
- [ ] Báo cáo kiểm tra điều kiện tiếp cận thị trường (mã CPC & VSIC) và danh mục tài liệu cần hợp pháp hóa lãnh sự.
- [ ] Bộ hồ sơ xin cấp Giấy chứng nhận đăng ký đầu tư (IRC).
- [ ] Bộ hồ sơ xin cấp Giấy chứng nhận đăng ký doanh nghiệp (ERC) sau khi có IRC.
- [ ] Checklist mở tài khoản DICA, chuyển vốn đúng tiến độ và báo cáo đầu tư định kỳ.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ent-fdi-irc-erc-procedure.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ent-fdi-irc-erc-procedure` (Windows) hoặc `~/.gemini/config/plugins/ent-fdi-irc-erc-procedure` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ent-fdi-irc-erc-procedure/` vào `.agents/skills/ent-fdi-irc-erc-procedure` hoặc `.claude/skills/ent-fdi-irc-erc-procedure`.

### Cấu trúc tệp trong Repository
```text
ent-fdi-irc-erc-procedure/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ent-fdi-irc-erc-procedure/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
