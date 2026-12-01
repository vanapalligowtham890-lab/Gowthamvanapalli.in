import os
import re
from bs4 import BeautifulSoup

print("=== VALIDATING PORTFOLIO CODEBASE ===")

# 1. Check index.html
with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()
soup = BeautifulSoup(html, 'html.parser')
print("Title:", soup.title.string)

assets = []
for tag in soup.find_all(['link', 'script', 'img']):
    src = tag.get('src') or tag.get('href')
    if src and not src.startswith('#') and not src.startswith('http'):
        assets.append(src)

print(f"Checking {len(assets)} referenced assets in index.html:")
all_good = True
for a in assets:
    exists = os.path.exists(a)
    status = "OK" if exists else "MISSING"
    print(f"  [{status}] {a}")
    if not exists:
        all_good = False

# 2. Check CSS
with open('style.css', 'r', encoding='utf-8') as f:
    css = f.read()

css_assets = re.findall(r'url\([\'"]?([^\'")]+)[\'"]?\)', css)
print(f"\nChecking {len(set(css_assets))} referenced assets in style.css:")
for ca in set(css_assets):
    exists = os.path.exists(ca)
    status = "OK" if exists else "MISSING"
    print(f"  [{status}] {ca}")
    if not exists:
        all_good = False

# 3. Check JS
with open('app.js', 'r', encoding='utf-8') as f:
    js = f.read()

js_assets = re.findall(r'[\'"](assets/[^\'"]+)[\'"]', js)
print(f"\nChecking {len(set(js_assets))} referenced assets in app.js:")
for ja in set(js_assets):
    exists = os.path.exists(ja)
    status = "OK" if exists else "MISSING"
    print(f"  [{status}] {ja}")
    if not exists:
        all_good = False

print("\nALL ASSET CHECKS PASSED:", all_good)
