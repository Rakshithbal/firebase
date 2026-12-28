#!/bin/bash
# One-time tool setup for a fresh cloud container (worked on 28 Dec). Run it with a 30-minute limit, in the background.
set -e
mkdir -p ~/.local/bin; ln -sf "$(command -v ffmpeg)" ~/.local/bin/ffmpeg; ln -sf "$(command -v ffprobe)" ~/.local/bin/ffprobe
ls /usr/lib/x86_64-linux-gnu/libEGL.so.1 >/dev/null 2>&1 || { apt-get update -q >/dev/null; apt-get install -y -q libegl1 >/dev/null; }
[ -x /root/skia-venv/bin/python ] || python3 -m venv /root/skia-venv
/root/skia-venv/bin/pip install -q skia-python numpy pillow scipy
[ -d /root/lemo-opuscar ] || git clone -q https://github.com/lemomo-ai/lemo-opuscar /root/lemo-opuscar
cd /root/lemo-opuscar && LEMO_OPUSCAR_HOME=/root/lemo-opuscar sh plugin/skills/lemo-opuscar/scripts/setup.sh deps voice music 2>&1 | grep -a "packages:\|LIB=" 
/root/skia-venv/bin/python -c "import skia, scipy, PIL; print('skia ok')"
