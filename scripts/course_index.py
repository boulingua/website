"""Rebuild the lesson finder from adjacent course repositories (Python 3 and PyYAML)."""
from pathlib import Path
import argparse
import json
import re
import yaml

ROOT = Path(__file__).resolve().parents[1]
SECTIONS = [f"kurs-{s}" for s in ("a1", "a2", "b1", "b2", "c1")]
SECTIONS += [f"track-{track}-kl{grade:02d}" for track, last in (("gm", 10), ("e", 13))
             for grade in range(5, last + 1)]


def collect(folder):
    books = {key: {} for key in SECTIONS}
    labels = {}
    for file in (folder / "static/explanations").glob("*.json"):
        lang = file.name.split(".")[0]
        if lang in ("de", "en", "fr"):
            if lang in labels:
                raise ValueError(f"{folder.name}: more than one catalogue for {lang}")
            labels[lang] = json.loads(file.read_text(encoding="utf-8"))["entries"]
    for file in sorted((folder / "content").glob("**/units/*/index.md")):
        path = file.relative_to(folder / "content")
        section = path.as_posix().split("/units/")[0]
        key = section.replace("_", "-").replace("/", "-")
        header = yaml.safe_load(file.read_text(encoding="utf-8").split("---", 2)[1])
        kind, number = header["page_type"], int(header["unit_nr"])
        slug = header.get("slug") or path.parent.name
        if key not in books or kind not in ("unit", "exam") or not re.fullmatch(r"[a-z0-9_-]+", slug):
            raise ValueError(f"Unrecognised lesson path {file}")
        lesson = books[key].setdefault(number, {})
        if kind in lesson:
            raise ValueError(f"Duplicate {kind} for {key} {number}")
        lesson[kind] = f"/{folder.name}/{section}/units/{slug}/"
        if kind == "unit":
            title = " ".join(header["title"].split())
            for lang in ("en", "de", "fr"):
                view = labels.get(lang, {}).get(title, title)
                lesson[lang] = re.sub(r"^(?:Lesson|Unit|Unité|Einheit|Leçon)\s+\d+\s*[·—–:.-]\s*", "", view)
    for key, units in books.items():
        if sorted(units) != list(range(1, 13)) or any(set(row) != {"unit","exam","en","de","fr"} for row in units.values()):
            raise ValueError(f"Incomplete course {folder.name}/{key}")
        books[key] = [units[n] for n in range(1, 13)]
    return books


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repos", type=Path, default=ROOT.parent)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    codes = [item["code"] for item in yaml.safe_load((ROOT / "data/worldmap.yaml").read_text(encoding="utf-8"))]
    if len(set(codes)) != len(codes):
        raise ValueError("Duplicate collection")
    for code in codes:
        target = ROOT / "assets/courses" / f"{code}.json"
        data = collect(args.repos / code)
        output = json.dumps(data, ensure_ascii=False, indent=1) + "\n"
        if args.check:
            if target.read_text(encoding="utf-8") != output:
                raise ValueError(f"Refresh {target.name} before publishing")
        else:
            target.parent.mkdir(exist_ok=True)
            target.write_text(output, encoding="utf-8")
        print(code, len(data), sum(map(len, data.values())))


if __name__ == "__main__":
    main()
