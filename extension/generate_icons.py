"""Generate extension icons (blue rounded square, play triangle, download bar)."""
from PIL import Image, ImageDraw
import os
os.makedirs("icons", exist_ok=True)
for s in (16, 32, 48, 128):
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, s - 1, s - 1], radius=s // 5, fill=(37, 99, 235, 255))
    d.polygon([(s*0.38, s*0.28), (s*0.38, s*0.62), (s*0.68, s*0.45)], fill=(255, 255, 255, 255))
    d.rectangle([s*0.28, s*0.74, s*0.72, s*0.82], fill=(255, 255, 255, 255))
    img.save(f"icons/icon{s}.png")
print("icons written")
