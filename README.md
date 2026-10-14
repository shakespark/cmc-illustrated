# Creating Modern Capitalism · 英文伴读

陪读英文原版 *Creating Modern Capitalism*（Thomas K. McCraw 主编，1997）的静态站，一章一页。
线上地址 https://t.miaowuao.cn/cmc/ ，仓库 shakespark/cmc-illustrated（2026-10-14 上线）。推送到 main 就由 GitHub Actions 部署。

## 目录

| 路径 | 作用 |
|---|---|
| `index.html` | 首页：全书结构、怎么用、按国家分块的目录、我的词本 |
| `chapters/NN.html` | 章节页，NN 是原书章号 01–14。样板是 `02.html` |
| `glossary.html` | 全书术语，章节页链过来，主编维护 |
| `recap.html` | 全书回顾：`cm.js` 读各个已完成章节页的「精彩回顾」一节，按国家分块汇总，不用另外维护 |
| `assets/chapters.js` | 目录数据（标题、作者、国家、类型、词数、节数、一句话）和已完成的章 |
| `assets/cm.js`、`assets/style.css` | 共享脚本和样式。前半部分来自「我们如何走到今天」伴读，后面是本站加的组件 |
| `AUTHORING.md` | 章节页编写规范（公共部分见 `~/tutorials-deploy/AUTHORING-COMMON.md`） |
| `tools/` | `extract.py` 从 epub 提取文本；`lint.py` 本站的结构检查；`overlap.py`、`check.mjs`、`fetch_img.py` 转调 `~/tutorials-deploy/scripts/` 里的共用版 |
| `source/` | 原书 epub、提取的文本、截图、Python 虚拟环境。**不入库、不部署** |

localStorage 键都带 `cm-` 前缀：`cm-done-N`、`cm-sec-N-节号`、`cm-star-NN-词条`、`cm-note-NN-…`、`cm-theme`。

## 上线时做过的（2026-10-14，按 `~/tutorials-deploy/README.md`「新增一个教程」）

仓库和部署密钥（服务器 `authorized_keys` 里的 `@cmc` 一行）；首页卡片 `data-progress="cm-done-:14"`；`cm-` 加进 `~/tutorials-home/sync.js` 的 `PREFIXES` 和
`~/tutorials-deploy/sync/sync_server.py` 的 `KEY_RE`（已用 `sync-apply.sh` 更新）；`cm` 加进 `~/tutorials-home/words.html` 的 `BOOKS` 和两处前缀正则。
写作和验收的过程记录在 `source/ACCEPTANCE.md`（不入库），任务说明在 `source/BRIEF.md`、`source/FACTCHECK.md`。

## 重新提取文本

```sh
python3 -I tools/extract.py      # 读 source/epub/，写 source/text/01.txt … 14.txt 和 plates.txt
```
