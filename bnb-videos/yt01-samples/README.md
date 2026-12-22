# Y01 opening samples (16:9, 23 s, draft Kokoro am_michael voice)
Same script and audio for all three, so only the style changes.
- `out/Y01_sample_A_isometric.mp4`: isometric 3D cut-away (hero style)
- `out/Y01_sample_B_blueprint.mp4`: editorial blueprint (extends `yt01-hook/`)
- `out/Y01_sample_C_editorial.mp4`: Vox-style paper editorial

Rebuild: `python3 make_vo.py <kokoro-dir>` → `python3 make_audio.py` → `sh build.sh A_isometric|B_blueprint|C_editorial`.
Word times are estimated from letter counts (draft). With the final voice, use real word alignment.
Layout is a generic example: no room sizes, and a note says to check setbacks with the local authority.
