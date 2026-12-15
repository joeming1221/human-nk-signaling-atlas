/* Offline Interactive Human NK & Cross-Lineage Signaling Atlas */
(function (root) {
  "use strict";

  const LINEAGE_META = {
    nk: { label: "人源 NK 细胞", short: "NK 主干" },
    t: { label: "人源 T 细胞", short: "T 细胞" },
    b: { label: "人源 B 细胞", short: "B 细胞" },
    myeloid: { label: "人源髓系细胞", short: "髓系" },
  };

  const ROLE_META = {
    activating: { label: "激活型", cls: "role-activating" },
    costimulatory: { label: "共刺激型", cls: "role-costimulatory" },
    switch: { label: "双向开关型", cls: "role-switch" },
    inhibitory: { label: "抑制型", cls: "role-inhibitory" },
  };

  const SYSTEM_META = {
    tyrosine: { label: "酪氨酸模体体系", cls: "sys-tyrosine" },
    non_tyrosine: { label: "非酪氨酸模体体系", cls: "sys-non_tyrosine" },
  };

  const POLARITY_COLORS = {
    activating: { fill: "#ecfdf5", stroke: "#059669", text: "#065f46" },
    costimulatory: { fill: "#fffbeb", stroke: "#d97706", text: "#92400e" },
    switch: { fill: "#f5f3ff", stroke: "#7c3aed", text: "#5b21b6" },
    inhibitory: { fill: "#fef2f2", stroke: "#dc2626", text: "#991b1b" },
    hub: { fill: "#eff6ff", stroke: "#1d4ed8", text: "#1e3a8a" },
    effector: { fill: "#f0fdfa", stroke: "#0f766e", text: "#115e59" },
  };

  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeText(value, fallback) {
    if (typeof value === "string" && value.trim().length > 0) return value.trim();
    return fallback || "当前已检索文献未明文详述";
  }

  function getMotifMap(data) {
    const map = {};
    (data.motifs || []).forEach(function (m) {
      map[m.id] = m;
    });
    return map;
  }

  function getReceptorMap(data) {
    const map = {};
    (data.receptors || []).forEach(function (r) {
      map[r.id] = r;
    });
    return map;
  }

  function filterReceptors(data, filters) {
    const motifMap = getMotifMap(data);
    const hasExplicitLineages = Boolean(filters && Array.isArray(filters.lineages));
    if (hasExplicitLineages && filters.lineages.length === 0) return [];
    const lineages = new Set(hasExplicitLineages ? filters.lineages : []);
    const system = (filters && filters.system) || "all";
    const role = (filters && filters.role) || "all";
    const motifId = (filters && filters.motifId) || "all";
    const query = ((filters && filters.query) || "").trim().toLowerCase();

    return (data.receptors || []).filter(function (rec) {
      if (hasExplicitLineages && !lineages.has(rec.lineage)) return false;
      if (role !== "all" && rec.role !== role) return false;
      if (motifId !== "all" && !(rec.motif_ids || []).includes(motifId)) return false;
      if (system !== "all") {
        const hasSystem = (rec.motif_ids || []).some(function (mid) {
          return motifMap[mid] && motifMap[mid].system === system;
        });
        if (!hasSystem) return false;
      }
      if (query) {
        const motifNames = (rec.motif_ids || [])
          .map(function (mid) {
            return motifMap[mid] ? motifMap[mid].name + " " + motifMap[mid].chinese_name : mid;
          })
          .join(" ");
        const haystack = [
          rec.name,
          rec.chinese_name,
          rec.adaptor_coupling,
          rec.expression_context,
          rec.evidence_summary,
          (rec.human_ligands || []).join(" "),
          (rec.signaling_steps || []).join(" "),
          (rec.pmids || []).join(" "),
          motifNames,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function buildCrossLineageMatrix(data) {
    return (data.motifs || []).map(function (motif) {
      const cells = { nk: [], t: [], b: [], myeloid: [] };
      (data.receptors || []).forEach(function (rec) {
        if ((rec.motif_ids || []).includes(motif.id) && cells[rec.lineage]) {
          cells[rec.lineage].push(rec);
        }
      });
      return { motif: motif, cells: cells };
    });
  }

  function getConnectedSubgraph(diagram, startNodeId) {
    const nodeIds = new Set();
    const edgeIds = new Set();
    if (!diagram || !startNodeId) return { nodeIds: nodeIds, edgeIds: edgeIds };

    const validNodes = new Set((diagram.nodes || []).map(function (n) { return n.id; }));
    if (!validNodes.has(startNodeId)) return { nodeIds: nodeIds, edgeIds: edgeIds };

    nodeIds.add(startNodeId);

    // Traverse downstream
    const downQueue = [startNodeId];
    const downVisited = new Set([startNodeId]);
    while (downQueue.length > 0) {
      const cur = downQueue.shift();
      (diagram.edges || []).forEach(function (edge) {
        if (edge.from === cur) {
          edgeIds.add(edge.id);
          nodeIds.add(edge.to);
          if (!downVisited.has(edge.to)) {
            downVisited.add(edge.to);
            downQueue.push(edge.to);
          }
        }
      });
    }

    // Traverse upstream
    const upQueue = [startNodeId];
    const upVisited = new Set([startNodeId]);
    while (upQueue.length > 0) {
      const cur = upQueue.shift();
      (diagram.edges || []).forEach(function (edge) {
        if (edge.to === cur) {
          edgeIds.add(edge.id);
          nodeIds.add(edge.from);
          if (!upVisited.has(edge.from)) {
            upVisited.add(edge.from);
            upQueue.push(edge.from);
          }
        }
      });
    }

    return { nodeIds: nodeIds, edgeIds: edgeIds };
  }

  function renderEvidenceCardsHtml(data, pmids) {
    const refs = data.references || {};
    const list = (pmids || []).filter(function (p) { return Boolean(refs[p]); });
    if (list.length === 0) {
      return '<p class="muted">当前已检索文献未明文详述</p>';
    }
    return list
      .map(function (pid) {
        const ref = refs[pid];
        const isOa = ref.source_type === "pmc_oa_fulltext";
        const badgeCls = isOa ? "src-oa" : "src-abs";
        const badgeTxt = isOa ? "PMC OA 全文核验" : "PubMed 摘要核验";
        return (
          '<div class="evidence-card">' +
          '<div class="evidence-card-top">' +
          '<a href="' + escapeHtml(ref.url) + '" target="_blank" rel="noopener noreferrer"><strong>PMID: ' + escapeHtml(ref.pmid) + ' ↗</strong></a>' +
          '<span class="src-badge ' + badgeCls + '">' + badgeTxt + "</span>" +
          "</div>" +
          '<div class="evidence-title">' + escapeHtml(ref.title) + "</div>" +
          '<div class="evidence-meta">' + escapeHtml(ref.journal) + " · " + escapeHtml(ref.pubdate) + " · " + escapeHtml(ref.authors) + "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderReceptorDetailHtml(data, rec) {
    if (!rec) {
      return '<div class="inspector-empty"><h3>点击左侧受体或模体</h3><p>查看人源配体、跨膜接头、胞内模体保守序列、信号级联与可跳转的 PubMed 原文证据。</p></div>';
    }
    const fallback = (data.meta && data.meta.fallback_label) || "当前已检索文献未明文详述";
    const motifMap = getMotifMap(data);
    const recMap = getReceptorMap(data);
    const linMeta = LINEAGE_META[rec.lineage] || { label: rec.lineage, short: rec.lineage };
    const roleMeta = ROLE_META[rec.role] || { label: rec.role, cls: "" };

    const motifButtons = (rec.motif_ids || [])
      .map(function (mid) {
        const m = motifMap[mid];
        const label = m ? m.name + "（" + m.chinese_name + "）" : mid;
        return '<button type="button" class="clickable-chip" data-inspect-motif="' + escapeHtml(mid) + '">' + escapeHtml(label) + "</button>";
      })
      .join(" ");

    const pairedHtml =
      rec.paired_with && rec.paired_with.length > 0
        ? '<div class="detail-block"><h4>配对正反调控受体</h4><div class="pill-wrap">' +
          rec.paired_with
            .map(function (pid) {
              const p = recMap[pid];
              return p
                ? '<button type="button" class="clickable-chip" data-inspect-receptor="' + escapeHtml(pid) + '">' + escapeHtml(p.name) + "（" + escapeHtml((ROLE_META[p.role] || {}).label || p.role) + "）</button>"
                : "";
            })
            .join("") +
          "</div></div>"
        : "";

    const pathwayBtn =
      rec.pathway_diagram_id && rec.pathway_node_ids && rec.pathway_node_ids.length > 0
        ? '<button type="button" class="btn-primary" data-jump-pathway="' +
          escapeHtml(rec.pathway_diagram_id) +
          '" data-jump-node="' +
          escapeHtml(rec.pathway_node_ids[0]) +
          '">在视图②通路图中高亮定位 ↗</button>'
        : "";

    const stepsHtml = (rec.signaling_steps || [])
      .map(function (step) {
        return "<li>" + escapeHtml(step) + "</li>";
      })
      .join("");

    return (
      '<div class="detail-header">' +
      '<div class="tag-row">' +
      '<span class="lineage-chip ' + (rec.lineage === "nk" ? "lin-nk" : "") + '">' + escapeHtml(linMeta.label) + "</span>" +
      '<span class="mini-badge ' + roleMeta.cls + '">' + escapeHtml(roleMeta.label) + "</span>" +
      "</div>" +
      "<h2>" + escapeHtml(rec.name) + "</h2>" +
      '<p class="detail-sub">' + escapeHtml(safeText(rec.chinese_name, fallback)) + "</p>" +
      (pathwayBtn ? '<div class="detail-actions">' + pathwayBtn + "</div>" : "") +
      "</div>" +
      '<div class="detail-block"><h4>表达语境（仅人源）</h4><p>' + escapeHtml(safeText(rec.expression_context, fallback)) + "</p></div>" +
      '<div class="detail-block"><h4>人源配体</h4><p>' + escapeHtml((rec.human_ligands || []).join("；") || fallback) + "</p></div>" +
      '<div class="detail-block"><h4>跨膜偶联 / 接头蛋白</h4><p>' + escapeHtml(safeText(rec.adaptor_coupling, fallback)) + "</p></div>" +
      '<div class="detail-block"><h4>挂载胞内模体（点击查看模体机理）</h4><div class="pill-wrap">' + motifButtons + "</div></div>" +
      pairedHtml +
      '<div class="detail-block"><h4>核心信号通路级联</h4><ol class="step-list">' + stepsHtml + "</ol></div>" +
      '<div class="detail-block"><h4>下游效应输出</h4><p>' + escapeHtml(safeText(rec.downstream_effects, fallback)) + "</p></div>" +
      '<div class="detail-block"><h4>跨细胞谱系对比</h4><p>' + escapeHtml(safeText(rec.cross_lineage_comparison, fallback)) + "</p></div>" +
      '<div class="detail-block"><h4>核验要点摘要</h4><p>' + escapeHtml(safeText(rec.evidence_summary, fallback)) + "</p></div>" +
      '<div class="detail-block"><h4>PubMed 原始文献证据（' + (rec.pmids || []).length + " 篇）</h4>" + renderEvidenceCardsHtml(data, rec.pmids) + "</div>"
    );
  }

  function renderMotifDetailHtml(data, motif) {
    if (!motif) return renderReceptorDetailHtml(data, null);
    const sysMeta = SYSTEM_META[motif.system] || { label: motif.system, cls: "" };
    const crossList = ["nk", "t", "b", "myeloid"]
      .map(function (lin) {
        const note = (motif.cross_lineage_notes && motif.cross_lineage_notes[lin]) || "该谱系无经典代表";
        return "<li><strong>" + escapeHtml(LINEAGE_META[lin].label) + "：</strong>" + escapeHtml(note) + "</li>";
      })
      .join("");

    return (
      '<div class="detail-header">' +
      '<div class="tag-row"><span class="sys-tag ' + sysMeta.cls + '">' + escapeHtml(sysMeta.label) + "</span></div>" +
      "<h2>" + escapeHtml(motif.name) + "</h2>" +
      '<p class="detail-sub">' + escapeHtml(motif.chinese_name) + "</p>" +
      '<div class="detail-actions"><button type="button" class="clickable-chip" data-filter-by-motif="' + escapeHtml(motif.id) + '">筛选所有挂载该模体的受体</button></div>' +
      "</div>" +
      '<div class="detail-block"><h4>文献核实保守序列 / 结构特征</h4><p><span class="seq-chip">' + escapeHtml(motif.consensus_sequence) + "</span></p></div>" +
      '<div class="detail-block"><h4>触发与偶联机制</h4><p>' + escapeHtml(motif.trigger_mechanism) + "</p></div>" +
      '<div class="detail-block"><h4>近端关键效应分子</h4><p>' + escapeHtml((motif.proximal_effectors || []).join("、")) + "</p></div>" +
      '<div class="detail-block"><h4>信号通路核心摘要</h4><p>' + escapeHtml(motif.pathway_summary) + "</p></div>" +
      '<div class="detail-block"><h4>跨免疫细胞谱系分布对比</h4><ul class="step-list">' + crossList + "</ul></div>" +
      '<div class="detail-block"><h4>PubMed 原始文献证据（' + (motif.pmids || []).length + " 篇）</h4>" + renderEvidenceCardsHtml(data, motif.pmids) + "</div>"
    );
  }

  function renderNodeDetailHtml(data, diagram, node) {
    if (!node) {
      return '<div class="inspector-empty"><h3>点击通路图中的任意节点</h3><p>自动高亮该节点的完整上下游因果链，并展示对应的人源机制说明与 PubMed 文献卡片。</p></div>';
    }
    const relatedEdges = (diagram.edges || []).filter(function (e) {
      return e.from === node.id || e.to === node.id;
    });
    const nodeMap = {};
    (diagram.nodes || []).forEach(function (n) { nodeMap[n.id] = n; });

    const edgeLines = relatedEdges
      .map(function (e) {
        const dir = e.from === node.id ? "下游 → " + escapeHtml((nodeMap[e.to] || {}).label || e.to) : "上游 ← " + escapeHtml((nodeMap[e.from] || {}).label || e.from);
        const relTag = e.relation === "inhibits" ? "【抑制/截断】" : "【传递/招募】";
        return "<li>" + relTag + " " + dir + "（" + escapeHtml(e.label) + "）</li>";
      })
      .join("");

    const linkedReceptors = (data.receptors || []).filter(function (r) {
      return r.pathway_diagram_id === diagram.id && (r.pathway_node_ids || []).includes(node.id);
    });
    const recPills =
      linkedReceptors.length > 0
        ? '<div class="detail-block"><h4>涉及的人源 NK 受体（点击跳转详情）</h4><div class="pill-wrap">' +
          linkedReceptors
            .map(function (r) {
              return '<button type="button" class="clickable-chip" data-jump-receptor="' + escapeHtml(r.id) + '">' + escapeHtml(r.name) + "</button>";
            })
            .join("") +
          "</div></div>"
        : "";

    const pmidSet = new Set(node.pmids || []);
    relatedEdges.forEach(function (e) {
      (e.pmids || []).forEach(function (p) { pmidSet.add(p); });
    });

    return (
      '<div class="detail-header">' +
      '<div class="tag-row"><span class="sys-tag sys-tyrosine">' + escapeHtml(diagram.title) + "</span></div>" +
      "<h2>" + escapeHtml(node.label) + "</h2>" +
      '<p class="detail-sub">' + escapeHtml(node.sublabel) + "</p>" +
      "</div>" +
      '<div class="detail-block"><h4>节点分子机制</h4><p>' + escapeHtml(node.description) + "</p></div>" +
      '<div class="detail-block"><h4>直接因果连接</h4><ul class="step-list">' + (edgeLines || "<li>末端效应输出节点</li>") + "</ul></div>" +
      recPills +
      '<div class="detail-block"><h4>关联 PubMed 文献证据</h4>' + renderEvidenceCardsHtml(data, Array.from(pmidSet)) + "</div>"
    );
  }

  // Export pure functions for Node automated tests
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      filterReceptors: filterReceptors,
      buildCrossLineageMatrix: buildCrossLineageMatrix,
      getConnectedSubgraph: getConnectedSubgraph,
      renderReceptorDetailHtml: renderReceptorDetailHtml,
      renderMotifDetailHtml: renderMotifDetailHtml,
      renderNodeDetailHtml: renderNodeDetailHtml,
      escapeHtml: escapeHtml,
    };
  }

  // Browser UI Controller
  if (typeof document === "undefined") return;

  function bootApp() {
    const data = root.ATLAS_DATA;
    if (!data) {
      document.body.innerHTML = '<div style="padding:40px;font-family:sans-serif;"><h2>数据未加载</h2><p>请确认 ../data/atlas_data.js 与本页面处于正确目录位置。</p></div>';
      return;
    }

    const state = {
      view: "explorer",
      filters: {
        lineages: ["nk"],
        system: "all",
        role: "all",
        motifId: "all",
        query: "",
      },
      groupBy: "motif",
      selectedType: "receptor",
      selectedId: data.receptors[0] ? data.receptors[0].id : null,
      diagramId: "tyrosine_integration",
      selectedNodeId: "n_vav1",
      matrixInspectType: "receptor",
      matrixInspectId: data.receptors[0] ? data.receptors[0].id : null,
      refSource: "all",
      refQuery: "",
    };

    const motifMap = getMotifMap(data);
    const recMap = getReceptorMap(data);

    function switchView(viewName) {
      state.view = viewName;
      document.querySelectorAll(".nav-tab").forEach(function (btn) {
        const active = btn.dataset.view === viewName;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
      document.querySelectorAll(".view-section").forEach(function (sec) {
        sec.classList.toggle("active", sec.id === "view-" + viewName);
      });
      if (viewName === "pathway") renderPathwayView();
      if (viewName === "matrix") renderMatrixView();
      if (viewName === "references") renderReferencesView();
    }

    function renderMotifFilterPills() {
      const container = document.getElementById("filter-motif");
      const pills = ['<button type="button" class="pill ' + (state.filters.motifId === "all" ? "active" : "") + '" data-motif="all">全部模体</button>'];
      data.motifs.forEach(function (m) {
        const active = state.filters.motifId === m.id ? "active" : "";
        pills.push('<button type="button" class="pill ' + active + '" data-motif="' + escapeHtml(m.id) + '">' + escapeHtml(m.name) + "</button>");
      });
      container.innerHTML = pills.join("");
    }

    function renderExplorerInspector() {
      const el = document.getElementById("explorer-inspector");
      if (state.selectedType === "motif") {
        el.innerHTML = renderMotifDetailHtml(data, motifMap[state.selectedId]);
      } else {
        el.innerHTML = renderReceptorDetailHtml(data, recMap[state.selectedId]);
      }
    }

    function renderExplorer() {
      const matched = filterReceptors(data, state.filters);
      const stats = document.getElementById("explorer-stats");
      stats.textContent = "当前命中 " + matched.length + " / " + data.receptors.length + " 个代表受体（含 " + data.motifs.length + " 类胞内模体 · " + Object.keys(data.references).length + " 篇核验 PubMed 文献）";

      const container = document.getElementById("receptor-groups-container");
      if (matched.length === 0) {
        container.innerHTML =
          '<div class="empty-state">' +
          "<h3>当前筛选条件下暂无匹配受体</h3>" +
          "<p>例如某些胞内模体（如 hemITAM、TIR 结构域）在特定谱系中无经典代表，或搜索词未命中。可以切换谱系或一键重置筛选。</p>" +
          '<button type="button" class="btn-primary" id="btn-empty-reset">一键重置全部筛选</button>' +
          "</div>";
        const resetBtn = document.getElementById("btn-empty-reset");
        if (resetBtn) resetBtn.addEventListener("click", resetFilters);
        renderExplorerInspector();
        return;
      }

      const activeRec = state.selectedType === "receptor" ? recMap[state.selectedId] : null;
      const peerMotifs = new Set(activeRec ? activeRec.motif_ids : state.selectedType === "motif" ? [state.selectedId] : []);

      function cardHtml(rec) {
        const isSelected = state.selectedType === "receptor" && state.selectedId === rec.id;
        const isPeer = !isSelected && peerMotifs.size > 0 && rec.motif_ids.some(function (mid) { return peerMotifs.has(mid); });
        const roleMeta = ROLE_META[rec.role] || { label: rec.role, cls: "" };
        const linMeta = LINEAGE_META[rec.lineage] || { short: rec.lineage };
        const motifTags = rec.motif_ids
          .map(function (mid) {
            return '<span class="mini-badge motif-tag">' + escapeHtml(motifMap[mid] ? motifMap[mid].name : mid) + "</span>";
          })
          .join("");
        return (
          '<article class="rec-card ' + roleMeta.cls + (isSelected ? " selected" : "") + (isPeer ? " peer-highlight" : "") + '" data-rec-id="' + escapeHtml(rec.id) + '" tabindex="0">' +
          '<div class="rec-card-top">' +
          '<span class="rec-name">' + escapeHtml(rec.name) + "</span>" +
          '<span class="lineage-chip ' + (rec.lineage === "nk" ? "lin-nk" : "") + '">' + escapeHtml(linMeta.short) + "</span>" +
          "</div>" +
          '<div class="rec-cn">' + escapeHtml(rec.chinese_name) + "</div>" +
          '<div class="rec-ligand">配体：' + escapeHtml((rec.human_ligands || []).join("；")) + "</div>" +
          '<div class="tag-row">' +
          '<span class="mini-badge ' + roleMeta.cls + '">' + escapeHtml(roleMeta.label) + "</span>" +
          motifTags +
          "</div>" +
          "</article>"
        );
      }

      const blocks = [];
      if (state.groupBy === "motif") {
        data.motifs.forEach(function (motif) {
          const recs = matched.filter(function (r) { return r.motif_ids.includes(motif.id); });
          if (recs.length === 0) return;
          const sysMeta = SYSTEM_META[motif.system] || { label: motif.system, cls: "" };
          blocks.push(
            '<div class="group-block">' +
            '<div class="group-head">' +
            '<div class="group-head-left">' +
            '<button type="button" class="group-title-btn" data-inspect-motif="' + escapeHtml(motif.id) + '">' + escapeHtml(motif.name) + " · " + escapeHtml(motif.chinese_name) + "</button>" +
            '<span class="sys-tag ' + sysMeta.cls + '">' + escapeHtml(sysMeta.label) + "</span>" +
            '<span class="seq-chip">' + escapeHtml(motif.consensus_sequence) + "</span>" +
            "</div>" +
            '<span class="muted">' + recs.length + " 个受体</span>" +
            "</div>" +
            '<div class="cards-grid">' + recs.map(cardHtml).join("") + "</div>" +
            "</div>"
          );
        });
      } else {
        ["activating", "costimulatory", "switch", "inhibitory"].forEach(function (roleKey) {
          const recs = matched.filter(function (r) { return r.role === roleKey; });
          if (recs.length === 0) return;
          const roleMeta = ROLE_META[roleKey];
          blocks.push(
            '<div class="group-block">' +
            '<div class="group-head">' +
            '<div class="group-head-left">' +
            '<span class="mini-badge ' + roleMeta.cls + '">' + escapeHtml(roleMeta.label) + "</span>" +
            "<strong>" + escapeHtml(roleMeta.label) + "受体组</strong>" +
            "</div>" +
            '<span class="muted">' + recs.length + " 个受体</span>" +
            "</div>" +
            '<div class="cards-grid">' + recs.map(cardHtml).join("") + "</div>" +
            "</div>"
          );
        });
      }

      container.innerHTML = blocks.join("");
      renderExplorerInspector();
    }

    function renderPathwayView() {
      const diag = data.pathways[state.diagramId];
      if (!diag) return;

      document.querySelectorAll("#pathway-subtabs .subtab-btn").forEach(function (btn) {
        btn.classList.toggle("active", btn.dataset.diagram === state.diagramId);
      });
      document.getElementById("pathway-title").textContent = diag.title;
      document.getElementById("pathway-subtitle").textContent = diag.subtitle;

      const nodeMap = {};
      diag.nodes.forEach(function (n) { nodeMap[n.id] = n; });
      const activeNode = state.selectedNodeId && nodeMap[state.selectedNodeId] ? nodeMap[state.selectedNodeId] : null;
      const sub = activeNode ? getConnectedSubgraph(diag, activeNode.id) : { nodeIds: new Set(), edgeIds: new Set() };
      const hasSel = Boolean(activeNode);

      const boxW = 186;
      const boxH = 60;
      const hlEdges = diag.edges.filter(function (e) { return hasSel && sub.edgeIds.has(e.id); });
      const hlIndexMap = {};
      hlEdges.forEach(function (e, i) { hlIndexMap[e.id] = i; });
      const staggerTs = [0.34, 0.52, 0.68, 0.42, 0.60];

      const edgesSvg = diag.edges
        .map(function (e) {
          const src = nodeMap[e.from];
          const dst = nodeMap[e.to];
          if (!src || !dst) return "";
          const isInh = e.relation === "inhibits";
          const hl = hasSel && sub.edgeIds.has(e.id);
          const dim = hasSel && !hl;
          const x1 = src.x;
          const y1 = src.y + boxH / 2;
          const x2 = dst.x;
          const y2 = dst.y - boxH / 2;
          let d;
          let mx;
          let my;
          if (Math.abs(src.y - dst.y) < 20) {
            const leftToRight = src.x < dst.x;
            const sx = leftToRight ? src.x + boxW / 2 : src.x - boxW / 2;
            const ex = leftToRight ? dst.x - boxW / 2 : dst.x + boxW / 2;
            const cy = src.y - 34;
            d = "M " + sx + " " + src.y + " Q " + (sx + ex) / 2 + " " + cy + " " + ex + " " + dst.y;
            mx = (sx + ex) / 2;
            my = src.y - 24;
          } else {
            const midY = (y1 + y2) / 2;
            d = "M " + x1 + " " + y1 + " C " + x1 + " " + midY + ", " + x2 + " " + midY + ", " + x2 + " " + y2;
            const t = hl ? staggerTs[hlIndexMap[e.id] % staggerTs.length] : 0.5;
            const mt = 1 - t;
            mx = mt * mt * mt * x1 + 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t * t * t * x2;
            my = mt * mt * mt * y1 + 3 * mt * mt * t * midY + 3 * mt * t * t * midY + t * t * t * y2;
          }
          const stroke = isInh ? "#dc2626" : hl ? "#1d4ed8" : "#64748b";
          const dash = isInh ? ' stroke-dasharray="6 4"' : "";
          const marker = isInh ? ' marker-end="url(#tbar-inh)"' : hl ? ' marker-end="url(#arrow-hl)"' : ' marker-end="url(#arrow-std)"';
          const cls = "svg-edge" + (hl ? " highlighted" : "") + (dim ? " dimmed" : "");
          return (
            '<g class="' + cls + '">' +
            '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (hl ? 2.6 : 1.7) + '"' + dash + marker + " />" +
            (hl
              ? '<rect x="' + (mx - 68) + '" y="' + (my - 10) + '" width="136" height="19" rx="4" fill="#ffffff" stroke="' + stroke + '" stroke-width="0.9" opacity="0.97" />' +
                '<text x="' + mx + '" y="' + (my + 3.5) + '" text-anchor="middle" font-size="10.2" font-weight="600" fill="' + stroke + '">' + escapeHtml(e.label) + "</text>"
              : "") +
            "</g>"
          );
        })
        .join("");

      const nodesSvg = diag.nodes
        .map(function (n) {
          const pal = POLARITY_COLORS[n.polarity] || POLARITY_COLORS.hub;
          const isActive = activeNode && activeNode.id === n.id;
          const isInSub = !hasSel || sub.nodeIds.has(n.id);
          const cls = "svg-node" + (isActive ? " active" : "") + (!isInSub ? " dimmed" : "");
          const rx = n.x - boxW / 2;
          const ry = n.y - boxH / 2;
          return (
            '<g class="' + cls + '" data-node-id="' + escapeHtml(n.id) + '" role="button" tabindex="0">' +
            '<rect x="' + rx + '" y="' + ry + '" width="' + boxW + '" height="' + boxH + '" rx="9" fill="' + pal.fill + '" stroke="' + (isActive ? "#0f172a" : pal.stroke) + '" stroke-width="' + (isActive ? 2.8 : 1.6) + '" />' +
            '<text x="' + n.x + '" y="' + (n.y - 5) + '" text-anchor="middle" font-size="11.8" font-weight="700" fill="' + pal.text + '">' + escapeHtml(n.label) + "</text>" +
            '<text x="' + n.x + '" y="' + (n.y + 14) + '" text-anchor="middle" font-size="10" fill="#475569">' + escapeHtml(n.sublabel) + "</text>" +
            "</g>"
          );
        })
        .join("");

      const isSixLayer = state.diagramId === "tyrosine_integration";
      const vbWidth = 1320;
      const vbHeight = isSixLayer ? 840 : 620;
      const layerBands = isSixLayer
        ? '<g opacity="0.62" font-size="11" font-weight="700" fill="#64748b">' +
          '<line x1="12" y1="142" x2="1308" y2="142" stroke="#e2e8f0" stroke-dasharray="4 4" />' +
          '<line x1="12" y1="278" x2="1308" y2="278" stroke="#e2e8f0" stroke-dasharray="4 4" />' +
          '<line x1="12" y1="422" x2="1308" y2="422" stroke="#e2e8f0" stroke-dasharray="4 4" />' +
          '<line x1="12" y1="568" x2="1308" y2="568" stroke="#e2e8f0" stroke-dasharray="4 4" />' +
          '<line x1="12" y1="708" x2="1308" y2="708" stroke="#e2e8f0" stroke-dasharray="4 4" />' +
          '<text x="16" y="30">L1 膜表面受体层</text>' +
          '<text x="16" y="160">L2 胞内模体与近端激酶 / 磷酸酶层</text>' +
          '<text x="16" y="298">L3 上游整合支架与并行分支层（LAT/NTAL vs. SLP-76 Y128/Y113 vs. PI3K-Akt）</text>' +
          '<text x="16" y="442">L4 核心激活开关检查点（Vav1 突破 c-Cbl）与突触拆解层（c-Abl → Crk）</text>' +
          '<text x="16" y="586">L5 下游效应执行枢纽层（PLC-γ1/2 · EVL/F-actin · NF-κB p65）</text>' +
          '<text x="16" y="726">L6 最终 NK 细胞效应输出层</text>' +
          "</g>"
        : '<g opacity="0.62" font-size="11" font-weight="700" fill="#64748b">' +
          '<line x1="12" y1="148" x2="1308" y2="148" stroke="#e2e8f0" stroke-dasharray="4 4" />' +
          '<line x1="12" y1="302" x2="1308" y2="302" stroke="#e2e8f0" stroke-dasharray="4 4" />' +
          '<line x1="12" y1="466" x2="1308" y2="466" stroke="#e2e8f0" stroke-dasharray="4 4" />' +
          '<text x="16" y="32">L1 膜表面 / 内体受体层</text>' +
          '<text x="16" y="168">L2 非酪氨酸胞内模体与近端接头层</text>' +
          '<text x="16" y="322">L3 泛素化 / 抗病毒核心信号枢纽层</text>' +
          '<text x="16" y="486">L4 下游免疫效应输出层</text>' +
          "</g>";

      document.getElementById("pathway-svg-wrap").innerHTML =
        '<svg class="pathway-svg" viewBox="0 0 ' + vbWidth + " " + vbHeight + '">' +
        "<defs>" +
        '<marker id="arrow-std" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" /></marker>' +
        '<marker id="arrow-hl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" /></marker>' +
        '<marker id="tbar-inh" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="8" markerHeight="8" orient="auto"><line x1="6" y1="1" x2="6" y2="9" stroke="#dc2626" stroke-width="2.4" /></marker>' +
        "</defs>" +
        layerBands +
        edgesSvg +
        nodesSvg +
        "</svg>";

      document.getElementById("pathway-inspector").innerHTML = renderNodeDetailHtml(data, diag, activeNode);

      // Render collapsible integration & education modules
      const modHtml = (data.integration_modules || [])
        .map(function (mod, idx) {
          const pts = (mod.key_points || []).map(function (pt) { return "<li>" + escapeHtml(pt) + "</li>"; }).join("");
          const links = (mod.pmids || [])
            .map(function (p) {
              return '<a href="https://pubmed.ncbi.nlm.nih.gov/' + escapeHtml(p) + '/" target="_blank" rel="noopener noreferrer">PMID:' + escapeHtml(p) + "</a>";
            })
            .join(" · ");
          return (
            '<details class="module-details"' + (idx === 0 ? " open" : "") + ">" +
            "<summary>" + escapeHtml(mod.title) + "</summary>" +
            '<div class="module-body">' +
            "<p>" + escapeHtml(mod.summary) + "</p>" +
            "<ul>" + pts + "</ul>" +
            '<div class="evidence-meta">核验文献：' + links + "</div>" +
            "</div>" +
            "</details>"
          );
        })
        .join("");
      document.getElementById("integration-modules-list").innerHTML = modHtml;
    }

    function renderMatrixView() {
      const matrix = buildCrossLineageMatrix(data);
      const tbody = document.getElementById("cross-lineage-tbody");
      tbody.innerHTML = matrix
        .map(function (row) {
          const m = row.motif;
          const sysMeta = SYSTEM_META[m.system] || { label: m.system, cls: "" };
          const cellsHtml = ["nk", "t", "b", "myeloid"]
            .map(function (lin) {
              const recs = row.cells[lin] || [];
              if (recs.length === 0) {
                return '<td><span class="cell-empty-note">该谱系无经典代表</span></td>';
              }
              return (
                '<td><div class="matrix-cell-pills">' +
                recs
                  .map(function (r) {
                    const roleMeta = ROLE_META[r.role] || { label: r.role, cls: "" };
                    return (
                      '<button type="button" class="matrix-rec-btn ' + roleMeta.cls + '" data-matrix-rec="' + escapeHtml(r.id) + '">' +
                      "<strong>" + escapeHtml(r.name) + "</strong><br/><span class=\"muted\">" + escapeHtml(roleMeta.label) + "</span>" +
                      "</button>"
                    );
                  })
                  .join("") +
                "</div></td>"
              );
            })
            .join("");

          return (
            "<tr>" +
            "<td>" +
            '<div><span class="sys-tag ' + sysMeta.cls + '">' + escapeHtml(sysMeta.label) + "</span></div>" +
            '<button type="button" class="matrix-motif-btn" data-matrix-motif="' + escapeHtml(m.id) + '">' + escapeHtml(m.name) + "（" + escapeHtml(m.chinese_name) + "）</button>" +
            '<div style="margin-top:4px;"><span class="seq-chip">' + escapeHtml(m.consensus_sequence) + "</span></div>" +
            "</td>" +
            cellsHtml +
            "</tr>"
          );
        })
        .join("");

      const inspector = document.getElementById("matrix-inspector");
      if (state.matrixInspectType === "motif") {
        inspector.innerHTML = renderMotifDetailHtml(data, motifMap[state.matrixInspectId]);
      } else {
        inspector.innerHTML = renderReceptorDetailHtml(data, recMap[state.matrixInspectId]);
      }
    }

    function renderReferencesView() {
      const refs = Object.values(data.references || {}).sort(function (a, b) {
        return String(b.pubdate || "").localeCompare(String(a.pubdate || "")) || String(b.pmid).localeCompare(String(a.pmid));
      });
      const q = state.refQuery.trim().toLowerCase();
      const filtered = refs.filter(function (ref) {
        if (state.refSource !== "all" && ref.source_type !== state.refSource) return false;
        if (q) {
          const hay = [ref.pmid, ref.title, ref.journal, ref.authors, ref.pubdate, (ref.supported_topics || []).join(" ")].join(" ").toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      const oaCount = refs.filter(function (r) { return r.source_type === "pmc_oa_fulltext"; }).length;
      document.getElementById("refs-summary").textContent =
        "共收录 " + refs.length + " 篇本地缓存核验的 PubMed 文献（其中 " + oaCount + " 篇完成 PMC Open Access 全文核验）；当前展示 " + filtered.length + " 篇。";

      const list = document.getElementById("refs-list");
      if (filtered.length === 0) {
        list.innerHTML = '<div class="empty-state"><h3>没有匹配的文献记录</h3><p>请更换关键词或重置来源筛选。</p></div>';
        return;
      }
      list.innerHTML = filtered
        .map(function (ref) {
          const isOa = ref.source_type === "pmc_oa_fulltext";
          const topics = (ref.supported_topics || [])
            .map(function (t) { return '<span class="mini-badge motif-tag">' + escapeHtml(t) + "</span>"; })
            .join("");
          return (
            '<article class="ref-card">' +
            '<div class="evidence-card-top">' +
            '<a href="' + escapeHtml(ref.url) + '" target="_blank" rel="noopener noreferrer"><strong>PMID: ' + escapeHtml(ref.pmid) + " ↗</strong></a>" +
            '<span class="src-badge ' + (isOa ? "src-oa" : "src-abs") + '">' + (isOa ? "PMC OA 全文" : "PubMed 摘要") + "</span>" +
            "</div>" +
            '<div class="ref-title">' + escapeHtml(ref.title) + "</div>" +
            '<div class="ref-meta">' + escapeHtml(ref.pubdate) + " · <em>" + escapeHtml(ref.journal) + "</em> · " + escapeHtml(ref.authors) + "</div>" +
            '<div class="tag-row">' + topics + "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    function resetFilterControlsFromState() {
      document.getElementById("global-search").value = state.filters.query;
      document.querySelectorAll('input[name="lineage"]').forEach(function (cb) {
        cb.checked = state.filters.lineages.includes(cb.value);
      });
      document.querySelectorAll("#filter-system .seg-btn").forEach(function (b) {
        b.classList.toggle("active", b.dataset.system === state.filters.system);
      });
      document.querySelectorAll("#filter-role .pill").forEach(function (b) {
        b.classList.toggle("active", b.dataset.role === state.filters.role);
      });
      renderMotifFilterPills();
    }

    function ensureReceptorVisible(rid) {
      const r = recMap[rid];
      if (!r) return;
      if (!state.filters.lineages.includes(r.lineage)) {
        state.filters.lineages.push(r.lineage);
      }
      const curHits = filterReceptors(data, state.filters);
      if (!curHits.some(function (item) { return item.id === rid; })) {
        state.filters.system = "all";
        state.filters.role = "all";
        state.filters.motifId = "all";
        state.filters.query = "";
      }
      resetFilterControlsFromState();
    }

    function resetFilters() {
      state.filters = { lineages: ["nk"], system: "all", role: "all", motifId: "all", query: "" };
      resetFilterControlsFromState();
      renderExplorer();
    }

    // Event wiring
    document.querySelectorAll(".nav-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        switchView(tab.dataset.view);
      });
    });

    document.getElementById("global-search").addEventListener("input", function (ev) {
      state.filters.query = ev.target.value;
      if (state.view !== "explorer") switchView("explorer");
      renderExplorer();
    });

    document.getElementById("btn-clear-search").addEventListener("click", function () {
      state.filters.query = "";
      document.getElementById("global-search").value = "";
      renderExplorer();
    });

    document.getElementById("btn-reset-filters").addEventListener("click", resetFilters);

    document.getElementById("btn-select-all-lineages").addEventListener("click", function () {
      state.filters.lineages = ["nk", "t", "b", "myeloid"];
      document.querySelectorAll('input[name="lineage"]').forEach(function (cb) { cb.checked = true; });
      renderExplorer();
    });

    document.querySelectorAll('input[name="lineage"]').forEach(function (cb) {
      cb.addEventListener("change", function () {
        const checked = Array.from(document.querySelectorAll('input[name="lineage"]:checked')).map(function (c) { return c.value; });
        state.filters.lineages = checked;
        renderExplorer();
      });
    });

    document.getElementById("filter-system").addEventListener("click", function (ev) {
      const btn = ev.target.closest(".seg-btn");
      if (!btn) return;
      state.filters.system = btn.dataset.system;
      document.querySelectorAll("#filter-system .seg-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
      renderExplorer();
    });

    document.getElementById("filter-role").addEventListener("click", function (ev) {
      const btn = ev.target.closest(".pill");
      if (!btn) return;
      state.filters.role = btn.dataset.role;
      document.querySelectorAll("#filter-role .pill").forEach(function (b) { b.classList.toggle("active", b === btn); });
      renderExplorer();
    });

    document.getElementById("filter-motif").addEventListener("click", function (ev) {
      const btn = ev.target.closest(".pill");
      if (!btn) return;
      state.filters.motifId = btn.dataset.motif;
      renderMotifFilterPills();
      if (btn.dataset.motif !== "all") {
        state.selectedType = "motif";
        state.selectedId = btn.dataset.motif;
      }
      renderExplorer();
    });

    document.getElementById("group-by-toggle").addEventListener("click", function (ev) {
      const btn = ev.target.closest(".seg-btn");
      if (!btn) return;
      state.groupBy = btn.dataset.group;
      document.querySelectorAll("#group-by-toggle .seg-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
      renderExplorer();
    });

    // Delegated clicks inside main app
    document.querySelector(".app-main").addEventListener("click", function (ev) {
      const recCard = ev.target.closest(".rec-card");
      if (recCard) {
        state.selectedType = "receptor";
        state.selectedId = recCard.dataset.recId;
        renderExplorer();
        return;
      }

      const inspectMotif = ev.target.closest("[data-inspect-motif]");
      if (inspectMotif) {
        const mid = inspectMotif.dataset.inspectMotif;
        if (state.view === "matrix") {
          state.matrixInspectType = "motif";
          state.matrixInspectId = mid;
          renderMatrixView();
        } else {
          state.selectedType = "motif";
          state.selectedId = mid;
          renderExplorer();
        }
        return;
      }

      const inspectRec = ev.target.closest("[data-inspect-receptor]");
      if (inspectRec) {
        const rid = inspectRec.dataset.inspectReceptor;
        if (state.view === "matrix") {
          state.matrixInspectType = "receptor";
          state.matrixInspectId = rid;
          renderMatrixView();
        } else {
          state.selectedType = "receptor";
          state.selectedId = rid;
          ensureReceptorVisible(rid);
          renderExplorer();
        }
        return;
      }

      const filterByMotif = ev.target.closest("[data-filter-by-motif]");
      if (filterByMotif) {
        state.filters.motifId = filterByMotif.dataset.filterByMotif;
        state.filters.lineages = ["nk", "t", "b", "myeloid"];
        state.filters.system = "all";
        state.filters.role = "all";
        state.filters.query = "";
        resetFilterControlsFromState();
        switchView("explorer");
        renderExplorer();
        return;
      }

      const jumpPathway = ev.target.closest("[data-jump-pathway]");
      if (jumpPathway) {
        state.diagramId = jumpPathway.dataset.jumpPathway;
        state.selectedNodeId = jumpPathway.dataset.jumpNode;
        switchView("pathway");
        return;
      }

      const jumpRec = ev.target.closest("[data-jump-receptor]");
      if (jumpRec) {
        const rid = jumpRec.dataset.jumpReceptor;
        state.selectedType = "receptor";
        state.selectedId = rid;
        ensureReceptorVisible(rid);
        switchView("explorer");
        renderExplorer();
        return;
      }

      const svgNode = ev.target.closest(".svg-node");
      if (svgNode) {
        state.selectedNodeId = svgNode.dataset.nodeId;
        renderPathwayView();
        return;
      }

      const matrixRec = ev.target.closest("[data-matrix-rec]");
      if (matrixRec) {
        state.matrixInspectType = "receptor";
        state.matrixInspectId = matrixRec.dataset.matrixRec;
        renderMatrixView();
        return;
      }

      const matrixMotif = ev.target.closest("[data-matrix-motif]");
      if (matrixMotif) {
        state.matrixInspectType = "motif";
        state.matrixInspectId = matrixMotif.dataset.matrixMotif;
        renderMatrixView();
        return;
      }
    });

    // Keyboard accessibility (Enter / Space) for interactive cards and SVG nodes
    document.querySelector(".app-main").addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      const target = ev.target.closest(".rec-card, .svg-node");
      if (!target) return;
      if (ev.key === " ") ev.preventDefault();
      target.click();
    });

    document.getElementById("pathway-subtabs").addEventListener("click", function (ev) {
      const btn = ev.target.closest(".subtab-btn");
      if (!btn) return;
      state.diagramId = btn.dataset.diagram;
      const diag = data.pathways[state.diagramId];
      state.selectedNodeId = diag && diag.nodes[0] ? diag.nodes[0].id : null;
      renderPathwayView();
    });

    document.getElementById("btn-clear-pathway-selection").addEventListener("click", function () {
      state.selectedNodeId = null;
      renderPathwayView();
    });

    document.getElementById("refs-source-filter").addEventListener("click", function (ev) {
      const btn = ev.target.closest(".seg-btn");
      if (!btn) return;
      state.refSource = btn.dataset.source;
      document.querySelectorAll("#refs-source-filter .seg-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
      renderReferencesView();
    });

    document.getElementById("refs-search").addEventListener("input", function (ev) {
      state.refQuery = ev.target.value;
      renderReferencesView();
    });

    // Initial render
    renderMotifFilterPills();
    renderExplorer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootApp);
  } else {
    bootApp();
  }
})(typeof window !== "undefined" ? window : globalThis);
