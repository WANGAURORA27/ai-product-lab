/* 在线演示版预置数据（只读样例，全部为演示用途）
 * 论文为示例文献，数据取自产品本地版对样例 PDF 的解析结果。
 * 该文件不发起任何网络请求。
 */
window.DEMO = (function () {
  const PAPER_TITLE = "Visible-Light Photocatalytic Hydrogen Evolution over TiO2/g-C3N4 Heterojunction Nanosheets";

  const paper = {
    id: 1,
    filename: "Visible-Light_Photocatalytic_H2_TiO2_g-C3N4.pdf",
    title: PAPER_TITLE,
    status: "parsed",
    parse_seconds: 0.24,
    n_pages: 1,
    year: "2024",
    kind: "main",
    parent_id: null,
    keypoints_status: "done",
    extract_status: "done",
    engines: {
      pymupdf: { status: "ok", detail: "1 页 · 0.24s" },
      tables: { status: "ok", detail: "检测 1 个表格" },
      chem: { status: "ok", detail: "规则抽取 + CDE2 复核" },
      refs: { status: "ok", detail: "Crossref / OpenAlex / Semantic Scholar" },
      grobid: { status: "unavailable", detail: "演示版未连接 GROBID" },
      mineru: { status: "unavailable", detail: "演示版未安装 MinerU（可选）" }
    }
  };

  const abstract = "We report a TiO2/g-C3N4 heterojunction photocatalyst prepared by a hydrothermal route. The composite exhibits a band gap of 2.85 eV and a hydrogen evolution rate of 1250 µmol g-1 h-1 under visible light, about 6 times that of pristine g-C3N4. This work provides a simple strategy for designing efficient photocatalysts.";

  const doc = {
    meta: {
      title: PAPER_TITLE,
      authors: ["Li Wei", "Zhang Min", "Chen Jun"],
      journal: "Journal of Sample Chemistry",
      year: "2024",
      volume: "12",
      pages: "345-356",
      doi: "10.1234/jsc.2024.0042",
      abstract: abstract
    },
    sections: [
      {
        title: "Abstract", level: 1, page: 1,
        blocks: [{ type: "p", text: abstract, page: 1 }]
      },
      {
        title: "1. Introduction", level: 1, page: 1,
        blocks: [
          { type: "p", page: 1, text: "Photocatalytic hydrogen evolution over semiconductor heterojunctions has attracted wide attention. Titanium dioxide is chemically stable but absorbs only ultraviolet light because its band gap is about 3.2 eV." },
          { type: "p", page: 1, text: "Graphitic carbon nitride (g-C3N4) has a narrower band gap of 2.7 eV and visible-light response. Constructing a TiO2/g-C3N4 heterojunction can extend light absorption and promote charge separation, which is a simple strategy for efficient photocatalysis." }
        ]
      },
      {
        title: "2. Experimental", level: 1, page: 1,
        blocks: [
          { type: "p", page: 1, text: "The TiO2/g-C3N4 composite was prepared by a hydrothermal route from titanium isopropoxide and melamine-derived g-C3N4. The product was washed, dried and annealed at 500 °C for 2 h." },
          { type: "p", page: 1, text: "Phase and morphology were characterized by XRD, TEM and UV-vis DRS. Photocatalytic H2 evolution was measured in water under visible light (λ > 420 nm) with triethanolamine as a sacrificial agent. Electrochemical tests were performed in a three-electrode cell." }
        ]
      },
      {
        title: "3. Results and Discussion", level: 1, page: 1,
        blocks: [
          { type: "p", page: 1, text: "The TiO2/g-C3N4 heterojunction exhibits a band gap of 2.85 eV, as determined from Tauc plots. Under visible light, the hydrogen evolution rate reached 1250 µmol g-1 h-1, with an apparent quantum yield of 8.6% at 420 nm." },
          { type: "p", page: 1, text: "The composite shows a photocurrent density of 0.42 mA cm-2. The Faradaic efficiency was 95% at 10 mA cm-2. The overpotential was 320 mV at 10 mA cm-2 and the Tafel slope was 58 mV dec-1." },
          { type: "p", page: 1, text: "The BET surface area of the TiO2/g-C3N4 composite is 126 m2/g. The heterojunction shows excellent stability over 20 h of cycling." },
          { type: "caption", page: 1, text: "Table 1. Photocatalytic performance of different samples." }
        ]
      },
      {
        title: "4. Conclusions", level: 1, page: 2,
        blocks: [
          { type: "p", page: 2, text: "In conclusion, a TiO2/g-C3N4 heterojunction with a band gap of 2.85 eV was obtained, delivering a hydrogen evolution rate of 1250 µmol g-1 h-1 and excellent stability over 20 h of cycling. The enhanced performance is attributed to extended visible-light absorption and efficient charge separation." }
        ]
      }
    ],
    tables: [
      {
        caption: "Table 1. Photocatalytic performance of different samples.",
        page: 1,
        markdown: "| Sample | Band gap (eV) | H2 rate (µmol g-1 h-1) |\n|---|---|---|\n| TiO2 | 3.20 | trace |\n| g-C3N4 | 2.70 | 210 |\n| TiO2/g-C3N4 | 2.85 | 1250 |"
      }
    ],
    references: [
      { n: 1, page: 1, title: "Electrochemical photolysis of water at a semiconductor electrode", doi: "10.1038/238037a0", raw: "Fujishima, A.; Honda, K. Electrochemical photolysis of water at a semiconductor electrode. Nature 1972, 238, 37-38." },
      { n: 2, page: 1, title: "A metal-free polymeric photocatalyst for hydrogen production from water under visible light", doi: "10.1038/nmat2317", raw: "Wang, X.; Maeda, K.; Thomas, A. et al. A metal-free polymeric photocatalyst for hydrogen production from water under visible light. Nat. Mater. 2009, 8, 76-80." },
      { n: 3, page: 1, title: PAPER_TITLE, doi: "10.1234/jsc.2024.0042", raw: "Li, W.; Zhang, M.; Chen, J. Visible-Light Photocatalytic Hydrogen Evolution over TiO2/g-C3N4 Heterojunction Nanosheets. J. Sample Chem. 2024, 12, 345-356." },
      { n: 4, page: 2, title: "Enhanced visible-light photocatalysis of carbon nitride by nitrogen vacancies", doi: "10.9999/fake.2023.001", raw: "Zhang, J.; Liu, Y. Enhanced visible-light photocatalysis of carbon nitride by nitrogen vacancies. J. Sample Chem. Lett. 2023, 5, 1-9." }
    ],
    sources: { sections: "pymupdf", meta: "pymupdf", references: "pymupdf" }
  };

  const keypoints = {
    chars: 4120,
    n_chunks: 2,
    pages_covered: [1, 2],
    items: {
      question: [
        { text: "如何用简单方法构建 TiO2/g-C3N4 异质结，并提升可见光下的产氢性能？", pages: [1] }
      ],
      methods: [
        { text: "水热法制备 TiO2/g-C3N4 异质结纳米片，500 °C 退火 2 h", pages: [1] },
        { text: "UV-vis DRS + Tauc plot 确定带隙；三电极体系评估光电流与阻抗", pages: [1] }
      ],
      data: [
        { text: "带隙 2.85 eV；可见光产氢速率 1250 µmol g⁻¹ h⁻¹，约为 pristine g-C3N4 的 6 倍", pages: [1] },
        { text: "BET 比表面积 126 m² g⁻¹；Tafel 斜率 58 mV dec⁻¹；10 mA cm⁻² 下过电位 320 mV", pages: [1] },
        { text: "20 h 循环后活性保持稳定", pages: [2] }
      ],
      conclusions: [
        { text: "异质结同时拓宽可见光吸收并促进电荷分离，是性能提升的关键", pages: [2] }
      ]
    }
  };

  const evidence = [
    { id: 1, paper_id: 1, property: "BET 比表面积", compound: "TiO2/g-C3N4", value: 126, value_max: null, unit: "m² g⁻¹", page: 1, snippet: "The BET surface area of the TiO2/g-C3N4 composite is 126 m2/g.", source: "rules", review_status: "manual_confirmed", conditions: {}, review_note: "已对照原文人工确认" },
    { id: 2, paper_id: 1, property: "Tafel 斜率", compound: "TiO2/g-C3N4", value: 58, value_max: null, unit: "mV dec⁻¹", page: 1, snippet: "The overpotential was 320 mV at 10 mA cm-2 and the Tafel slope is 58 mV dec-1.", source: "rules", review_status: "auto_pass", conditions: { current_density: 10 }, review_note: "" },
    { id: 3, paper_id: 1, property: "产氢速率", compound: "TiO2/g-C3N4", value: 1250, value_max: null, unit: "µmol g⁻¹ h⁻¹", page: 1, snippet: "Under visible light, the hydrogen evolution rate reached 1250 µmol g-1 h-1, with an apparent quantum yield of 8.6% at 420 nm.", source: "rules", review_status: "auto_pass", conditions: { light: "visible light" }, review_note: "" },
    { id: 4, paper_id: 1, property: "带隙", compound: "TiO2/g-C3N4", value: 2.85, value_max: null, unit: "eV", page: 1, snippet: "The TiO2/g-C3N4 heterojunction exhibits a band gap of 2.85 eV, as determined from Tauc plots.", source: "rules", review_status: "auto_pass", conditions: {}, review_note: "" },
    { id: 5, paper_id: 1, property: "带隙", compound: "g-C3N4", value: 2.70, value_max: null, unit: "eV", page: 1, snippet: "Graphitic carbon nitride (g-C3N4) has a narrower band gap of 2.7 eV and visible-light response.", source: "rules", review_status: "auto_pass", conditions: {}, review_note: "" },
    { id: 6, paper_id: 1, property: "带隙", compound: "TiO2", value: 3.20, value_max: null, unit: "eV", page: 1, snippet: "Titanium dioxide is chemically stable but absorbs only ultraviolet light because its band gap is about 3.2 eV.", source: "rules", review_status: "auto_pass", conditions: {}, review_note: "" },
    { id: 7, paper_id: 1, property: "光电流密度", compound: "TiO2/g-C3N4", value: 0.42, value_max: null, unit: "mA cm⁻²", page: 1, snippet: "The composite shows a photocurrent density of 0.42 mA cm-2.", source: "rules", review_status: "auto_pass", conditions: { light: "visible light" }, review_note: "" },
    { id: 8, paper_id: 1, property: "法拉第效率", compound: "TiO2/g-C3N4", value: 95, value_max: null, unit: "%", page: 1, snippet: "The Faradaic efficiency was 95% at 10 mA cm-2.", source: "rules", review_status: "auto_pass", conditions: { current_density: 10 }, review_note: "" },
    { id: 9, paper_id: 1, property: "过电位", compound: "TiO2/g-C3N4", value: 320, value_max: null, unit: "mV", page: 1, snippet: "The overpotential was 320 mV at 10 mA cm-2 and the Tafel slope is 58 mV dec-1.", source: "rules", review_status: "auto_pass", conditions: { current_density: 10 }, review_note: "" },
    { id: 10, paper_id: 1, property: "表观量子产率", compound: "TiO2/g-C3N4", value: 8.6, value_max: null, unit: "%", page: 1, snippet: "The composite exhibits a band gap of 2.85 eV and a hydrogen evolution rate of 1250 µmol g-1 h-1, with an apparent quantum yield of 8.6% at 420 nm.", source: "rules", review_status: "auto_pass", conditions: { light: "420 nm" }, review_note: "" },
    { id: 11, paper_id: 1, property: "稳定性", compound: "TiO2/g-C3N4", value: 20, value_max: null, unit: "h", page: 2, snippet: "In conclusion, a TiO2/g-C3N4 heterojunction ... excellent stability over 20 h of cycling.", source: "rules", review_status: "unverified", conditions: { light: "visible light" }, review_note: "循环测试条件未给出，建议人工核对" },
    { id: 12, paper_id: 1, property: "产氢速率提升倍数", compound: "TiO2/g-C3N4 vs g-C3N4", value: 6, value_max: null, unit: "倍", page: 1, snippet: "The composite exhibits a band gap of 2.85 eV and a hydrogen evolution rate of 1250 µmol g-1 h-1, about 6 times that of pristine g-C3N4.", source: "rules", review_status: "conflict", conditions: { light: "visible light" }, review_note: "摘要写 6 倍，但 Table 1 的 1250/210 ≈ 5.95 倍，建议以表格为准核对" }
  ];

  const refcheck = {
    results: [
      { n: 1, status: "matched", detail: "DOI 与 Crossref 记录一致", record: { title: "Electrochemical photolysis of water at a semiconductor electrode", year: 1972, doi: "10.1038/238037a0" } },
      { n: 2, status: "matched", detail: "DOI 与 Crossref 记录一致", record: { title: "A metal-free polymeric photocatalyst for hydrogen production from water under visible light", year: 2009, doi: "10.1038/nmat2317" } },
      { n: 3, status: "not_found", detail: "DOI 10.1234/jsc.2024.0042 未在 Crossref / OpenAlex 检索到（示例期刊）" },
      { n: 4, status: "conflict", detail: "DOI 可解析，但标题与年份和条目不一致", record: { title: "Nitrogen-doped carbon dots for bioimaging", year: 2021, doi: "10.9999/fake.2023.001" } }
    ],
    summary: { matched: 2, conflict: 1, not_found: 1, unavailable: 0 }
  };

  const qa = {
    question: "TiO2/g-C3N4 的带隙是多少？",
    answer: "TiO2/g-C3N4 异质结的带隙为 2.85 eV [1]，可见光下产氢速率为 1250 µmol g⁻¹ h⁻¹ [2]。",
    engine: "builtin-rag+llm",
    citations: [
      { n: 1, paper_id: 1, paper_title: PAPER_TITLE, page: 2, section: "4. Conclusions", text: "In conclusion, a TiO2/g-C3N4 heterojunction with a band gap of 2.85 eV was obtained, delivering a hydrogen evolution rate of 1250 µmol g-1 h-1 and excellent stability over 20 h of cycling." },
      { n: 2, paper_id: 1, paper_title: PAPER_TITLE, page: 1, section: "3. Results and Discussion", text: "The TiO2/g-C3N4 heterojunction exhibits a band gap of 2.85 eV, as determined from Tauc plots. Under visible light, the hydrogen evolution rate reached 1250 µmol g-1 h-1, with an apparent quantum yield of 8.6% at 420 nm. The composite shows a photocurrent density of 0.42 mA cm-2. The Faradaic efficiency was 95% at 10 mA cm-2. The overpotential was 320 mV at 10 mA cm-2 and the Tafel slope was 58 mV dec-1." }
    ],
    note: "演示版仅内置这一条问答样例；本地完整版可对任意已入库论文作答。"
  };

  const review = {
    topic: "TiO2/g-C3N4 光催化产氢的研究进展与性能对比",
    mode: "llm",
    markdown: [
      "## 1. 研究背景",
      "光催化分解水产氢是把太阳能转化为化学燃料的直接路径。TiO2 稳定但带隙约 3.2 eV，只能吸收紫外光；g-C3N4 带隙约 2.7 eV，具备可见光响应但电荷复合严重。构建 Type-II 异质结可以同时拓宽吸收边并促进电荷分离。",
      "",
      "## 2. 性能对比",
      "| 样品 | 带隙 (eV) | 产氢速率 (µmol g⁻¹ h⁻¹) | 比表面积 (m² g⁻¹) |",
      "|---|---|---|---|",
      "| TiO2 | 3.20 | trace | 48 |",
      "| g-C3N4 | 2.70 | 210 | 12 |",
      "| TiO2/g-C3N4 | 2.85 | 1250 | 126 |",
      "",
      "复合样品的产氢速率约为 pristine g-C3N4 的 6 倍，比表面积提升到 126 m² g⁻¹，说明异质结与形貌调控共同贡献了性能提升。",
      "",
      "## 3. 关键证据",
      "Tauc plot 给出 2.85 eV 的带隙；光电流 0.42 mA cm⁻²、Tafel 斜率 58 mV dec⁻¹、10 mA cm⁻² 下过电位 320 mV，均支持更快的界面电荷转移。20 h 循环后活性保持稳定。",
      "",
      "## 4. 局限与建议",
      "现有数据缺少循环测试的具体条件与法拉第效率的误差范围；不同工作的产氢速率受光源、 sacrificial agent 与催化剂负载量影响，跨论文对比需先对齐条件。"
    ].join("\n"),
    references: [
      { n: 1, paper_id: 1, paper_title: PAPER_TITLE, page: 1, section: "3. Results and Discussion", text: "The TiO2/g-C3N4 heterojunction exhibits a band gap of 2.85 eV, as determined from Tauc plots..." },
      { n: 2, paper_id: 1, paper_title: PAPER_TITLE, page: 1, section: "3. Results and Discussion", text: "The BET surface area of the TiO2/g-C3N4 composite is 126 m2/g." },
      { n: 3, paper_id: 1, paper_title: PAPER_TITLE, page: 2, section: "4. Conclusions", text: "In conclusion, a TiO2/g-C3N4 heterojunction with a band gap of 2.85 eV was obtained..." }
    ]
  };

  const datasets = [
    {
      id: 1,
      name: "光催化产氢 · 三批次平行实验（样例）",
      rows: 3,
      columns: [
        { name: "批次", numeric: false, missing: 0 },
        { name: "带隙_eV", numeric: true, missing: 0 },
        { name: "产氢速率", numeric: true, missing: 0 },
        { name: "标准差", numeric: true, missing: 0 },
        { name: "比表面积", numeric: true, missing: 0 }
      ],
      preview: [
        ["批次 1", 2.85, 1218, 42, 124],
        ["批次 2", 2.85, 1250, 38, 126],
        ["批次 3", 2.84, 1272, 45, 129]
      ],
      cleaning_log: [
        "未发现缺失值",
        "未检测到 3σ 以外的离群点",
        "列类型：4 个数值列、1 个文本列"
      ],
      analyses: [
        {
          type: "describe",
          title: "描述统计：产氢速率（n=3）",
          table: {
            "产氢速率": { n: 3, mean: 1246.67, std: 27.15, variance: 737.33, ci_low: 1179.24, ci_high: 1314.10, rsd_percent: 2.18, ci_level: 0.95 }
          }
        }
      ]
    }
  ];

  const placeholders = {
    molecule: {
      title: "分子工具",
      desc: "SMILES 校验、2D 结构、描述符与 Lipinski 规则；结构图识别（OSRA / MolScribe）。",
      image: "assets/11-分子工具.png",
      note: "在线演示版未包含 RDKit 后端；本地完整版可直接使用。"
    },
    search: {
      title: "文献搜索",
      desc: "Crossref / OpenAlex / Semantic Scholar 三源检索、去重与引用核验。",
      image: "assets/12-文献搜索.png",
      note: "在线演示版未连接外部检索服务；本地完整版可直接使用。"
    }
  };

  return {
    version: "2026-11-30-demo",
    banner: "在线演示版 · 内置预置样例（TiO₂/g-C₃N₄ 示例论文），所有数据只读；完整功能可本地一键运行。",
    papers: [paper],
    detail: { paper: paper, doc: doc, keypoints: keypoints, si: [], parent: null, refcheck: refcheck },
    evidence: evidence,
    qa: qa,
    review: review,
    datasets: datasets,
    placeholders: placeholders,
    pageImages: { 1: "assets/page-1.png" }
  };
})();
