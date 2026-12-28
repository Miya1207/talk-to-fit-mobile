"""Writes web/src/gear.json: what each exercise needs. `a|b` means either of them. Everything listed is needed together."""
import gzip, json, os, re, struct
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SEAT = 'bench|box|chair'
# The first rule that fits decides. Names are those of the catalog.
RULES = [
  (r'^suspension', 'suspension'),
  (r'treadmill', 'treadmill'), (r'cycling|ride$|assault bike', 'bike'), (r'elliptical|arc trainer', 'elliptical'), (r'stair climber|versaclimber', 'stairs'), (r'^rowing|rowing machine', 'rower'), (r'ski erg', 'skierg'),
  (r'battle ropes', 'battlerope'), (r'^sled', 'sled'), (r'jump rope', 'jumprope'), (r'swim', ''), (r'wall ball|medicine ball', 'medball'), (r'foam roller', 'roller'),
  (r'stability ball', 'ball'), (r'slider|body saw|towel slide', 'slider'), (r'backpack', 'backpack'), (r'broomstick', ''),
  # Machines
  (r'smith.*(bench press|shoulder press seated|seated overhead)', 'smith bench'), (r'smith.*bulgarian', 'smith ' + SEAT), (r'^smith', 'smith'),
  (r'leg press|^calf press|^machine 45 degree single|^single-leg press', 'legpress'), (r'machine hack|reverse hack|pendulum', 'hacksquat'), (r'^sissy', ''), (r'machine goblet sissy', 'hacksquat'),
  (r'leg extension', 'legextension'), (r'^seated leg curl|^lying leg curl|^hamstring curl', 'legcurl'), (r'calf raise \(machine\)|calf raise machine|machine seated calf', 'calfmachine'),
  (r'machine hip thrust|glute kickback machine|lever romanian', 'glutemachine'), (r'machine hip a[bd]duction', 'hipmachine'),
  (r'back extension|reverse hyper|roman chair', 'backextension'), (r'belt squat', 'beltsquat'),
  (r'machine pec fly|pec deck', 'pecfly'), (r'machine chest press|lever.*chest press', 'chestmachine'), (r'machine dips|machine assisted pull', 'assistmachine'),
  (r'overhead press machine|machine plate loaded front military', 'shouldermachine'), (r'machine lateral raise', 'lateralmachine'),
  (r'machine preacher|machine tricep', 'armmachine'), (r'machine crunch|torso rotation', 'abmachine'), (r'machine lat pullover', 'latmachine'),
  (r'hammer strength|machine (neutral|underhand) row|t-bar row|plate loaded t bar', 'rowmachine'), (r'machine pulldown|lever lateral wide', 'latmachine'),
  (r'^(lat|wide-grip lat|narrow|neutral-grip lat|single-arm lat) pulldown', 'latmachine'), (r'seated cable row|cable supinating row|cable seated single arm row|straight bar bench mid row', 'seatedrow|cable'),
  (r'^reverse-grip tricep|^straight-arm', 'cable'),
  # Things to sit or step on
  (r'^seated (ankle|chin|lateral|pelvic|shoulder|thoracic|wrist)', SEAT),
  (r'dumbbell (goblet )?bulgarian|dumbbell step|dumbbell.*(hip thrust|feet elevated)|dumbbell seated|seated dumbbell|concentration|dumbbell wrist|^loaded wrist|controlled forearm', 'dumbbell ' + SEAT),
  (r'chest-supported dumbbell|dumbbell.*incline|incline.*lateral raise|dumbbell laying|dumbbell leg curl', 'dumbbell bench'), (r'^spider curl', 'barbell bench'),
  (r'kettlebell (assisted bulgarian|hip thrust|seated)', 'kettlebell ' + SEAT),
  # Cables and bands
  (r'cable.*(bench press|bench chest|bench straight|bench supported)|cable (incline|decline) bench', 'cable bench'), (r'cable|bayesian|single-arm lat|cross body cable|single-arm tricep ext', 'cable'),
  (r'band assisted', 'band pullup'), (r'barbell banded', 'barbell rack band'), (r'\bband|banded|pallof press$', 'band'),
  # Bars
  (r'landmine|meadows', 'barbell'), (r'trap bar', 'trapbar'), (r'ez bar.*preacher', 'ezbar preacher'), (r'ez bar skull', 'ezbar bench'), (r'ez bar', 'ezbar'),
  (r'dumbbell (hammer )?preacher', 'dumbbell preacher'), (r'barbell.*bench press|barbell close grip bench|jm press|behind-the-neck|seated barbell military', 'barbell rack bench'),
  (r'barbell hip thrust|b-stance hip thrust', 'barbell bench'), (r'barbell bulgarian', 'barbell ' + SEAT), (r'barbell (box squats)|barbell.*step up|single-leg barbell squat', 'barbell rack box|bench'),
  (r'barbell (pullover|skullcrusher)|seal row|cambered', 'barbell bench'), (r'barbell (squat|split|reverse|walking)|alternating barbell|^pause squat|^front squat|zercher|good mornings|rack pull|bradford', 'barbell rack'),
  (r'barbell|deadlift$|jefferson|clean|snatch$|snatch |jerk|z press|cuban|pendlay|yates|thruster', None),
]
FREE = [
  (r'(dumbbell|floor press|hammer curl|zottman|arnold|tate|spider|seated dumbbell).*', 'dumbbell'), (r'kettlebell', 'kettlebell'),
]
EXACT = {
  'Barbell Hack Squat': 'barbell', 'Barbell Thruster': 'barbell', 'Snatch-Grip Deadlift': 'barbell', 'Deficit Deadlift': 'barbell', 'Sumo Deadlift': 'barbell', 'Hip Hinge Speed Romanian Deadlift': 'barbell',
  'Bodyweight Box Squat': SEAT, 'Bulgarian Split Squat': SEAT, 'Front-Foot-Elevated Split Squat': SEAT, 'Bodyweight Step-Up': SEAT, 'Step-Up with Knee Drive': SEAT, 'Single-Leg Step-Down': SEAT, 'Bodyweight Deficit Reverse Lunge': SEAT, 'Pistol Squat': '',
  'Single-Leg Hip Thrust': SEAT, 'Bench Dips': SEAT, 'Incline Push Up': SEAT, 'Bodyweight Elevated Push Up': SEAT, 'Close Grip Incline Push-Up': SEAT, 'Wide Incline Push-Up': SEAT, 'Reverse Grip Incline Push-Up': SEAT, 'Decline Push Up': SEAT, 'Incline Push-Up Depth Jump': SEAT, 'Copenhagen Plank': SEAT, 'Bench Dragon Flag': 'bench',
  'Decline Crunch': 'bench', 'Decline Sit-Up': 'bench', 'Box Jump': 'box', 'Parallel Bar Dips': 'dipbars', 'Parallel Bar Support Hold': 'dipbars', 'Dip Bar Knee Raise': 'dipbars', 'L-Sit Hold Parallel Bars': 'dipbars', "Captain's Chair Knee Raise": 'dipbars', 'Weighted Parallel Bar Straight Leg Raise': 'dipbars dumbbell',
  'Pull Ups': 'pullup', 'Wide-Grip Pull-Up': 'pullup', 'Chin Ups': 'pullup', 'Neutral-Grip Pull-Up': 'pullup', 'Weighted Pull Ups': 'pullup', 'Foot Assisted Pull-Up': 'pullup', 'L-Sit Pull-Up': 'pullup', 'Dead Hang': 'pullup', 'Scapular Pull-Up': 'pullup', 'Towel Hang': 'pullup', 'Muscle Up': 'pullup', 'Hanging Knee Raises': 'pullup', 'Hanging Leg Raise': 'pullup', 'Toes-to-Bar': 'pullup',
  'Inverted Row': 'rack|smith', 'Plate Forward Lunge': 'plate', 'Plate Front Raise': 'plate', 'Plate Pinch': 'plate', 'Press Sit-Up': 'barbell', 'Overhead Hold with Load': 'barbell',
  'Seated Calf Raise': SEAT + ' dumbbell', 'Neck Curl': 'bench', 'Neck Extension': 'bench', 'Single-Arm Tricep Extension': 'dumbbell', 'Dumbbell Back Extension': 'dumbbell backextension', 'Machine Goblet Sissy Squat': 'dumbbell hacksquat',
}
def headers(catalog, size=6):
  """The things that the 3D clips show, straight from the packs of the male body."""
  found = {}
  for start in range(0, len(catalog), size):
    data = gzip.decompress(open(f'docs/d/m{start // size}.bin', 'rb').read())
    n = struct.unpack('<I', data[:4])[0]
    index, body = json.loads(data[4:4 + n]), data[4 + n:]
    for e in catalog[start:start + size]:
      at, length = index[f"clips/{e['id']}-male.bin"]
      clip = body[at:at + length]
      h = json.loads(clip[8:struct.unpack('<I', clip[4:8])[0]].rstrip(b'\0 '))
      found[e['name']] = dict(prop=h.get('prop'), pieces=[p[0] for p in h.get('pieces', [])], rigid=h.get('rigid', []))
  return found
