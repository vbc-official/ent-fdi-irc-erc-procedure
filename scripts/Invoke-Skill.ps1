<#
.SYNOPSIS
PowerShell runner for standalone skill repository ent-fdi-irc-erc-procedure.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ent-fdi-irc-erc-procedure'
)

$ErrorActionPreference = 'Stop'
$SkillId = '023'
$SkillSlug = 'ent-fdi-irc-erc-procedure'
$RepoUrl = 'https://github.com/vbc-official/ent-fdi-irc-erc-procedure.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin Nhà đầu tư nước ngoài'; Detail = 'Hộ chiếu (cá nhân) hoặc Giấy phép ĐKDN, Báo cáo tài chính 2 năm gần nhất đã kiểm toán/xác nhận số dư ngân hàng (tổ chức), đã hợp pháp hóa lãnh sự.' },
    @{ Field = 'Thông tin Dự án đầu tư'; Detail = 'Tên dự án, mục tiêu, quy mô vốn đầu tư (vốn góp + vốn huy động), thời hạn hoạt động và tiến độ thực hiện.' },
    @{ Field = 'Địa điểm thực hiện dự án'; Detail = 'Hợp đồng thuê văn phòng/nhà xưởng kèm giấy tờ chứng minh quyền cho thuê hợp pháp của bên cho thuê (Giấy chứng nhận QSDĐ, chức năng thương mại).' },
    @{ Field = 'Ngành nghề kinh doanh'; Detail = 'Danh mục mã ngành VSIC và mã ngành CPC tương ứng để đối chiếu điều kiện tiếp cận thị trường.' }
)
$Checklist = @(
    'Báo cáo kiểm tra điều kiện tiếp cận thị trường (mã CPC & VSIC) và danh mục tài liệu cần hợp pháp hóa lãnh sự.',
    'Bộ hồ sơ xin cấp Giấy chứng nhận đăng ký đầu tư (IRC).',
    'Bộ hồ sơ xin cấp Giấy chứng nhận đăng ký doanh nghiệp (ERC) sau khi có IRC.',
    'Checklist mở tài khoản DICA, chuyển vốn đúng tiến độ và báo cáo đầu tư định kỳ.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Thủ tục đầu tư nước ngoài cấp IRC và ERC tại Việt Nam'
            Category = 'Pháp lý Doanh nghiệp & Đăng ký Kinh doanh'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
