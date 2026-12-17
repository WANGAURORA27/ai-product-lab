/* 化学科研 Copilot · 在线演示版前端逻辑
 * 纯原生 JS（经典 script），数据全部来自 window.DEMO，不发起任何网络请求。
 */
(function () {
  "use strict";

  var D = window.DEMO;
  if (!D) return;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- toast ---------- */
  function toast(msg, isBad) {
    var box = $("#toast");
    if (!box) return;
    var el = document.createElement("div");
    if (isBad) el.className = "bad";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(function () {
      el.style.transition = "opacity .3s";
      el.style.opacity = "0";
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
    }, 2400);
  }

  /* ---------- 极简 markdown（段落 / 标题 / 表格 / 列表 / 加粗） ---------- */
  function inline(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  }
  function mdTable(lines) {
    var cells = function (ln) {
      return ln.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.trim(); });
    };
    var head = cells(lines[0]);
    var rows = lines.slice(2).filter(function (l) { return l.trim(); }).map(cells);
    var h = "<table class=\"t\"><thead><tr>" + head.map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>";
    rows.forEach(function (r) {
      h += "<tr>" + r.map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>";
    });
    return h + "</tbody></table>";
  }
  function md(src) {
    var lines = String(src || "").split(/\r?\n/);
    var out = [];
    var i = 0;
    while (i < lines.length) {
      var ln = lines[i];
      if (!ln.trim()) { i++; continue; }
      var hm = /^(#{1,4})\s+(.*)$/.exec(ln);
      if (hm) {
        var lv = Math.min(hm[1].length, 3);
        out.push("<h" + lv + ">" + inline(hm[2]) + "</h" + lv + ">");
        i++; continue;
      }
      if (/^\s*\|/.test(ln) && i + 1 < lines.length && /^\s*\|?\s*-{2,}/.test(lines[i + 1])) {
        var tbl = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) { tbl.push(lines[i]); i++; }
        out.push(mdTable(tbl));
        continue;
      }
      if (/^\s*[-*]\s+/.test(ln)) {
        var items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push("<li>" + inline(lines[i].replace(/^\s*[-*]\s+/, "")) + "</li>");
          i++;
        }
        out.push("<ul>" + items.join("") + "</ul>");
        continue;
      }
      var para = [];
      while (i < lines.length && lines[i].trim() && !/^(#{1,4})\s|^\s*\|/.test(lines[i])) {
        para.push(inline(lines[i]));
        i++;
      }
      out.push("<p>" + para.join(" ") + "</p>");
    }
    return out.join("\n");
  }

  /* ---------- 页面查看器 / 图片弹窗 ---------- */
  var viewer = $("#viewer"), imgModal = $("#imgModal");
  function pageSrc(page) {
    return (D.pageImages && D.pageImages[page]) || D.pageImages[1] || "assets/page-1.png";
  }
  function openViewer(opts) {
    opts = opts || {};
    var title = opts.title || (D.papers[0] && D.papers[0].title) || "论文页面";
    var page = opts.page || 1;
    $("#vwTitle").textContent = title;
    $("#vwPage").textContent = "第 " + page + "/" + (opts.total || 1) + " 页";
    var snip = $("#vwSnip");
    snip.textContent = opts.snippet || "";
    $$(".pg", snip).forEach(function (b) { b.remove(); });
    $("#vwImg").src = pageSrc(page);
    $("#vwImg").alt = "论文第 " + page + " 页预览";
    viewer.hidden = false;
  }
  function closeViewer() { viewer.hidden = true; }

  function openImage(src, caption) {
    $("#imgModalImg").src = src;
    $("#imgModalImg").alt = caption || "产品界面截图";
    $("#imgModalCap").textContent = caption || "";
    imgModal.hidden = false;
  }

  $$("[data-close]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var modal = btn.closest(".modal");
      if (modal) modal.hidden = true;
    });
  });
  [viewer, imgModal, $("#gallery")].forEach(function (m) {
    if (!m) return;
    m.addEventListener("click", function (e) { if (e.target === m) m.hidden = true; });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      [viewer, imgModal, $("#gallery")].forEach(function (m) { if (m) m.hidden = true; });
    }
  });

  /* ---------- 顶部横幅 / 导航 ---------- */
  $("#bannerDetail").textContent = D.banner || "";
  $("#bannerClose").addEventListener("click", function () { $("#banner").style.display = "none"; });

  var TABS = ["library", "qa", "review", "lab", "mol", "search"];
  function switchTab(name) {
    if (TABS.indexOf(name) < 0) name = "library";
    $$(".tabs button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-tab") === name);
    });
    $$("main > section.tab").forEach(function (s) {
      s.classList.toggle("active", s.id === "tab-" + name);
    });
  }
  $$(".tabs button").forEach(function (b) {
    b.addEventListener("click", function () { switchTab(b.getAttribute("data-tab")); });
  });

  /* ================================================================
   * 文献库
   * ================================================================ */
  var detail = D.detail;
  var papers = D.papers || [];
  var selectedPaperId = papers.length ? papers[0].id : null;

  // 复核状态的本地副本（仅内存）
  var evidence = (D.evidence || []).map(function (e) { return Object.assign({}, e); });
  var chemFilter = "all";

  var REVIEW_LABELS = {
    unverified: "未核验",
    auto_pass: "自动校验通过",
    conflict: "存在冲突",
    manual_confirmed: "人工确认"
  };
  var REVIEW_ORDER = ["unverified", "auto_pass", "conflict", "manual_confirmed"];
  var RS_LABELS = { matched: "匹配", conflict: "冲突", not_found: "未查到", unavailable: "不可用" };
  var ENGINE_LABELS = {
    pymupdf: "PyMuPDF", tables: "表格检测", chem: "化学抽取",
    refs: "引用核验", grobid: "GROBID", mineru: "MinerU"
  };

  function renderPaperList() {
    var list = $("#paperList");
    if (!papers.length) {
      list.innerHTML = "<div class='empty'>暂无文献</div>";
      $("#paperCount").textContent = "";
      return;
    }
    $("#paperCount").textContent = "共 " + papers.length + " 篇";
    list.innerHTML = papers.map(function (p) {
      var meta = [];
      if (p.status === "parsed") meta.push("<span class='tag ok'>已解析</span>");
      if (p.parse_seconds != null) meta.push("<span>" + esc(p.parse_seconds) + "s</span>");
      if (p.n_pages) meta.push("<span>" + esc(p.n_pages) + " 页</span>");
      if (p.year) meta.push("<span>" + esc(p.year) + "</span>");
      if (p.kind === "si") meta.push("<span class='tag'>SI</span>");
      return "<div class='pitem" + (p.id === selectedPaperId ? " sel" : "") + "' data-id='" + esc(p.id) + "'>" +
        "<div class='t'>" + esc(p.title) + "</div>" +
        "<div class='m'>" + meta.join("") + "</div></div>";
    }).join("");
    $$(".pitem", list).forEach(function (el) {
      el.addEventListener("click", function () {
        var id = Number(el.getAttribute("data-id"));
        selectPaper(id);
      });
    });
  }

  function selectPaper(id) {
    selectedPaperId = id;
    $$(".pitem", $("#paperList")).forEach(function (el) {
      el.classList.toggle("sel", Number(el.getAttribute("data-id")) === id);
    });
    renderDetail();
  }

  var detailTab = "keypoints";

  function engineChips(engines) {
    if (!engines) return "";
    return Object.keys(engines).map(function (k) {
      var e = engines[k];
      var cls = e.status === "ok" ? "st-ok" : "st-off";
      var label = ENGINE_LABELS[k] || k;
      return "<span class='engine " + cls + "'><i></i><b>" + esc(label) + "</b>" +
        (e.detail ? esc(e.detail) : (e.status === "ok" ? "成功" : "不可用")) + "</span>";
    }).join("");
  }

  function pageBtn(page, snippet, title) {
    return "<button class='pg' data-page='" + esc(page) + "' data-snippet='" + esc(snippet || "") +
      "' data-title='" + esc(title || "") + "'>p." + esc(page) + "</button>";
  }

  function renderDetail() {
    var host = $("#paperDetail");
    var p = papers.filter(function (x) { return x.id === selectedPaperId; })[0];
    if (!p) { host.innerHTML = "<div class='empty'>请选择左侧文献</div>"; return; }
    var meta = (detail && detail.doc && detail.doc.meta) || {};
    var DOI = meta.doi || "10.1234/jsc.2024.0042";

    var html = "<div class='detail-head'>" +
      "<h2>" + esc(p.title) + "</h2>" +
      "<div class='muted'>" + esc((meta.authors || []).join(", ")) + "</div>" +
      "<div class='muted'>" + esc(meta.journal || "") + (meta.year ? " · " + esc(meta.year) : "") +
      (meta.volume ? " · " + esc(meta.volume) : "") + (meta.pages ? " · " + esc(meta.pages) : "") + "</div>" +
      "<div class='doi mono'>DOI: <a href='https://doi.org/" + esc(DOI) + "' target='_blank' rel='noopener'>" + esc(DOI) + "</a></div>" +
      "</div>";

    html += "<div class='engines'>" + engineChips(p.engines) + "</div>";

    html += "<div class='actions'>" +
      "<button class='btn ghost sm' data-act='reparse'>重新解析</button>" +
      "<button class='btn ghost sm' data-act='rekey'>重新提取重点</button>" +
      "<button class='btn ghost sm' data-act='reextract'>重新抽取化学数据</button>" +
      "<button class='btn sm' data-act='openpdf'>打开 PDF</button>" +
      "<button class='btn ghost sm' data-act='pages'>逐页查看</button>" +
      "<button class='btn danger sm' data-act='delete'>删除</button>" +
      "</div>";

    var tabs = [
      ["keypoints", "重点"], ["sections", "章节"], ["tables", "表格"],
      ["chem", "化学数据"], ["refs", "参考文献"]
    ];
    html += "<div class='dtabs'>" + tabs.map(function (t) {
      return "<button data-dtab='" + t[0] + "' class='" + (detailTab === t[0] ? "active" : "") + "'>" + t[1] + "</button>";
    }).join("") + "</div>";

    html += "<div id='dtBody'></div>";
    host.innerHTML = html;

    $$("[data-act]", host).forEach(function (btn) {
      btn.addEventListener("click", function () { detailAction(btn.getAttribute("data-act")); });
    });
    $$("[data-dtab]", host).forEach(function (btn) {
      btn.addEventListener("click", function () {
        detailTab = btn.getAttribute("data-dtab");
        $$("[data-dtab]", host).forEach(function (b) { b.classList.toggle("active", b === btn); });
        renderDetailBody();
      });
    });

    renderDetailBody();
  }

  function detailAction(act) {
    if (act === "openpdf") {
      openImage(pageSrc(1), "论文 PDF 第 1 页");
      toast("在线演示版展示预置页面图");
    } else if (act === "pages") {
      openViewer({ page: 1, title: papers[0].title });
    } else if (act === "reparse" || act === "rekey" || act === "reextract") {
      toast("演示版为预置结果，不重新计算");
    } else if (act === "delete") {
      toast("演示版为只读样例，不能删除文献");
    }
  }

  function bindPageButtons(root) {
    $$(".pg", root).forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        openViewer({
          page: Number(b.getAttribute("data-page")) || 1,
          snippet: b.getAttribute("data-snippet") || "",
          title: b.getAttribute("data-title") || (papers[0] && papers[0].title)
        });
      });
    });
  }

  function renderDetailBody() {
    var body = $("#dtBody");
    if (!body) return;
    if (detailTab === "keypoints") { body.innerHTML = renderKeypoints(); bindPageButtons(body); }
    else if (detailTab === "sections") { body.innerHTML = renderSections(); bindPageButtons(body); }
    else if (detailTab === "tables") { body.innerHTML = renderTables(); }
    else if (detailTab === "chem") { body.innerHTML = renderChem(); bindChem(body); }
    else if (detailTab === "refs") { body.innerHTML = renderRefs(); bindRefs(body); }
  }

  /* ----- 重点 ----- */
  function renderKeypoints() {
    var kp = detail && detail.keypoints;
    if (!kp || !kp.items) return "<div class='empty'>暂无重点</div>";
    var groups = [
      ["question", "研究问题"], ["methods", "方法"],
      ["data", "关键数据"], ["conclusions", "结论"]
    ];
    var cards = groups.map(function (g) {
      var items = kp.items[g[0]] || [];
      var lis = items.map(function (it) {
        var pages = (it.pages || []).map(function (pg) {
          return pageBtn(pg, it.text, papers[0] && papers[0].title);
        }).join("");
        return "<li>" + esc(it.text) + pages + "</li>";
      }).join("");
      return "<div class='kp'><h4>" + g[1] + "</h4><ul>" + (lis || "<li class='muted'>（无）</li>") + "</ul></div>";
    }).join("");
    return "<div class='kp-grid'>" + cards + "</div>";
  }

  /* ----- 章节 ----- */
  function renderSections() {
    var doc = detail && detail.doc;
    if (!doc || !doc.sections) return "<div class='empty'>暂无章节</div>";
    return doc.sections.map(function (sec, idx) {
      var blocks = (sec.blocks || []).map(function (blk) {
        var pb = pageBtn(blk.page || sec.page || 1, blk.text, papers[0] && papers[0].title);
        if (blk.type === "caption") {
          return "<p class='blk-cap'>" + esc(blk.text) + pb + "</p>";
        }
        return "<p>" + esc(blk.text) + pb + "</p>";
      }).join("");
      var open = idx === 0 ? " open" : "";
      return "<details class='sec'" + open + "><summary>" + esc(sec.title) + "</summary>" + blocks + "</details>";
    }).join("");
  }
  /* ----- 表格 ----- */
  function renderTables() {
    var doc = detail && detail.doc;
    if (!doc || !doc.tables || !doc.tables.length) return "<div class='empty'>未检测到表格</div>";
    return doc.tables.map(function (t) {
      var pb = pageBtn(t.page || 1, t.caption, papers[0] && papers[0].title);
      return "<div class='card-h'>" + esc(t.caption) + pb + "</div>" +
        "<div class='tbl-wrap'>" + md(t.markdown) + "</div>";
    }).join("");
  }

  /* ----- 化学数据 ----- */
  function condText(c) {
    if (!c) return "";
    return Object.keys(c).map(function (k) { return k + ": " + c[k]; }).join(" · ");
  }
  function reviewCell(e) {
    var opts = REVIEW_ORDER.map(function (v) {
      return "<option value='" + v + "'" + (e.review_status === v ? " selected" : "") + ">" + REVIEW_LABELS[v] + "</option>";
    }).join("");
    return "<select class='review-select' data-eid='" + e.id + "'>" + opts + "</select>";
  }
  function renderChem() {
    var head = "<div class='row wrap'>" +
      "<span class='muted small'>状态筛选</span>" +
      "<select id='chemFilter'>" +
      ["all"].concat(REVIEW_ORDER).map(function (v) {
        var lab = v === "all" ? "全部" : REVIEW_LABELS[v];
        return "<option value='" + v + "'" + (chemFilter === v ? " selected" : "") + ">" + lab + "</option>";
      }).join("") + "</select>" +
      "<span class='muted small' id='chemCount'>显示 " + (chemFilter === "all" ? evidence.length : evidence.filter(function (e) { return e.review_status === chemFilter; }).length) + " / " + evidence.length + " 条</span>" +
      "<span class='grow'></span>" +
      "<span class='muted small'>复核为本地演示，不会写回后端</span>" +
      "</div>";

    var filtered = evidence.filter(function (e) { return chemFilter === "all" || e.review_status === chemFilter; });
    var groups = {};
    var order = [];
    filtered.forEach(function (e) {
      if (!groups[e.property]) { groups[e.property] = []; order.push(e.property); }
      groups[e.property].push(e);
    });

    if (!order.length) {
      return head + "<div class='empty'>当前筛选下没有化学数据</div>";
    }

    var body = order.map(function (prop) {
      var rows = groups[prop];
      var conds = {};
      rows.forEach(function (e) { var c = condText(e.conditions); if (c) conds[c] = 1; });
      var condLine = Object.keys(conds).length
        ? "<span class='cond'>条件：" + esc(Object.keys(conds).join("；")) + "</span>"
        : "<span class='cond muted'>条件：未给出</span>";
      condLine += " <span class='muted small'>筛选：" + (chemFilter === "all" ? "全部" : REVIEW_LABELS[chemFilter]) + "</span>";
      var trs = rows.map(function (e) {
        return "<tr class='click' data-eid='" + e.id + "'>" +
          "<td>" + esc(e.compound) + "</td>" +
          "<td class='mono'>" + esc(e.value) + (e.value_max != null ? " – " + esc(e.value_max) : "") + "</td>" +
          "<td>" + esc(e.unit) + "</td>" +
          "<td>" + pageBtn(e.page, e.snippet, papers[0] && papers[0].title) + "</td>" +
          "<td class='small'>" + esc(e.snippet) + "</td>" +
          "<td class='small'>" + (e.source === "rules" ? "规则抽取" : esc(e.source)) + "</td>" +
          "<td>" + reviewCell(e) + "</td>" +
          "</tr>";
      }).join("");
      return "<div class='group-h'>" + esc(prop) + " <span class='tag'>" + rows.length + " 条</span>" + condLine + "</div>" +
        "<div class='tbl-wrap'><table class='t'><thead><tr>" +
        "<th>化合物</th><th>数值</th><th>单位</th><th>页</th><th>原文</th><th>来源</th><th>复核</th>" +
        "</tr></thead><tbody>" + trs + "</tbody></table></div>";
    }).join("");

    return head + body;
  }
  function bindChem(root) {
    var filter = $("#chemFilter", root);
    if (filter) {
      filter.addEventListener("change", function () {
        chemFilter = filter.value;
        renderDetailBody();
      });
    }
    $$(".review-select", root).forEach(function (sel) {
      sel.addEventListener("click", function (e) { e.stopPropagation(); });
      sel.addEventListener("change", function () {
        var id = Number(sel.getAttribute("data-eid"));
        var item = evidence.filter(function (e) { return e.id === id; })[0];
        if (item) item.review_status = sel.value;
        toast("复核状态已更新（仅本地）");
        // 更新后若在按状态筛选，重新渲染以保持一致性
        if (chemFilter !== "all") renderDetailBody();
      });
    });
    $$("tr.click", root).forEach(function (tr) {
      tr.addEventListener("click", function (e) {
        if (e.target.closest(".review-select") || e.target.closest(".pg")) return;
        var id = Number(tr.getAttribute("data-eid"));
        var item = evidence.filter(function (x) { return x.id === id; })[0];
        if (item) openViewer({ page: item.page, snippet: item.snippet, title: papers[0] && papers[0].title });
      });
    });
    bindPageButtons(root);
  }

  /* ----- 参考文献 ----- */
  function refSummarySummary() {
    var rc = detail && detail.refcheck;
    if (!rc) return;
    var host = $("#refSummary");
    if (!host) return;
    var order = ["matched", "conflict", "not_found", "unavailable"];
    var s = rc.summary || {};
    host.innerHTML = "<div class='note'>核验结果：" + order.map(function (k) {
      return RS_LABELS[k] + " " + (s[k] || 0);
    }).join(" · ") + "</div>";
  }
  function renderRefs() {
    var doc = detail && detail.doc;
    var rc = detail && detail.refcheck;
    var byN = {};
    if (rc && rc.results) rc.results.forEach(function (r) { byN[r.n] = r; });
    var refs = (doc && doc.references) || [];
    var head = "<div class='row wrap'><button class='btn sm' id='refCheckBtn'>核验全部引用</button>" +
      "<span class='muted small'>演示版使用预置核验结果</span></div><div id='refSummary'></div>";
    var lis = refs.map(function (r) {
      var st = byN[r.n];
      var badge = st ? "<span class='rs rs-" + st.status + "'>" + RS_LABELS[st.status] + "</span>" : "";
      var detailTxt = st ? "<span class='muted small'>" + esc(st.detail) + "</span>" : "";
      var doi = r.doi ? " <a href='https://doi.org/" + esc(r.doi) + "' target='_blank' rel='noopener' class='mono small'>" + esc(r.doi) + "</a>" : "";
      return "<li><b>[" + r.n + "]</b> " + esc(r.raw) + badge + pageBtn(r.page, r.raw, papers[0] && papers[0].title) +
        "<br>" + detailTxt + doi + "</li>";
    }).join("");
    return head + "<ol class='refs' start='1'>" + lis + "</ol>";
  }
  function bindRefs(root) {
    bindPageButtons(root);
    var btn = $("#refCheckBtn", root);
    if (btn) {
      btn.addEventListener("click", function () {
        refSummarySummary();
        toast("演示版使用预置核验结果");
      });
    }
  }

  // 上传区交互 -> toast
  function demoNoBackend() {
    toast("在线演示版未接入解析后端，完整版请本地运行");
  }
  var drop = $("#drop");
  if (drop) {
    drop.addEventListener("click", function (e) {
      var el = e.target.nodeType === 1 ? e.target : e.target.parentElement;
      if (el && el.tagName === "SELECT") return;
      if (el && el.tagName === "A") e.preventDefault();
      demoNoBackend();
    });
    ["dragenter", "dragover"].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); });
    });
    drop.addEventListener("drop", function (e) { e.preventDefault(); demoNoBackend(); });
  }

  renderPaperList();
  renderDetail();

  /* ================================================================
   * 问答
   * ================================================================ */
  function renderScope(host) {
    if (!host) return;
    host.innerHTML = papers.map(function (p) {
      return "<label><input type='checkbox' value='" + esc(p.id) + "'> <span>" + esc(p.title) + "</span></label>";
    }).join("") || "<div class='muted small'>暂无已解析论文</div>";
  }

  renderScope($("#qaScope"));

  $("#qaInput").value = D.qa.question || "";

  function renderQa(question) {
    var out = $("#qaOut");
    var q = D.qa;
    var isSample = String(question).trim() === q.question;
    var html = "";
    if (!isSample) {
      html += "<div class='note'>" + esc(q.note) + "</div>";
    }
    html += "<div class='qa-item'>";
    html += "<div class='qa-q'>问：" + esc(question) + "</div>";
    if (!isSample) html += "<div class='muted small' style='margin-bottom:6px'>以下是内置样例问答</div>";
    html += "<div class='qa-loading'><span class='spinner'></span>检索文献并生成回答…</div>";
    html += "</div>";
    out.innerHTML = html;
    var delay = 300 + Math.floor(Math.random() * 300);
    setTimeout(function () { renderQaAnswer(question, isSample); }, delay);
  }

  function answerHtml(text) {
    // 将 [n] 转为可点击上标引用
    return inline(text).replace(/\[(\d+)\]/g, function (m, n) {
      return "<sup class='cite' data-cite='" + n + "'>[" + n + "]</sup>";
    });
  }

  function renderQaAnswer(question, isSample) {
    var out = $("#qaOut");
    var q = D.qa;
    var html = "";
    if (!isSample) {
      html += "<div class='note'>" + esc(q.note) + "</div>";
    }
    html += "<div class='qa-item'>";
    html += "<div class='qa-q'>问：" + esc(question) + "</div>";
    if (!isSample) html += "<div class='muted small' style='margin-bottom:6px'>以下是内置样例问答</div>";
    html += "<div class='answer'>" + answerHtml(q.answer) + "</div>";
    html += "<div class='engine-line muted small'>引擎 " + esc(q.engine) + " · 引用 " + q.citations.length + " 条</div>";
    html += "<div class='cites'>" + q.citations.map(function (c) {
      return "<div class='citecard' data-citeid='" + c.n + "'>" +
        "<div class='h'>[" + c.n + "] " + esc(c.paper_title) + " · 第 " + c.page + " 页 · " + esc(c.section) + "</div>" +
        "<div class='x'>" + esc(c.text) + "</div></div>";
    }).join("") + "</div>";
    html += "</div>";
    out.innerHTML = html;

    $$(".cite", out).forEach(function (sup) {
      sup.addEventListener("click", function () { openCitation(Number(sup.getAttribute("data-cite"))); });
    });
    $$(".citecard", out).forEach(function (card) {
      card.addEventListener("click", function () { openCitation(Number(card.getAttribute("data-citeid"))); });
    });
  }

  function openCitation(n) {
    var c = (D.qa.citations || []).filter(function (x) { return x.n === n; })[0];
    if (!c) return;
    openViewer({ page: c.page, snippet: c.text, title: c.paper_title });
  }

  $("#qaBtn").addEventListener("click", function () {
    var val = $("#qaInput").value.trim();
    if (!val) { toast("请输入问题", true); return; }
    renderQa(val);
  });
  $("#qaInput").addEventListener("keydown", function (e) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $("#qaBtn").click(); }
  });
  $("#qaSample").addEventListener("click", function () {
    $("#qaInput").value = D.qa.question;
    toast("已填入示例问题");
  });

  /* ================================================================
   * 综述
   * ================================================================ */
  renderScope($("#rvScope"));
  $("#rvInput").value = D.review.topic || "";

  function renderReviewBody() {
    var rv = D.review;
    var html = "<div class='actions'><button class='btn ghost sm' id='rvDownload'>下载 Markdown</button>" +
      "<span class='muted small'>演示版为预置综述；本地完整版会实时生成</span></div>";
    html += "<div class='md'>" + md(rv.markdown) + "</div>";
    html += "<h3>参考证据</h3><div class='cites'>" + (rv.references || []).map(function (c) {
      return "<div class='citecard' data-ref='" + c.n + "'>" +
        "<div class='h'>[" + c.n + "] " + esc(c.paper_title) + " · 第 " + c.page + " 页 · " + esc(c.section) + "</div>" +
        "<div class='x'>" + esc(c.text) + "</div></div>";
    }).join("") + "</div>";
    var out = $("#rvOut");
    out.innerHTML = html;
    $$(".citecard", out).forEach(function (card) {
      card.addEventListener("click", function () {
        var n = Number(card.getAttribute("data-ref"));
        var c = (D.review.references || []).filter(function (x) { return x.n === n; })[0];
        if (c) openViewer({ page: c.page, snippet: c.text, title: c.paper_title });
      });
    });
    var dl = $("#rvDownload", out);
    if (dl) dl.addEventListener("click", downloadReview);
  }

  function downloadReview() {
    var topic = D.review.topic;
    var body = "# " + topic + "\n\n" + D.review.markdown + "\n\n## 参考证据\n\n" +
      (D.review.references || []).map(function (c) {
        return "- [" + c.n + "] " + c.paper_title + " · 第 " + c.page + " 页 · " + c.section + "：" + c.text;
      }).join("\n") + "\n";
    try {
      var blob = new Blob([body], { type: "text/markdown;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "综述-" + topic.replace(/[\\/:*?"<>|]/g, "_").slice(0, 40) + ".md";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      toast("已下载 Markdown 文件");
    } catch (err) {
      toast("当前环境不支持下载", true);
    }
  }

  $("#rvBtn").addEventListener("click", function () {
    var btn = $("#rvBtn");
    var topic = $("#rvInput").value.trim();
    if (!topic) { toast("请输入综述主题", true); return; }
    var prog = $("#rvProgress");
    var out = $("#rvOut");
    out.innerHTML = "";
    btn.disabled = true;
    var stages = ["检索与多视角提问…", "生成大纲…", "分节检索撰写…"];
    prog.innerHTML = "<div class='muted small' id='rvStage'>" + stages[0] + "</div>" +
      "<div class='progress'><div id='rvBar' style='width:5%'></div></div>";
    var step = 0;
    var total = 15; // 15 * 100ms = 1.5s
    var timer = setInterval(function () {
      step++;
      var pct = Math.min(100, Math.round((step / total) * 100));
      var bar = $("#rvBar"); if (bar) bar.style.width = pct + "%";
      var stageIdx = step < total * 0.33 ? 0 : (step < total * 0.66 ? 1 : 2);
      var st = $("#rvStage"); if (st) st.textContent = stages[stageIdx];
      if (step >= total) {
        clearInterval(timer);
        prog.innerHTML = "<div class='muted small'>生成完成 · 主题：" + esc(topic) + "</div>";
        btn.disabled = false;
        renderReviewBody();
        toast("综述已生成（预置内容）");
      }
    }, 100);
  });

  /* ================================================================
   * 实验数据
   * ================================================================ */
  var dsIndex = 0;
  function currentDs() { return D.datasets[dsIndex]; }

  function renderDsSelect() {
    var sel = $("#dsSelect");
    sel.innerHTML = D.datasets.map(function (d, i) {
      return "<option value='" + i + "'" + (i === dsIndex ? " selected" : "") + ">" + esc(d.name) + "</option>";
    }).join("");
  }
  renderDsSelect();

  function renderDs() {
    var ds = currentDs();
    // meta
    $("#dsMeta").textContent = ds.rows + " 行 × " + ds.columns.length + " 列 · " + ds.columns.length + " 列";
    // preview table with type/missing badges in header
    var thead = ds.columns.map(function (c) {
      var badges = [];
      badges.push("<span class='tag'>" + (c.numeric ? "数值" : "文本") + "</span>");
      if (c.missing) badges.push("<span class='tag warn'>缺 " + c.missing + "</span>");
      else badges.push("<span class='tag ok'>无缺失</span>");
      return "<th>" + esc(c.name) + " " + badges.join(" ") + "</th>";
    }).join("");
    var tbody = ds.preview.map(function (row) {
      return "<tr>" + row.map(function (v) { return "<td class='mono'>" + esc(v) + "</td>"; }).join("") + "</tr>";
    }).join("");
    $("#dsPreview").innerHTML = "<div class='tbl-wrap'><table class='t'>" +
      "<thead><tr>" + thead + "</tr></thead><tbody>" + tbody + "</tbody></table></div>";

    // cleaning log
    $("#dsLog").innerHTML = (ds.cleaning_log || []).map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("");

    // reset stats
    $("#dsStats").innerHTML = "<div class='muted small'>点击「描述统计」查看均值、标准差与 95% 置信区间。</div>";

    // chart
    renderChart(ds);
  }

  function renderStats() {
    var ds = currentDs();
    var analyses = ds.analyses || [];
    var host = $("#dsStats");
    if (!analyses.length) { host.innerHTML = "<div class='muted small'>暂无统计结果</div>"; return; }
    var html = "";
    analyses.forEach(function (a) {
      html += "<div class='stat-title'>" + esc(a.title) + "</div>";
      var tbl = a.table || {};
      var cols = Object.keys(tbl);
      if (!cols.length) return;
      html += "<div class='tbl-wrap'><table class='t'><thead><tr><th>指标</th>" +
        cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>";
      var fmt = function (v, k) {
        if (typeof v !== "number") return esc(v);
        if (k === "n") return String(v);
        return (Math.round(v * 1000) / 1000).toString();
      };
      var keys = [
        ["n", "样本数"], ["mean", "均值"], ["std", "标准差"], ["variance", "方差"],
        ["ci_low", "95% CI 下限"], ["ci_high", "95% CI 上限"],
        ["rsd_percent", "RSD (%)"], ["ci_level", "置信水平"]
      ];
      keys.forEach(function (kk) {
        if (cols.every(function (c) { return tbl[c][kk[0]] == null; })) return;
        html += "<tr><td>" + kk[1] + "</td>" + cols.map(function (c) {
          var v = tbl[c][kk[0]];
          return "<td class='mono'>" + (v == null ? "—" : fmt(v, kk[0])) + "</td>";
        }).join("") + "</tr>";
      });
      html += "</tbody></table></div>";
    });
    host.innerHTML = html;
  }

  function renderChart(ds) {
    var host = $("#dsChart");
    // 取 preview 中第二列（产氢速率）与排序号：按批次数值绘图
    // 列顺序：批次 / 带隙_eV / 产氢速率 / 标准差 / 比表面积
    var rows = ds.preview || [];
    var labels = rows.map(function (r) { return String(r[0]); });
    var values = rows.map(function (r) { return Number(r[2]) || 0; });
    var sds = rows.map(function (r) { return Number(r[3]) || 0; });

    var W = 640, H = 340;
    var padL = 64, padR = 20, padT = 24, padB = 48;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var maxV = Math.max.apply(null, values.map(function (v, i) { return v + sds[i]; }));
    // 取整到合适的刻度上限
    var niceMax = Math.ceil(maxV / 200) * 200 || 200;
    var ticks = 5;

    var yScale = function (v) { return padT + plotH - (v / niceMax) * plotH; };
    var n = Math.max(values.length, 1);
    var slot = plotW / n;
    var barW = Math.min(70, slot * 0.5);

    var svg = [];
    svg.push("<svg viewBox='0 0 " + W + " " + H + "' role='img' aria-label='三批次产氢速率柱状图' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'>");
    // y 轴网格与刻度
    for (var t = 0; t <= ticks; t++) {
      var tv = (niceMax / ticks) * t;
      var y = yScale(tv);
      svg.push("<line x1='" + padL + "' y1='" + y + "' x2='" + (W - padR) + "' y2='" + y + "' stroke='#e3e1da' stroke-width='1'/>");
      svg.push("<text x='" + (padL - 8) + "' y='" + (y + 4) + "' text-anchor='end' font-size='11' fill='#6b7378'>" + tv + "</text>");
    }
    // 轴
    svg.push("<line x1='" + padL + "' y1='" + padT + "' x2='" + padL + "' y2='" + (padT + plotH) + "' stroke='#9aa3a6'/>");
    svg.push("<line x1='" + padL + "' y1='" + (padT + plotH) + "' x2='" + (W - padR) + "' y2='" + (padT + plotH) + "' stroke='#9aa3a6'/>");
    // y 轴标题
    svg.push("<text x='" + 16 + "' y='" + (padT + plotH / 2) + "' font-size='11' fill='#44525c' transform='rotate(-90 16 " + (padT + plotH / 2) + ")' text-anchor='middle'>产氢速率 (µmol g⁻¹ h⁻¹)</text>");

    values.forEach(function (v, i) {
      var cx = padL + slot * i + slot / 2;
      var x = cx - barW / 2;
      var y0 = yScale(0);
      var y = yScale(v);
      var h = y0 - y;
      svg.push("<rect x='" + x + "' y='" + y + "' width='" + barW + "' height='" + Math.max(h, 0) + "' rx='4' fill='#0f7b6c'/>");
      // 误差棒
      var sd = sds[i];
      var yTop = yScale(v + sd);
      var yBot = yScale(Math.max(0, v - sd));
      var mx = cx;
      svg.push("<line x1='" + mx + "' y1='" + yTop + "' x2='" + mx + "' y2='" + yBot + "' stroke='#1d2327' stroke-width='1.4'/>");
      svg.push("<line x1='" + (mx - 7) + "' y1='" + yTop + "' x2='" + (mx + 7) + "' y2='" + yTop + "' stroke='#1d2327' stroke-width='1.4'/>");
      svg.push("<line x1='" + (mx - 7) + "' y1='" + yBot + "' x2='" + (mx + 7) + "' y2='" + yBot + "' stroke='#1d2327' stroke-width='1.4'/>");
      // 数值标签
      svg.push("<text x='" + cx + "' y='" + (y - 6) + "' text-anchor='middle' font-size='11' fill='#1d2327'>" + v + " ± " + sd + "</text>");
      // x 标签
      svg.push("<text x='" + cx + "' y='" + (padT + plotH + 18) + "' text-anchor='middle' font-size='12' fill='#1d2327'>" + esc(labels[i]) + "</text>");
    });

    svg.push("</svg>");
    host.innerHTML = svg.join("");
  }

  $("#dsSelect").addEventListener("change", function () {
    dsIndex = Number(this.value) || 0;
    renderDs();
  });
  $("#dsStatsBtn").addEventListener("click", function () {
    renderStats();
    toast("已计算描述统计");
  });
  $("#dsUpload").addEventListener("click", function () { toast("演示版未包含上传功能，数据为预置样例"); });
  $("#dsClean").addEventListener("click", function () { toast("演示版未包含重新清洗，清洗记录为预置结果"); });
  $("#dsReport").addEventListener("click", function () { toast("演示版未包含报告导出，完整版请本地运行"); });

  renderDs();

  /* ================================================================
   * 分子工具 / 文献搜索（截图页）
   * ================================================================ */
  function renderPlaceholder(kind) {
    var ph = D.placeholders[kind];
    if (!ph) return;
    var idMap = {
      molecule: { t: "#molTitle", d: "#molDesc", img: "#molImg", note: "#molNote" },
      search: { t: "#srTitle", d: "#srDesc", img: "#srImg", note: "#srNote" }
    }[kind];
    $(idMap.t).textContent = ph.title;
    $(idMap.d).textContent = ph.desc + " " + ph.note;
    var img = $(idMap.img);
    img.src = ph.image;
    img.alt = ph.title + " 产品界面截图";
    $(idMap.note).textContent = ph.note;
    img.style.cursor = "zoom-in";
    img.addEventListener("click", function () { openImage(ph.image, ph.title + " · 产品界面截图"); });
  }
  renderPlaceholder("molecule");
  renderPlaceholder("search");

  /* ================================================================
   * 截图墙
   * ================================================================ */
  var SHOTS = [
    ["assets/01-文献库-重点.png", "文献库 · 重点"],
    ["assets/03-化学数据.png", "文献库 · 化学数据"],
    ["assets/04-原文高亮.png", "原文高亮"],
    ["assets/06-问答.png", "问答"],
    ["assets/07-综述.png", "综述"],
    ["assets/09-统计图表.png", "实验数据 · 统计图表"],
    ["assets/11-分子工具.png", "分子工具"],
    ["assets/12-文献搜索.png", "文献搜索"]
  ];
  $("#btnShots").addEventListener("click", function () {
    var grid = $("#galleryGrid");
    if (!grid.dataset.filled) {
      grid.innerHTML = SHOTS.map(function (s) {
        return "<figure data-src='" + esc(s[0]) + "' data-cap='" + esc(s[1]) + "'>" +
          "<img src='" + esc(s[0]) + "' alt='" + esc(s[1]) + "' loading='lazy'>" +
          "<figcaption>" + esc(s[1]) + "</figcaption></figure>";
      }).join("");
      $$("figure", grid).forEach(function (fig) {
        fig.addEventListener("click", function () {
          openImage(fig.getAttribute("data-src"), fig.getAttribute("data-cap"));
        });
      });
      grid.dataset.filled = "1";
    }
    $("#gallery").hidden = false;
  });

  /* ---------- 首次提示 ---------- */
  switchTab("library");
  setTimeout(function () { toast("演示版：数据为预置样例，完整功能请本地运行"); }, 600);
})();
