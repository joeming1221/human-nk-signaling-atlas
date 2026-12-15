# 人源免疫细胞受体与胞内信号模体学习图谱（NK 主干 · 跨细胞模体映射）

面向免疫学系统学习的纯静态交互式图谱与 PubMed 文献底座——以**仅人源（*Homo sapiens*）自然杀伤（NK）细胞**为核心主干，用 **8 类胞内信号模体（酪氨酸 6 类 + 非酪氨酸 2 类）** 串联 **43 个代表免疫受体**（NK 主干 25 个 + T 6 个 + B 6 个 + 髓系 6 个）及 6 层精确因果信号通路，全部条目均基于本地缓存核验的 **61 篇 PubMed 文献（含 15 篇 PMC Open Access 全文）**。

## 在线与本地使用

- **在线访问（GitHub Pages）**：开启 Pages 后访问 `https://joeming1221.github.io/human-nk-signaling-atlas/`（自动跳转至 `atlas/index.html`）
- **本地离线使用**：直接用桌面浏览器（如 Google Chrome）双击打开 `atlas/index.html` 即可离线运行，零外部 CDN 与服务端依赖。
- **Markdown 精读讲义**：见 [`docs/human-nk-signaling-study-guide.md`](docs/human-nk-signaling-study-guide.md)（内含 Mermaid 流程图与自动同步总表/矩阵/文献索引）。

## 核心视图

1. **① 受体与模体探索**：按免疫细胞谱系、模体生化体系（酪氨酸 / 非酪氨酸）、功能方向（激活 / 共刺激 / 双向开关 / 抑制）与多对多胞内模体联动筛选，点击卡片查看人源配体、跨膜接头、信号级联与 PubMed 证据卡。
2. **② NK 信号通路与整合**：
   - **页签 A**：L1–L6 六层酪氨酸模体整合主图，清晰拆解 `LAT/NTAL`（ITAM 专属）与 `SLP-76 (Y128/Y113)`（位于 `Vav1` 上游）→ `Vav1`（突破 `c-Cbl` 抑制）→ `PLC-γ1/2` / `EVL-F-actin` / `NF-κB p65` 因果层级，以及 `SHP-1` / `c-Abl-Crk` / `TIGIT-SHIP-1` 四重精准截断；
   - **页签 B**：非酪氨酸 `TRAF` 泛素信号体与 `TLR TIR`（MyD88 vs. TRIF）信号分支图；
   - 底部附急性免疫突触整合 vs. NK 细胞教育/授权（Education / Licensing）精简专题。
3. **③ 跨细胞模体对照矩阵**：按胞内模体生化家族横向对比人源 NK、T、B、髓系细胞代表受体。
4. **④ PubMed 文献证据库**：集中检索全部 61 篇核验文献，区分 PMC OA 全文与 PubMed 摘要来源，点击直达 PubMed。

## 数据校验与本地测试

```bash
python3 scripts/validate_and_build.py --check
python3 -m unittest discover -s tests -v
```

## PubMed 数据合规声明

本仓库文献信息均检索自 NCBI PubMed 与 PMC Open Access 子集（原始核验记录见 `data/pubmed_cache/` 与 `.licenses/pubmed_database_LICENSE.txt`）。请查阅 [NCBI PubMed 免责声明](https://pubmed.ncbi.nlm.nih.gov/disclaimer/) 与 [NCBI 使用政策](https://www.ncbi.nlm.nih.gov/home/about/policies/)，并在进一步使用或转发时核查单篇原始论文的版权与许可限制。
