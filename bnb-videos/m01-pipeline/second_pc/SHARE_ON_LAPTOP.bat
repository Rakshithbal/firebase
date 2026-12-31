@echo off
REM Run on the LAPTOP: right-click this file > "Run as administrator".
REM Shares the bnb folder READ-ONLY, only to the laptop's own account (dell-pc), so the other PC can copy it.
REM Undo later with UNSHARE_ON_LAPTOP.bat
net session >nul 2>&1 || (echo Please right-click this file and choose "Run as administrator". & pause & exit /b 1)
powershell -NoProfile -Command "Set-NetConnectionProfile -InterfaceAlias 'Wi-Fi' -NetworkCategory Private"
powershell -NoProfile -Command "Enable-NetFirewallRule -DisplayGroup 'File and Printer Sharing' -ErrorAction SilentlyContinue; Get-NetFirewallRule -DisplayGroup 'File and Printer Sharing' | Where-Object Profile -match 'Private|Any' | Enable-NetFirewallRule"
powershell -NoProfile -Command "if (-not (Get-SmbShare -Name bnb -ErrorAction SilentlyContinue)) { New-SmbShare -Name bnb -Path 'F:\Users\Dell-PC\Downloads\Desktop\bnb' -ReadAccess 'desktop-bjldh1s\dell-pc' | Out-Null }; Get-SmbShare -Name bnb | Format-List Name,Path"
echo.
echo SHARED (read-only) as  \\192.168.29.164\bnb
echo Now on the OTHER PC run 2_COPY_FROM_LAPTOP.bat
pause
