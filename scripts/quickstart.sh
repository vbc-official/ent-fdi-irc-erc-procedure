#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="023"
SKILL_SLUG="ent-fdi-irc-erc-procedure"
REPO_URL="https://github.com/vbc-official/ent-fdi-irc-erc-procedure.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin Nhà đầu tư nước ngoài" "Hộ chiếu (cá nhân) hoặc Giấy phép ĐKDN, Báo cáo tài chính 2 năm gần nhất đã kiểm toán/xác nhận số dư ngân hàng (tổ chức), đã hợp pháp hóa lãnh sự."
  printf '  - %s: %s\n' "Thông tin Dự án đầu tư" "Tên dự án, mục tiêu, quy mô vốn đầu tư (vốn góp + vốn huy động), thời hạn hoạt động và tiến độ thực hiện."
  printf '  - %s: %s\n' "Địa điểm thực hiện dự án" "Hợp đồng thuê văn phòng/nhà xưởng kèm giấy tờ chứng minh quyền cho thuê hợp pháp của bên cho thuê (Giấy chứng nhận QSDĐ, chức năng thương mại)."
  printf '  - %s: %s\n' "Ngành nghề kinh doanh" "Danh mục mã ngành VSIC và mã ngành CPC tương ứng để đối chiếu điều kiện tiếp cận thị trường."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Báo cáo kiểm tra điều kiện tiếp cận thị trường (mã CPC & VSIC) và danh mục tài liệu cần hợp pháp hóa lãnh sự."
  printf '%s\n' "2. [ ] Bộ hồ sơ xin cấp Giấy chứng nhận đăng ký đầu tư (IRC)."
  printf '%s\n' "3. [ ] Bộ hồ sơ xin cấp Giấy chứng nhận đăng ký doanh nghiệp (ERC) sau khi có IRC."
  printf '%s\n' "4. [ ] Checklist mở tài khoản DICA, chuyển vốn đúng tiến độ và báo cáo đầu tư định kỳ."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
