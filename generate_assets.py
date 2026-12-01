import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

os.makedirs('assets/cases', exist_ok=True)

def get_font(size, bold=False, serif=False):
    candidates = []
    if serif:
        candidates = [r'C:\Windows\Fonts\georgiab.ttf' if bold else r'C:\Windows\Fonts\georgia.ttf']
    else:
        candidates = [r'C:\Windows\Fonts\segoeuib.ttf' if bold else r'C:\Windows\Fonts\segoeui.ttf']
    for c in candidates:
        if os.path.exists(c):
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()

def draw_gradient_bg(w, h, c1, c2, glow_color, glow_pos=(0.65, 0.45)):
    yy, xx = np.mgrid[0:h, 0:w]
    t = (xx / w * 0.4 + yy / h * 0.6)
    base = np.zeros((h, w, 3), dtype=np.float32)
    for ch in range(3):
        base[:, :, ch] = c1[ch] * (1 - t) + c2[ch] * t
    gx, gy = w * glow_pos[0], h * glow_pos[1]
    dist = np.sqrt(((xx - gx) / (w * 0.55))**2 + ((yy - gy) / (h * 0.55))**2)
    g = np.clip(1.0 - dist, 0.0, 1.0) ** 2.2
    for ch in range(3):
        base[:, :, ch] += glow_color[ch] * g * 0.38
    rng = np.random.default_rng(42)
    noise = rng.normal(0, 2.5, (h, w, 3))
    arr = np.clip(base + noise, 0, 255).astype(np.uint8)
    return Image.fromarray(arr)

def draw_device_frame(draw, x, y, w, h, radius=18, bezel=(28, 26, 24), screen=(16, 15, 14)):
    draw.rounded_rectangle([x, y, x + w, y + h], radius=radius, fill=bezel, outline=(72, 66, 60), width=2)
    pad = 14
    draw.rounded_rectangle([x + pad, y + pad, x + w - pad, y + h - pad], radius=max(4, radius - 8), fill=screen)
    return (x + pad, y + pad, w - 2*pad, h - 2*pad)

