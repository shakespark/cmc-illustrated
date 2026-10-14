#!/usr/bin/env python3
"""从本机的 epub 解压目录（source/epub/）提取文本到 source/text/NN.txt（NN = 原书章号 01–14）。
每个文件：`# 章名 — 作者`；`## §0 Prologue`（第 1 章是 Preface）；`## §1 （开篇）` 是第一个小标题之前的部分；
`## §k 小标题` 是原书印出来的小标题（h4）；`### 小标题` 是更小一级的标题（h5，不算一节）。
每行一段，行首 [段号]（每个文件内连续编号）。段落标记：{Q} 缩进的引文（多为当事人的信和话）；
{T} 原书这里有一张表（只留表题，表格内容不提取）。尾注号已去掉；*词* 是原书的斜体。
章与章之间的图版（照片、地图）的图注另存在 source/text/plates.txt。"""
import html, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
EP = os.path.join(ROOT, "source/epub")
# 章号 → (前言 / Prologue 的文件, 正文文件)
CH = {1: ("003", "004"), 2: ("005", "006"), 3: ("007", "009"), 4: ("010", "011"), 5: ("012", "014"), 6: ("015", "016"),
      7: ("017", "018"), 8: ("019", "020"), 9: ("021", "024"), 10: ("025", "026"), 11: ("028", "029"), 12: ("030", "032"),
      13: ("033", "034"), 14: (None, "035")}
PLATES = ["008", "013", "022", "023", "027", "031"]
QUOTE = {"block_38"}                                   # 缩进引文
TABLE_TITLE = {"block_19", "block_40"}                 # 表题
SKIP = {"block_39", "block_45"}                        # 表的出处和表注

def read(n):
    t = open(os.path.join(EP, f"index_split_{n}.html"), encoding="utf-8").read()
    t = t[t.find("<body"):]
    t = re.sub(r"<br\b[^>]*>", " ", t)                                    # 换行当空格（否则小标题里冒号后的词会粘在一起）
    t = re.sub(r"<table\b.*?</table>", "", t, flags=re.S)                  # 表格内容不要
    t = re.sub(r'<sup class="calibre6">.*?</sup>', "", t, flags=re.S)       # 尾注号
    t = re.sub(r"<i\b[^>]*>(.*?)</i>", r"*\1*", t, flags=re.S)
    return t

def clean(s):
    s = html.unescape(re.sub(r"<[^>]+>", "", s))
    s = re.sub(r"\s+", " ", s).strip()
    return s.replace("* *", " ").replace("**", "")

def blocks(t):
    for tag, cls, body in re.findall(r'<(h\d|p)\b[^>]*class="([^"]+)"[^>]*>(.*?)</\1>', t, flags=re.S):
        yield tag, cls, clean(body)

os.makedirs(os.path.join(ROOT, "source/text"), exist_ok=True)
for n, (pro, body) in CH.items():
    lines, k, sec, words, secs = [], 0, 0, 0, []
    if pro:
        for tag, cls, txt in blocks(read(pro)):
            if tag == "h2": lines.append(f"## §0 {txt}"); secs.append([txt, 0]); continue
            if not txt: continue
            k += 1; lines.append(f"[{k}] {txt}"); secs[-1][1] += len(txt.split())
    started = False
    for tag, cls, txt in blocks(read(body)):
        if tag == "h2":
            title = re.sub(r"\s+", " ", re.sub(r"^\d+\s*", "", txt).replace("—", " — "))
            lines.insert(0, f"# {n} {title}\n"); continue
        if tag == "h4":
            sec += 1; started = True; lines.append(f"## §{sec} {txt}"); secs.append([txt, 0]); continue
        if tag == "h5":
            lines.append(f"### {txt}"); continue
        if not txt or cls in SKIP: continue
        if not started:
            sec = 1; started = True; lines.append("## §1 （开篇）"); secs.append(["（开篇）", 0])
        if cls in TABLE_TITLE: k += 1; lines.append(f"[{k}] {{T}} {txt}"); continue
        k += 1
        lines.append(f"[{k}] {'{Q} ' if cls in QUOTE else ''}{txt}")
        secs[-1][1] += len(txt.split())
    # 开篇之后小标题的编号要顺延：第一个 h4 是 §2
    out, s = [], 0
    for line in lines:
        if line.startswith("## §") and not line.startswith("## §0"):
            s += 1; line = re.sub(r"^## §\d+", f"## §{s}", line)
        out.append(line)
    open(os.path.join(ROOT, f"source/text/{n:02d}.txt"), "w", encoding="utf-8").write("\n".join(out) + "\n")
    print(f"{n:02d}  {len(secs):2d} 节  {k:4d} 段  {sum(w for _, w in secs):6d} 词   " + " | ".join(f"{t[:18]} {w}" for t, w in secs))

with open(os.path.join(ROOT, "source/text/plates.txt"), "w", encoding="utf-8") as f:
    for p in PLATES:
        f.write(f"## 图版 {p}（epub 里的文件号；它前后是哪两章见 tools/extract.py 的 CH）\n")
        for tag, cls, txt in blocks(read(p)):
            if txt: f.write(f"{{C}} {txt}\n")
