import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "023",
  "slug": "ent-fdi-irc-erc-procedure",
  "title": "Thủ tục đầu tư nước ngoài cấp IRC và ERC tại Việt Nam",
  "description": "Hướng dẫn quy trình thành lập doanh nghiệp có vốn đầu tư nước ngoài (FDI) theo lộ trình 2 giấy phép: Giấy chứng nhận đăng ký đầu tư (IRC) và Giấy chứng nhận đăng ký doanh nghiệp (ERC), kèm mở tài khoản vốn đầu tư trực tiếp (DICA).",
  "category": "Pháp lý Doanh nghiệp & Đăng ký Kinh doanh",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Thông tin Nhà đầu tư nước ngoài",
      "detail": "Hộ chiếu (cá nhân) hoặc Giấy phép ĐKDN, Báo cáo tài chính 2 năm gần nhất đã kiểm toán/xác nhận số dư ngân hàng (tổ chức), đã hợp pháp hóa lãnh sự."
    },
    {
      "field": "Thông tin Dự án đầu tư",
      "detail": "Tên dự án, mục tiêu, quy mô vốn đầu tư (vốn góp + vốn huy động), thời hạn hoạt động và tiến độ thực hiện."
    },
    {
      "field": "Địa điểm thực hiện dự án",
      "detail": "Hợp đồng thuê văn phòng/nhà xưởng kèm giấy tờ chứng minh quyền cho thuê hợp pháp của bên cho thuê (Giấy chứng nhận QSDĐ, chức năng thương mại)."
    },
    {
      "field": "Ngành nghề kinh doanh",
      "detail": "Danh mục mã ngành VSIC và mã ngành CPC tương ứng để đối chiếu điều kiện tiếp cận thị trường."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra điều kiện tiếp cận thị trường và hợp pháp hóa lãnh sự",
      "actions": [
        "Đối chiếu ngành nghề dự kiến với Danh mục ngành, nghề hạn chế tiếp cận thị trường (Phụ lục I NĐ 31/2021/NĐ-CP) và các hiệp định WTO/FTA.",
        "Hướng dẫn nhà đầu tư hợp pháp hóa lãnh sự và dịch thuật công chứng các tài liệu pháp lý, chứng minh năng lực tài chính từ nước ngoài."
      ]
    },
    {
      "stepTitle": "Lập hồ sơ xin cấp Giấy chứng nhận đăng ký đầu tư (IRC)",
      "actions": [
        "Soạn Văn bản đề nghị thực hiện dự án đầu tư, Đề xuất dự án đầu tư, giải trình năng lực tài chính và giải trình đáp ứng điều kiện đầu tư (nếu có).",
        "Kê khai trực tuyến trên Hệ thống thông tin quốc gia về đầu tư nước ngoài và nộp hồ sơ tại Sở Tài chính (hoặc Ban quản lý KCN/KCX/CNC)."
      ]
    },
    {
      "stepTitle": "Nhận IRC và nộp hồ sơ cấp Giấy chứng nhận ĐKDN (ERC)",
      "actions": [
        "Nhận IRC trong thời hạn 15 ngày kể từ ngày nhận đủ hồ sơ hợp lệ (nếu dự án không thuộc diện chấp thuận chủ trương đầu tư).",
        "Soạn và nộp hồ sơ thành lập doanh nghiệp (Giấy đề nghị, Điều lệ, Danh sách thành viên/cổ đông, Danh sách UBO, bản sao IRC) để nhận ERC trong 3 ngày làm việc."
      ]
    },
    {
      "stepTitle": "Mở tài khoản vốn đầu tư trực tiếp (DICA) và góp vốn đúng hạn",
      "actions": [
        "Khắc dấu, đăng ký chữ ký số và mở Tài khoản vốn đầu tư trực tiếp (DICA) bằng ngoại tệ hoặc VNĐ tại một ngân hàng thương mại được phép.",
        "Nhà đầu tư chuyển vốn góp từ nước ngoài vào đúng tài khoản DICA trong thời hạn góp vốn ghi trên IRC và ERC (tối đa 90 ngày kể từ ngày cấp ERC)."
      ]
    },
    {
      "stepTitle": "Xin giấy phép con chuyên ngành và thực hiện chế độ báo cáo đầu tư",
      "actions": [
        "Nếu kinh doanh phân phối bán lẻ (lập cơ sở bán lẻ), logistics, lữ hành..., tiếp tục xin Giấy phép kinh doanh tại Sở Công Thương hoặc giấy phép chuyên ngành.",
        "Thực hiện báo cáo giám sát, đánh giá đầu tư định kỳ hằng quý/hằng năm trên Hệ thống thông tin quốc gia về đầu tư."
      ]
    }
  ],
  "rules": [
    "Lộ trình chuẩn 2 bước cho dự án mới: Bước 1 xin IRC (15 ngày) -> Bước 2 xin ERC (03 ngày làm việc).",
    "Nguyên tắc chuyển vốn FDI: Toàn bộ tiền góp vốn của nhà đầu tư nước ngoài và việc chuyển lợi nhuận ra nước ngoài BẮT BUỘC phải đi qua Tài khoản vốn đầu tư trực tiếp (DICA).",
    "Lưu ý phân biệt Vốn đầu tư (ghi trên IRC = Vốn góp + Vốn huy động) và Vốn điều lệ (ghi trên ERC = Vốn góp của các nhà đầu tư)."
  ],
  "pitfalls": [
    "Nhà đầu tư chuyển tiền góp vốn vào tài khoản thanh toán VNĐ thông thường thay vì tài khoản DICA, dẫn đến sau này không thể chuyển lợi nhuận hợp pháp ra nước ngoài.",
    "Tài liệu nước ngoài thiếu dấu hợp pháp hóa lãnh sự hoặc hết hạn xác nhận số dư ngân hàng.",
    "Thuê văn phòng đặt dự án nhưng bên cho thuê không có chức năng cho thuê văn phòng hoặc đất thuê trả tiền hằng năm chưa đủ điều kiện cho thuê lại."
  ],
  "checklist": [
    "Báo cáo kiểm tra điều kiện tiếp cận thị trường (mã CPC & VSIC) và danh mục tài liệu cần hợp pháp hóa lãnh sự.",
    "Bộ hồ sơ xin cấp Giấy chứng nhận đăng ký đầu tư (IRC).",
    "Bộ hồ sơ xin cấp Giấy chứng nhận đăng ký doanh nghiệp (ERC) sau khi có IRC.",
    "Checklist mở tài khoản DICA, chuyển vốn đúng tiến độ và báo cáo đầu tư định kỳ."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
