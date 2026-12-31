# Download CC0 assets from Poly Haven into bnb/assets and write assets/CREDITS.md.
# usage: python dl_polyhaven.py
import json, os, urllib.request, concurrent.futures as cf

ROOT = r'F:\Users\Dell-PC\Downloads\Desktop\bnb\assets'
API = 'https://api.polyhaven.com/files/'
UA = {'User-Agent': 'asset-fetch/1.0'}

HDRIS = {
    'kloppenheim_06_puresky': 'dawn, partly cloudy (cold open, plots)',
    'spruit_sunrise': 'clear sunrise, low sun (reference)',
    'kloofendal_48d_partly_cloudy_puresky': 'midday, partly cloudy (site days)',
    'overcast_soil_puresky': 'overcast monsoon sky',
    'kloofendal_overcast_puresky': 'overcast, darker monsoon variant',
    'belfast_sunset_puresky': 'golden hour (finishes)',
    'evening_road_01_puresky': 'late golden hour',
    'qwantani_dusk_2_puresky': 'dusk (finale)',
    'kloppenheim_07_puresky': 'night / blue hour',
}
TEXTURES = {
    'red_brick_03': 'exposed red brick walls',
    'red_bricks_04': 'brick stacks',
    'painted_plaster_wall': 'painted exterior plaster',
    'white_plaster_02': 'interior plaster',
    'plastered_wall_04': 'rough cement plaster',
    'concrete_floor_worn_001': 'slab / floor concrete',
    'concrete_wall_003': 'RCC columns, beams',
    'rough_concrete': 'fresh rough concrete',
    'gravel_concrete_03': 'PCC / lean concrete',
    'red_laterite_soil_stones': 'red earth plot ground',
    'brown_mud_dry': 'dry soil',
    'dry_ground_rocks': 'rough ground with stones',
    'concrete_layers_02': 'soil strata / cut face',
    'gravelly_sand': 'gravel / sand heaps',
    'weathered_brown_planks': 'shuttering planks',
    'wood_planks': 'doors / timber',
    'corrugated_iron_02': 'site shed sheets',
    'rusty_metal_02': 'rebar / steel',
    'metal_plate': 'metal tanks, fittings',
    'large_floor_tiles_02': 'interior floor tiles',
    'granite_tile': 'kitchen platform granite',
    'asphalt_02': 'street',
    'painted_concrete': 'compound wall paint',
    'floor_tiles_06': 'bathroom / terrace tiles',
}
TEX_MAPS = {'Diffuse': 'diff', 'nor_gl': 'nor_gl', 'Rough': 'rough', 'Displacement': 'disp', 'AO': 'ao'}
MODELS = {
    'tree_small_02': 'street tree', 'jacaranda_tree': 'big flowering tree', 'island_tree_01': 'tree',
    'island_tree_02': 'tree', 'potted_plant_02': 'potted plant', 'potted_plant_04': 'potted succulent',
    'potted_plant_01': 'potted plant', 'shrub_01': 'shrub', 'grass_medium_01': 'grass clump',
    'boulder_01': 'boulder', 'rock_moss_set_02': 'rocks', 'wooden_crate_01': 'site crate',
    'Barrel_01': 'water drum', 'cardboard_box_01': 'boxes', 'modular_electricity_poles': 'street poles',
    'street_lamp_01': 'street lamp', 'exterior_aircon_unit': 'house detail', 'old_tyre': 'site clutter',
    'dry_branches_medium_01': 'plot debris', 'sand_rocks_small_01': 'small rocks',
}

def get(job):
    url, dest = job
    if os.path.exists(dest) and os.path.getsize(dest) > 0: return 'skip'
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=180) as r, open(dest + '.part', 'wb') as f:
        while True:
            b = r.read(1 << 20)
            if not b: break
            f.write(b)
    os.replace(dest + '.part', dest); return 'ok'

def files(aid):
    return json.load(urllib.request.urlopen(urllib.request.Request(API + aid, headers=UA), timeout=60))

jobs, credits = [], []
for aid, why in HDRIS.items():
    d = files(aid)['hdri']['4k']['hdr']
    jobs.append((d['url'], os.path.join(ROOT, 'hdri', aid + '_4k.hdr')))
    credits.append(('hdri/' + aid + '_4k.hdr', 'https://polyhaven.com/a/' + aid, why))
for aid, why in TEXTURES.items():
    d = files(aid)
    for k, short in TEX_MAPS.items():
        if k not in d or '2k' not in d[k]: continue
        e = d[k]['2k'].get('jpg') or d[k]['2k'].get('png')
        ext = e['url'].rsplit('.', 1)[1]
        jobs.append((e['url'], os.path.join(ROOT, 'textures', aid, '%s_%s_2k.%s' % (aid, short, ext))))
    credits.append(('textures/' + aid + '/ (2k diff, nor_gl, rough, disp, ao)', 'https://polyhaven.com/a/' + aid, why))
for aid, why in MODELS.items():
    try:
        d = files(aid)['blend']
        b = (d.get('1k') or d.get('2k') or list(d.values())[0])['blend']
    except Exception as ex:
        print('no blend for', aid, ex); continue
    base = os.path.join(ROOT, 'models', aid)
    jobs.append((b['url'], os.path.join(base, b['url'].rsplit('/', 1)[1])))
    for rel, inc in b.get('include', {}).items():
        jobs.append((inc['url'], os.path.join(base, rel.replace('/', os.sep))))
    credits.append(('models/' + aid + '/ (1k .blend + textures)', 'https://polyhaven.com/a/' + aid, why))

print('jobs', len(jobs), flush=True)
errs = []
with cf.ThreadPoolExecutor(8) as ex:
    futs = {ex.submit(get, j): j for j in jobs}
    for fu in cf.as_completed(futs):
        try: fu.result()
        except Exception as e: errs.append((futs[fu][0], str(e)))
print('errors', len(errs), errs[:5])
with open(os.path.join(ROOT, 'CREDITS.md'), 'w', encoding='utf-8') as f:
    f.write('# Asset credits (BNB M01 Blender)\n\nEvery asset here is **CC0 1.0 (public domain)**, downloaded free without login from Poly Haven '
            '(licence: https://polyhaven.com/license). No attribution is required; listed for the record. '
            'Chosen to contain no logos, people/faces or readable text.\n\n')
    f.write('| File / folder | Source URL | Licence | Used for |\n|---|---|---|---|\n')
    for p, src, why in credits:
        f.write('| `%s` | %s | CC0 1.0 | %s |\n' % (p, src, why))
print('done')