projects = [
    {
        'slug': 'samvad-ai',
        'title': 'Samvad AI',
        'subtitle': 'Sovereign Multilingual Voice Calling Platform',
        'badge': 'VOICE AI  •  FLAGSHIP',
        'year': '2026',
        'c1': (26, 20, 16),
        'c2': (15, 12, 10),
        'accent': (241, 218, 117),
        'rust': (181, 64, 30),
        'kpis': [('0 ms', 'SHA-256 Audio Cache'), ('3,000+', 'Parent Calls Automated'), ('24 kHz', 'Gnani Prisma Codemix')],
        'pipeline': ['Gnani Prisma STT (Telugu / Code-mix)', 'Gemini 2.5 Reasoning & Guardrails', 'Gnani Timbre Neural Voice Synthesis', 'SQLite WAL SHA-256 Zero-Billing Cache'],
        'ui_lines': [
            ('INCOMING CALL', 'Parent Admissions Desk • Aditya University'),
            ('OFFICER (AI)', 'Namaskaram Sir! Explaining B.Tech CSE(DS) & campus safety...'),
            ('CRM EXTRACTED', 'Branch: CSE(DS) | Hostel Verified | WhatsApp Slip Sent')
        ]
    },
    {
        'slug': 'bhasha-setu',
        'title': 'Bhasha Setu',
        'subtitle': 'Real-Time Multilingual Communication for Bharat',
        'badge': 'INDIC NLP  •  DUPLEX AUDIO',
        'year': '2026',
        'c1': (28, 18, 16),
        'c2': (14, 10, 10),
        'accent': (235, 130, 85),
        'rust': (181, 64, 30),
        'kpis': [('12+', 'Indic Languages'), ('< 300ms', 'WebSocket Latency'), ('96.8%', 'Dialect Recognition')],
        'pipeline': ['Full-Duplex WebSocket Audio Stream', 'Indic FastConformer Speech Engine', 'Cross-Lingual Semantic Mapping', 'Low-Bandwidth Edge Audio Codec'],
        'ui_lines': [
            ('LIVE STREAM', 'Telugu <-> Hindi <-> English Real-Time Bridge'),
            ('SPEECH PIPE', 'Streaming PCM 16kHz -> Semantic Frame -> Neural Synthesis'),
            ('STATUS', 'Active Node • Zero Acoustic Echo • Native Honorifics Preserved')
        ]
    },
    {
        'slug': 'admissions-crm',
        'title': 'Admissions CRM',
        'subtitle': 'Next.js 15 Telephony Intelligence & Lead Matrix',
        'badge': 'FULL-STACK  •  NEXT.JS 15',
        'year': '2026',
        'c1': (20, 23, 21),
        'c2': (12, 14, 13),
        'accent': (217, 204, 180),
        'rust': (195, 110, 55),
        'kpis': [('5,000+', 'Peak Call Capacity'), ('WAL', 'SQLite Concurrency'), ('Instant', 'WhatsApp Follow-ups')],
        'pipeline': ['Next.js 15 App Router & TypeScript', 'Real-Time Audio Replay & Audit', 'Automated Parental Intent Scoring', 'Automated WhatsApp Slip Dispatch'],
        'ui_lines': [
            ('DASHBOARD', 'Live Counseling Queue • 94 Qualified Leads Today'),
            ('TRANSCRIPT', 'Sentiment: Reassured • Honorific Audit: Passed (100%)'),
            ('ACTION', 'Brochure PDF & Campus Visit Pass Dispatched via API')
        ]
    },
    {
        'slug': 'co2-analytics',
        'title': 'Climate & CO2 ML',
        'subtitle': 'Multi-Decade Global Carbon Trajectory Modeler',
        'badge': 'DATA SCIENCE  •  FORECASTING',
        'year': '2025',
        'c1': (16, 24, 24),
        'c2': (10, 14, 15),
        'accent': (130, 210, 185),
        'rust': (70, 165, 145),
        'kpis': [('190+', 'Nations Modeled'), ('50+ Yrs', 'Emission Series'), ('98.2%', 'Regression R-Squared')],
        'pipeline': ['Pandas & NumPy Multivariate Cleaning', 'Scikit-Learn Time-Series Forecasting', 'Sectoral Energy & Transport Split', 'Interactive Power BI Executive Views'],
        'ui_lines': [
            ('MODEL RUN', 'Paris Accord Compliance Trajectory vs Baseline 1970-2025'),
            ('SECTORS', 'Energy (42%) • Manufacturing (28%) • Mobility (19%)'),
            ('INSIGHT', 'Projected Inflection Node Identified for 2030 Policy Targets')
        ]
    },
    {
        'slug': 'lead-matrix',
        'title': 'Lead Matrix Pro',
        'subtitle': 'Autonomous B2B Enrichment & Scoring Engine',
        'badge': 'AUTOMATION  •  AGENTS',
        'year': '2026',
        'c1': (23, 20, 28),
        'c2': (13, 11, 16),
        'accent': (205, 175, 245),
        'rust': (145, 95, 210),
        'kpis': [('10x', 'Enrichment Velocity'), ('0%', 'Duplicate Entries'), ('Async', 'Python Orchestrator')],
        'pipeline': ['Async Entity Discovery & Scraping', 'LLM ICP Qualification Scoring', 'Fuzzy + Cryptographic Deduplication', 'Webhook CRM Synchronization'],
        'ui_lines': [
            ('PIPELINE', 'Async Worker Pool: 12 Concurrent Enrichment Channels'),
            ('DEDUPE', 'SHA-256 Entity Hash Match -> Zero Duplicate CRM Writes'),
            ('OUTPUT', 'High-Priority ICP Leads Routed to Outreach Triggers')
        ]
    },
    {
        'slug': 'cad-engineering',
        'title': 'Spatial CAD',
        'subtitle': 'First-Principles Lamina & Orthographic Projections',
        'badge': 'ENGINEERING  •  AUTOCAD',
        'year': '2025',
        'c1': (20, 22, 26),
        'c2': (11, 13, 16),
        'accent': (225, 205, 165),
        'rust': (180, 145, 90),
        'kpis': [('0.001mm', 'Geometric Precision'), ('3D / 2D', 'Auxiliary Planes'), ('ISO', 'Drafting Standards')],
        'pipeline': ['Multi-Plane Lamina Inclination Math', 'True vs Apparent Shape Projections', 'Orthographic & Isometric Synthesis', 'BIS / ISO Technical Sheet Layout'],
        'ui_lines': [
            ('PROJECTION', 'XY Reference Line • True Inclination theta = 35 deg, phi = 45 deg'),
            ('GEOMETRY', 'Locus Construction & Trace Intersection Validated'),
            ('SHEET', 'Vector Blueprint Export • Precision Tolerances Checked')
        ]
    }
]

W, H = 1600, 1000

