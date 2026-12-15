# 人源免疫细胞受体与胞内信号模体学习指南（NK 主干 · 跨细胞模体映射）

> **定位与阅读指南**：本手册面向免疫学系统学习，以**人源（*Homo sapiens*）自然杀伤（NK）细胞**为核心主干，以**胞内信号模体（Intracellular Signaling Motifs）**作为串联免疫受体的底层语法，并将每一类模体横向映射至人源 **T 细胞、B 细胞与髓系细胞**的经典代表受体。你可以在标记区块外自由添加个人学习批注——重新执行 `scripts/validate_and_build.py --sync-md` 仅会同步刷新自动数据表格，不会覆盖你的笔记。
>
> **PubMed 数据来源与合规声明**：本手册全部生物学机制、模体保守序列与通路节点均严格依据通过 NCBI PubMed 检索及 PMC Open Access 子集核验的同行评议文献（详见文末参考文献索引），严禁主观臆断，且已显式剔除小鼠特异受体及跨物种混用结论。请查阅 [NCBI PubMed 免责声明](https://pubmed.ncbi.nlm.nih.gov/disclaimer/) 与 [NCBI 使用政策](https://www.ncbi.nlm.nih.gov/home/about/policies/)，并在进一步使用或转发具体文献内容前核查各原始论文自身的版权与许可限制。

---

## 学习导图：如何用“8 类胞内模体”串起 43 个核心免疫受体

死记硬背免疫细胞表面数十个受体名称极易碎片化，但从跨膜区以下看，人源免疫细胞的受体信号转导主要遵循**双轨架构**：

1. **主轨：酪氨酸磷酸化免疫受体模体体系（6 类）**——围绕 **Src 家族激酶（SFKs）磷酸化酪氨酸** 这一共同点火开关，向下游分化为：
   - 激活/放大通路：**ITAM**（双酪氨酸 → Syk/ZAP-70）、**hemITAM**（单拷贝酪氨酸 → Syk）、**YxxM / YMNM**（直招 p85-PI3K + Grb2）、**ITT / ITT-like**（Grb2/PI3K 或反转为 SHIP-1）；
   - 双向分子开关：**ITSM**（结合 SAP+Fyn 促激活 vs. 缺 SAP 或 PD-1 语境下招磷酸酶促抑制）；
   - 精准刹车系统：**ITIM**（招募蛋白酪氨酸磷酸酶 SHP-1/SHP-2 或肌醇脂质磷酸酶 SHIP-1/SHIP-2）。
2. **扩展轨：非酪氨酸类胞内信号模体体系（2 类）**——不依赖 Src/Syk 酪氨酸磷酸化，而是依靠**泛素化信号体**或**同源结构域互作**：
   - **TNFRSF 多酸性 TRAF 结合模体**（三聚化招募 TRAF1/2/3/5/6 + cIAP1/2 → K63/K48 泛素化 → TAK1 / 经典 NF-κB1 & 非经典 NF-κB2 / MAPK）；
   - **TLR 胞内 TIR 结构域**（约 200 aa 同源 TIR–TIR 互作 → MyD88–IRAK–TRAF6–TAK1 分支 vs. TRIF 分支）。

> **核心学习提醒（模体与功能解耦）**：胞内模体是**生化招募接口**，并不与“激活”或“抑制”一一锁死。例如，人源 **TIGIT** 同时携带 **ITIM + ITT-like**，其中 ITT-like 通过 Grb2/β-arrestin 2 招募 SHIP-1 介导强抑制，而配对受体 **CD226** 借同一 ITT-like→Grb2 结构却驱动强激活；**PD-1** 同时携带 **ITIM + ITSM**，而 **CD244 (2B4)** 仅凭胞内是否具备 **SAP** 就能通过 **ITSM** 翻转正负信号极性。

---

## 一、人源免疫细胞受体全景总表（与交互图谱同源自动同步）

<!-- AUTO:RECEPTOR_TABLE:START -->
| 免疫细胞谱系 | 受体名称 | 功能方向 | 人源配体 | 偶联/胞内模体 | 关键信号摘要 | PubMed 文献 |
| --- | --- | --- | --- | --- | --- | --- |
| 人源 NK 细胞（主干） | **CD16 (FcγRIIIa)**（低亲和力 IgG Fc 受体 IIIa） | 激活型 | 抗体包被靶细胞表面的 IgG Fc 段 | 非共价偶联 CD3ζ 与 FcRγ 同源或异源二聚体（ITAM） | IgG Fc 交联 CD16 → Src 家族激酶磷酸化 CD3ζ/FcRγ ITAM 招募 Syk/ZAP-70 → 同时磷酸化 LAT/NTAL 与 SLP-76 双位点（Tyr113 + Tyr128） → 充分激活 Vav1 与 PLC-γ1/2 触发 Ca²⁺ 动员与 ADCC（静息 NK 唯一可单受体激发杀伤） | [PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/) [PMID:38411263](https://pubmed.ncbi.nlm.nih.gov/38411263/) [PMID:22786724](https://pubmed.ncbi.nlm.nih.gov/22786724/) [PMID:23396805](https://pubmed.ncbi.nlm.nih.gov/23396805/) [PMID:16150947](https://pubmed.ncbi.nlm.nih.gov/16150947/) |
| 人源 NK 细胞（主干） | **CD94/NKG2C**（C 型凝集素激活性异二聚体受体 NKG2C） | 激活型 | 非经典 MHC-Ib 分子 HLA-E（载病毒或特定肽段） | 经跨膜区带正电残基非共价偶联含 ITAM 的 DAP12 (KARAP)（ITAM） | 结合 HLA-E → 跨膜正电残基偶联的 DAP12 ITAM 磷酸化 → 激活 Syk/ZAP-70、LAT/NTAL 与 MEK–MAPK 级联 | [PMID:9655483](https://pubmed.ncbi.nlm.nih.gov/9655483/) [PMID:15140575](https://pubmed.ncbi.nlm.nih.gov/15140575/) [PMID:11069065](https://pubmed.ncbi.nlm.nih.gov/11069065/) [PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/) [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) [PMID:38411263](https://pubmed.ncbi.nlm.nih.gov/38411263/) |
| 人源 NK 细胞（主干） | **KIR-S (激活性 KIR：KIR2DS/3DS)**（激活性杀伤细胞免疫球蛋白样受体） | 激活型 | 经典 HLA-I 分子及其改变/肽段呈递复合物 | 胞内尾短且无 ITIM，偶联含 ITAM 的 DAP12 接头蛋白（ITAM） | 识别特定 HLA-I 配体 → 经 DAP12 ITAM 磷酸化招募 Syk/ZAP-70 → 磷酸化 LAT/NTAL 与 SLP-76 → 激活 PLC-γ1/2、PI3K 与下游杀伤/因子级联 | [PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/) [PMID:10404635](https://pubmed.ncbi.nlm.nih.gov/10404635/) [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) |
| 人源 NK 细胞（主干） | **NKG2D (KLRK1)**（应激配体识别激活受体 NKG2D） | 激活型 | 细胞应激、病毒感染或肿瘤转化诱导的 MICA、MICB 与 ULBPs | 在人源细胞中专一偶联同源二聚体跨膜接头 DAP10 (HCST)（不偶联 DAP12）（YINM / YMNM (YxxM)） | 识别 MICA/MICB/ULBPs（不依赖 Syk/ZAP-70/LAT/NTAL） → SFKs 磷酸化 DAP10 胞内 YINM，同时招募 p85-PI3K 与 Grb2 → 上游支架：优先磷酸化 SLP-76 Tyr128（与 2B4 磷酸化的 Tyr113 互补结合激活 Vav1 突破 c-Cbl） → 下游执行：Vav1 激活 PLC-γ2（钙流）与 EVL–WASP–VASP（F-actin），并协同 PI3K–Akt 完成 NF-κB p65 分步磷酸化 | [PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/) [PMID:23396805](https://pubmed.ncbi.nlm.nih.gov/23396805/) [PMID:22786724](https://pubmed.ncbi.nlm.nih.gov/22786724/) [PMID:20189481](https://pubmed.ncbi.nlm.nih.gov/20189481/) [PMID:27221592](https://pubmed.ncbi.nlm.nih.gov/27221592/) [PMID:16582911](https://pubmed.ncbi.nlm.nih.gov/16582911/) [PMID:32075046](https://pubmed.ncbi.nlm.nih.gov/32075046/) [PMID:31235500](https://pubmed.ncbi.nlm.nih.gov/31235500/) |
| 人源 NK 细胞（主干） | **NKp30 (NCR3)**（天然细胞毒性受体 NKp30） | 激活型 | 肿瘤或应激细胞表面配体（可溶性 galectin-3 可作为抑制性配体干扰活化） | 偶联 CD3ζ 与 FcRγ 同源或异源二聚体（ITAM） | 配体结合触发受体聚集 → CD3ζ/FcRγ ITAM 磷酸化招募 Syk/ZAP-70 → 磷酸化 LAT/NTAL 与 SLP-76 → 激活 PLC-γ1/2、PI3K 与 Vav2/Vav3 | [PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) [PMID:30778167](https://pubmed.ncbi.nlm.nih.gov/30778167/) [PMID:24639677](https://pubmed.ncbi.nlm.nih.gov/24639677/) |
| 人源 NK 细胞（主干） | **NKp44 (NCR2)**（天然细胞毒性受体 NKp44） | 激活型 | 肿瘤或感染靶细胞应激配体（细分亚型配体清单：当前已检索文献未明文详述） | 偶联 DAP12 (TYROBP/KARAP) 同源二聚体（ITAM） | 配体结合 → DAP12 胞内 ITAM 由 Src 激酶磷酸化招募 Syk/ZAP-70 → 磷酸化 LAT/NTAL 与 SLP-76 → 激活 PLC-γ1/2、PI3K 与 Vav2/Vav3 | [PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/) [PMID:30778167](https://pubmed.ncbi.nlm.nih.gov/30778167/) [PMID:10404635](https://pubmed.ncbi.nlm.nih.gov/10404635/) [PMID:36742337](https://pubmed.ncbi.nlm.nih.gov/36742337/) |
| 人源 NK 细胞（主干） | **NKp46 (NCR1)**（天然细胞毒性受体 NKp46） | 激活型 | 病毒感染细胞与肿瘤细胞表面应激/非自身配体（具体全谱配体清单：当前已检索文献未明文详述） | 偶联 CD3ζ 与 FcRγ 同源或异源二聚体（ITAM） | 识别异常靶细胞配体 → Src 激酶磷酸化 CD3ζ/FcRγ ITAM 招募 Syk/ZAP-70 → 磷酸化 LAT/NTAL 与 SLP-76 → 激活 PLC-γ1/2、PI3K 与 Vav2/Vav3 级联（静息 NK 中可与多类非 ITAM 受体协同） | [PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/) [PMID:30778167](https://pubmed.ncbi.nlm.nih.gov/30778167/) [PMID:36742337](https://pubmed.ncbi.nlm.nih.gov/36742337/) [PMID:24639677](https://pubmed.ncbi.nlm.nih.gov/24639677/) |
| 人源 NK 细胞（主干） | **NKp65**（皮肤免疫识别 C 型凝集素激活受体 NKp65） | 激活型 | 人角质形成细胞特异性配体 KACL (CLEC2A) | 受体氨基端胞内区直接携带功能性 hemITAM（hemITAM） | 高亲和力结合角质细胞表面 KACL → 氨基端 hemITAM 酪氨酸磷酸化 → 招募激活 Syk 激酶 | [PMID:20194751](https://pubmed.ncbi.nlm.nih.gov/20194751/) [PMID:29208681](https://pubmed.ncbi.nlm.nih.gov/29208681/) |
| 人源 NK 细胞（主干） | **TLR2 (TLR2/1 或 TLR2/6)**（人 NK 细胞表面 Toll 样受体 2） | 激活型 | 细菌脂肽及外膜蛋白（如肺炎克雷伯菌 OmpA） | 胞内约 200 aa TIR 结构域同源招募 MyD88（协同 TIRAP/Mal）（TIR domain） | LRR 胞外域结合细菌 PAMP 诱导异二聚化 → 胞内 TIR 结构域招募 MyD88 → MyD88 结合 IRAKs 激活 TRAF6/TAB2 复合物 → 激活 TAK1 → NF-κB 与 MAPK | [PMID:32377528](https://pubmed.ncbi.nlm.nih.gov/32377528/) [PMID:14751757](https://pubmed.ncbi.nlm.nih.gov/14751757/) [PMID:15642149](https://pubmed.ncbi.nlm.nih.gov/15642149/) |
| 人源 NK 细胞（主干） | **TLR3**（人 NK 细胞内体 Toll 样受体 3） | 激活型 | 病毒双链 RNA（dsRNA）及合成类似物 | 唯一不依赖 MyD88、专一通过胞内 TIR 结构域结合 TRIF (TICAM-1)（TIR domain） | 内体识别 dsRNA 诱导 TLR3 二聚化 → 胞内 TIR 结构域专一招募 TRIF (TICAM-1) → 触发非 MyD88 抗病毒干扰素与 NF-κB 信号轴 | [PMID:32377528](https://pubmed.ncbi.nlm.nih.gov/32377528/) [PMID:14751757](https://pubmed.ncbi.nlm.nih.gov/14751757/) |
| 人源 NK 细胞（主干） | **TLR7 / TLR8**（人 NK 细胞内体单链 RNA 受体 TLR7/8） | 激活型 | 病毒单链 RNA（ssRNA，如流感病毒、HIV）及咪唑喹啉类小分子激动剂 | 胞内 TIR 结构域招募 MyD88（TIR domain） | 内体识别 ssRNA 或咪唑喹啉激动剂 → TIR 结构域招募 MyD88 → 激活 IRAK–TRAF6–TAB2–TAK1 复合物 → 启动 NF-κB 依赖与非依赖下游通路 | [PMID:32377528](https://pubmed.ncbi.nlm.nih.gov/32377528/) [PMID:37451320](https://pubmed.ncbi.nlm.nih.gov/37451320/) |
| 人源 NK 细胞（主干） | **4-1BB (CD137, TNFRSF9)**（TNF 受体超家族共刺激分子 4-1BB） | 共刺激型 | 三聚体配体 CD137L (4-1BBL) | 胞内尾携带两个多酸性 TRAF 结合区（234TTQEE238 与 246PEEEE250），招募 TRAF1/2/3 与 cIAP1/2（TRAF-binding motif） | CD137L 三聚体交联 4-1BB → 234TTQEE238 与 246PEEEE250 招募 TRAF1/2/3 与 cIAP1/2 组装信号体 → 分支①：K63-泛素化激活 TAK1→IKKβ/NF-κB1、ERK 与 MKK/p38 MAPK → 分支②：cIAP1/2 介导 TRAF3 K48 降解释放 NIK→激活非经典 NF-κB2 | [PMID:30524423](https://pubmed.ncbi.nlm.nih.gov/30524423/) [PMID:26773716](https://pubmed.ncbi.nlm.nih.gov/26773716/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) [PMID:30405612](https://pubmed.ncbi.nlm.nih.gov/30405612/) |
| 人源 NK 细胞（主干） | **CD226 (DNAM-1)**（DNAX 辅助分子-1（配对激活共受体）） | 共刺激型 | CD155 (PVR) 与 CD112 (Nectin-2) | 受体胞内尾直接携带保守酪氨酸-天冬酰胺 ITT-like 模体（ITT / ITT-like） | 竞争结合 CD155/CD112 → Src 激酶磷酸化胞内 ITT-like 模体结合 Grb2 → 在 Vav1 与 PI3K–Akt 层面与 2B4 协同（激活 PLC-γ1、Erk、Akt 与 NF-κB p65 分步磷酸化） | [PMID:26552706](https://pubmed.ncbi.nlm.nih.gov/26552706/) [PMID:27221592](https://pubmed.ncbi.nlm.nih.gov/27221592/) [PMID:25743219](https://pubmed.ncbi.nlm.nih.gov/25743219/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) [PMID:31143186](https://pubmed.ncbi.nlm.nih.gov/31143186/) |
| 人源 NK 细胞（主干） | **CD27 (TNFRSF7)**（TNF 受体超家族分化与共刺激受体 CD27） | 共刺激型 | CD70（具体人 NK 亚群配体细节：当前已检索文献未明文详述） | 胞内尾含 TNFRSF TRAF 结合模体，偶联 TRAF（如 TRAF2/TRAF5）（TRAF-binding motif） | 受体三聚化 → 借胞内 TRAF 结合模体招募 TRAF 接头蛋白（如 TRAF5/TRAF2） → 激活 NF-κB 与 MAPK 共刺激通路 | [PMID:30405612](https://pubmed.ncbi.nlm.nih.gov/30405612/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) |
| 人源 NK 细胞（主干） | **NKp80**（人 NK 细胞 C 型凝集素样共激活受体 NKp80） | 共刺激型 | 活化诱导 C 型凝集素 AICL（表达于恶性髓系细胞与活化单核细胞） | 受体自身胞内区直接携带非典型 hemITAM 样序列（hemITAM） | 识别 AICL → 胞内非典型 hemITAM 样序列磷酸化（第 6 位精氨酸 Arg6 限制磷酸化强度） → 有限度招募 Syk 激酶 → 协同其他激活受体触发杀伤 | [PMID:23609447](https://pubmed.ncbi.nlm.nih.gov/23609447/) [PMID:29208681](https://pubmed.ncbi.nlm.nih.gov/29208681/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) |
| 人源 NK 细胞（主干） | **CD94/NKG2A**（HLA-E 特异性抑制性受体 NKG2A） | 抑制型 | 非经典 MHC-Ib 分子 HLA-E（广泛高表达于正常细胞及多种肿瘤） | NKG2A 胞内尾直接携带 ITIM（ITIM） | 识别 HLA-E → 胞内 ITIM 磷酸化招募 SHP-1 → SHP-1 去磷酸化 Vav1 并经 c-Abl 磷酸化失活 Crk（即使敲降 c-Cbl，NKG2A 抑制仍占主导） | [PMID:30778167](https://pubmed.ncbi.nlm.nih.gov/30778167/) [PMID:20189481](https://pubmed.ncbi.nlm.nih.gov/20189481/) [PMID:18835194](https://pubmed.ncbi.nlm.nih.gov/18835194/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) [PMID:36742337](https://pubmed.ncbi.nlm.nih.gov/36742337/) |
| 人源 NK 细胞（主干） | **CD96 (TACTILE)**（Nectin 家族配对调控受体 CD96） | 抑制型 | CD155 (PVR，与 CD226、TIGIT 共享竞争轴) | 胞内尾直接携带 ITIM（当前已检索综述将其归入含 ITIM 的抑制性检查点）（ITIM） | 竞争结合 CD155 → 经胞内 ITIM 介导抑制性检查点调控并调节细胞黏附/归巢 | [PMID:25743219](https://pubmed.ncbi.nlm.nih.gov/25743219/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) |
| 人源 NK 细胞（主干） | **KIR-L (抑制性 KIR：KIR2DL/3DL)**（抑制性杀伤细胞免疫球蛋白样受体） | 抑制型 | 经典 HLA-I 等位基因决定簇（KIR2DL1/2/3 识别 HLA-C；KIR3DL1/2 识别 HLA-B/HLA-A） | 长胞内尾直接携带 ITIM（V/IxYxxL/V）（ITIM） | 结合靶细胞自身 HLA-I → SFKs 磷酸化胞内 ITIM 招募 SHP-1/SHP-2 → SHP-1 直接去磷酸化 Vav1、LAT (Tyr132) 及 PLC-γ1/2（同时上调 c-Cbl/Cbl-b 泛素化降解 LAT） → 同步诱导 c-Abl 磷酸化接头 Crk 促其解离 C3G，主动拆解杀伤突触 | [PMID:12917349](https://pubmed.ncbi.nlm.nih.gov/12917349/) [PMID:18835194](https://pubmed.ncbi.nlm.nih.gov/18835194/) [PMID:27221712](https://pubmed.ncbi.nlm.nih.gov/27221712/) [PMID:28042374](https://pubmed.ncbi.nlm.nih.gov/28042374/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) [PMID:23516982](https://pubmed.ncbi.nlm.nih.gov/23516982/) |
| 人源 NK 细胞（主干） | **LAIR-1 (CD305)**（白细胞相关免疫球蛋白样受体-1） | 抑制型 | 细胞外基质胶原蛋白（Collagen） | 胞内尾直接携带 ITIM 与 ITIM-like 模体（ITIM） | 结合胶原配体 → 胞内 ITIM 磷酸化招募磷酸酶（SHP-1/SHP-2） → 抑制近端 Src 激酶与下游活化磷酸化 | [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) [PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/) |
| 人源 NK 细胞（主干） | **LILRB1 (ILT2 / CD85j)**（白细胞免疫球蛋白样抑制受体 B1） | 抑制型 | 广谱经典与非经典 HLA-I 分子（含 HLA-G 等） | 胞内尾直接携带 4 个 ITIM（ITIM） | 结合 HLA-I → 4 个胞内 ITIM 酪氨酸磷酸化 → 招募 SHP-1/SHP-2 磷酸酶抑制活化信号 | [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) [PMID:37484024](https://pubmed.ncbi.nlm.nih.gov/37484024/) [PMID:36742337](https://pubmed.ncbi.nlm.nih.gov/36742337/) |
| 人源 NK 细胞（主干） | **PD-1 (CD279, 肿瘤诱导型 NK)**（程序性死亡受体-1（NK 诱导表达语境）） | 抑制型 | PD-L1 (B7-H1) 与 PD-L2 | 胞内尾同时携带 ITIM (VDY223GEL) 与 ITSM (TEY248ATI) 双模体（ITIM + ITSM） | 肿瘤细胞 PD-L1 结合诱导表达的 PD-1 → SFKs 磷酸化胞内 ITIM 与 ITSM → 招募蛋白酪氨酸磷酸酶（SHP-2/SHP-1）抑制活化信号 | [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) [PMID:30778167](https://pubmed.ncbi.nlm.nih.gov/30778167/) [PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) |
| 人源 NK 细胞（主干） | **Siglec-7 / Siglec-9**（唾液酸结合免疫球蛋白样凝集素 7/9） | 抑制型 | 靶细胞（尤其肿瘤细胞过度唾液酸化）表面的唾液酸聚糖 | 胞内尾直接携带 ITIM（ITIM） | 识别靶细胞表面唾液酸糖链 → ITIM 酪氨酸磷酸化 → 招募激活胞内磷酸酶（SHP-1/SHP-2） | [PMID:31143186](https://pubmed.ncbi.nlm.nih.gov/31143186/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) |
| 人源 NK 细胞（主干） | **TIGIT**（含 Ig 与 ITIM 结构域的 T/NK 抑制受体） | 抑制型 | CD155 (PVR) 与 CD112（高亲和力竞争压制 CD226） | 胞内尾同时携带 ITIM 与 ITT-like 双模体（Tyr225/Asn227）（ITIM + ITT / ITT-like） | 与 CD226 竞争结合 CD155 → ITT-like 模体 Tyr225 磷酸化（协同 ITIM） → 分支①：结合 Grb2 招募 SHIP-1 终止 PI3K 与 MAPK 信号 → 分支②：结合 β-arrestin 2 招募 SHIP-1 抑制 TRAF6 自身泛素化与 NF-κB 活化 | [PMID:23154388](https://pubmed.ncbi.nlm.nih.gov/23154388/) [PMID:24817116](https://pubmed.ncbi.nlm.nih.gov/24817116/) [PMID:25743219](https://pubmed.ncbi.nlm.nih.gov/25743219/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) |
| 人源 NK 细胞（主干） | **CD244 (2B4, SLAMF4)**（SLAM 家族开关受体 2B4） | 双向开关型 | CD48 (SLAMF2，SLAM 家族唯一异源配体对) | 胞内尾直接携带 4 个 ITSM 开关模体，依赖胞内接头 SAP (SH2D1A) 决定正负方向（ITSM） | 结合 CD48 后由 Fyn/SFKs 磷酸化 4 个胞内 ITSM → 正常表达 SAP 时招募 Fyn 并屏蔽磷酸酶，优先磷酸化上游支架 SLP-76 Tyr113 → 与 NKG2D (Tyr128) 互补整合激活核心检查点 Vav1 冲破 c-Cbl，驱动 PLC-γ2、ERK/p38 与 NF-κB p65 → 缺乏功能性 SAP（人 XLP1 患者）时第 3 个 ITSM 招募 SHP-1/SHP-2/SHIP/Csk 转为强抑制 | [PMID:15713798](https://pubmed.ncbi.nlm.nih.gov/15713798/) [PMID:22786724](https://pubmed.ncbi.nlm.nih.gov/22786724/) [PMID:20189481](https://pubmed.ncbi.nlm.nih.gov/20189481/) [PMID:23396805](https://pubmed.ncbi.nlm.nih.gov/23396805/) [PMID:27221592](https://pubmed.ncbi.nlm.nih.gov/27221592/) [PMID:17215871](https://pubmed.ncbi.nlm.nih.gov/17215871/) [PMID:18425106](https://pubmed.ncbi.nlm.nih.gov/18425106/) |
| 人源 NK 细胞（主干） | **NTB-A (SLAMF6)**（NK-T-B 抗原（SLAM 家族同源共受体）） | 双向开关型 | 同源亲和自结合（NTB-A–NTB-A 感知细胞邻近） | 胞内尾含 SLAM 家族 ITSM 模体，偶联 SAP 接头（ITSM） | 同源结合触发 SFKs 磷酸化 ITSM → 结合 SAP 传导共刺激信号（缺乏 SAP 时在 XLP 患者 NK 中转为抑制） | [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) [PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/) [PMID:17215871](https://pubmed.ncbi.nlm.nih.gov/17215871/) |
| 人源 T 细胞 | **TCR/CD3 复合体**（T 细胞抗原受体–CD3 复合体） | 激活型 | 抗原呈递细胞表面的肽–HLA (pMHC) 复合物 | TCR 自身胞内尾极短，依赖 CD3 亚基（含 CD3ζ 等）多拷贝 ITAM 传导信号（ITAM） | 识别 pMHC 触发受体聚集 → Src 激酶 Lck 磷酸化 CD3ζ 等 ITAM → 招募激活 ZAP-70 酪氨酸激酶 → 触发下游 MAPK、钙流与 T 细胞克隆扩增 | [PMID:43078791](https://pubmed.ncbi.nlm.nih.gov/43078791/) [PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/) [PMID:19295630](https://pubmed.ncbi.nlm.nih.gov/19295630/) |
| 人源 T 细胞 | **CD226 (T 细胞共刺激)**（CD8+ T 细胞表达的配对共受体 CD226） | 共刺激型 | CD155 (PVR) 与 CD112 (Nectin-2) | 胞内尾直接携带 ITT-like 模体（ITT / ITT-like） | 结合 CD155/CD112 → Src 激酶磷酸化 ITT-like 模体 → 招募 Grb2 协同放大 T 细胞活化与杀伤 | [PMID:26552706](https://pubmed.ncbi.nlm.nih.gov/26552706/) [PMID:25743219](https://pubmed.ncbi.nlm.nih.gov/25743219/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) [PMID:37596248](https://pubmed.ncbi.nlm.nih.gov/37596248/) |
| 人源 T 细胞 | **CD28**（T 细胞经典共刺激受体 CD28） | 共刺激型 | B7 家族分子（CD80 / CD86） | 胞内尾近膜端直接携带 YMNM 酪氨酸模体（YINM / YMNM (YxxM)） | 结合 APC 表面 B7 分子 → 近膜端 YMNM 酪氨酸磷酸化 → 结合并激活 PI3K p85α 亚基以及接头 Grb2、GADS → 协同 TCR/CD3 放大存活与增殖信号 | [PMID:30405612](https://pubmed.ncbi.nlm.nih.gov/30405612/) [PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/) |
| 人源 T 细胞 | **OX40 (CD134) / 4-1BB (T 细胞)**（T 细胞 TNFRSF 共刺激受体 OX40 与 4-1BB） | 共刺激型 | OX40L / CD137L (4-1BBL) | 胞内尾携带多酸性 TRAF 结合模体，招募 TRAF2 等形成泛素信号体（TRAF-binding motif） | 配体三聚体结合 → 招募 TRAF2（及 TRAF1/3）介导多聚泛素化 → 激活经典与非经典 NF-κB 及 MAPK 通路 | [PMID:30405612](https://pubmed.ncbi.nlm.nih.gov/30405612/) [PMID:30524423](https://pubmed.ncbi.nlm.nih.gov/30524423/) [PMID:26773716](https://pubmed.ncbi.nlm.nih.gov/26773716/) |
| 人源 T 细胞 | **PD-1 (T 细胞核心检查点)**（程序性死亡受体-1（T 细胞经典语境）） | 抑制型 | PD-L1 与 PD-L2 | 胞内尾同时携带 ITIM (VDY223GEL) 与 ITSM (TEY248ATI) 双模体（ITIM + ITSM） | 结合 PD-L1/PD-L2 → Lck 磷酸化 ITIM (VDY223GEL) 与 ITSM (TEY248ATI) → 招募 SHP-2（及 SHP-1）磷酸酶去磷酸化 TCR/CD28 下游信号 | [PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/) [PMID:30778167](https://pubmed.ncbi.nlm.nih.gov/30778167/) [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) |
| 人源 T 细胞 | **SLAM (CD150)**（信号淋巴细胞激活分子 CD150） | 双向开关型 | 同源亲和自结合（SLAM–SLAM） | 胞内尾含 ITSM 模体，结合胞内小接头 SAP (SH2D1A)（ITSM） | 同源结合诱导 ITSM 酪氨酸磷酸化 → 结合 SAP 并借 SAP 招募激酶 Fyn 传导正向调控信号 → 缺乏功能性 SAP（XLP）时信号转向抑制/免疫缺陷 | [PMID:17215871](https://pubmed.ncbi.nlm.nih.gov/17215871/) [PMID:15713798](https://pubmed.ncbi.nlm.nih.gov/15713798/) [PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/) |
| 人源 B 细胞 | **BCR (CD79a/CD79b)**（B 细胞抗原受体 Igα/Igβ 异二聚体） | 激活型 | 天然构象抗原 | 膜免疫球蛋白偶联 CD79a/CD79b (Igα/Igβ) 异二聚体，胞内区携带 ITAM（ITAM） | 抗原交联 BCR → Src 激酶 Lyn 磷酸化 CD79a/b 双酪氨酸 ITAM（单磷酸化仅招 Lyn 促无能） → 双磷酸化 ITAM 专一招募 Syk 激酶 → 激活 BLNK、PLCγ 与 BTK | [PMID:29681901](https://pubmed.ncbi.nlm.nih.gov/29681901/) [PMID:19295630](https://pubmed.ncbi.nlm.nih.gov/19295630/) |
| 人源 B 细胞 | **CD19**（B 细胞 PI3K 放大共受体 CD19） | 共刺激型 | 补体调理抗原复合物协同结合（具体 CD19 胞内残基编号：当前已检索文献未明文详述） | 受体胞内尾经 Lyn 磷酸化直接招募并激活 PI3K（YINM / YMNM (YxxM)） | BCR 协同激活 Lyn 磷酸化 CD19 胞内酪氨酸 → 招募并激活 PI3K 生成膜脂第二信使 PIP3 → PIP3 借 PH 结构域富集 BLNK、PLCγ、BTK、AKT 与 PDK1 | [PMID:29681901](https://pubmed.ncbi.nlm.nih.gov/29681901/) |
| 人源 B 细胞 | **CD40 (TNFRSF5)**（B 细胞 T 依赖辅助共刺激受体 CD40） | 共刺激型 | 滤泡辅助 T 细胞（TFH）表达的 CD40L (CD154) | 胞内尾含多酸性 TRAF 结合模体，招募 TRAF2、TRAF5 与 TRAF6（TRAF-binding motif） | TFH 细胞 CD40L 交联 B 细胞 CD40 → 招募 TRAF2/TRAF5/TRAF6 → 激活经典与非经典 NF-κB 及 MAPK 信号通路 | [PMID:30405612](https://pubmed.ncbi.nlm.nih.gov/30405612/) [PMID:17633022](https://pubmed.ncbi.nlm.nih.gov/17633022/) [PMID:29681901](https://pubmed.ncbi.nlm.nih.gov/29681901/) |
| 人源 B 细胞 | **记忆 B 细胞膜 Ig (mIgG / mIgE)**（类别转换记忆 B 细胞膜结合免疫球蛋白） | 共刺激型 | 再次遭遇的同源抗原 | 膜免疫球蛋白胞内尾自身携带固有 ITT 磷酸化模体（区别于 IgM/IgD）（ITT / ITT-like） | 抗原结合诱导 mIg 胞内尾 ITT 模体酪氨酸磷酸化 → 直接招募近端效应分子 Grb2 与 Class IA PI3K → 放大 CD79 ITAM 启动的主激活级联 | [PMID:21324660](https://pubmed.ncbi.nlm.nih.gov/21324660/) |
| 人源 B 细胞 | **CD22 (Siglec-2)**（B 细胞唾液酸识别抑制受体 CD22） | 抑制型 | 自身糖蛋白表面的唾液酸聚糖 | 胞内尾携带多个 ITIM，招募蛋白酪氨酸磷酸酶 SHP-1（ITIM） | 识别自身唾液酸配体 → Lyn 磷酸化 CD22 胞内 ITIM → 招募 SHP-1 酪氨酸磷酸酶 → SHP-1 去磷酸化 CD79a/b ITAM、Syk 与 BLNK | [PMID:29681901](https://pubmed.ncbi.nlm.nih.gov/29681901/) [PMID:31143186](https://pubmed.ncbi.nlm.nih.gov/31143186/) |
| 人源 B 细胞 | **FcγRIIB (CD32B)**（B 细胞抑制性 IgG Fc 受体 IIb） | 抑制型 | 含 IgG 的抗原-抗体免疫复合物（与 BCR 共交联） | 胞内尾直接携带单个 ITIM，优先招募脂质磷酸酶 SHIP-1（ITIM） | 免疫复合物共交联 BCR 与 FcγRIIB → Lyn 磷酸化 FcγRIIB 胞内 ITIM → 招募肌醇 5'-磷酸酶 SHIP-1（SHP-1 对其多非必需） → SHIP-1 水解 PIP3 为 PIP2，阻断 BTK/PLCγ/AKT 膜募集 | [PMID:29681901](https://pubmed.ncbi.nlm.nih.gov/29681901/) [PMID:11043768](https://pubmed.ncbi.nlm.nih.gov/11043768/) |
| 人源髓系细胞 | **CEACAM3**（人中性粒细胞专属吞噬受体 CEACAM3） | 激活型 | 结合 CEACAM 的人类特异致病菌表面分子 | 胞内区直接携带 hemITAM 磷酸化模体（hemITAM） | 非调理素依赖直接捕获致病菌 → 胞内 hemITAM 酪氨酸磷酸化组装信号复合物 → 直接偶联小 GTP 酶 Rac 的上游激活因子与下游效应分子 | [PMID:22469950](https://pubmed.ncbi.nlm.nih.gov/22469950/) |
| 人源髓系细胞 | **Dectin-1 (CLEC7A)**（髓系 C 型凝集素模式识别受体 Dectin-1） | 激活型 | 真菌细胞壁等病原相关分子模式（PAMPs） | 受体胞内区直接携带单拷贝 hemITAM 模体（hemITAM） | 识别病原 PAMP → 胞内单拷贝 hemITAM 酪氨酸磷酸化 → 招募激活 Syk 激酶 → 驱动吞噬作用与促炎细胞因子产生 | [PMID:29208681](https://pubmed.ncbi.nlm.nih.gov/29208681/) [PMID:22469950](https://pubmed.ncbi.nlm.nih.gov/22469950/) |
| 人源髓系细胞 | **TLR4**（髓系细胞脂多糖模式识别受体 TLR4） | 激活型 | 革兰氏阴性菌外膜脂多糖（LPS） | 约 200 aa 胞内 TIR 结构域同时偶联 TIRAP/Mal–MyD88 与 TRAM–TRIF 两条通路（TIR domain） | 胞外 LRR 识别 LPS 诱导二聚化 → MyD88 分支：经 TIRAP→MyD88→IRAKs→TRAF6/TAB2→TAK1→NF-κB/MAPK → TRIF 分支：经 TRAM→TRIF (TICAM-1) 启动抗病毒干扰素应答 | [PMID:32377528](https://pubmed.ncbi.nlm.nih.gov/32377528/) [PMID:14751757](https://pubmed.ncbi.nlm.nih.gov/14751757/) [PMID:15642149](https://pubmed.ncbi.nlm.nih.gov/15642149/) [PMID:37451320](https://pubmed.ncbi.nlm.nih.gov/37451320/) |
| 人源髓系细胞 | **TREM2 / DAP12 (+ DAP10)**（髓系细胞触发受体-2 复合体） | 激活型 | 脂质/凋亡细胞及神经退行微环境配体（具体配体细分清单：当前已检索文献未明文详述） | 主要偶联含 ITAM 的 DAP12，同时协同含 YxxM 的 DAP10 招募 PI3K（受 SHIP-1 直接结合 DAP12 负调控）（ITAM + YINM / YMNM (YxxM)） | 配体结合 TREM2 → DAP12 胞内 ITAM 磷酸化招募 Syk；DAP10 协助招募 PI3K → 激活 ERK1/2、PI3K、PLCγ、Vav 与钙动员及肌动蛋白重排 → SHIP-1 可直接借 SH2 结构域结合 DAP12 阻断 PI3K 招募以限幅 | [PMID:30127720](https://pubmed.ncbi.nlm.nih.gov/30127720/) [PMID:20484116](https://pubmed.ncbi.nlm.nih.gov/20484116/) |
| 人源髓系细胞 | **SIRPα (CD172a)**（信号调节蛋白 α（巨噬细胞“别吃我”检查点）） | 抑制型 | 广泛表达于健康自身细胞及高表达于肿瘤细胞的 CD47 | 胞内区直接携带 ITIM（ITIM） | 结合靶细胞 CD47 → SIRPα 胞内 ITIM 酪氨酸磷酸化 → 招募蛋白酪氨酸磷酸酶 SHP-1 与 SHP-2 → 抑制非肌球蛋白 IIA 在细胞膜聚集，阻断吞噬突触形成 | [PMID:37484024](https://pubmed.ncbi.nlm.nih.gov/37484024/) [PMID:19144521](https://pubmed.ncbi.nlm.nih.gov/19144521/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) |
| 人源髓系细胞 | **Siglec-10 / LILRB1 (巨噬细胞)**（巨噬细胞糖链与 MHC-I 抑制检查点） | 抑制型 | CD24（Siglec-10 配体）与 MHC-I（LILRB1 配体） | 胞内尾直接携带 ITIM（LILRB1 含 4 个 ITIM）（ITIM） | CD24 结合 Siglec-10 或 MHC-I 结合 LILRB1 → 胞内 ITIM 磷酸化 → 招募 SHP-1 或 SHP-2 酪氨酸磷酸酶降低活化信号转导 | [PMID:37484024](https://pubmed.ncbi.nlm.nih.gov/37484024/) [PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) [PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) |
<!-- AUTO:RECEPTOR_TABLE:END -->

---

## 二、第一篇：酪氨酸磷酸化免疫受体模体体系

### 2.1 ITAM（免疫受体酪氨酸激活模体）

- **文献核实保守序列**：`YxxL/Ix(6-8)YxxL/I`（[PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/)）。
- **激活机制与核心级联**：配体交联触发受体聚集后，**Src 家族酪氨酸激酶（SFKs）** 磷酸化 ITAM 中的双酪氨酸残基，从而为含串联 SH2 结构域的酪氨酸激酶 **Syk** 与 **ZAP-70** 提供高亲和力停靠位点；活化的 Syk/ZAP-70 进一步磷酸化 **LAT、SLP-76、PI3K、PLCγ、Grb2、Vav、Cbl、Nck** 等多分子信号枢纽，驱动细胞毒颗粒释放与 IFN-γ/TNF-α 产生（[PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/)、[PMID:38411263](https://pubmed.ncbi.nlm.nih.gov/38411263/)、[PMID:19295630](https://pubmed.ncbi.nlm.nih.gov/19295630/)）。
- **人源 NK 细胞主干代表（跨膜接头二分法）**：
  - 多数人源 NK 激活受体自身缺乏胞内信号域，必须通过跨膜区带正电残基非共价偶联含 ITAM 的二聚体接头蛋白（[PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/)、[PMID:15140575](https://pubmed.ncbi.nlm.nih.gov/15140575/)）：
  - **偶联 CD3ζ / FcRγ（同源或异源二聚体）**：**CD16 (FcγRIIIa)**（识别抗体包被靶细胞 IgG Fc，强效介导 ADCC）、**NKp46 (NCR1)** 与 **NKp30 (NCR3)**（核心天然细胞毒性受体，其中 NKp30 在肿瘤环境中可被可溶性 galectin-3 抑制）（[PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/)、[PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/)、[PMID:24639677](https://pubmed.ncbi.nlm.nih.gov/24639677/)）。
  - **偶联 DAP12 (TYROBP / KARAP)**：**NKp44 (NCR2)**、激活性 **KIR-S（KIR2DS1/2/3/4/5, KIR3DS1）** 以及识别非经典 **HLA-E** 的 **CD94/NKG2C**（与抑制性 CD94/NKG2A 配对，经 DAP12 激活 MEK–MAPK，且在人 HCMV 感染后扩增的 `NKG2C+CD57+` 适应性 NK 细胞中高度富集）（[PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/)、[PMID:9655483](https://pubmed.ncbi.nlm.nih.gov/9655483/)、[PMID:11069065](https://pubmed.ncbi.nlm.nih.gov/11069065/)、[PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/)）。
- **跨免疫细胞映射**：
  - **人源 T 细胞**：**TCR/CD3 复合体**（含 CD3ζ 等）经 Lck 磷酸化后主走 **ZAP-70** → MAPK（[PMID:43078791](https://pubmed.ncbi.nlm.nih.gov/43078791/)、[PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/)）。
  - **人源 B 细胞**：**BCR (CD79a/CD79b)** 仅在 Lyn 介导**双磷酸化** ITAM 时才招募 **Syk** 并激活专属支架 **BLNK、PLCγ、BTK**；若慢性抗原刺激偏向**单磷酸化**，则仅招募 Lyn 而无法对接 Syk，反而导向 B 细胞无能抑制（[PMID:29681901](https://pubmed.ncbi.nlm.nih.gov/29681901/)）。
  - **人源髓系细胞**：巨噬/破骨/小胶质细胞 **TREM2/DAP12** 直接复用 NK 的 DAP12 ITAM → **Syk** → ERK、PI3K、PLCγ、Vav（人 TREM2 或 DAP12 缺失可致 Nasu-Hakola 病）（[PMID:30127720](https://pubmed.ncbi.nlm.nih.gov/30127720/)、[PMID:20484116](https://pubmed.ncbi.nlm.nih.gov/20484116/)）。

### 2.2 hemITAM（半免疫受体酪氨酸激活模体）

- **文献核实特征**：位于 C 型凝集素样受体（CTLR）N 端胞内区或人中性粒细胞受体胞内区的**单拷贝酪氨酸信号模体**（通用简式当前已检索文献未明文详述），经酪氨酸磷酸化后招募 **Syk**（或在粒细胞中直接偶联小 GTP 酶 **Rac**），且模体内部或邻近的非保守氨基酸可精细调谐 Syk 招募强度与下游输出（[PMID:29208681](https://pubmed.ncbi.nlm.nih.gov/29208681/)、[PMID:23609447](https://pubmed.ncbi.nlm.nih.gov/23609447/)、[PMID:22469950](https://pubmed.ncbi.nlm.nih.gov/22469950/)）。
- **人源 NK 细胞主干代表**：
  - **NKp80**：与配体 **AICL** 相邻编码于人天然杀伤基因复合体（NKC）。其胞内携带**非典型 hemITAM 样序列**，其中第 6 位非保守精氨酸（Arg6）显著削弱磷酸化与 Syk 招募，从而主动“限幅”NKp80 的单独杀伤力，使其作为共激活受体在 NK–单核细胞对话及髓系恶性细胞识别中受控发力（[PMID:23609447](https://pubmed.ncbi.nlm.nih.gov/23609447/)、[PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/)）。
  - **NKp65**：与角质形成细胞专属配体 **KACL (CLEC2A)** 相邻编码，依靠氨基端功能性 **hemITAM** 触发对人皮肤角质形成细胞的细胞毒性与促炎因子释放（[PMID:20194751](https://pubmed.ncbi.nlm.nih.gov/20194751/)、[PMID:29208681](https://pubmed.ncbi.nlm.nih.gov/29208681/)）。
- **跨免疫细胞映射**：
  - **人源髓系细胞**：同处 NKC 基因簇的 **Dectin-1** 经 hemITAM→Syk 触发吞噬与细胞因子产生（[PMID:29208681](https://pubmed.ncbi.nlm.nih.gov/29208681/)）；人中性粒细胞专属 **CEACAM3** 则通过 hemITAM 直接偶联 **Rac** 驱动非调理素依赖的快速吞噬杀菌（[PMID:22469950](https://pubmed.ncbi.nlm.nih.gov/22469950/)）。
  - **人源 T 细胞 / B 细胞**：该谱系无经典代表（hemITAM CTLR 在谱系分布上高度集中于髓系细胞与固有淋巴细胞，[PMID:29208681](https://pubmed.ncbi.nlm.nih.gov/29208681/)）。

### 2.3 YINM / YMNM (YxxM)（PI3K–Grb2 结合酪氨酸模体）

- **文献核实保守序列**：人源 DAP10 为 `YINM`（[PMID:23396805](https://pubmed.ncbi.nlm.nih.gov/23396805/)、[PMID:27221592](https://pubmed.ncbi.nlm.nih.gov/27221592/)、[PMID:32075046](https://pubmed.ncbi.nlm.nih.gov/32075046/)），人源 T 细胞 CD28 近膜端为 `YMNM`（[PMID:30405612](https://pubmed.ncbi.nlm.nih.gov/30405612/)）。
- **人源 NK 细胞主干代表——NKG2D–DAP10 复合物**：
  - **人源物种与路径独立性要点**：在人类 NK 细胞中，**NKG2D (KLRK1)** 识别肿瘤或应激诱导的 **MICA、MICB、ULBPs**，且**专一与同源二聚体接头 DAP10 (HCST) 偶联**（不偶联 DAP12，[PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/)），其信号转导**完全不依赖 Syk、ZAP-70、LAT 与 NTAL**（[PMID:23396805](https://pubmed.ncbi.nlm.nih.gov/23396805/)）。
  - **上游支架与双分支协同**：SFKs 磷酸化 DAP10 胞内 `YINM` 后，同时结合 **PI3K p85 亚基** 与 **Grb2**（[PMID:16582911](https://pubmed.ncbi.nlm.nih.gov/16582911/)、[PMID:23396805](https://pubmed.ncbi.nlm.nih.gov/23396805/)）：① 在上游支架层优先磷酸化 **SLP-76 的 `Tyr128`**，与 2B4 磷酸化的 `Tyr113` 互补结合并充分激活核心检查点 **Vav1** 以冲破 **c-Cbl** 抑制，进而激活下游 **PLC-γ2**（Ca²⁺ 动员）与 **EVL–WASP–VASP**（F-actin 聚合）（[PMID:22786724](https://pubmed.ncbi.nlm.nih.gov/22786724/)、[PMID:20189481](https://pubmed.ncbi.nlm.nih.gov/20189481/)、[PMID:31235500](https://pubmed.ncbi.nlm.nih.gov/31235500/)）；② 经 p85 驱动并行 **PI3K–Akt** 分支，与 Vav1 协同完成 **NF-κB p65 分步磷酸化** 驱动细胞因子转录（[PMID:27221592](https://pubmed.ncbi.nlm.nih.gov/27221592/)）。
- **跨免疫细胞映射**：
  - **人源 T 细胞**：**CD28** 近膜端 **YMNM** 直接结合并激活 **PI3K p85α** 与 **Grb2、GADS**，提供防止 T 细胞无能的经典共刺激第二信号（[PMID:30405612](https://pubmed.ncbi.nlm.nih.gov/30405612/)、[PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/)）。
  - **人源 B 细胞**：**CD19** 经 Lyn 磷酸化激活 **PI3K** 产生 **PIP3**，经 PH 结构域募集 BLNK、PLCγ、BTK、AKT 与 PDK1 渐进放大 BCR 信号（具体残基编号当前已检索文献未明文详述，[PMID:29681901](https://pubmed.ncbi.nlm.nih.gov/29681901/)）。
  - **人源髓系细胞**：**DAP10** 协助巨噬/破骨细胞 **TREM2–DAP12** 复合物招募 **PI3K**，而 **SHIP-1** 可借 SH2 直接结合 DAP12 阻断 PI3K 招募以限幅（[PMID:20484116](https://pubmed.ncbi.nlm.nih.gov/20484116/)）。

### 2.4 ITT / ITT-like（免疫球蛋白尾部酪氨酸样模体）

- **文献核实特征**：保守的酪氨酸-天冬酰胺磷酸化模体（如 TIGIT 中的 Tyr225 / Asn227），由 Src 家族激酶磷酸化后招募接头蛋白 **Grb2**（及激活语境下的 Class IA PI3K，或 TIGIT 中的 **β-arrestin 2**）（[PMID:21324660](https://pubmed.ncbi.nlm.nih.gov/21324660/)、[PMID:26552706](https://pubmed.ncbi.nlm.nih.gov/26552706/)、[PMID:23154388](https://pubmed.ncbi.nlm.nih.gov/23154388/)、[PMID:24817116](https://pubmed.ncbi.nlm.nih.gov/24817116/)）。
- **人源 NK 细胞主干代表（同模体、反极性的经典配对对决）**：
  - **正向：CD226 (DNAM-1)**——识别 **CD155 (PVR)** 与 **CD112 (Nectin-2)**；Src 激酶磷酸化其 **ITT-like** 模体 → 结合 **Grb2** → 激活 **Vav1、PI3K、PLC-γ1** → 驱动 **Erk、Akt**、钙内流、肌动蛋白聚合与颗粒极化（[PMID:26552706](https://pubmed.ncbi.nlm.nih.gov/26552706/)、[PMID:25743219](https://pubmed.ncbi.nlm.nih.gov/25743219/)）。
  - **负向：TIGIT（ITIM + ITT-like 双模体）**——以更高亲和力竞争结合 CD155，其 ITT-like 模体 Tyr225 磷酸化后反而主导负调控，并分出两条精准抑制支路：① 结合 **Grb2** 招募 **SHIP-1** 终止 PI3K 与 MAPK，破坏颗粒极化与杀伤（[PMID:23154388](https://pubmed.ncbi.nlm.nih.gov/23154388/)）；② 结合 **β-arrestin 2** 招募 **SHIP-1** 阻断 **TRAF6** 自身泛素化，关闭 **NF-κB** 并抑制 **IFN-γ** 产生（[PMID:24817116](https://pubmed.ncbi.nlm.nih.gov/24817116/)）。
- **跨免疫细胞映射**：
  - **人源 B 细胞（命名源头）**：类别转换记忆 B 细胞的膜结合免疫球蛋白（**mIgG / mIgE**）胞内尾携带固有 **ITT** 模体，招募 **Grb2** 与 **Class IA PI3K** 赋予记忆 B 细胞更强的二次抗原信号放大能力（[PMID:21324660](https://pubmed.ncbi.nlm.nih.gov/21324660/)）。
  - **人源 T 细胞**：CD8+ T 细胞同样表达 **CD226** 与 **TIGIT** 竞争轴（[PMID:26552706](https://pubmed.ncbi.nlm.nih.gov/26552706/)、[PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/)）。
  - **人源髓系细胞**：该谱系无经典代表。

### 2.5 ITSM（免疫受体酪氨酸开关模体）

- **文献核实保守序列**：`TxYxx(V/I)`（[PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/)；PD-1 胞内 ITSM 为 `TEY248ATI`）。
- **“开关”本质**：同一磷酸化 ITSM 既可招募小接头蛋白 **SAP (SH2D1A)** 引入激酶 **Fyn** 并阻断磷酸酶对接，从而转导正向共刺激信号；也可以在缺乏功能性 SAP（如人类 X 连锁淋巴增生综合征 XLP）或在 PD-1 胞内语境中招募 **SHP-1 / SHP-2 / SHIP / Csk** 转为强抑制信号（[PMID:15713798](https://pubmed.ncbi.nlm.nih.gov/15713798/)、[PMID:17215871](https://pubmed.ncbi.nlm.nih.gov/17215871/)、[PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/)）。
- **人源 NK 细胞主干代表**：
  - **CD244 (2B4, SLAMF4)**（配体 **CD48**）：胞内含 **4 个 ITSM**，其中第 1 个 ITSM 足以驱动激活，第 3 个 ITSM 在无 SAP 时招募 SHP-1/SHP-2/SHIP/Csk 介导抑制；SAP 能结合全部 4 个磷酸化 ITSM 并屏蔽上述负调控分子（[PMID:15713798](https://pubmed.ncbi.nlm.nih.gov/15713798/)、[PMID:18425106](https://pubmed.ncbi.nlm.nih.gov/18425106/)）。
  - **NTB-A (SLAMF6)**：同源亲和结合的 SLAM 家族 NK 协同共受体（[PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/)、[PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/)）。
  - **PD-1（NK 肿瘤诱导表达语境，ITIM + ITSM 双模体）**：健康静息人 NK 极少表达，但在肿瘤微环境中受 **IL-15、IL-12、IL-18 联合皮质醇** 诱导表达，结合 PD-L1/PD-L2 介导 NK 衰竭（[PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/)、[PMID:30778167](https://pubmed.ncbi.nlm.nih.gov/30778167/)）。
- **跨免疫细胞映射**：人源 T 细胞 **PD-1**（Lck 磷酸化 ITIM `VDY223GEL` + ITSM `TEY248ATI` → **SHP-2**）与 **SLAM (CD150)**（同源结合 → SAP–Fyn）（[PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/)、[PMID:17215871](https://pubmed.ncbi.nlm.nih.gov/17215871/)）；B 细胞亦表达 SLAM 家族成员，髓系单核/巨噬/DC 亦可表达 PD-1（[PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/)、[PMID:37484024](https://pubmed.ncbi.nlm.nih.gov/37484024/)）。

### 2.6 ITIM（免疫受体酪氨酸抑制模体）

- **文献核实保守序列**：`S/I/V/LxYxxI/V/L`（[PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/)、[PMID:35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/)；KIR 经典结合位点亦记作 `V/IxYxxL/V`，[PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/)）。
- **核心抑制级联**：配体结合触发 SFKs 磷酸化 ITIM → 招募 SH2 结构域磷酸酶——蛋白酪氨酸磷酸酶 **SHP-1 / SHP-2** 或肌醇 5'-磷酸酶 **SHIP-1 / SHIP-2**。在人源 NK 细胞中，**KIR-L** 与 **CD94/NKG2A** 招募 **SHP-1** 直接去磷酸化核心激活枢纽 **Vav1**，同时借 **c-Abl** 磷酸化失活小接头 **Crk**，快速拆解免疫突触（[PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/)、[PMID:23516982](https://pubmed.ncbi.nlm.nih.gov/23516982/)、[PMID:23278746](https://pubmed.ncbi.nlm.nih.gov/23278746/)）。
- **人源 NK 细胞主干代表**：
  - **HLA-I 特异性三大防线**：**KIR-L（KIR2DL1/2/3 识 HLA-C，KIR3DL1/2 识 HLA-B/A）**、**CD94/NKG2A（识 HLA-E）** 与含 **4 个 ITIM** 的广谱 HLA-I 受体 **LILRB1 (ILT2)**（[PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/)、[PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/)、[PMID:30778167](https://pubmed.ncbi.nlm.nih.gov/30778167/)）。
  - **非 HLA-I 抑制检查点**：**TIGIT**（ITIM + ITT-like，识 CD155）、**CD96**（识 CD155）、**Siglec-7 / Siglec-9**（识肿瘤过度表达的唾液酸聚糖，[PMID:31143186](https://pubmed.ncbi.nlm.nih.gov/31143186/)）、**LAIR-1**（识细胞外基质胶原）以及肿瘤微环境诱导表达的 **PD-1**（ITIM + ITSM）（[PMID:33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/)、[PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/)）。
- **跨免疫细胞映射（SHP-1/2 vs. SHIP-1 分工对照）**：
  - **人源 B 细胞**：**CD22 (Siglec-2)** 借 Lyn 磷酸化 ITIM 招募 **SHP-1** 去磷酸化 CD79a/b、Syk 与 BLNK；**FcγRIIB** 则典型借 ITIM 招募脂质磷酸酶 **SHIP-1** 水解 PIP3 为 PIP2 阻断 PI3K 通路（SHP-1 对其非必需）（[PMID:29681901](https://pubmed.ncbi.nlm.nih.gov/29681901/)、[PMID:11043768](https://pubmed.ncbi.nlm.nih.gov/11043768/)）。
  - **人源髓系细胞**：巨噬细胞三大“别吃我”检查点——**SIRPα**（识 CD47 → SHP-1/2 减少非肌球蛋白 IIA 聚集抑吞噬）、**LILRB1**（识 MHC-I）与 **Siglec-10**（识 CD24 → SHP-1/2）（[PMID:37484024](https://pubmed.ncbi.nlm.nih.gov/37484024/)、[PMID:19144521](https://pubmed.ncbi.nlm.nih.gov/19144521/)）。
  - **人源 T 细胞**：**PD-1**、**TIGIT**、**LAIR-1**（抑制 Lck/CD3ζ/ZAP-70/MAPK）与 **CD94/NKG2A**（[PMID:35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/)、[PMID:30778167](https://pubmed.ncbi.nlm.nih.gov/30778167/)）。

---

## 三、第二篇：非酪氨酸类免疫受体胞内信号模体体系

### 3.1 TNFRSF 多酸性 TRAF 结合模体（泛素信号体体系）

- **文献核实序列与机制**：完全独立于酪氨酸激酶磷酸化。人源 **4-1BB (CD137, TNFRSF9)** 胞内尾携带两个多酸性 TRAF 结合保守区 **`234TTQEE238`** 与 **`246PEEEE250`**（C 端 `246PEEEE250` 结合偏好更强）。配体三聚体（CD137L）诱导受体三聚化后招募 **TRAF1、TRAF2、TRAF3** 与 E3 泛素连接酶 **cIAP1/2** 构建信号体，形成两条经典分支：① **K63-泛素化**激活 **TAK1** → 磷酸化 **IKKβ/IKK** 激活**经典 NF-κB1 与 ERK**，并经 **MKK** 激活 **p38 MAPK**；② cIAP1/2 介导 **TRAF3 K48-泛素化降解** → 释放 **NIK** → 激活**非经典 NF-κB2**（[PMID:30524423](https://pubmed.ncbi.nlm.nih.gov/30524423/)、[PMID:26773716](https://pubmed.ncbi.nlm.nih.gov/26773716/)）。
- **人源 NK 细胞主干代表**：**4-1BB (CD137)**（活化后诱导表达于人 NK 与 T 细胞，抗凋亡并强化抗肿瘤功能，[PMID:30524423](https://pubmed.ncbi.nlm.nih.gov/30524423/)、[PMID:26773716](https://pubmed.ncbi.nlm.nih.gov/26773716/)）与 **CD27 (TNFRSF7)**（经 TRAF 调控 NK 分化亚群与活化，[PMID:30405612](https://pubmed.ncbi.nlm.nih.gov/30405612/)、[PMID:32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/)）。
- **跨免疫细胞映射**：人源 T 细胞共刺激受体 **4-1BB / OX40 (CD134)**（[PMID:30405612](https://pubmed.ncbi.nlm.nih.gov/30405612/)）；人源 B 细胞核心 T 辅助受体 **CD40**（结合 TFH 细胞 CD40L，招募 TRAF2/TRAF5/TRAF6 激活 NF-κB 驱动成熟与抗体类别转换，其中 **TRAF6** 同时打通 TNFRSF 与 IL-1R/TLR 两大超家族，[PMID:30405612](https://pubmed.ncbi.nlm.nih.gov/30405612/)、[PMID:17633022](https://pubmed.ncbi.nlm.nih.gov/17633022/)）。

### 3.2 TIR 结构域（Toll / IL-1 受体胞内结构域）

- **文献核实结构与双分支级联**：Toll 样受体（TLR）为 I 型跨膜蛋白，胞外亮氨酸富集重复（LRR）识别病原相关分子模式（PAMP），胞内则依靠约 **200 个氨基酸的保守 TIR 结构域**通过 **TIR–TIR 同源相互作用**招募下游含 TIR 接头蛋白（**MyD88、TIRAP/Mal、TRIF/TICAM-1、TRAM**），不依赖酪氨酸磷酸化（[PMID:32377528](https://pubmed.ncbi.nlm.nih.gov/32377528/)、[PMID:14751757](https://pubmed.ncbi.nlm.nih.gov/14751757/)、[PMID:15642149](https://pubmed.ncbi.nlm.nih.gov/15642149/)）：
  - **MyD88 依赖分支**（除 TLR3 外全部人源 TLR）：TIR → **MyD88** → **IRAKs** → **TRAF6 / TAB2** → **TAK1** → **NF-κB** 与 MAPK（注意：**TAK1** 成为 TNFRSF TRAF2 与 TLR MyD88–TRAF6 两大非酪氨酸通路的共同下游汇聚枢纽！）。
  - **TRIF 依赖分支**（**TLR3** 专属，以及 **TLR4** 经 TRAM 共享）：TIR → **TRIF (TICAM-1)** → 启动非 MyD88 抗病毒与干扰素信号。
- **人源 NK 细胞主干代表**：人源 NK 细胞表达多种 TLR——表面 **TLR2（TLR2/1 或 TLR2/6）** 识别细菌脂肽/OmpA 经 MyD88 诱导 **IFN-γ 与 α-防御素**；内体 **TLR3** 识别病毒 dsRNA 专走 **TRIF**；内体 **TLR7 / TLR8** 识别病毒 ssRNA 与咪唑喹啉激动剂，且人源 **TLR8** 功能完整并在 **CD56bright NK 细胞** 中发挥显著免疫调节作用（[PMID:32377528](https://pubmed.ncbi.nlm.nih.gov/32377528/)、[PMID:37451320](https://pubmed.ncbi.nlm.nih.gov/37451320/)）。
- **跨免疫细胞映射**：人源髓系 APC（巨噬/DC）经典高表达 **TLR4**（识别 LPS，同时启动 TIRAP–MyD88 与 TRAM–TRIF 双分支）及 TLR2/7/8（[PMID:32377528](https://pubmed.ncbi.nlm.nih.gov/32377528/)、[PMID:14751757](https://pubmed.ncbi.nlm.nih.gov/14751757/)、[PMID:37451320](https://pubmed.ncbi.nlm.nih.gov/37451320/)）；在当前聚焦的经典模式识别主干中，T/B 细胞保留教学留白。

---

## 四、第三篇：人源 NK 细胞信号整合与稳态教育/授权专题

### 4.1 酪氨酸模体激活协同与抑制截断整合图（六层精确因果链 · Mermaid）

```mermaid
flowchart TD
    %% L1: 膜表面受体层
    R1["CD16 / NKp46 / NKp30 (CD3ζ/FcRγ)<br/>NKp44 / KIR-S / NKG2C (DAP12)"] --> M1["ITAM → Syk / ZAP-70<br/>YxxL/Ix(6-8)YxxL/I"]
    R2["NKp80 (AICL) / NKp65 (KACL)"] --> M1B["hemITAM → Syk<br/>单拷贝酪氨酸 · 无接头"]
    R3["NKG2D (MICA/B, ULBPs)<br/>人源专一偶联 DAP10"] --> M2["DAP10 YINM<br/>p85-PI3K + Grb2"]
    R4["CD226 / DNAM-1 (CD155/CD112)"] --> M3["ITT-like → Grb2"]
    R5["CD244 / 2B4 (CD48) · NTB-A"] --> M4["ITSM → SAP + Fyn<br/>TxYxx(V/I)"]
    R6["KIR-L / CD94-NKG2A / LILRB1<br/>Siglec-7,9 / LAIR-1 / TIGIT / PD-1*"] --> M5["ITIM → SHP-1 / SHP-2<br/>S/I/V/LxYxxI/V/L"]
    R6 -->|"TIGIT Tyr225"| M6["TIGIT ITT-like → SHIP-1<br/>Grb2 / β-arrestin 2 双支路"]

    %% L2 -> L3: 明确区分 LAT/NTAL 与 SLP-76 (Y128/Y113) 及 PI3K-Akt
    M1 -->|"ITAM 专属"| S1["L3: LAT / NTAL 跨膜支架<br/>Tyr132 · Vav2/Vav3"]
    M1 -->|"CD16/Syk 双位点 Y113+Y128"| S2["L3: SLP-76 互补整合支架<br/>Y128(NKG2D) + Y113(2B4)"]
    M2 -->|"优先磷酸化 Y128 (不依赖 LAT)"| S2
    M4 -->|"优先磷酸化 Y113"| S2
    M2 -->|"p85 招募"| S3["L3: PI3K → Akt 并行分支"]
    M3 -->|"驱动 PI3K-Akt"| S3
    S1 --> S3

    %% L3 -> L4: SLP-76 明确位于 Vav1 上游!
    S2 -->|"Y113+Y128 结合并充分磷酸化"| C1["L4: Vav1 核心激活检查点<br/>需冲破 E3 连接酶 c-Cbl 阈下抑制"]
    M3 -->|"Grb2 协同激活"| C1

    %% L4 -> L5: Vav1 与 LAT 明确位于 PLC-γ / F-actin / NF-κB 上游!
    C1 -->|"冲破 c-Cbl 激活 PLC-γ2"| E1["L5: PLC-γ1 / PLC-γ2<br/>Ca²⁺ 动员 · MAPK/ERK"]
    S1 -->|"LAT Y132 招募 PLC-γ1/2"| E1
    C1 -->|"EVL-WASP-VASP & p65"| E2["L5: EVL/F-actin 与 NF-κB p65<br/>骨架极化 · p65 分步磷酸化"]
    S3 -->|"协同 p65 分步磷酸化"| E2

    %% Inhibitory Interception (4 PubMed-verified targets)
    M5 -.->|"① SHP-1 直接去磷酸化 Vav1"| C1
    M5 -.->|"② SHP-1 去磷酸化 LAT Y132 + Cbl 降解"| S1
    M5 -.->|"③ SHP-1 去磷酸化 PLC-γ1/2"| E1
    M5 -.->|"④ 诱导 c-Abl 磷酸化"| C2["L4: c-Abl → Crk 失活<br/>解离 Crk–C3G"]
    C2 -.->|"拆解杀伤突触"| O1
    M6 -.->|"Grb2→SHIP-1 截断 PI3K/MAPK"| S3
    M6 -.->|"β-arrestin 2→SHIP-1 抑 TRAF6/NF-κB"| O2

    %% L5 -> L6: Effectors
    E1 -->|"Ca²⁺ 触发脱颗粒"| O1["L6: 颗粒极化与脱颗粒杀伤<br/>(穿孔素/颗粒酶 · ADCC)"]
    E2 -->|"F-actin 驱动颗粒极化"| O1
    S3 -->|"PI3K 协同脱颗粒"| O1
    M1B -->|"Syk 驱动受控杀伤"| O1
    E1 -->|"Ca²⁺ / ERK"| O2["L6: 细胞因子分泌<br/>(IFN-γ / TNF-α)"]
    E2 -->|"NF-κB 驱动转录"| O2
    M1B -->|"Syk 促炎症因子"| O2
```

### 4.2 非酪氨酸类模体信号分支图（Mermaid）

```mermaid
flowchart TD
    NR1["4-1BB (CD137) / CD27<br/>TNFRSF 共刺激"] -->|"三聚化"| NM1["多酸性 TRAF 结合模体<br/>234TTQEE238 / 246PEEEE250<br/>TRAF1/2/3 + cIAP1/2"]
    NR2["TLR2 · TLR7 / TLR8<br/>细菌脂肽 / 病毒 ssRNA"] -->|"TIR-TIR"| NM2["TIR 结构域 → MyD88<br/>IRAKs → TRAF6 / TAB2"]
    NR3["TLR3 (内体 dsRNA)"] -->|"TIR-TIR 专一"| NM3["TIR 结构域 → TRIF (TICAM-1)"]

    NM1 -->|"K48 降解 TRAF3"| NH1["释放 NIK → 非经典 NF-κB2"]
    NM1 -->|"K63-泛素化"| NH2["TAK1 汇聚枢纽<br/>IKKβ/NF-κB1 · MKK/p38/ERK"]
    NM2 -->|"K63-泛素化"| NH2
    NM3 --> NH3["TRIF 非 MyD88 抗病毒信号轴"]

    NH1 --> NO1["抗凋亡、增殖与持续抗肿瘤共刺激"]
    NH2 --> NO1
    NH2 --> NO2["IFN-γ、α-防御素与促炎因子分泌"]
    NH3 --> NO2
```

### 4.3 精简专题：SLP-76 → Vav1 精确上下游层级、四重抑制截断与 NK 教育/授权

1. **为什么之前把 `LAT / SLP-76 / PLCγ` 与 `Vav1` 并列容易产生歧义？——文献确立的精确上下游层级**：
   - **第一步（近端分流：`LAT/NTAL` 属 ITAM 专属，非 ITAM 受体不依赖 LAT）**：`ITAM → Syk/ZAP-70` 磷酸化跨膜支架 **LAT (`Tyr132`) / NTAL**，直接招募 **PLC-γ1/2** 并激活 **Vav2/Vav3** 与 PI3K；而 **NKG2D–DAP10 (`YINM`)** 的信号转导**完全不依赖 Syk、ZAP-70、LAT 与 NTAL**（[PMID:23396805](https://pubmed.ncbi.nlm.nih.gov/23396805/)、[PMID:27221712](https://pubmed.ncbi.nlm.nih.gov/27221712/)）。
   - **第二步（上游整合支架：`SLP-76` 明确位于 `Vav1` 上游！）**：静息人源 NK 细胞中，**NKG2D** 选择性优先磷酸化胞质接头 **SLP-76 的 `Tyr128`**，而 **2B4 (CD244)** 选择性优先磷酸化 **SLP-76 的 `Tyr113`**；单个位点磷酸化不足以触发杀伤，只有当配对共激活受体互补磷酸化 **`Tyr113` + `Tyr128`** 时，两个磷酸化酪氨酸分别结合 **Vav1**，才将下游 **Vav1** 磷酸化累加推升至协同水平。相反，**CD16** 单受体交联（及 Syk/ZAP-70）可直接同时磷酸化 `Tyr113` 与 `Tyr128` 两位点，这正是静息人 NK 中**仅 CD16 可单独激发细胞毒杀伤**的分子原因（[PMID:22786724](https://pubmed.ncbi.nlm.nih.gov/22786724/)、[PMID:23396805](https://pubmed.ncbi.nlm.nih.gov/23396805/)、[PMID:28736554](https://pubmed.ncbi.nlm.nih.gov/28736554/)、[PMID:16150947](https://pubmed.ncbi.nlm.nih.gov/16150947/)）。
   - **第三步（核心开关检查点：`Vav1` 突破 `c-Cbl` 阈下抑制，位于 `PLC-γ2` 与 `F-actin / NF-κB` 上游！）**：单受体激活产生的弱 Vav1 信号会被 E3 泛素连接酶 **c-Cbl** 压制；只有经 `SLP-76 (Y113+Y128)` 互补激活实现足量 Vav1 磷酸化并冲破 **c-Cbl** 屏障后，**Vav1** 才启动下游三大执行轴（[PMID:20189481](https://pubmed.ncbi.nlm.nih.gov/20189481/)、[PMID:21632469](https://pubmed.ncbi.nlm.nih.gov/21632469/)）：
     1) **Vav1 → PLC-γ2**（非 ITAM 路径高度依赖 PLC-γ2，ITAM 路径冗余使用 PLC-γ1/2）→ 内质网 **Ca²⁺ 动员** 与 ERK/MAPK → 触发脱颗粒（[PMID:20189481](https://pubmed.ncbi.nlm.nih.gov/20189481/)、[PMID:23396805](https://pubmed.ncbi.nlm.nih.gov/23396805/)、[PMID:17100877](https://pubmed.ncbi.nlm.nih.gov/17100877/)）；
     2) **Vav1 → EVL–WASP–VASP** → 杀伤突触 **F-actin 聚合与颗粒极化**（[PMID:31235500](https://pubmed.ncbi.nlm.nih.gov/31235500/)）；
     3) **Vav1 + 并行 PI3K–Akt（主要由 NKG2D 或 CD226 提供）** → 协同完成 **NF-κB p65 分步磷酸化** → 驱动 IFN-γ / TNF-α 转录（XLP1 患者因 2B4/SAP 缺陷导致该检查点失灵，[PMID:27221592](https://pubmed.ncbi.nlm.nih.gov/27221592/)）。
2. **抑制性受体的四重精准截断靶点**：
   - ① **SHP-1 直接去磷酸化 `Vav1`**（早于肌动蛋白聚合，统一封锁各类激活受体，[PMID:12917349](https://pubmed.ncbi.nlm.nih.gov/12917349/)、[PMID:21632469](https://pubmed.ncbi.nlm.nih.gov/21632469/)）；
   - ② **SHP-1 直接去磷酸化 `LAT (Tyr132)` 与 `PLC-γ1 / PLC-γ2`**，且抑制受体同时上调 **c-Cbl / Cbl-b** 泛素化降解 **LAT**，阻止 PLC-γ 募集至突触（[PMID:27221712](https://pubmed.ncbi.nlm.nih.gov/27221712/)、[PMID:28042374](https://pubmed.ncbi.nlm.nih.gov/28042374/)）；
   - ③ **c-Abl 磷酸化 `Crk`** 促其从鸟苷酸交换因子 **C3G** 解离，主动拆解杀伤突触（且即使敲降 c-Cbl，HLA-E–NKG2A 抑制仍居主导地位，[PMID:18835194](https://pubmed.ncbi.nlm.nih.gov/18835194/)、[PMID:20189481](https://pubmed.ncbi.nlm.nih.gov/20189481/)）；
   - ④ **TIGIT `ITT-like (Tyr225)`** 分别经 **Grb2–SHIP-1** 截断 PI3K/MAPK（抑颗粒极化）与经 **β-arrestin 2–SHIP-1** 阻断 TRAF6/NF-κB（抑 IFN-γ）（[PMID:23154388](https://pubmed.ncbi.nlm.nih.gov/23154388/)、[PMID:24817116](https://pubmed.ncbi.nlm.nih.gov/24817116/)）。
3. **稳态教育/授权与可逆校准（发育与微环境尺度）**：看似悖论的是，HLA-I 抑制性受体在稳态发育期持续感知自身 HLA-I，反而通过 **licensing / arming（授权/武装）** 与 **tuning（动态校准）** 模型赋予 NK 细胞高功能应答胜任力，使其在遭遇 HLA-I 下调的病毒感染或肿瘤靶细胞（“自我缺失 missing-self”）时能强力杀伤；而未表达自源抑制受体的 NK 细胞则维持低应答状态避免自身免疫损伤。该授权是**可逆的（revocable license model）**，会随微环境中自身 HLA-I 表达波动及 IL-15/IL-12/IL-18 等细胞因子预激动态调整活化阈值（[PMID:23516982](https://pubmed.ncbi.nlm.nih.gov/23516982/)、[PMID:29512837](https://pubmed.ncbi.nlm.nih.gov/29512837/)、[PMID:36742337](https://pubmed.ncbi.nlm.nih.gov/36742337/)、[PMID:29413815](https://pubmed.ncbi.nlm.nih.gov/29413815/)）。

---

## 五、跨免疫细胞胞内模体对照矩阵（自动同步）

<!-- AUTO:CROSS_LINEAGE_MATRIX:START -->
| 胞内模体（体系） | 保守序列特征（文献核实） | 人源 NK 细胞（主干） | 人源 T 细胞 | 人源 B 细胞 | 人源髓系细胞 |
| --- | --- | --- | --- | --- | --- |
| **ITAM**（免疫受体酪氨酸激活模体 · 酪氨酸模体体系） | `YxxL/Ix(6-8)YxxL/I` | CD16 (FcγRIIIa)（激活型）；NKp46 (NCR1)（激活型）；NKp30 (NCR3)（激活型）；NKp44 (NCR2)（激活型）；KIR-S (激活性 KIR：KIR2DS/3DS)（激活型）；CD94/NKG2C（激活型） | TCR/CD3 复合体（激活型） | BCR (CD79a/CD79b)（激活型） | TREM2 / DAP12 (+ DAP10)（激活型） |
| **hemITAM**（半免疫受体酪氨酸激活模体 · 酪氨酸模体体系） | `单拷贝酪氨酸信号模体（具体通用氨基酸共识式：当前已检索文献未明文详述）` | NKp80（共刺激型）；NKp65（激活型） | 该谱系无经典代表 | 该谱系无经典代表 | Dectin-1 (CLEC7A)（激活型）；CEACAM3（激活型） |
| **YINM / YMNM (YxxM)**（PI3K–Grb2 结合酪氨酸模体 · 酪氨酸模体体系） | `YINM（人 DAP10）/ YMNM（人 CD28 近膜端）` | NKG2D (KLRK1)（激活型） | CD28（共刺激型） | CD19（共刺激型） | TREM2 / DAP12 (+ DAP10)（激活型） |
| **ITT / ITT-like**（免疫球蛋白尾部酪氨酸样模体 · 酪氨酸模体体系） | `保守酪氨酸-天冬酰胺模体（如 TIGIT Tyr225 / Asn227；通用简式：当前已检索文献未明文详述）` | CD226 (DNAM-1)（共刺激型）；TIGIT（抑制型） | CD226 (T 细胞共刺激)（共刺激型） | 记忆 B 细胞膜 Ig (mIgG / mIgE)（共刺激型） | 该谱系无经典代表 |
| **ITSM**（免疫受体酪氨酸开关模体 · 酪氨酸模体体系） | `TxYxx(V/I)（如 PD-1 为 TEY248ATI）` | CD244 (2B4, SLAMF4)（双向开关型）；NTB-A (SLAMF6)（双向开关型）；PD-1 (CD279, 肿瘤诱导型 NK)（抑制型） | PD-1 (T 细胞核心检查点)（抑制型）；SLAM (CD150)（双向开关型） | 该谱系无经典代表 | 该谱系无经典代表 |
| **ITIM**（免疫受体酪氨酸抑制模体 · 酪氨酸模体体系） | `S/I/V/LxYxxI/V/L（KIR 经典结合位点亦记为 V/IxYxxL/V）` | KIR-L (抑制性 KIR：KIR2DL/3DL)（抑制型）；CD94/NKG2A（抑制型）；LILRB1 (ILT2 / CD85j)（抑制型）；TIGIT（抑制型）；CD96 (TACTILE)（抑制型）；Siglec-7 / Siglec-9（抑制型）；LAIR-1 (CD305)（抑制型）；PD-1 (CD279, 肿瘤诱导型 NK)（抑制型） | PD-1 (T 细胞核心检查点)（抑制型） | FcγRIIB (CD32B)（抑制型）；CD22 (Siglec-2)（抑制型） | SIRPα (CD172a)（抑制型）；Siglec-10 / LILRB1 (巨噬细胞)（抑制型） |
| **TRAF-binding motif**（TNFRSF 多酸性 TRAF 结合模体 · 非酪氨酸模体体系） | `多酸性 TRAF 结合保守区（人 CD137 为 234TTQEE238 与 246PEEEE250）` | 4-1BB (CD137, TNFRSF9)（共刺激型）；CD27 (TNFRSF7)（共刺激型） | OX40 (CD134) / 4-1BB (T 细胞)（共刺激型） | CD40 (TNFRSF5)（共刺激型） | 该谱系无经典代表 |
| **TIR domain**（Toll/IL-1 受体胞内结构域 · 非酪氨酸模体体系） | `约 200 aa 保守胞内 TIR 结构域（同源 TIR–TIR 结构域互作，非短肽酪氨酸模体）` | TLR2 (TLR2/1 或 TLR2/6)（激活型）；TLR3（激活型）；TLR7 / TLR8（激活型） | 该谱系无经典代表 | 该谱系无经典代表 | TLR4（激活型） |
<!-- AUTO:CROSS_LINEAGE_MATRIX:END -->

---

## 六、PubMed 参考文献索引（自动同步 · 全部本地缓存核验）

<!-- AUTO:REFERENCES:START -->
| PMID | 年份 / 期刊 | 文献标题 | 核验来源 | 支撑主题 |
| --- | --- | --- | --- | --- |
| [43078791](https://pubmed.ncbi.nlm.nih.gov/43078791/) | 2026 Nov 24 · *Immunology* | A Molecular Review of the T-Cell Receptor: CD3 Molecule Structure, Activation Pathways, and Clustering. | PubMed 摘要 | TCR/CD3 复合体 |
| [38411263](https://pubmed.ncbi.nlm.nih.gov/38411263/) | 2024 May · *Immunological reviews* | ITAM-based receptors in natural killer cells. | PubMed 摘要 | CD16 (FcγRIIIa)、CD94/NKG2C、模体:ITAM |
| [37596248](https://pubmed.ncbi.nlm.nih.gov/37596248/) | 2023 Aug 18 · *Nature communications* | TIGIT can inhibit T cell activation via ligation-induced nanoclusters, independent of CD226 co-stimulation. | PubMed 摘要 | CD226 (T 细胞共刺激) |
| [37484024](https://pubmed.ncbi.nlm.nih.gov/37484024/) | 2023 · *Frontiers in pharmacology* | New hope for tumor immunotherapy: the macrophage-related "do not eat me" signaling pathway. | PMC OA 全文 | LILRB1 (ILT2 / CD85j)、SIRPα (CD172a)、Siglec-10 / LILRB1 (巨噬细胞)、模体:ITIM、模体:ITSM |
| [37451320](https://pubmed.ncbi.nlm.nih.gov/37451320/) | 2023 Sep · *Immunology letters* | Human toll-like receptor 8 (TLR8) in NK cells: Implication for cancer immunotherapy. | PubMed 摘要 | TLR4、TLR7 / TLR8、模体:TIR domain、通路:non_tyrosine_branches |
| [36742337](https://pubmed.ncbi.nlm.nih.gov/36742337/) | 2023 · *Frontiers in immunology* | NK cell education: Physiological and pathological influences. | PMC OA 全文 | CD94/NKG2A、LILRB1 (ILT2 / CD85j)、NKp44 (NCR2)、NKp46 (NCR1)、稳态教育/授权（Education / Licensing）与可逆阈值校准 |
| [35757695](https://pubmed.ncbi.nlm.nih.gov/35757695/) | 2022 · *Frontiers in immunology* | Role of the ITAM-Bearing Receptors Expressed by Natural Killer Cells in Cancer. | PMC OA 全文 | CD16 (FcγRIIIa)、CD94/NKG2C、KIR-S (激活性 KIR：KIR2DS/3DS)、NKG2D (KLRK1)、NKp30 (NCR3)、NKp44 (NCR2) |
| [35408889](https://pubmed.ncbi.nlm.nih.gov/35408889/) | 2022 Mar 24 · *International journal of molecular sciences* | Immune Checkpoint Receptors Signaling in T Cells. | PMC OA 全文 | CD28、LAIR-1 (CD305)、NTB-A (SLAMF6)、PD-1 (CD279, 肿瘤诱导型 NK)、PD-1 (T 细胞核心检查点)、SLAM (CD150) |
| [33013909](https://pubmed.ncbi.nlm.nih.gov/33013909/) | 2020 · *Frontiers in immunology* | Inhibitory Receptors and Checkpoints in Human NK Cells, Implications for the Immunotherapy of Cancer. | PMC OA 全文 | CD94/NKG2A、CD94/NKG2C、CD96 (TACTILE)、KIR-L (抑制性 KIR：KIR2DL/3DL)、KIR-S (激活性 KIR：KIR2DS/3DS)、LAIR-1 (CD305) |
| [32377528](https://pubmed.ncbi.nlm.nih.gov/32377528/) | 2020 · *Journal of immunology research* | Toll-Like Receptors in Natural Killer Cells and Their Application for Immunotherapy. | PMC OA 全文 | TLR2 (TLR2/1 或 TLR2/6)、TLR3、TLR4、TLR7 / TLR8、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、模体:TIR domain |
| [32117298](https://pubmed.ncbi.nlm.nih.gov/32117298/) | 2020 · *Frontiers in immunology* | NK Cell-Based Immune Checkpoint Inhibition. | PMC OA 全文 | 4-1BB (CD137, TNFRSF9)、CD226 (DNAM-1)、CD226 (T 细胞共刺激)、CD27 (TNFRSF7)、CD94/NKG2A、CD96 (TACTILE) |
| [32075046](https://pubmed.ncbi.nlm.nih.gov/32075046/) | 2020 Feb 14 · *Biomolecules* | Recent Advances in Molecular Mechanisms of the NKG2D Pathway in Hepatocellular Carcinoma. | PubMed 摘要 | NKG2D (KLRK1)、模体:YINM / YMNM (YxxM) |
| [31235500](https://pubmed.ncbi.nlm.nih.gov/31235500/) | 2019 Jul 18 · *Journal of cell science* | NKG2D-DAP10 signaling recruits EVL to the cytotoxic synapse to generate F-actin and promote NK cell cytotoxicity. | PubMed 摘要 | NKG2D (KLRK1)、模体:YINM / YMNM (YxxM)、通路:tyrosine_integration |
| [31143186](https://pubmed.ncbi.nlm.nih.gov/31143186/) | 2019 · *Frontiers in immunology* | Sugar Free: Novel Immunotherapeutic Approaches Targeting Siglecs and Sialic Acids to Enhance Natural Killer Cell Cytotoxicity Against Cancer. | PMC OA 全文 | CD22 (Siglec-2)、CD226 (DNAM-1)、Siglec-7 / Siglec-9、稳态教育/授权（Education / Licensing）与可逆阈值校准、通路:tyrosine_integration |
| [30778167](https://pubmed.ncbi.nlm.nih.gov/30778167/) | 2019 May · *Cellular & molecular immunology* | Human NK cells: surface receptors, inhibitory checkpoints, and translational applications. | PubMed 摘要 | CD94/NKG2A、NKp30 (NCR3)、NKp44 (NCR2)、NKp46 (NCR1)、PD-1 (CD279, 肿瘤诱导型 NK)、PD-1 (T 细胞核心检查点) |
| [30524423](https://pubmed.ncbi.nlm.nih.gov/30524423/) | 2018 · *Frontiers in immunology* | CD137 (4-1BB) Signalosome: Complexity Is a Matter of TRAFs. | PMC OA 全文 | 4-1BB (CD137, TNFRSF9)、OX40 (CD134) / 4-1BB (T 细胞)、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、模体:TRAF-binding motif、通路:non_tyrosine_branches |
| [30405612](https://pubmed.ncbi.nlm.nih.gov/30405612/) | 2018 · *Frontiers in immunology* | Role of TRAFs in Signaling Pathways Controlling T Follicular Helper Cell Differentiation and T Cell-Dependent Antibody Responses. | PMC OA 全文 | 4-1BB (CD137, TNFRSF9)、CD27 (TNFRSF7)、CD28、CD40 (TNFRSF5)、OX40 (CD134) / 4-1BB (T 细胞)、模体:TRAF-binding motif |
| [30127720](https://pubmed.ncbi.nlm.nih.gov/30127720/) | 2018 · *Frontiers in cellular neuroscience* | Microglial TREM2/DAP12 Signaling: A Double-Edged Sword in Neural Diseases. | PMC OA 全文 | TREM2 / DAP12 (+ DAP10)、模体:ITAM |
| [29681901](https://pubmed.ncbi.nlm.nih.gov/29681901/) | 2018 · *Frontiers in immunology* | Putting on the Brakes: Regulatory Kinases and Phosphatases Maintaining B Cell Anergy. | PMC OA 全文 | BCR (CD79a/CD79b)、CD19、CD22 (Siglec-2)、CD40 (TNFRSF5)、FcγRIIB (CD32B)、模体:ITAM |
| [29512837](https://pubmed.ncbi.nlm.nih.gov/29512837/) | 2018 Jul · *Immunology* | Natural killer cell cytotoxicity and its regulation by inhibitory receptors. | PubMed 摘要 | 稳态教育/授权（Education / Licensing）与可逆阈值校准 |
| [29413815](https://pubmed.ncbi.nlm.nih.gov/29413815/) | 2018 Feb · *Current opinion in immunology* | Natural killer cell education in human health and disease. | PubMed 摘要 | 稳态教育/授权（Education / Licensing）与可逆阈值校准 |
| [29208681](https://pubmed.ncbi.nlm.nih.gov/29208681/) | 2017 Dec 05 · *Science signaling* | HemITAM: A single tyrosine motif that packs a punch. | PubMed 摘要 | Dectin-1 (CLEC7A)、NKp65、NKp80、模体:hemITAM、通路:tyrosine_integration |
| [28736554](https://pubmed.ncbi.nlm.nih.gov/28736554/) | 2017 · *Frontiers in immunology* | Differential Requirements for Src-Family Kinases in SYK or ZAP70-Mediated SLP-76 Phosphorylation in Lymphocytes. | PubMed 摘要 | 通路:tyrosine_integration |
| [28042374](https://pubmed.ncbi.nlm.nih.gov/28042374/) | 2016 · *Communicative & integrative biology* | Cbl ubiquitin ligases mediate the inhibition of natural killer cell activity. | PubMed 摘要 | KIR-L (抑制性 KIR：KIR2DL/3DL)、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、通路:tyrosine_integration |
| [27221712](https://pubmed.ncbi.nlm.nih.gov/27221712/) | 2016 May 24 · *Science signaling* | Dephosphorylation of the adaptor LAT and phospholipase C-γ by SHP-1 inhibits natural killer cell cytotoxicity. | PubMed 摘要 | KIR-L (抑制性 KIR：KIR2DL/3DL)、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、通路:tyrosine_integration |
| [27221592](https://pubmed.ncbi.nlm.nih.gov/27221592/) | 2016 May 25 · *Nature communications* | Stepwise phosphorylation of p65 promotes NF-κB activation and NK cell responses during target cell recognition. | PMC OA 全文 | CD226 (DNAM-1)、CD244 (2B4, SLAMF4)、NKG2D (KLRK1)、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、模体:YINM / YMNM (YxxM)、通路:tyrosine_integration |
| [26773716](https://pubmed.ncbi.nlm.nih.gov/26773716/) | 2016 Mar · *European journal of immunology* | Deciphering CD137 (4-1BB) signaling in T-cell costimulation for translation into successful cancer immunotherapy. | PubMed 摘要 | 4-1BB (CD137, TNFRSF9)、OX40 (CD134) / 4-1BB (T 细胞)、模体:TRAF-binding motif、通路:non_tyrosine_branches |
| [26552706](https://pubmed.ncbi.nlm.nih.gov/26552706/) | 2015 Nov 16 · *The Journal of experimental medicine* | DNAM-1 controls NK cell activation via an ITT-like motif. | PubMed 摘要 | CD226 (DNAM-1)、CD226 (T 细胞共刺激)、模体:ITT / ITT-like、通路:tyrosine_integration |
| [25743219](https://pubmed.ncbi.nlm.nih.gov/25743219/) | 2015 Apr · *Nature reviews. Immunology* | Balancing natural killer cell activation through paired receptors. | PubMed 摘要 | CD226 (DNAM-1)、CD226 (T 细胞共刺激)、CD96 (TACTILE)、TIGIT、模体:ITT / ITT-like、通路:tyrosine_integration |
| [24817116](https://pubmed.ncbi.nlm.nih.gov/24817116/) | 2014 Jun 20 · *The Journal of biological chemistry* | T-cell immunoglobulin and ITIM domain (TIGIT) receptor/poliovirus receptor (PVR) ligand engagement suppresses interferon-γ production of natural killer cells via β-arrestin 2-mediated negative signaling. | PubMed 摘要 | TIGIT、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、模体:ITT / ITT-like、通路:tyrosine_integration |
| [24639677](https://pubmed.ncbi.nlm.nih.gov/24639677/) | 2014 · *Frontiers in immunology* | Human NK cells: from surface receptors to the therapy of leukemias and solid tumors. | PMC OA 全文 | NKp30 (NCR3)、NKp46 (NCR1) |
| [23609447](https://pubmed.ncbi.nlm.nih.gov/23609447/) | 2013 Jun 14 · *The Journal of biological chemistry* | Attenuated natural killer (NK) cell activation through C-type lectin-like receptor NKp80 is due to an anomalous hemi-immunoreceptor tyrosine-based activation motif (HemITAM) with impaired Syk kinase recruitment capacity. | PubMed 摘要 | NKp80、模体:hemITAM、通路:tyrosine_integration |
| [23516982](https://pubmed.ncbi.nlm.nih.gov/23516982/) | 2013 · *Annual review of immunology* | Controlling natural killer cell responses: integration of signals for activation and inhibition. | PubMed 摘要 | KIR-L (抑制性 KIR：KIR2DL/3DL)、模体:ITIM、稳态教育/授权（Education / Licensing）与可逆阈值校准、通路:tyrosine_integration |
| [23278746](https://pubmed.ncbi.nlm.nih.gov/23278746/) | 2013 Jan · *Immunological reviews* | Building tolerance by dismantling synapses: inhibitory receptor signaling in natural killer cells. | PubMed 摘要 | 通路:tyrosine_integration |
| [23154388](https://pubmed.ncbi.nlm.nih.gov/23154388/) | 2013 Mar · *Cell death and differentiation* | Recruitment of Grb2 and SHIP1 by the ITT-like motif of TIGIT suppresses granule polarization and cytotoxicity of NK cells. | PubMed 摘要 | TIGIT、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、模体:ITT / ITT-like、通路:tyrosine_integration |
| [23396805](https://pubmed.ncbi.nlm.nih.gov/23396805/) | 2012 Dec · *Immune network* | Signaling for synergistic activation of natural killer cells. | PMC OA 全文 | CD16 (FcγRIIIa)、CD244 (2B4, SLAMF4)、NKG2D (KLRK1)、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、模体:YINM / YMNM (YxxM)、通路:tyrosine_integration |
| [22786724](https://pubmed.ncbi.nlm.nih.gov/22786724/) | 2012 Jul 10 · *Science signaling* | Complementary phosphorylation sites in the adaptor protein SLP-76 promote synergistic activation of natural killer cells. | PubMed 摘要 | CD16 (FcγRIIIa)、CD244 (2B4, SLAMF4)、NKG2D (KLRK1)、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、模体:YINM / YMNM (YxxM)、通路:tyrosine_integration |
| [22469950](https://pubmed.ncbi.nlm.nih.gov/22469950/) | 2012 Aug 01 · *Archives of biochemistry and biophysics* | HemITAM signaling by CEACAM3, a human granulocyte receptor recognizing bacterial pathogens. | PubMed 摘要 | CEACAM3、Dectin-1 (CLEC7A)、模体:hemITAM |
| [21632469](https://pubmed.ncbi.nlm.nih.gov/21632469/) | 2011 May 31 · *Science signaling* | Integration of activating and inhibitory receptor signaling by regulated phosphorylation of Vav1 in immune cells. | PubMed 摘要 | 急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、通路:tyrosine_integration |
| [21324660](https://pubmed.ncbi.nlm.nih.gov/21324660/) | 2011 Jun · *Current opinion in immunology* | The signaling tool box for tyrosine-based costimulation of lymphocytes. | PubMed 摘要 | 模体:ITT / ITT-like、记忆 B 细胞膜 Ig (mIgG / mIgE)、通路:tyrosine_integration |
| [20484116](https://pubmed.ncbi.nlm.nih.gov/20484116/) | 2010 May 18 · *Science signaling* | TREM2- and DAP12-dependent activation of PI3K requires DAP10 and is inhibited by SHIP1. | PubMed 摘要 | TREM2 / DAP12 (+ DAP10)、模体:YINM / YMNM (YxxM) |
| [20194751](https://pubmed.ncbi.nlm.nih.gov/20194751/) | 2010 Mar 16 · *Proceedings of the National Academy of Sciences of the United States of America* | Interaction of C-type lectin-like receptors NKp65 and KACL facilitates dedicated immune recognition of human keratinocytes. | PubMed 摘要 | NKp65、模体:hemITAM、通路:tyrosine_integration |
| [20189481](https://pubmed.ncbi.nlm.nih.gov/20189481/) | 2010 Feb 26 · *Immunity* | Synergistic signals for natural cytotoxicity are required to overcome inhibition by c-Cbl ubiquitin ligase. | PubMed 摘要 | CD244 (2B4, SLAMF4)、CD94/NKG2A、NKG2D (KLRK1)、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、通路:tyrosine_integration |
| [19295630](https://pubmed.ncbi.nlm.nih.gov/19295630/) | 2009 Apr · *Nature immunology* | Cross-regulation of signaling by ITAM-associated receptors. | PubMed 摘要 | BCR (CD79a/CD79b)、TCR/CD3 复合体、模体:ITAM |
| [19144521](https://pubmed.ncbi.nlm.nih.gov/19144521/) | 2009 Feb · *Trends in cell biology* | Functions and molecular mechanisms of the CD47-SIRPalpha signalling pathway. | PubMed 摘要 | SIRPα (CD172a) |
| [18835194](https://pubmed.ncbi.nlm.nih.gov/18835194/) | 2008 Oct 17 · *Immunity* | Inhibitory receptor signaling via tyrosine phosphorylation of the adaptor Crk. | PubMed 摘要 | CD94/NKG2A、KIR-L (抑制性 KIR：KIR2DL/3DL)、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、通路:tyrosine_integration |
| [18425106](https://pubmed.ncbi.nlm.nih.gov/18425106/) | 2008 May · *Nature immunology* | Up on the tightrope: natural killer cell activation and inhibition. | PubMed 摘要 | CD244 (2B4, SLAMF4) |
| [17633022](https://pubmed.ncbi.nlm.nih.gov/17633022/) | 2007 · *Advances in experimental medicine and biology* | Molecular basis for the unique specificity of TRAF6. | PubMed 摘要 | CD40 (TNFRSF5)、模体:TIR domain、模体:TRAF-binding motif、通路:non_tyrosine_branches |
| [17215871](https://pubmed.ncbi.nlm.nih.gov/17215871/) | 2006 Dec · *Biochemistry and cell biology = Biochimie et biologie cellulaire* | The role of SLAM family receptors in immune cell signaling. | PubMed 摘要 | CD244 (2B4, SLAMF4)、NTB-A (SLAMF6)、SLAM (CD150)、模体:ITSM |
| [17100877](https://pubmed.ncbi.nlm.nih.gov/17100877/) | 2006 Dec · *Immunological reviews* | Activation, coactivation, and costimulation of resting human natural killer cells. | PubMed 摘要 | 通路:tyrosine_integration |
| [16582911](https://pubmed.ncbi.nlm.nih.gov/16582911/) | 2006 May · *Nature immunology* | NKG2D-mediated signaling requires a DAP10-bound Grb2-Vav1 intermediate and phosphatidylinositol-3-kinase in human natural killer cells. | PubMed 摘要 | NKG2D (KLRK1)、模体:YINM / YMNM (YxxM)、通路:tyrosine_integration |
| [16150947](https://pubmed.ncbi.nlm.nih.gov/16150947/) | 2006 Jan 01 · *Blood* | Synergy among receptors on resting NK cells for the activation of natural cytotoxicity and cytokine secretion. | PubMed 摘要 | CD16 (FcγRIIIa)、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、通路:tyrosine_integration |
| [15713798](https://pubmed.ncbi.nlm.nih.gov/15713798/) | 2005 Jun 15 · *Blood* | Molecular basis for positive and negative signaling by the natural killer cell receptor 2B4 (CD244). | PubMed 摘要 | CD244 (2B4, SLAMF4)、SLAM (CD150)、模体:ITSM、通路:tyrosine_integration |
| [15642149](https://pubmed.ncbi.nlm.nih.gov/15642149/) | 2005 · *Arthritis research & therapy* | Toll-like receptor downstream signaling. | PubMed 摘要 | TLR2 (TLR2/1 或 TLR2/6)、TLR4、模体:TIR domain、通路:non_tyrosine_branches |
| [15140575](https://pubmed.ncbi.nlm.nih.gov/15140575/) | 2004 May · *Molecular immunology* | Human NKG2F is expressed and can associate with DAP12. | PubMed 摘要 | CD94/NKG2C |
| [14751757](https://pubmed.ncbi.nlm.nih.gov/14751757/) | 2004 Feb · *Seminars in immunology* | TLR signaling pathways. | PubMed 摘要 | TLR2 (TLR2/1 或 TLR2/6)、TLR3、TLR4、模体:TIR domain、通路:non_tyrosine_branches |
| [12917349](https://pubmed.ncbi.nlm.nih.gov/12917349/) | 2003 Sep · *Molecular and cellular biology* | Vav1 dephosphorylation by the tyrosine phosphatase SHP-1 as a mechanism for inhibition of cellular cytotoxicity. | PubMed 摘要 | KIR-L (抑制性 KIR：KIR2DL/3DL)、急性免疫突触整合：SLP-76 → Vav1 (vs. c-Cbl) 互补协同与 SHP-1 / Crk / SHIP-1 四重截断、通路:tyrosine_integration |
| [11069065](https://pubmed.ncbi.nlm.nih.gov/11069065/) | 2000 Oct · *European journal of immunology* | Mitogen-activated protein kinase activity is involved in effector functions triggered by the CD94/NKG2-C NK receptor specific for HLA-E. | PubMed 摘要 | CD94/NKG2C、通路:tyrosine_integration |
| [11043768](https://pubmed.ncbi.nlm.nih.gov/11043768/) | 2000 Aug · *Immunological reviews* | Bilevel control of B-cell activation by the inositol 5-phosphatase SHIP. | PubMed 摘要 | FcγRIIB (CD32B) |
| [10404635](https://pubmed.ncbi.nlm.nih.gov/10404635/) | 1999 Jun · *The international journal of biochemistry & cell biology* | DAP12: a key accessory protein for relaying signals by natural killer cell receptors. | PubMed 摘要 | KIR-S (激活性 KIR：KIR2DS/3DS)、NKp44 (NCR2) |
| [9655483](https://pubmed.ncbi.nlm.nih.gov/9655483/) | 1998 Jun · *Immunity* | Association of DAP12 with activating CD94/NKG2C NK cell receptors. | PubMed 摘要 | CD94/NKG2C、通路:tyrosine_integration |
<!-- AUTO:REFERENCES:END -->