catalog = json.load(open('docs/d/catalog.json'))
seen = headers(catalog)
def of(name):
  if name in EXACT: return EXACT[name]
  low = name.lower()
  for rule, gear in RULES:
    if re.search(rule, low):
      if gear is not None: return gear
      break
  h = seen.get(name) or {}
  prop, pieces = h.get('prop') or '', ' '.join(h.get('pieces', []) + h.get('rigid', []))
  out = []
  if prop.startswith('bar') or prop == 'cambered': out.append('barbell')
  elif prop == 'ez': out.append('ezbar')
  elif 'dumbbell' in prop: out.append('dumbbell')
  elif 'kettlebell' in prop or 'swing' in prop: out.append('kettlebell')
  elif prop: out.append({'plate-front': 'plate', 'medball': 'medball', 'trapbar': 'trapbar', 'backpack': 'backpack', 'pinch-plate': 'plate'}.get(prop, '?' + prop))
  elif 'dumbbell' in low: out.append('dumbbell')
  elif 'kettlebell' in low: out.append('kettlebell')
  if 'bench' in pieces: out.append('preacher' if 'preacher' in pieces else 'bench')
  return ' '.join(out)
result = {e['id']: of(e['name']) for e in catalog}
json.dump({k: v for k, v in result.items() if v}, open('web/src/gear.json', 'w'), separators=(',', ':'), ensure_ascii=False)
if __name__ == '__main__':
  by = {}
  for e in catalog: by.setdefault(result[e['id']] or '-', []).append(e['name'])
  for k, v in sorted(by.items()): print(f'[{k}] {len(v)}:', '; '.join(v))
