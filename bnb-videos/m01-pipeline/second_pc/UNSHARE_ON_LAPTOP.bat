@echo off
REM Run on the LAPTOP as administrator when the other PC has finished copying. Removes the bnb share.
net session >nul 2>&1 || (echo Please right-click this file and choose "Run as administrator". & pause & exit /b 1)
powershell -NoProfile -Command "Remove-SmbShare -Name bnb -Force -ErrorAction SilentlyContinue"
echo bnb share removed.
pause
