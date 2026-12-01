#!/usr/bin/env python3
"""Render a deck folder's index.html to slides/slide-NN.png (1920x1080) and <folder-name>.pdf, using headless Chrome.
Usage: python3 build/build.py <deck-folder>"""
import glob, os, re, shutil, subprocess, sys, tempfile

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PROFILE = tempfile.mkdtemp(prefix="deck-chrome-")  # own profile, so a Chrome running elsewhere does not block headless runs
d = os.path.abspath(sys.argv[1])
src = os.path.join(d, "index.html")
n = len(re.findall(r'<section class="slide', open(src, encoding="utf-8").read()))
out = os.path.join(d, "slides")
os.makedirs(out, exist_ok=True)
for old in glob.glob(os.path.join(out, "slide-*.png")):
    os.unlink(old)
def chrome(*args):
    # Headless Chrome on this Mac sometimes exits with status 2 at start-up; retry up to 3 times before failing.
    for attempt in range(3):
        r = subprocess.run([CHROME, f"--user-data-dir={PROFILE}", *args], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if r.returncode == 0:
            return
    r.check_returncode()

pngs = []
for i in range(1, n + 1):
    png = os.path.join(out, f"slide-{i:02d}.png")
    chrome("--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=1920,1080", f"--screenshot={png}", f"file://{src}?s={i}")
    pngs.append(png)
html = ("<html><head><style>@page{size:1920px 1080px;margin:0}body{margin:0}"
        "img{display:block;width:1920px;height:1080px;page-break-after:always}</style></head><body>"
        + "".join(f'<img src="file://{p}">' for p in pngs) + "</body></html>")
with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False) as f:
    f.write(html)
pdf = os.path.join(d, os.path.basename(d) + ".pdf")
chrome("--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--allow-file-access-from-files", f"--print-to-pdf={pdf}", "file://" + f.name)
os.unlink(f.name)
shutil.rmtree(PROFILE, ignore_errors=True)
print(f"{n} slides -> {out}\n{pdf}")
