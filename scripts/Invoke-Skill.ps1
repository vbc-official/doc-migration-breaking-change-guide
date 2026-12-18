<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-migration-breaking-change-guide.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-migration-breaking-change-guide'
)

$ErrorActionPreference = 'Stop'
$SkillId = '423'
$SkillSlug = 'doc-migration-breaking-change-guide'
$RepoUrl = 'https://github.com/vbc-official/doc-migration-breaking-change-guide.git'

$RequiredInputs = @(
    @{ Field = 'Version Range & Timeline'; Detail = 'Source version(s), target version, release date, and deprecation/EOL dates.' },
    @{ Field = 'Breaking Changes List'; Detail = 'Removed/renamed APIs, changed defaults, schema migrations, and runtime bumps.' },
    @{ Field = 'Migration Recipes & Codemods'; Detail = 'Before/after code examples, CLI upgrade scripts, or database migration commands.' },
    @{ Field = 'Verification & Rollback'; Detail = 'Smoke tests to confirm upgrade success and how to revert safely if issues arise.' }
)
$Checklist = @(
    'Complete Migration Guide with Compatibility Matrix, Breaking Changes Table, Prerequisites, Before/After Recipes, Verification, and Rollback.',
    'All Before/After code snippets verified against the target release.',
    'Deprecation dates and replacement APIs explicitly stated.',
    'Irreversible steps clearly flagged with pre-upgrade backup instructions.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Writing Step-by-Step Version Upgrade and Breaking-Change Guides'
            Category = 'Technical & Business Writing'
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
