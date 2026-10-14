# Creating Modern Capitalism · 英文伴读

陪读英文原版 *Creating Modern Capitalism*（Thomas K. McCraw 主编，1997）的静态站，一章一页。
计划的线上地址是 `https://t.miaowuao.cn/cmc/`（**还没有上线**：没有建仓库、没有部署密钥、没有首页卡片）。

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

## 上线前要做的（按 `~/tutorials-deploy/README.md`「新增一个教程」）

1. `git init`，`git config --local user.email shakespark@gmail.com`；复制 `deploy.yml`，把 `__DIR__` 换成 `cmc`。
2. `gh repo create shakespark/cmc-illustrated --public --homepage https://t.miaowuao.cn/cmc/`，再用 `new-deploy-key.sh cmc shakespark/cmc-illustrated` 配密钥。
3. 首页卡片：`~/tutorials-home/index.html` 加一个 `.tut`，`data-progress="cm-done-:14"`。
4. 跨设备同步：把 `cm-` 加进 `~/tutorials-home/sync.js` 的 `PREFIXES` 和 `~/tutorials-deploy/sync/sync_server.py` 的 `KEY_RE`，后者用 `scripts/sync-apply.sh` 更新。`cm.js` 末尾已经有加载 `/_home/sync.js` 的那一行。
5. 跨书词本：把 `cm` 加进 `~/tutorials-home/words.html` 的 `BOOKS`，改两处匹配前缀的正则（`words.html` 和首页 `index.html`）。词条结构和星标键格式（`cm-star-NN-词条`）已经和其他英文伴读一致。
6. 回到 `~/tutorials-deploy/README.md` 更新教程表和密钥列表，`PLAYBOOK.md`「各站各自的答案」加一行。

## 重新提取文本

```sh
python3 -I tools/extract.py      # 读 source/epub/，写 source/text/01.txt … 14.txt 和 plates.txt
```
