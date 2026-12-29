# Synthetic one-time setup: fetch a published release installer and install it.
param(
    [string]$Msi = 'C:\tmp\example-tool\example-tool_1.2.0_x64.msi'
)

$ErrorActionPreference = 'Stop'

if (-not ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole('Administrator')) {
    Start-Process powershell -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-File',$MyInvocation.MyCommand.Path -Verb RunAs -Wait
    exit 0
}

$url = 'https://github.com/example-org/example-tool/releases/download/v1.2.0/example-tool_1.2.0_x64.msi'
New-Item -ItemType Directory -Force -Path (Split-Path $Msi) | Out-Null
Invoke-WebRequest -Uri $url -OutFile $Msi -UseBasicParsing
msiexec /i "$Msi" /qb /norestart | Out-Host
Write-Host 'Install complete.'
