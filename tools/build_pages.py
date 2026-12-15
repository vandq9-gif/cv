"""Tạo lại các trang HTML từ js/data.js: python3 tools/build_pages.py"""
import json, os, time
os.chdir(os.path.join(os.path.dirname(__file__), '..'))
src = open('js/data.js', encoding='utf-8').read(); d = json.loads(src[src.index('{'):src.rindex('}') + 1])
V = time.strftime('%Y%m%d%H%M')
def esc(s): return str(s).replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;')
def page(path, root, attrs, title, desc, pr=False, key='home', url='', st='', sd=''):
    st = st or title; sd = sd or desc
    og = d.get('og', {}).get(key) or d['person']['photo']
    os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
    open(path, 'w', encoding='utf-8').write(f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(sd)}">
<meta property="og:title" content="{esc(st)}">
<meta property="og:description" content="{esc(sd)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Đinh Quý Văn – Hồ sơ ứng tuyển">
<meta property="og:url" content="https://cv.vandq.id.vn/{url}">
<meta property="og:image" content="https://cv.vandq.id.vn/{og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="{root}css/site.css?v={V}">
</head>
<body {attrs}>
<div id="app"><noscript><p style="padding:24px">{esc(title)} – {esc(desc)}</p></noscript></div>
<script src="{root}js/data.js?v={V}"></script>
<script src="{root}js/app.js?v={V}"></script>
{f'<script src="{root}js/print.js?v={V}"></script>' if pr else ''}
<script src="{root}js/track.js?v={V}"></script>
<script data-goatcounter="https://vandq.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
''')
n = d['person']['name']
page('index.html', '', 'data-page="home" data-root=""', f'{n} – Hồ sơ ứng tuyển', d['person']['intro'])
for p in d['positions']:
    page(f"{p['slug']}/index.html", '../', f'data-page="pos" data-slug="{p["slug"]}" data-root="../"', f"{n} – {p['title']}", p['lead'], True, p['slug'], p['slug'] + '/', p.get('shareTitle', ''), p.get('shareDesc', ''))
S = d['service']
page(f"{S['slug']}/index.html", '../', 'data-page="service" data-root="../"', f"{S['title']} – {n}", S['lead'], False, S['slug'], S['slug'] + '/', S.get('shareTitle', ''), S.get('shareDesc', ''))
print('ok', V)
