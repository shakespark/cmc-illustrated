// Creating Modern Capitalism · 英文伴读：共享脚本。注入顶栏、章头、章末导航、页脚；接管分节地图的打勾、词条的"记下"和筛选、本地笔记。
// localStorage 键一律带 cm- 前缀（全站各教程同一个域名）：cm-done-N、cm-sec-N-节号、cm-star-NN-词条、cm-note-NN-…、cm-theme。
(() => {
  const CH = window.CM_CHAPTERS || [], READY = new Set(window.CM_READY || []), BLOCKS = window.CM_BLOCKS || [];
  const ROOT = document.currentScript.src.replace(/assets\/cm\.js.*$/, "");
  const LS = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { v == null || v === "" ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} },
    keys(prefix) { try { return Object.keys(localStorage).filter((k) => k.startsWith(prefix)); } catch { return []; } },
  };
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) k === "class" ? (el.className = v) : k.startsWith("on") ? (el[k] = v) : el.setAttribute(k, v);
    el.append(...kids.filter((x) => x != null));
    return el;
  };
  const pad = (n) => String(n).padStart(2, "0");
  const chHref = (n) => `${ROOT}chapters/${pad(n)}.html`;
  const chLabel = (n) => `第 ${n} 章`;
  const chTitle = (c) => `${chLabel(c.n)} · ${c.t}`;
  const minutes = (words) => Math.max(10, Math.round(words / 100 / 10) * 10); // 按边读边查的速度估
  const isDone = (n) => LS.get(`cm-done-${n}`) === "1";
  const secDone = (n, k) => LS.get(`cm-sec-${n}-${k}`) === "1";
  const KIND = { "总论": "总论", "国家": "国家章 · 卫星视角", "公司": "公司章 · 直升机视角" };
  const badges = (c) => [
    h("span", { class: `badge k-${c.kind}` }, `${BLOCKS[c.blk] && c.blk ? BLOCKS[c.blk] + " · " : ""}${KIND[c.kind] || c.kind}`),
    h("span", { class: "badge" }, `约 ${c.words} 词 · ${c.secs} 节 · ${minutes(c.words)} 分钟`),
  ];

  const saved = LS.get("cm-theme");
  if (saved) document.documentElement.dataset.theme = saved;
  function themeBtn() {
    return h("button", { class: "btn", "aria-label": "切换深色/浅色", onclick() {
      const dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
      const next = dark ? "light" : "dark";
      document.documentElement.dataset.theme = next; LS.set("cm-theme", next);
    } }, "深/浅");
  }

  function mountChrome() {
    const n = document.body.dataset.chapter == null ? null : Number(document.body.dataset.chapter);
    const c = CH.find((x) => x.n === n);
    document.body.prepend(h("div", { class: "topbar" }, h("div", { class: "topbar-inner" },
      h("a", { class: "home", href: `${ROOT}index.html` }, "Creating Modern Capitalism · 伴读"),
      h("span", { class: "crumb" }, c ? chTitle(c) : ""),
      themeBtn())));
    document.body.append(h("footer", { class: "site-footer" },
      h("a", { href: "https://beian.miit.gov.cn/", target: "_blank", rel: "noopener" }, "京ICP备18057656号-1")));
    if (!c) return;
    const main = document.querySelector("main");
    document.title = `${chTitle(c)} · Creating Modern Capitalism 英文伴读`;
    main.prepend(h("div", { class: "chapter-head" },
      h("div", { class: "kicker" }, `${c.n} · ${c.en}`),
      h("h1", {}, `${chLabel(n)}　${c.t}`),
      h("div", { class: "by" }, `这一章的作者：${c.by}`),
      h("div", { class: "badges" }, ...badges(c))));
    const prev = CH.find((x) => x.n === n - 1), next = CH.find((x) => x.n === n + 1);
    const done = h("button", { class: "btn" });
    const paint = () => { done.textContent = isDone(n) ? "✓ 已读完这一章" : "标记：这一章读完了"; done.setAttribute("aria-pressed", isDone(n)); };
    done.onclick = () => { LS.set(`cm-done-${n}`, isDone(n) ? null : "1"); paint(); };
    paint();
    main.append(h("div", { class: "chapter-end" }, done, h("div", { class: "nav" },
      prev && READY.has(prev.n) ? h("a", { class: "btn", href: chHref(prev.n) }, `← ${chLabel(prev.n)}`) : null,
      h("a", { class: "btn", href: `${ROOT}index.html` }, "目录"),
      next && READY.has(next.n) ? h("a", { class: "btn primary", href: chHref(next.n) }, `${chLabel(next.n)} →`) : null)));
  }

  // 词条：<div class="entry [trap]"><div class="en">…</div><div class="loc" data-p="段号">原句里的 4–7 个词</div><div class="zh">…</div><div class="note">…</div></div>
  function wireEntries() {
    const entries = [...document.querySelectorAll(".entry")];
    if (!entries.length) return;
    const n = pad(Number(document.body.dataset.chapter));
    const first = entries[0];
    const count = h("span", { class: "count" });
    const mk = (label, cls) => h("button", { class: "btn", "aria-pressed": String(!cls), onclick(e) {
      document.body.classList.remove("only-traps", "only-starred");
      if (cls) document.body.classList.add(cls);
      bar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget)));
    } }, label);
    const bar = h("div", { class: "toolbar" }, mk("全部", ""), mk("只看「每个字都认识」", "only-traps"), mk("只看我记下的", "only-starred"), count);
    (first.previousElementSibling?.matches("h3.sec-head") ? first.previousElementSibling : first).before(bar, h("p", { class: "empty-note" }, "还没有记下任何词条。回到「全部」，点词条右边的「记下」。"));
    const refresh = () => {
      const k = entries.filter((e) => e.classList.contains("starred")).length;
      document.body.classList.toggle("none-starred", k === 0);
      count.textContent = `共 ${entries.length} 条 · 已记下 ${k}`;
    };
    for (const e of entries) {
      const en = e.querySelector(".en"), text = en.textContent.trim();
      const key = `cm-star-${n}-${text}`;
      if (e.classList.contains("trap")) en.append(h("span", { class: "tag" }, "每个字都认识"));
      const btn = h("button", { class: "btn star" });
      const paint = () => { btn.textContent = e.classList.contains("starred") ? "已记下" : "记下"; };
      if (LS.get(key)) e.classList.add("starred");
      btn.onclick = () => {
        const on = e.classList.toggle("starred");
        LS.set(key, on ? JSON.stringify({ zh: e.querySelector(".zh")?.textContent.trim() || "" }) : null);
        paint(); refresh();
      };
      paint(); en.after(btn);
    }
    refresh();
  }

  // 分节地图：<ol class="secmap"><li class="sit">第一次坐下 …</li><li data-sec="0"><b>小标题</b><span class="what">…</span></li>…</ol>
  // 每节前面加一个"读过了"的勾，并链到词条里对应的 #sK；li.sit 是"一次坐下读到哪"的分隔，不打勾。
  function wireSecmap() {
    const n = Number(document.body.dataset.chapter);
    for (const li of document.querySelectorAll(".secmap li[data-sec]")) {
      const k = li.dataset.sec, key = `cm-sec-${n}-${k}`;
      const box = h("input", { type: "checkbox", "aria-label": `第 ${k} 节读过了` });
      box.checked = secDone(n, k); li.classList.toggle("done", box.checked);
      box.onchange = () => { LS.set(key, box.checked ? "1" : null); li.classList.toggle("done", box.checked); };
      li.prepend(box, h("span", { class: "k" }, `§${k}`));
      if (document.getElementById(`s${k}`)) li.append(h("a", { class: "jump", href: `#s${k}` }, "词条 ↓"));
    }
  }
  const secProgress = (c) => {
    const k = Array.from({ length: c.secs + 1 }, (_, i) => i).filter((i) => secDone(c.n, i)).length;
    return k && !isDone(c.n) ? h("span", { class: "sp" }, `　已读 ${k} 节`) : null;
  };

  // 本地笔记：<input class="note" data-key="02-f1"> / <textarea class="note" data-key="02-oneline">，输入即存到本机（键 cm-note-02-f1）
  function wireNotes() {
    for (const el of document.querySelectorAll("input.note, textarea.note")) {
      const key = `cm-note-${el.dataset.key}`;
      el.value = LS.get(key) || "";
      let tip = null;
      if (el.tagName === "TEXTAREA") { tip = h("div", { class: "note-tip" }, el.value ? "已保存在本机浏览器" : "写下来会自动保存在本机浏览器"); el.after(tip); }
      let t = null;
      el.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { LS.set(key, el.value.trim() ? el.value : null); if (tip) tip.textContent = "已保存在本机浏览器"; }, 400); });
    }
  }

  // 首页：按国家分块的目录、进度、我的词本
  function mountHome() {
    const toc = document.getElementById("toc");
    if (!toc) return;
    BLOCKS.forEach((name, b) => {
      const list = CH.filter((c) => c.blk === b);
      if (b === 0) return;
      toc.append(h("li", { class: "blk" }, name));
      for (const c of list) toc.append(item(c));
    });
    const frame = CH.filter((c) => c.blk === 0);
    toc.prepend(h("li", { class: "blk" }, "先读框架"), item(frame[0]));
    toc.append(h("li", { class: "blk" }, "最后"), item(frame[frame.length - 1]));
    function item(c) {
      const ready = READY.has(c.n);
      return h("li", {}, h("a", Object.assign({ class: (isDone(c.n) ? "done " : "") + (ready ? "" : "todo") }, ready ? { href: chHref(c.n) } : {}),
        h("span", { class: "n" }, isDone(c.n) ? "✓" : String(c.n)),
        h("span", { class: "t" }, c.t, h("span", { class: "te" }, `${c.en} — ${c.by}`)),
        h("span", { class: "b" }, ...(ready ? badges(c) : [h("span", { class: `badge k-${c.kind}` }, KIND[c.kind]), h("span", { class: "badge" }, "待写")])),
        c.d ? h("span", { class: "d" }, c.d, secProgress(c)) : null));
    }
    const doneN = CH.filter((c) => isDone(c.n)).length;
    const p = document.getElementById("progress");
    if (p) p.append(h("div", { class: "progress" }, Object.assign(h("i"), { style: `width:${(100 * doneN) / CH.length}%` })), h("p", { class: "lede" }, `已读完 ${doneN} / ${CH.length}`));
    const wb = document.getElementById("wordbook");
    if (wb) {
      const keys = LS.keys("cm-star-").sort();
      if (!keys.length) wb.append(h("p", { class: "lede" }, "还是空的。在章节页里点词条右边的「记下」，它们会汇总到这里。"));
      for (const k of keys) {
        const m = k.match(/^cm-star-(\d\d)-(.*)$/); if (!m) continue;
        let zh = ""; try { zh = JSON.parse(LS.get(k)).zh; } catch {}
        wb.append(h("div", {}, h("b", {}, m[2]), h("span", {}, zh), h("a", { href: chHref(Number(m[1])) }, chLabel(Number(m[1])))));
      }
    }
  }

  // 全书回顾（recap.html 的 #recap）：读各个已完成章节页的「精彩回顾」，按国家分块汇总。章节页改了，这里自动跟着变。
  async function mountRecap() {
    const box = document.getElementById("recap");
    if (!box) return;
    const order = [...CH.filter((c) => c.blk === 0).slice(0, 1), ...CH.filter((c) => c.blk > 0), ...CH.filter((c) => c.blk === 0).slice(1)];
    let shown = 0;
    for (const c of order) {
      if (!READY.has(c.n)) continue;
      let doc;
      try { doc = new DOMParser().parseFromString(await (await fetch(chHref(c.n))).text(), "text/html"); } catch { continue; }
      const line = doc.querySelector(".recall-line"), items = doc.querySelector(".recall");
      if (!items) continue;
      for (const a of items.querySelectorAll(".sec")) a.replaceWith(h("a", { class: "sec", href: chHref(c.n) }, a.textContent));
      box.append(h("section", { class: "recap-ch" },
        h("h2", {}, h("a", { href: chHref(c.n) }, chTitle(c))),
        h("p", { class: "lede" }, `${c.en} — ${c.by}`),
        line ? document.importNode(line, true) : null, document.importNode(items, true)));
      shown++;
    }
    if (!shown) box.append(h("p", { class: "lede" }, "还没有写好的章节。"));
  }

  document.addEventListener("DOMContentLoaded", () => { mountChrome(); wireSecmap(); wireEntries(); wireNotes(); mountHome(); mountRecap(); });
  // 跨设备同步：模块在首页仓库里（/_home/sync.js），所有教程站共用。只在线上加载；本地预览要联调时设 localStorage["sync-dev"] = "1"
  // 上线前要把 cm- 加进 sync.js 的 PREFIXES 和 sync_server.py 的 KEY_RE，见 README。
  try { if (location.hostname === "t.miaowuao.cn" || localStorage.getItem("sync-dev")) document.head.append(Object.assign(document.createElement("script"), { src: "/_home/sync.js" })); } catch (e) {}
  window.CM = { h, LS, ROOT, chHref, chLabel, isDone };
})();
