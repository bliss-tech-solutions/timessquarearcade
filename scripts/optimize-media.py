"""
Builds the optimised media set used by the website.

Reads originals from  media-source/uploads/   (the WordPress export, NOT deployed)
Writes web assets to   public/media/           (deployed with the site)
Writes a manifest to   src/data/media.json     (imported by the React app)

Re-run any time you add or replace images:   python scripts/optimize-media.py
Requires Pillow:                              pip install pillow
"""
import json
import shutil
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "media-source" / "uploads"
OUT = ROOT / "public" / "media"
MANIFEST = ROOT / "src" / "data" / "media.json"

FULL_W = 2000   # large / lightbox size
THUMB_W = 960   # cards and grids
PLAN_W = 2200   # floor plans need to stay legible

PROJECTS = {
    "times-trinity": {
        "hero": "2026/01/TrinityImage-min-scaled.jpg",
        "gallery": [
            "2026/01/TrinityImage-min-scaled.jpg",
            "2026/01/WhatsApp-Image-2026-01-03-at-11.21.41-2.jpeg",
            "2026/01/WhatsApp-Image-2026-01-03-at-11.21.41.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-13.39.52.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.49-5.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50-1.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50-2.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50-3.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50-4.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50-5.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50-6.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50-7.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50-8.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50-9.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50-10.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50-11.jpeg",
            "2025/12/WhatsApp-Image-2025-12-19-at-17.13.50.jpeg",
        ],
        "plans": [
            "2026/01/Screenshot-2026-01-02-at-5.39.26-PM.png",
            "2026/01/Screenshot-2026-01-02-at-5.39.55-PM.png",
            "2026/01/Screenshot-2026-01-02-at-5.39.33-PM.png",
            "2026/01/Screenshot-2026-01-02-at-5.39.39-PM.png",
            "2026/01/Screenshot-2026-01-02-at-5.39.44-PM.png",
            "2026/01/Screenshot-2026-01-02-at-5.39.51-PM.png",
            "2026/01/Screenshot-2026-01-02-at-5.40.20-PM.png",
            "2026/01/Screenshot-2026-01-02-at-5.40.13-PM.png",
        ],
        "brochure": "2026/01/Times-Trinity-Brochure.pdf",
        "rera": "2026/01/RERA-CERTIFICATE_TIMES-TRINITY.pdf",
    },
    "times-marvel": {
        "hero": "2025/07/Marvel-11.jpg",
        "gallery": [
            "2025/07/Marvel-04.jpg", "2025/07/Marvel-09.jpg", "2025/07/Marvel-06.jpg",
            "2025/07/Marvel-07.jpg", "2025/07/Marvel-08.jpg", "2025/07/Marvel-10.jpg",
            "2025/07/Marvel-05.jpg", "2025/07/Marvel-03.jpg", "2025/07/Marvel-01.jpg",
            "2025/07/Marvel-02.jpg", "2025/07/Marvel-11.jpg",
        ],
        "plans": [
            "2025/07/ground-floor-planM.jpg",
            "2025/07/first-floor-planM.jpg",
            "2025/07/second-eighteen-floor-planM.jpg",
            "2025/07/twenty-floor-plan.jpg",
            "2025/07/twentyfirst-twentysixth-floor-planM.jpg",
            "2025/07/twentyseventh-floor-planM.jpg",
            "2025/07/twentyeight-thirtytwo-floor-planM.jpg",
            "2025/07/thirtythree-floor-planM.jpg",
            "2025/07/thirtyfour-thirtyfive-floor-planM.jpg",
        ],
        "brochure": "2025/07/TIMES-MARVEL-BROCHURE.pdf",
        "rera": "2025/07/times-marvel-rera.jpg",
    },
    "blue-haven": {
        "hero": "2026/06/cam_28-1-scaled.jpg",
        "gallery": [
            "2026/06/cam_28-1-scaled.jpg",
            "2026/06/CAM_01-ROUND-BIRD_F-scaled.jpg",
            "2026/06/CAM_08-A-AERIAL.jpg",
            "2026/06/cam_21.jpg",
            "2026/06/Cam_19_9040_FF-scaled.jpg",
            "2026/06/Cam_16_8060_FF-scaled.jpg",
            "2026/06/Cam_13_view_FF.jpg",
            "2026/06/cam_12.jpg",
            "2026/06/cam_26-scaled.jpg",
            "2026/06/cam_5.jpg",
            "2026/06/CAM_03-Z-Bird.jpg",
            "2026/06/CAM_02-Z.jpg",
        ],
        "plans": [
            "2026/06/BLUE-HEVAN_BRO_FINAL_page-0004-scaled.jpg",
            "2026/06/BLUE-HEVAN_BRO_FINAL_page-0009-scaled.jpg",
            "2026/06/BLUE-HEVAN_BRO_FINAL_page-0011-scaled.jpg",
            "2026/06/BLUE-HEVAN_BRO_FINAL_page-0013-scaled.jpg",
            "2026/06/BLUE-HEVAN_BRO_FINAL_page-0014-scaled.jpg",
            "2026/06/BLUE-HEVAN_BRO_FINAL_page-0016-scaled.jpg",
            "2026/06/BLUE-HEVAN_BRO_FINAL_page-0018-scaled.jpg",
        ],
        "brochure": "2026/06/BLUE-HEVAN_BRO_FINAL.pdf",
        "rera": None,
    },
    "times-corporate-park": {
        "hero": "2025/07/times-corporate-park-2.jpg",
        "gallery": [
            "2025/07/times-corporate-park-2.jpg", "2025/07/times-corporate-park-3.jpg",
            "2025/07/times-corporate-park-1.jpg", "2025/07/times-corporate-park-4.jpg",
        ],
        "plans": [
            "2025/07/ground-floor-plan-1.jpg", "2025/07/basement-floor-plan.jpg",
            "2025/07/basement-1-2.jpg", "2025/07/unit-plan-scaled.jpg",
        ],
        "brochure": "2025/07/Times-Corporate-Park.pdf",
        "rera": "2025/07/times-corporate-park-rera.jpg",
    },
    "times-square-grand": {
        "hero": "2025/07/times-square-grand-4.jpg",
        "gallery": [
            "2025/07/times-square-grand-4.jpg", "2025/07/times-square-grand-3.jpg",
            "2025/07/times-square-grand-2.jpg", "2025/07/times-square-grand-1.jpg",
        ],
        "plans": [
            "2025/07/ground-floor-plan.jpg", "2025/07/1st-floor-plan.jpg",
            "2025/07/2-3-4-floor-plan.jpg", "2025/07/5-6-7-floor-plan.jpg",
        ],
        "brochure": "2025/07/Times-Square-Grand.pdf",
        "rera": "2025/07/times-square-grand-rera.jpg",
    },
    "times-square-arcade": {
        "hero": "2025/07/times-square-arcade-banner-xxxl.jpg",
        "gallery": [
            "2025/07/times-square-arcade-3.jpg", "2025/07/times-square-arcade-1.jpg",
            "2025/07/times-square-arcade-2.jpg",
        ],
        "plans": [],
        "brochure": None,
        "rera": None,
    },
    "times-square-arcade-ii": {
        "hero": "2025/07/times-square-arcade-2-banner-xxxl.jpg",
        "gallery": [
            "2025/07/times-square-arcade-2-2.jpg", "2025/07/times-square-arcade-2-1.jpg",
            "2025/07/times-square-arcade-2-3.jpg",
        ],
        "plans": [],
        "brochure": None,
        "rera": None,
    },
    "times-104": {
        "hero": "2025/07/times-104-banner-xxxl.jpg",
        "gallery": [
            "2025/07/times-104-6.jpg", "2025/07/times-104-9.jpg", "2025/07/times-104-7.jpg",
            "2025/07/times-104-8.jpg", "2025/07/times-104-5.jpg", "2025/07/times-104-4.jpg",
            "2025/07/times-104-3.jpg", "2025/07/times-104-2.jpg", "2025/07/times-104-1.jpg",
        ],
        "plans": [
            "2025/07/ground-floor-plan-01.jpg", "2025/07/first-floor-plan-01.jpg",
            "2025/07/typical-layout-plan-01-1.jpg", "2025/07/4-bhk-unit-plan-01.jpg",
            "2025/07/second-floor-layout-01.jpg", "2025/07/penthouse-lower-floor-plan-01-1.jpg",
            "2025/07/penthouse-upper-floor-plan-01-1.jpg",
        ],
        "brochure": "2025/07/Times_104_Brochure.pdf",
        "rera": "2025/07/times-104-rera.jpg",
    },
    "times-40": {
        "hero": "2025/07/times-40-banner-xxxl.jpg",
        "gallery": [
            "2025/07/times-40-4.jpg", "2025/07/times-40-1.jpg", "2025/07/times-40-2.jpg",
            "2025/07/times-40-3.jpg", "2025/07/times-40-5.jpg", "2025/07/times-40-6.jpg",
            "2025/07/times-40-7.jpg", "2025/07/times-40-8.jpg", "2025/07/times-40-9.jpg",
        ],
        "plans": [
            "2025/07/upper-ground-floor-plan-01.jpg", "2025/07/lower-ground-floor-plan-01.jpg",
            "2025/07/typical-floor-layout-01.jpg", "2025/07/typical-layout-plan-01.jpg",
            "2025/07/penthouse-upper-floor-plan-01.jpg", "2025/07/penthouse-lower-floor-plan-01.jpg",
        ],
        "brochure": "2025/07/Times-40.pdf",
        "rera": "2025/07/times-40-rera-certificate.jpg",
    },
}

