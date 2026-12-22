#!/bin/sh
# 16 evenly spaced frames (mid-interval) of a video -> 8x2 contact sheet. usage: sh tools/contact.sh in.mp4 out.png
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
ffmpeg -nostdin -y -loglevel error -i "$1" -vf "fps=16/$D,scale=270:-1,tile=8x2:padding=6:color=0x222222" -frames:v 1 "$2"
