import os
import re
from bs4 import BeautifulSoup

print("=== VALIDATING PORTFOLIO CODEBASE ===")

all_good = True

def check_html(filename):
    global all_good
    with open(filename, 'r', encoding='utf-8') as f:
        html = f.read()
    soup = BeautifulSoup(html, 'html.parser')
    assets = []
    for tag in soup.find_all(['link', 'script', 'img', 'source']):
        src = tag.get('src') or tag.get('href') or tag.get('srcset')
        if src and not src.startswith('#') and not src.startswith('http') and not src.startswith('mailto:'):
            assets.append(src)
    print(f"Checking {len(assets)} referenced assets in {filename}:")
    for a in assets:
        clean_path = a.split('?')[0].split('#')[0].lstrip('/')
        exists = os.path.exists(clean_path)
        status = "OK" if exists else "MISSING"
        print(f"  [{status}] {a}")
        if not exists:
            all_good = False

for html_file in ['index.html', 'ishiva-digital-technologies.html', 'blogs.html']:
    check_html(html_file)

for css_file in ['style.css', 'blogs.css', 'ishiva.css']:
    with open(css_file, 'r', encoding='utf-8') as f:
        css = f.read()
    css_assets = sorted(set(re.findall(r'url\([\'"]?([^\'")]+)[\'"]?\)', css)))
    print(f"\nChecking {len(css_assets)} referenced assets in {css_file}:")
    for ca in css_assets:
        clean_path = ca.split('?')[0].split('#')[0].lstrip('/')
        exists = os.path.exists(clean_path)
        status = "OK" if exists else "MISSING"
        print(f"  [{status}] {ca}")
        if not exists:
            all_good = False

for js_file in ['app.js', 'studio.js']:
    with open(js_file, 'r', encoding='utf-8') as f:
        js = f.read()
    js_assets = sorted(set(re.findall(r'[\'"]/?(assets/[^\'"]+)[\'"]', js)))
    print(f"\nChecking {len(js_assets)} referenced assets in {js_file}:")
    for ja in js_assets:
        exists = os.path.exists(ja)
        status = "OK" if exists else "MISSING"
        print(f"  [{status}] {ja}")
        if not exists:
            all_good = False

print("\nALL ASSET CHECKS PASSED:", all_good)
if not all_good:
    raise SystemExit(1)
