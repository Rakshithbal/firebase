@echo off
REM Same as START_FLOW_SESSION.bat but without Remote Control (use if Chrome won't enable with the other one).
cd /d "F:\Users\Dell-PC\Downloads\Desktop\bnb\FLOW_KIT"
claude --chrome "Read BROWSER_AGENT_PROMPT.txt and HOW_TO_USE.txt in this folder and carry out BROWSER_AGENT_PROMPT.txt exactly. First check that Claude in Chrome is connected and Google Flow is signed in, then report the Flow credit balance and wait for my OK before generating anything."
pause
