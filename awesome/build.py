#!/usr/bin/env python3
"""Build the Awesome Code2Video list from resources.json.

    python awesome/build.py               writes README.md and the growth chart here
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


def works(data):
    """Papers and benchmarks by date, and how many came before and after Code2Video."""
    items = [i for s in data["sections"] if s["id"] in ("papers", "benchmarks") for g in s["groups"] for i in g["items"]]
    items = [i for i in items if i["name"] != "MMMC"]  # the benchmark of the Code2Video paper itself
    ours = next(i for i in items if i["name"] == "Code2Video")
    order = sorted(items, key=lambda i: i["links"].get("paper", "") if "arxiv" in i["links"].get("paper", "") else f"https://arxiv.org/abs/{i['date'][2:4]}{i['date'][5:]}")
    at, halves = order.index(ours), {}
    for n, i in enumerate(order):
        year, month = map(int, i["date"].split("-"))
        halves.setdefault((year, month > 6), []).append((i, "ours" if n == at else "before" if n < at else "after"))
    return halves, at, len(order) - at - 1


def half(key):
    return f"{'late' if key[1] else 'early'} {key[0]}"


def growth_svg(data, dark):
    """The dot chart in the README: one dot is one paper or benchmark."""
    halves, before, after = works(data)
    ink, dim, line = ("#f0f6fc", "#9198a1", "#3d444d") if dark else ("#1f2328", "#59636e", "#d1d9e0")
    color = dict(before="#6e7681" if dark else "#afb3b8", ours="#ef6a4c" if dark else "#d9482b", after="#6d9bf5" if dark else "#2a62d4")
    wide, step, r, gap, base = 6, 19, 7.5, 24, 218
    out, x = [], 12
    for key, items in halves.items():
        for n, (i, kind) in enumerate(items):
            cx, cy = x + r + n % wide * step, base - 12 - r - n // wide * step
            out.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{color[kind]}"/>')
            if kind == "ours":
                mark = cx, cy
        top = base - 12 - (len(items) + wide - 1) // wide * step
        out.append(f'<text x="{x}" y="{top - 6}" fill="{ink}" font-weight="600">{len(items)}</text>')
        out.append(f'<text x="{x}" y="{base + 20}" fill="{dim}">{half(key)}</text>')
        x += wide * step + gap
    width = x - gap + 8
    out.append(f'<path d="M12 {base}H{width - 12}" stroke="{line}"/>')
    out.append(f'<path d="M{mark[0]} {mark[1] - r - 4}V74" stroke="{color["ours"]}" stroke-width="1.5"/><text x="{mark[0]}" y="62" text-anchor="middle" fill="{ink}" font-weight="600">Code2Video, October 2025</text>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} 246" font-family="-apple-system,BlinkMacSystemFont,\'Segoe UI\',\'Noto Sans\',Helvetica,Arial,sans-serif" font-size="15">'
            f'<title>{before} papers and benchmarks before Code2Video, {after} after it</title>' + "".join(out) + "</svg>\n")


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
        f"**[Open the web version, with search and a side menu]({PAGE})**",
        "",
        "## Contents",
        "",
        "<table>",
    ]
    for s in data["sections"]:
        groups = " · ".join(f'<a href="#{anchor(g["name"])}">{e(g["name"])}</a>' for g in s["groups"]) if len(s["groups"]) > 1 else ""
        out.append(f'<tr><td width="190" valign="top"><b><a href="#{anchor(s["name"])}">{e(s["name"])}</a></b> ({count(s)})</td>'
                   f'<td width="770" valign="top">{e(s["about"])}' + (f"<br><sub>{groups}</sub>" if groups else "") + "</td></tr>")
    out.append("</table>")
    for s in data["sections"]:
        out += ["", f"## {s['name']}", "", s["about"]]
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
    for s in data["sections"]:
        out.append(f'<section class="part" id="{s["id"]}"><h2>{e(s["name"])}</h2><p class="lead">{e(s["about"])}</p>')
        for g in s["groups"]:
            about = f'<p class="about">{e(g["about"])}</p>' if "about" in g else ""
            head = f'<h3>{e(g["name"])}</h3>{about}' if len(s["groups"]) > 1 else ""
            out.append(f'<div class="group" id="{anchor(g["name"])}">{head}<ul>')
            for i in g["items"]:
                venue = f'<span class="tag">{e(i["venue"])}</span>' if i.get("venue") not in (None, "arXiv") else ""
                ours = '<span class="tag own">our work</span>' if i["name"] in ("Code2Video", "MMMC", "Paper2Video") else ""
                links = "".join(f'<a href="{e(u)}">{LABEL[k]}<span class="vh"> of {e(i["name"])}</span></a>' for k, u in i["links"].items())
                out.append(
                    f'<li><div class="who"><h4><a href="{e(main_link(i))}">{e(i["name"])}</a></h4>'
                    + (f'<p>{venue}{ours}{when(i)}</p>' if venue or ours or when(i) else "") + '</div><div class="what">'
                    + (f'<p class="full">{e(i["title"])}</p>' if "title" in i else "")
                    + f'<p>{e(i["desc"])}</p></div><p class="links">{links}</p></li>')
            out.append("</ul></div>")
        out.append("</section>")
    return "\n".join(out)


def web_menu(data):
    e, out = escape, []
    for s in data["sections"]:
        groups = "".join(f'<li><a href="#{anchor(g["name"])}">{e(g["name"])} <span class="n">{len(g["items"])}</span></a></li>' for g in s["groups"]) if len(s["groups"]) > 1 else ""
        out.append(f'<li class="{s["id"]}"><a href="#{s["id"]}">{e(s["name"])} <span class="n">{count(s)}</span></a>' + (f"<ul>{groups}</ul>" if groups else "") + "</li>")
    return "\n".join(out)


def web_teaser(data):
    return "\n".join(f'<li><a href="./awesome.html#{s["id"]}"><b>{count(s)}</b> {escape(s["name"])}</a></li>' for s in data["sections"])


def web_growth(data):
    halves, out = works(data)[0], []
    for key, items in halves.items():
        dots = "".join(f'<a class="{kind}" href="{escape(main_link(i))}" data-t="{escape(i["name"])}, {when(i)}" aria-label="{escape(i["name"])}, {when(i)}">{"<i>Code2Video, October 2025</i>" if kind == "ours" else ""}</a>' for i, kind in items)
        out.append(f'<li><div class="dots">{dots}</div><b>{len(items)}</b><span>{half(key)}</span></li>')
    return "\n".join(out)


def fill(path, **parts):
    """Replace what stands between <!-- name:start --> and <!-- name:end -->."""
    text = path.read_text(encoding="utf-8")
    for name, new in parts.items():
        text, n = re.subn(rf"(<!-- {name}:start -->).*?(<!-- {name}:end -->)", lambda m: f"{m[1]}{new}{m[2]}", text, flags=re.S)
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
    (HERE / "growth.svg").write_text(growth_svg(data, False), encoding="utf-8")
    (HERE / "growth-dark.svg").write_text(growth_svg(data, True), encoding="utf-8")
    if page:
        total, (_, before, after) = str(sum(map(count, data["sections"]))), works(data)
        fill(page / "awesome.html", list=web_list(data), menu=web_menu(data), total=total, updated=data["updated"])
        fill(page / "index.html", teaser=web_teaser(data), growth=web_growth(data), before=str(before), after=str(after))
