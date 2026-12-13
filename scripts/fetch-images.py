"""Download the selected Wikimedia hardware photographs and attribution.

Run with Python 3 and network access. Already downloaded images are reused.
Sources are fixed in image-sources.json so article edits cannot change the photos.
"""

import html
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "public/images/systems"
USER_AGENT = "Retro-Catalogue/1.0 (educational hardware timeline; local image attribution)"


def fetch(url):
    for attempt in range(4):
        try:
            request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(request, timeout=30) as response:
                return response.read()
        except Exception:
            if attempt == 3:
                raise
            time.sleep(10 * (attempt + 1))


def clean(value):
    return html.unescape(re.sub(r"<[^>]+>", "", value)).strip()


def main():
    DEST.mkdir(parents=True, exist_ok=True)
    sources = json.loads((ROOT / "scripts/image-sources.json").read_text())
    target = ROOT / "src/data/images.js"
    manifest = json.loads(target.read_text().split("export const images = ", 1)[1].rstrip(";\n")) if target.exists() else {}
    for start in range(0, len(sources), 40):
        batch = sources[start:start + 40]
        query = urllib.parse.urlencode({
            "action": "query", "format": "json", "redirects": 1,
            "titles": "|".join("File:" + entry["filename"] for entry in batch),
            "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 640,
        })
        metadata = json.loads(fetch("https://commons.wikimedia.org/w/api.php?" + query))
        pages = {page["title"]: page for page in metadata["query"]["pages"].values()}
        aliases = {entry["from"]: entry["to"] for entry in metadata["query"].get("normalized", [])}
        aliases.update({entry["from"]: entry["to"] for entry in metadata["query"].get("redirects", [])})
        for entry in batch:
            name = "File:" + entry["filename"]
            while name in aliases:
                name = aliases[name]
            info = pages[name]["imageinfo"][0]
            extension = Path(entry["filename"]).suffix.lower()
            local = DEST / (entry["id"] + extension)
            if not local.exists():
                local.write_bytes(fetch(info.get("thumburl", info["url"])))
                time.sleep(0.7)
            extra = info.get("extmetadata", {})
            def detail(key):
                return clean(extra.get(key, {}).get("value", ""))
            manifest[entry["id"]] = {
                "src": "/images/systems/" + local.name,
                "alt": entry["title"] + " hardware",
                "credit": detail("Artist") or "Wikimedia Commons contributor",
                "sourceUrl": info["descriptionurl"],
                "license": detail("LicenseShortName"),
                "licenseUrl": detail("LicenseUrl"),
            }
            if "caption" in entry:
                manifest[entry["id"]]["caption"] = entry["caption"]
            target.write_text("// Local Wikimedia hardware photography. See each record for attribution.\nexport const images = " + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n")
            print(f"{entry['id']}: {local.name}", flush=True)
    print(f"Saved {len(manifest)} image records.")


if __name__ == "__main__":
    main()