EXTRA = {
    "merit-1": "2025/06/MeritsEarned-01.jpg",
    "merit-2": "2025/06/MeritsEarned-02.jpg",
    "lifestyle-1": "2025/06/projectSection-01.jpg",
    "lifestyle-2": "2025/06/projectSection-02.jpg",
}


def save_webp(src: Path, dest: Path, max_w: int, quality: int) -> dict:
    dest.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
        if im.width > max_w:
            h = round(im.height * max_w / im.width)
            im = im.resize((max_w, h), Image.LANCZOS)
        im.save(dest, "WEBP", quality=quality, method=6)
        return {"w": im.width, "h": im.height}


def web(path: Path) -> str:
    return "/" + path.relative_to(ROOT / "public").as_posix()


def image_entry(rel: str, folder: Path, name: str, full_w=FULL_W, quality=80, thumb=True) -> dict:
    src = SRC / rel
    full = folder / f"{name}.webp"
    size = save_webp(src, full, full_w, quality)
    entry = {"src": web(full), "w": size["w"], "h": size["h"]}
    if thumb:
        sm = folder / f"{name}-sm.webp"
        save_webp(src, sm, THUMB_W, 76)
        entry["thumb"] = web(sm)
    return entry


def copy_file(rel: str, dest: Path) -> str:
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(SRC / rel, dest)
    return web(dest)


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    manifest = {"projects": {}, "extra": {}}

    for slug, cfg in PROJECTS.items():
        folder = OUT / "projects" / slug
        print(f"-> {slug}")
        entry = {
            "hero": image_entry(cfg["hero"], folder, "hero", full_w=2400, quality=78),
            "gallery": [
                image_entry(rel, folder / "gallery", f"{i + 1:02d}")
                for i, rel in enumerate(cfg["gallery"])
            ],
            "plans": [
                image_entry(rel, folder / "plans", f"plan-{i + 1:02d}", full_w=PLAN_W, quality=86)
                for i, rel in enumerate(cfg["plans"])
            ],
            "brochure": None,
            "rera": None,
        }
        if cfg.get("brochure"):
            entry["brochure"] = copy_file(cfg["brochure"], OUT / "brochures" / f"{slug}-brochure.pdf")
        if cfg.get("rera"):
            ext = Path(cfg["rera"]).suffix.lower()
            if ext == ".pdf":
                entry["rera"] = copy_file(cfg["rera"], OUT / "rera" / f"{slug}-rera.pdf")
            else:
                entry["rera"] = image_entry(cfg["rera"], OUT / "rera", f"{slug}-rera", full_w=1800, quality=88, thumb=False)["src"]
        manifest["projects"][slug] = entry

    for key, rel in EXTRA.items():
        manifest["extra"][key] = image_entry(rel, OUT / "site", key)

    brand = OUT / "brand"
    brand.mkdir(parents=True, exist_ok=True)
    shutil.copy2(SRC / "2026/01/TimeGroup_Logo.png", brand / "logo-gold.png")
    shutil.copy2(SRC / "2025/06/Favicon40x40.svg", brand / "mark.svg")
    # Agency credit logo (transparent PNG made from media-source/brand/tbs.jpeg)
    shutil.copy2(ROOT / "media-source" / "brand" / "tbs-logo.png", brand / "tbs-logo.png")

    MANIFEST.write_text(json.dumps(manifest, indent=1), encoding="utf-8")
    total = sum(f.stat().st_size for f in OUT.rglob("*") if f.is_file())
    print(f"Done. public/media = {total / 1024 / 1024:.1f} MB")


if __name__ == "__main__":
    main()
