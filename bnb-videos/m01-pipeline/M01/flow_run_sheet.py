"""Build FLOW_KIT\\FLOW_RUN.xlsx (54 rows: OP01-OP09, then S01-S45) from PROMPTS_OPENERS.md and PROMPTS.md.

Rebuilding overwrites the sheet, including any status/notes a browser run has filled in, so it refuses to
overwrite a sheet that already has a status unless --force is given.
"""
import re
import sys
from pathlib import Path

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill

KIT = Path(r'F:\Users\Dell-PC\Downloads\Desktop\bnb\FLOW_KIT')
OUT = KIT / 'FLOW_RUN.xlsx'

FAST = {'S04', 'S06', 'S09', 'S13', 'S14', 'S17', 'S18', 'S42', 'S43'}
WEAK = {  # HIGH: the start frame barely shows the subject, the prompt carries it
    'OP07': 'dark interior, subject (switch box, orange conduit) not visible in the start frame',
    'S02': 'start frame is gate and wall; the empty plot is only revealed by the move',
    'S08': 'pit interior pitch black; soil layers come from the prompt',
    'S29': 'start frame mostly black',
    'S33': 'brick only, no plaster edge visible yet',
    'S39': 'no paint tray or roller in the start frame',
    'S41': 'dark, tap at the top edge',
    'S44': 'no rain or lamps in the start frame; watch for the house morphing',
}
MILD = {  # MEDIUM
    'S01': 'hazy; corner pegs are small',
    'S10': 'only the walls stage is visible',
    'S15': 'spade not visible in the start frame',
    'S16': 'cement bags and steel not visible',
    'S31': 'orange floor conduit (the accent) is out of frame; prompt asks Veo to add it',
    'S43': 'several sheets visible, not a single sheet',
    'S45': 'pull-back by design; check the key glow stays visible',
    'OP02': 'orange folder clip not in the start frame; prompt adds it',
    'OP03': 'orange tape measure not in the start frame; prompt adds it',
}
PART_OF_SEG = lambda n: (n - 1) // 5 + 1


def parse(md):
    rows = []
    cur = None
    for ln in md.read_text(encoding='utf-8').splitlines():
        m = re.match(r'^### (OP\d\d|S\d\d) — (.*)$', ln)
        if m:
            cur = {'id': m.group(1), 'title': m.group(2).strip()}
            rows.append(cur)
        elif cur and ln.startswith('Prompt: '):
            cur['prompt'] = ln[len('Prompt: '):].strip()
        elif cur and ln.startswith('Reject if: '):
            cur['reject'] = ln[len('Reject if: '):].strip()
    return rows


def main():
    if OUT.exists() and '--force' not in sys.argv:
        ws = load_workbook(OUT).active
        hdr = [c.value for c in ws[1]]
        if 'status' in hdr:
            col = hdr.index('status') + 1
            if any(ws.cell(r, col).value for r in range(2, ws.max_row + 1)):
                sys.exit('FLOW_RUN.xlsx already has status values; use --force to rebuild it')

    ops = parse(KIT / 'PROMPTS_OPENERS.md')
    segs = parse(KIT / 'PROMPTS.md')
    assert len(ops) == 9 and len(segs) == 45, (len(ops), len(segs))

    cols = ['order', 'shot_id', 'part', 'segment title', 'start_frame_path', 'prompt', 'model', 'aspect',
            'duration', 'variations', 'save_as', 'reject_if', 'priority', 'status', 'flow_ref', 'notes']
    widths = [7, 9, 6, 40, 62, 100, 20, 8, 9, 10, 58, 60, 16, 10, 24, 50]
    wb = Workbook()
    ws = wb.active
    ws.title = 'FLOW_RUN'
    ws.append(cols)

    order = 0
    for r in ops + segs:
        order += 1
        sid = r['id']
        if sid.startswith('OP'):
            n = int(sid[2:])
            part = n
            title = r['title']
            edit = 'Opener: all 8 s used, slowed to %d s in the edit.' % (12 if n == 1 else 10)
        else:
            n = int(sid[1:])
            part = PART_OF_SEG(n)
            title = r['title']
            edit = 'Segment: first 6 s used.'
        if sid in WEAK:
            prio, note = 'HIGH', 'Weak start frame: %s. ' % WEAK[sid]
        elif sid in MILD:
            prio, note = 'MEDIUM', 'Check: %s. ' % MILD[sid]
        else:
            prio, note = 'normal', ''
        ws.append([order, sid, part, title,
                   str(KIT / 'start_frames' / (sid + '.jpg')),
                   r['prompt'],
                   'Veo 3.1 - Fast' if sid in FAST else 'Veo 3.1 - Quality',
                   '16:9', '8 s', 2,
                   str(KIT / 'out' / (sid + '.mp4')),
                   r['reject'], prio, None, None, note + edit])

    bold = Font(bold=True, color='FFFFFF')
    fill = PatternFill('solid', fgColor='0E2440')
    for i, c in enumerate(ws[1], 1):
        c.font, c.fill = bold, fill
        c.alignment = Alignment(vertical='center', wrap_text=True)
    for i, w in enumerate(widths, 1):
        ws.column_dimensions[ws.cell(1, i).column_letter].width = w
    wrap_cols = {'segment title', 'prompt', 'reject_if', 'notes', 'start_frame_path', 'save_as'}
    for row in ws.iter_rows(min_row=2):
        for c in row:
            name = cols[c.column - 1]
            c.alignment = Alignment(vertical='top', wrap_text=name in wrap_cols)
        ws.row_dimensions[row[0].row].height = 150
    hi = PatternFill('solid', fgColor='FCE4D6')
    for r in range(2, ws.max_row + 1):
        if ws.cell(r, cols.index('priority') + 1).value == 'HIGH':
            ws.cell(r, cols.index('priority') + 1).fill = hi
    ws.freeze_panes = 'C2'
    ws.auto_filter.ref = ws.dimensions
    wb.save(OUT)
    print('wrote %s (%d rows)' % (OUT, ws.max_row - 1))


if __name__ == '__main__':
    main()
