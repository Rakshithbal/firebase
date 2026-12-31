@echo off
REM Run on the OTHER PC (RTX 3050 6 GB). Copies about 27 GB from the laptop over Wi-Fi.
REM Both PCs must be on the same Wi-Fi. When asked, sign in with the LAPTOP's Windows account
REM (user: dell-pc, or the laptop's Microsoft account email) and its password (not the PIN).
set /p DEST=Where to put it on this PC (e.g. D:\bnb):
set SRC=\\192.168.29.164\bnb
net use %SRC%
if errorlevel 1 (echo Could not reach the laptop. Check it is on and on the same Wi-Fi. & pause & exit /b 1)
robocopy "%SRC%\assets" "%DEST%\assets" /E /Z /R:2 /W:5 /XF *.part /NFL /NDL
robocopy "%SRC%\tools\blender-4.2.23-windows-x64" "%DEST%\tools\blender-4.2.23-windows-x64" /E /Z /R:2 /W:5 /NFL /NDL
robocopy "%SRC%\blender_m01" "%DEST%\blender_m01" /E /Z /R:2 /W:5 /XD out cache tmp_val_scripts tmp_shotlist /XF my_shots.txt *.bak* /NFL /NDL
robocopy "%SRC%\second_pc" "%DEST%\second_pc" /E /R:2 /W:5 /NFL /NDL
copy /Y "%DEST%\second_pc\my_shots.txt" "%DEST%\blender_m01\my_shots.txt"
echo.
echo DONE. Next: open a terminal in %DEST%, run  claude  and paste the prompt from %DEST%\second_pc\START_HERE.txt
echo (Safe to re-run this file: it only copies what is missing.)
pause
