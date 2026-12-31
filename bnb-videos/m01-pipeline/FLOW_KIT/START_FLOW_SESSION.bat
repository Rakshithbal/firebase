@echo off
REM Double-click to start a local Claude Code session that runs the BNB M01 Flow job in Chrome.
REM Needs: Chrome open and signed in to labs.google/flow, and the Claude in Chrome extension installed.
REM The session also appears in the Claude app (Remote Control) as "BNB Flow", so you can watch it from your phone.
cd /d "F:\Users\Dell-PC\Downloads\Desktop\bnb\FLOW_KIT"
claude --chrome --remote-control "BNB Flow" "Read BROWSER_AGENT_PROMPT.txt and HOW_TO_USE.txt in this folder and carry out BROWSER_AGENT_PROMPT.txt exactly. First check that Claude in Chrome is connected and Google Flow is signed in, then report the Flow credit balance and wait for my OK before generating anything."
pause
