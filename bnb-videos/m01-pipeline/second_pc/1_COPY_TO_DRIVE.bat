@echo off
REM Copies everything the second PC needs to render its half of the M01 Blender shots.
REM Usage: double-click, then type the drive letter of your external drive (e.g. E).
REM Size: about 27 GB. On the other PC, copy the "bnb" folder from the drive to any place (e.g. D:\bnb).
set /p D=External drive letter (e.g. E):
set SRC=F:\Users\Dell-PC\Downloads\Desktop\bnb
set DST=%D%:\bnb
echo Copying to %DST% ...
robocopy "%SRC%\assets" "%DST%\assets" /E /R:1 /W:1 /XF *.part /NFL /NDL /NP
robocopy "%SRC%\tools\blender-4.2.23-windows-x64" "%DST%\tools\blender-4.2.23-windows-x64" /E /R:1 /W:1 /NFL /NDL /NP
robocopy "%SRC%\blender_m01" "%DST%\blender_m01" /E /R:1 /W:1 /XD out cache tmp_val_scripts tmp_shotlist /XF my_shots.txt *.bak* /NFL /NDL /NP
robocopy "%SRC%\second_pc" "%DST%\second_pc" /E /R:1 /W:1 /NFL /NDL /NP
copy /Y "%SRC%\second_pc\my_shots.txt" "%DST%\blender_m01\my_shots.txt"
echo.
echo DONE. Plug the drive into the other PC, copy %D%:\bnb to e.g. D:\bnb,
echo then open D:\bnb\second_pc\START_HERE.txt
pause
