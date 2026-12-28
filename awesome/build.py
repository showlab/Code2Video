#!/usr/bin/env python3
"""Build the Awesome Code2Video list from resources.json.

    python awesome/build.py               writes awesome/README.md
    python awesome/build.py --page DIR    also fills awesome.html and index.html
                                          in DIR, a checkout of the `page` branch

To add a resource, edit resources.json and run the first command.
"""
import argparse
import json
import re
from html import escape
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGE = "https://showlab.github.io/Code2Video/awesome.html"
LABEL = dict(paper="Paper", code="Code", site="Website", data="Data")
MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()


def when(item):
    """'2026-05' -> 'May 2026'"""
    if "date" not in item:
        return ""
    year, month = item["date"].split("-")
    return f"{MONTHS[int(month) - 1]} {year}"


def main_link(item):
    links = item["links"]
    return links.get("paper") or links.get("site") or links.get("code")


def count(section):
    return sum(len(g["items"]) for g in section["groups"])


def anchor(text):
    """The id that GitHub gives to a heading."""
    return re.sub(r"[^\w\- ]", "", text.lower()).replace(" ", "-")


def readme(data):
    e = escape
    total = sum(map(count, data["sections"]))
    out = [
        '<p align="center">',
        f'  <a href="{PAGE}"><img src="banner.webp" alt="Awesome Code2Video. Papers, benchmarks and tools for making video with code." width="100%"></a>',
        "</p>",
        "",
        "# Awesome Code2Video [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)",
        "",
        "**Code2Video** means that a model writes a program and the program draws the video. "
        "The result is sharp, exact, editable and repeatable.",
        "",
        f"This is a hand-picked list of {total} papers, benchmarks and tools, each with one line on what it is for. "
        "It lives next to [Code2Video](../README.md), our agent for teaching videos. "
        f"**[Search and filter it on the web]({PAGE})**",
        "",
        "## Contents",
        "",
    ]
    for s in data["sections"]:
        line = f"- **[{s['name']}](#{anchor(s['name'])})** ({count(s)})"
        if len(s["groups"]) > 1:
            line += "<br>" + " · ".join(f"[{g['name']}](#{anchor(g['name'])})" for g in s["groups"])
        out.append(line)
    for s in data["sections"]:
        out += ["", f"## {s['name']}"]
        for g in s["groups"]:
            out += ["", f"### {g['name']}", ""]
            if "about" in g:
                out += [g["about"], ""]
            out.append("<table>")
            for i in g["items"]:
                meta = " · ".join(filter(None, [i.get("venue"), when(i)]))
                name = f'<b><a href="{e(main_link(i))}">{e(i["name"])}</a></b>' + (f"<br><sub>{e(meta)}</sub>" if meta else "")
                text = (f"<i>{e(i['title'])}</i><br>" if "title" in i else "") + e(i["desc"])
                links = "<br>".join(f'<a href="{e(u)}">{LABEL[k]}</a>' for k, u in i["links"].items())
                out.append(f'<tr><td width="230" valign="top">{name}</td><td width="640" valign="top">{text}</td><td width="90" valign="top">{links}</td></tr>')
            out.append("</table>")
    out += [
        "",
        "## Contributing",
        "",
        "Is something missing or out of date? Open an issue, or send a pull request:",
        "",
        "1. Add the entry to [`resources.json`](resources.json). Say in one plain sentence what the work does.",
        "2. Run `python awesome/build.py`. It rewrites this page.",
        "",
        "We list work in which code is part of how the video is made, measured or understood.",
        "",
        f"<sub>Last updated {data['updated']}. This page is generated from `resources.json`; please do not edit it by hand.</sub>",
        "",
    ]
    return "\n".join(out)


def web_list(data):
    e, out = escape, []
    total, n = sum(map(count, data["sections"])), 0
    for s in data["sections"]:
        out.append(f'<section class="part" id="{s["id"]}"><h2>{e(s["name"])} <span class="n">{count(s)}</span></h2>')
        for g in s["groups"]:
            about = f'<p class="about">{e(g["about"])}</p>' if "about" in g else ""
            out.append(f'<div class="group"><div class="head"><h3>{e(g["name"])}</h3>{about}</div><ul>')
            for i in g["items"]:
                # each entry takes the colour of its place along the curve
                k, n = (n + .5) / total, n + 1
                meta = " · ".join(filter(None, [i.get("venue"), when(i)]))
                links = "".join(f'<a href="{e(u)}">{LABEL[k2]}<span class="vh"> of {e(i["name"])}</span></a>' for k2, u in i["links"].items())
                out.append(
                    f'<li style="--k:{k:.3f}"><h4><a href="{e(main_link(i))}">{e(i["name"])}</a></h4>'
                    + (f'<p class="meta">{e(meta)}</p>' if meta else "")
                    + (f'<p class="full">{e(i["title"])}</p>' if "title" in i else "")
                    + f'<p>{e(i["desc"])}</p><p class="links">{links}</p></li>')
            out.append("</ul></div>")
        out.append("</section>")
    return "\n".join(out)


def web_filters(data):
    return "\n".join(f'<button type="button" data-part="{s["id"]}" aria-pressed="false">{escape(s["name"])} <span class="n">{count(s)}</span></button>' for s in data["sections"])


def web_teaser(data):
    return "\n".join(f'<li><a href="./awesome.html#{s["id"]}"><b>{count(s)}</b> {escape(s["name"])}</a></li>' for s in data["sections"])


def fill(path, **parts):
    """Replace what stands between <!-- name:start --> and <!-- name:end -->."""
    text = path.read_text(encoding="utf-8")
    for name, new in parts.items():
        text, n = re.subn(rf"(<!-- {name}:start -->).*?(<!-- {name}:end -->)", lambda m: f"{m[1]}\n{new}\n{m[2]}", text, flags=re.S)
        if n != 1:
            raise SystemExit(f"{path}: expected one '{name}' marker pair, found {n}")
    path.write_text(text, encoding="utf-8")


def check(data):
    seen = set()
    for s in data["sections"]:
        for g in s["groups"]:
            for i in g["items"]:
                if i["name"] in seen:
                    raise SystemExit(f"{i['name']} is listed twice")
                seen.add(i["name"])
                if not i["links"] or set(i["links"]) - set(LABEL) or not i["desc"].endswith("."):
                    raise SystemExit(f"{i['name']}: needs a link ({', '.join(LABEL)}) and a full sentence")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--page", type=Path, metavar="DIR", help="checkout of the `page` branch")
    page = ap.parse_args().page
    data = json.loads((HERE / "resources.json").read_text(encoding="utf-8"))
    check(data)
    (HERE / "README.md").write_text(readme(data), encoding="utf-8")
    if page:
        total = str(sum(map(count, data["sections"])))
        fill(page / "awesome.html", list=web_list(data), filters=web_filters(data), total=total, updated=data["updated"])
        fill(page / "index.html", teaser=web_teaser(data))
