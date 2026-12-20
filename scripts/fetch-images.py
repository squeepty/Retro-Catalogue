"""Download the selected hardware photographs and attribution.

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


def save_image(entry, image_url, attribution):
    extension = Path(entry["filename"]).suffix.lower()
    local = DEST / (entry["id"] + extension)
    if not local.exists():
        local.write_bytes(fetch(image_url))
        time.sleep(0.7)
    record = {
        "src": "/images/systems/" + local.name,
        "alt": entry["title"] + " hardware",
        **attribution,
    }
    if "caption" in entry:
        record["caption"] = entry["caption"]
    print(f"{entry['id']}: {local.name}", flush=True)
    return record


def main():
    DEST.mkdir(parents=True, exist_ok=True)
    entries = json.loads((ROOT / "scripts/image-sources.json").read_text())
    target = ROOT / "src/data/images.js"
    manifest = json.loads(target.read_text().split("export const images = ", 1)[1].rstrip(";\n")) if target.exists() else {}
    sources = []
    for entry in entries:
        if "imageUrl" in entry:
            attribution = {key: entry[key] for key in ("credit", "sourceUrl", "license", "licenseUrl")}
            manifest[entry["id"]] = save_image(entry, entry["imageUrl"], attribution)
        else:
            sources.append(entry)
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
            extra = info.get("extmetadata", {})
            def detail(key):
                return clean(extra.get(key, {}).get("value", ""))
            attribution = {
                "credit": entry.get("credit") or detail("Artist") or "Wikimedia Commons contributor",
                "sourceUrl": info["descriptionurl"],
                "license": detail("LicenseShortName"),
                "licenseUrl": detail("LicenseUrl"),
            }
            manifest[entry["id"]] = save_image(entry, info.get("thumburl", info["url"]), attribution)
    manifest = {entry["id"]: manifest[entry["id"]] for entry in entries}
    target.write_text("// Local hardware photography. See each record for attribution.\nexport const images = " + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n")
    print(f"Saved {len(manifest)} image records.")


if __name__ == "__main__":
    main()
