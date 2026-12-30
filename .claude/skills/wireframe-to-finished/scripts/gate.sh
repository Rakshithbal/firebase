# bash gate.sh <command...> : waits until fewer than two headless Chrome renders run on this computer, then runs the command
# never stops anybody else's program. MAXWAIT seconds (default 540), exit 75 = still busy
end=$((SECONDS+${MAXWAIT:-540})); cnt(){ powershell -NoProfile -Command "@(Get-CimInstance Win32_Process -Filter \"name='chrome.exe'\" | Where-Object { \$_.CommandLine -match '--headless' -and \$_.CommandLine -notmatch '--type=' }).Count" | tr -d '\r'; }
while :; do n=$(cnt); if [ "$n" -lt 2 ]; then sleep 0.$((RANDOM%9)); n=$(cnt); [ "$n" -lt 2 ] && break; fi; [ $SECONDS -gt $end ] && { echo "still $n renders running"; exit 75; }; sleep 3; done
echo "[gate] $n other render(s), starting"; "$@"
