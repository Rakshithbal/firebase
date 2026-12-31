# Y25 chapter modules (How NRIs can verify property remotely — Build From Abroad, general information, not advice)

Same contract as the Y11–Y14 READMEs (`../y01/chapters/README.md`, `../y10/chapters/README.md` flicker rules). Palette M01 Navy studio (`kit/navy.js`),
depth drift + chapter sweeps (full.js). **3D-first**: every prop the script mentions is a 3D object on the tile.
- `env.N` = `buildNri(W)` from `kit/nri.js` (Y11, imported read-only): `house`, `globe`, `arc` (flight arc). Pipes / POA / desk from nri.js are not used.
- `env.V` = `buildVerify(W)` from `kit/nriverify25.js`: `docs[0..9]` (paper SAMPLE document cards, 512×660 faces) and `notes[0..9]` (dark-glass / red / teal
  slabs, 512×512) — `set(p, [x,y,z], {w,h,rotY,tilt,roll,scale,color})`, `paint(key, fn)`; `folder.set(p, open, left)`; `desk.set(p, lamp, press)` + `desk.slot(i)`,
  `desk.local(...)`, `desk.rot`; `magnifier`; `phone.set(p)` + `phone.paint(key, fn)` (540×1080 live screen); `boundary.set(p, alpha)`; `gate`; `markers.{road,gate,left,right}`;
  `neighbourWall.set(p, intrude, redA)`; `bankPipe.set(p, [open×3], flow, dim)` + `valveAt(i)`; `sidePipe.set(p, redA, seal, alpha)`; `verified.set(a, pulse)`; `cams`.
  Face painters exported from the kit: `docFace`, `noteFace`, `receiptFace`, `liveScreen`.
- `_hl.js`: short headline card (kicker + one line + optional second line + optional grey "[confirm with an advocate]" note), `arcPos` (lifted flight), `lerp`.
- `ch1.js` also exports `DOCS`, `FAN`, `paintDocs`, `onDesk` (reused by ch2 and ch6).
- RULES: legal topic — every legal point is generic and marked "[confirm with an advocate]"; no fees, timelines, rates, section numbers or complete document lists;
  every document says SAMPLE · NOT A REAL DOCUMENT; no people (the advocate is shown only as a desk), no logos, no real maps.
