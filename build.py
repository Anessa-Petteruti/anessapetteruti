"""Build static pages, optionally watching the source templates for changes."""
import argparse
import re
from pathlib import Path
from string import Template
from textwrap import indent
from time import sleep

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "src"


# Internal links use relative paths. Absolute web URLs open in new tabs.
EXTERNAL_LINK = re.compile(r"""<a\b(?=[^>]*\shref\s*=\s*["'](?:https?:)?//)""", re.I)


def build():
    layout = (SOURCE / "layout.html").read_text(encoding="utf-8")
    for page in sorted((SOURCE / "pages").glob("*.html")):
        metadata, main = page.read_text(encoding="utf-8").split("<main", 1)
        route = "/" if page.stem == "home" else f"/{page.stem}/"
        target = ROOT / route.strip("/") / "index.html"
        # Mark the current internal link before inserting page-specific content.
        link = f'href="{route}"'
        template = Template(layout.replace(link, link + ' aria-current="page"', 1))
        html = template.substitute(
            metadata=indent(metadata.strip(), "  ").lstrip(),
            main=indent("<main" + main.rstrip(), "  ").lstrip(),
        )
        html = EXTERNAL_LINK.sub('<a target="_blank" rel="noopener noreferrer"', html)
        # Resolve local URLs under both a Pages project path and a custom domain.
        prefix = "../" * len(target.parent.relative_to(ROOT).parts) or "./"
        html = re.sub(r'(href|src)="/(?!/)', rf'\1="{prefix}', html)
        if not target.exists() or target.read_text(encoding="utf-8") != html:
            target.parent.mkdir(exist_ok=True)
            target.write_text(html, encoding="utf-8")
            print(f"Built {route}", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--watch", action="store_true")
    args = parser.parse_args()
    build()
    if args.watch:
        previous = {}
        while True:
            current = {p: p.stat().st_mtime_ns for p in SOURCE.rglob("*.html")}
            if current != previous:
                try:
                    build()
                except (ValueError, KeyError, OSError) as error:
                    print(f"Build failed: {error}", flush=True)
                previous = current
            sleep(0.5)
