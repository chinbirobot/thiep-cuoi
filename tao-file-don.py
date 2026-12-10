"""Gộp mỗi mẫu thiệp thành MỘT file HTML duy nhất, có sẵn ảnh + CSS + JS bên trong.

Cách chạy (sau mỗi lần sửa config.js hoặc đổi ảnh):
    python tao-file-don.py

Kết quả nằm trong thư mục  thiep-1-file/  — mỗi file mở được ngay,
không cần kèm thư mục images, gửi qua Zalo/Drive/email đều được.
"""
import base64
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent
OUT = ROOT / "thiep-1-file"
TEMPLATES = ["mau-1-truyen-thong.html", "mau-2-hien-dai.html", "mau-3-hoa-pastel.html"]
MIME = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".mp3": "audio/mpeg"}

cache = {}


def data_uri(rel):
    if rel not in cache:
        p = ROOT / rel
        if not p.exists():
            print(f"  ! không thấy file {rel}, giữ nguyên đường dẫn")
            return rel
        cache[rel] = f"data:{MIME.get(p.suffix.lower(), 'application/octet-stream')};base64," + base64.b64encode(p.read_bytes()).decode()
    return cache[rel]


def embed_assets(text):
    # mọi đường dẫn images/... hoặc music/... trong ngoặc kép, nháy đơn hoặc url(...)
    return re.sub(r"(?<=[\"'(])((?:images|music)/[^\"')]+)", lambda m: data_uri(m.group(1)), text)


def read(rel):
    return (ROOT / rel).read_text(encoding="utf-8")


OUT.mkdir(exist_ok=True)
for name in TEMPLATES:
    html = read(name)
    # đường dẫn có thể kèm ?v=... (chống điện thoại giữ bản cũ)
    html = re.sub(r'<link rel="stylesheet" href="assets/base\.css(\?v=\d+)?">', lambda m: "<style>\n" + read("assets/base.css") + "\n</style>", html)
    html = re.sub(r'<script src="config\.js(\?v=\d+)?"></script>', lambda m: "<script>\n" + read("config.js") + "\n</script>", html)
    html = re.sub(r'<script src="assets/common\.js(\?v=\d+)?"></script>', lambda m: "<script>\n" + read("assets/common.js") + "\n</script>", html)
    # og:image không dùng được ảnh nhúng -> giữ nguyên dòng đó
    lines = [ln if 'property="og:image"' in ln else embed_assets(ln) for ln in html.splitlines(keepends=True)]
    out = OUT / name
    out.write_text("".join(lines), encoding="utf-8")
    print(f"✓ {out.relative_to(ROOT)}  ({out.stat().st_size / 1024 / 1024:.1f} MB)")