for p in projects:
    im = draw_gradient_bg(W, H, p['c1'], p['c2'], p['rust'], glow_pos=(0.68, 0.35))
    draw = ImageDraw.Draw(im)

    f_badge = get_font(20, bold=True)
    f_year = get_font(20)
    draw.text((90, 75), p['badge'], fill=p['accent'], font=f_badge)
    draw.text((W - 150, 75), p['year'], fill=(175, 165, 155), font=f_year)
    draw.line([(90, 120), (W - 90, 120)], fill=(65, 60, 55), width=1)

    f_title = get_font(56, bold=True)
    draw.text((90, 185), p['title'], fill=(250, 246, 240), font=f_title)

    f_sub = get_font(20)
    draw.text((92, 265), p['subtitle'], fill=(205, 196, 184), font=f_sub)

    f_kval = get_font(42, bold=True)
    f_klbl = get_font(18)
    for i, (kv, kl) in enumerate(p['kpis']):
        ky = 420 + i * 130
        draw.line([(90, ky - 16), (480, ky - 16)], fill=(70, 64, 58), width=1)
        draw.text((90, ky), kv, fill=p['accent'], font=f_kval)
        draw.text((90, ky + 56), kl, fill=(165, 156, 146), font=f_klbl)

    sx, sy, sw, sh = draw_device_frame(draw, 640, 190, 870, 690, radius=22)

    draw.ellipse([sx + 24, sy + 22, sx + 36, sy + 34], fill=(181, 64, 30))
    draw.ellipse([sx + 46, sy + 22, sx + 58, sy + 34], fill=(241, 218, 117))
    draw.ellipse([sx + 68, sy + 22, sx + 80, sy + 34], fill=(90, 175, 120))
    f_chrome = get_font(15)
    draw.text((sx + 106, sy + 18), f"gowthamvanapalli.in / {p['slug']}", fill=(130, 122, 114), font=f_chrome)
    draw.line([(sx, sy + 54), (sx + sw, sy + 54)], fill=(45, 42, 38), width=1)

    wave_y = sy + 145
    for i in range(44):
        bx = sx + 40 + i * 17
        amp = int(20 + 48 * abs(math.sin(i * 0.37) * math.cos(i * 0.14)))
        col = p['accent'] if i % 3 == 0 else p['rust'] if i % 5 == 0 else (75, 70, 65)
        draw.rounded_rectangle([bx, wave_y - amp, bx + 8, wave_y + amp], radius=4, fill=col)

    f_tag = get_font(14, bold=True)
    f_body = get_font(19)
    for idx, (tag, body) in enumerate(p['ui_lines']):
        cy = sy + 255 + idx * 125
        draw.rounded_rectangle([sx + 36, cy, sx + sw - 36, cy + 102], radius=12, fill=(26, 24, 22), outline=(54, 49, 44), width=1)
        draw.text((sx + 58, cy + 18), tag, fill=p['accent'], font=f_tag)
        draw.text((sx + 58, cy + 48), body[:64], fill=(235, 228, 218), font=f_body)

    f_foot = get_font(17)
    draw.text((90, H - 72), 'GOWTHAM VANAPALLI  •  SELECTED WORK', fill=(135, 126, 116), font=f_foot)
    draw.text((W - 260, H - 72), 'OPEN CASE STUDY  ->', fill=p['accent'], font=f_foot)

    im.save(f"assets/cases/{p['slug']}-cover.webp", 'WEBP', quality=93)

    im2 = draw_gradient_bg(W, H, (20, 18, 16), (12, 11, 10), p['accent'], glow_pos=(0.25, 0.6))
    d2 = ImageDraw.Draw(im2)
    d2.text((90, 75), f"ARCHITECTURE & PIPELINE  •  {p['title'].upper()}", fill=p['accent'], font=f_badge)
    d2.line([(90, 120), (W - 90, 120)], fill=(50, 46, 42), width=1)
    d2.text((90, 175), "System Modules & Execution Flow", fill=(245, 240, 232), font=get_font(56, bold=True))

    box_w = 1420
    for idx, step in enumerate(p['pipeline']):
        by = 300 + idx * 145
        d2.rounded_rectangle([90, by, 90 + box_w, by + 112], radius=14, fill=(28, 25, 22), outline=(62, 56, 50), width=1)
        d2.rounded_rectangle([118, by + 26, 182, by + 86], radius=10, fill=p['rust'])
        d2.text((135, by + 40), f"0{idx+1}", fill=(255, 255, 255), font=get_font(24, bold=True))
        d2.text((216, by + 36), step, fill=(242, 236, 226), font=get_font(30, bold=True))
        if idx < 3:
            d2.line([(150, by + 112), (150, by + 145)], fill=p['accent'], width=2)

    d2.text((90, H - 72), f"REPOSITORY: github.com/vanapalligowtham890-lab/{p['slug']}", fill=(140, 132, 124), font=f_foot)
    d2.text((W - 300, H - 72), "PRODUCTION VERIFIED", fill=(100, 195, 135), font=f_foot)

    im2.save(f"assets/cases/{p['slug']}-detail.webp", 'WEBP', quality=93)
    print(f"Generated clean cover & detail for {p['slug']}")
