from pathlib import Path
import re

ROOT = Path(__file__).parent
required = ['index.html','styles.css','app.js','README.md','SECURITY.md','LICENSE']
for name in required:
    p = ROOT / name
    assert p.exists() and p.stat().st_size > 0, f'missing {name}'
html = (ROOT/'index.html').read_text()
js = (ROOT/'app.js').read_text()
assert '<script src="app.js"></script>' in html
assert 'local.mock.evidence_scan' in js
assert 'credentials' in js and 'network' in js
assert not re.search(r'https?://(?!localhost)', html + js), 'unexpected network URL'
assert not re.search(r'(api[_-]?key|bearer\s+[A-Za-z0-9._-]{12,}|secret)', (ROOT/'README.md').read_text(), re.I)
print('SELF_CHECK_OK')
