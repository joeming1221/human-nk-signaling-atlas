window.ATLAS_DATA = {
  "meta": {
    "title": "人源免疫细胞受体与胞内信号模体学习图谱（NK 主干 · 跨细胞模体映射）",
    "species": "Homo sapiens",
    "fallback_label": "当前已检索文献未明文详述",
    "license_notice": "本图谱全部文献依据均通过 NCBI PubMed 与 PMC Open Access 子集检索核验。请查阅 NCBI PubMed 免责声明（https://pubmed.ncbi.nlm.nih.gov/disclaimer/）与 NCBI 使用政策（https://www.ncbi.nlm.nih.gov/home/about/policies/），并在进一步使用或转发时核查各篇原始论文的独立版权许可。"
  },
  "motifs": [
    {
      "id": "ITAM",
      "name": "ITAM",
      "chinese_name": "免疫受体酪氨酸激活模体",
      "system": "tyrosine",
      "consensus_sequence": "YxxL/Ix(6-8)YxxL/I",
      "trigger_mechanism": "受体配体交联后聚集，由 Src 家族酪氨酸激酶（SFKs）磷酸化双酪氨酸残基；人源 NK 激活受体自身常缺乏胞内信号域，需借跨膜区带电残基偶联含 ITAM 的接头蛋白（CD3ζ、FcRγ、DAP12）传导信号。",
      "proximal_effectors": [
        "Src 家族激酶 (SFKs)",
        "Syk",
        "ZAP-70"
      ],
      "pathway_summary": "双磷酸化 ITAM 招募含串联 SH2 结构域的 Syk/ZAP-70 激酶，进而磷酸化 LAT、SLP-76、PI3K、PLCγ、Grb2、Vav、Cbl、Nck，驱动脱颗粒杀伤与细胞因子分泌。",
      "cross_lineage_notes": {
        "nk": "CD16、NKp46、NKp30 偶联 CD3ζ/FcRγ；NKp44、KIR-S、CD94/NKG2C 偶联 DAP12。",
        "t": "TCR/CD3 复合体（含 CD3ζ 等）经 Lck 磷酸化后主要招募 ZAP-70 激活 T 细胞。",
        "b": "BCR 经 CD79a/CD79b 双磷酸化 ITAM 专一招募 Syk，激活 BLNK、PLCγ 与 BTK。",
        "myeloid": "髓系/小胶质细胞 TREM2 经 DAP12 ITAM 激活 Syk→ERK/PI3K/PLCγ/Vav 轴。"
      },
      "pmids": [
        "35757695",
        "38411263",
        "19295630",
        "29681901",
        "30127720"
      ]
    },
    {
      "id": "hemITAM",
      "name": "hemITAM",
      "chinese_name": "半免疫受体酪氨酸激活模体",
      "system": "tyrosine",
      "consensus_sequence": "单拷贝酪氨酸信号模体（具体通用氨基酸共识式：当前已检索文献未明文详述）",
      "trigger_mechanism": "位于 C 型凝集素样受体（CTLR）N 端胞内区或人粒细胞受体胞内区的单拷贝酪氨酸模体；配体结合后酪氨酸磷酸化并招募 Syk 激酶，周围非保守氨基酸（如 NKp80 第 6 位精氨酸 Arg6）可精细调谐 Syk 招募强度。",
      "proximal_effectors": [
        "Syk",
        "Rac（粒细胞 CEACAM3）"
      ],
      "pathway_summary": "磷酸化单拷贝酪氨酸模体招募 Syk 驱动吞噬、肌动蛋白重排、细胞毒性与细胞因子释放；人源 NKp80 的非典型 hemITAM 样序列使其活化强度受限、偏重共激活与 NK-单核细胞互作。",
      "cross_lineage_notes": {
        "nk": "NKp80（非典型 hemITAM 样序列，识别 AICL）与 NKp65（氨基端 hemITAM，识别皮肤角质细胞 KACL）。",
        "t": "该谱系无经典代表（文献明确指出 hemITAM CTLR 主要分布于髓系与固有淋巴细胞）。",
        "b": "该谱系无经典代表（文献明确指出 hemITAM CTLR 主要分布于髓系与固有淋巴细胞）。",
        "myeloid": "Dectin-1（识别真菌等 PAMP→Syk 触发吞噬与因子分泌）与人中性粒细胞专属 CEACAM3（驱动 Rac/肌动蛋白杀菌）。"
      },
      "pmids": [
        "29208681",
        "23609447",
        "20194751",
        "22469950"
      ]
    },
    {
      "id": "YxxM",
      "name": "YxxM / YMNM",
      "chinese_name": "PI3K–Grb2 结合酪氨酸模体",
      "system": "tyrosine",
      "consensus_sequence": "YxxM（DAP10）/ YMNM（CD28 近膜端）",
      "trigger_mechanism": "不依赖 ITAM 与 Syk/ZAP-70；酪氨酸磷酸化后直接作为停靠位点招募 I 类 PI3K 调节亚基 p85 与接头蛋白 Grb2（CD28 亦可结合 GADS）。",
      "proximal_effectors": [
        "PI3K (p85 亚基)",
        "Grb2–Vav1",
        "GADS（CD28）"
      ],
      "pathway_summary": "在人源 NK 细胞中，DAP10 必须同时结合 p85-PI3K 与 Grb2–Vav1 中间体，才能触发完整钙内流、EVL/WASP/VASP 介导的 F-actin 聚合、PLCγ2、JNK 与细胞毒杀伤。",
      "cross_lineage_notes": {
        "nk": "人源 NKG2D 仅与同源二聚体接头 DAP10 偶联（不偶联 DAP12），经 YxxM 驱动杀伤与细胞因子产生。",
        "t": "CD28 近膜端 YMNM 模体招募 p85α-PI3K、Grb2 与 GADS，提供防止 T 细胞无能的关键共刺激信号。",
        "b": "CD19 经 Lyn 磷酸化激活 PI3K 产生 PIP3 募集 BLNK/PLCγ/BTK（具体残基编号当前已检索文献未明文详述）。",
        "myeloid": "DAP10 协助巨噬/破骨细胞 TREM2–DAP12 复合物招募 PI3K，并受 SHIP-1 负调控。"
      },
      "pmids": [
        "32075046",
        "16582911",
        "31235500",
        "30405612",
        "20484116",
        "29681901"
      ]
    },
    {
      "id": "ITT_like",
      "name": "ITT / ITT-like",
      "chinese_name": "免疫球蛋白尾部酪氨酸样模体",
      "system": "tyrosine",
      "consensus_sequence": "保守酪氨酸-天冬酰胺模体（如 TIGIT Tyr225 / Asn227；通用简式：当前已检索文献未明文详述）",
      "trigger_mechanism": "由 Src 家族激酶磷酸化其保守酪氨酸残基后结合接头蛋白 Grb2（或 β-arrestin 2），呈现显著的“模体生化家族与功能方向解耦”特征。",
      "proximal_effectors": [
        "Grb2",
        "Class IA PI3K / Vav1（激活语境）",
        "SHIP-1 / β-arrestin 2（TIGIT 抑制语境）"
      ],
      "pathway_summary": "在 CD226 与记忆 B 细胞膜 Ig 中借 Grb2 激活 Vav1/PI3K/PLC-γ1/Erk/Akt 放大活化；在 TIGIT 中则借 Grb2 与 β-arrestin 2 招募 SHIP-1，同步终止 PI3K/MAPK（抑杀伤）与 TRAF6/NF-κB（抑 IFN-γ）。",
      "cross_lineage_notes": {
        "nk": "配对受体共用同一生化模体但走向相反：CD226（激活/共刺激）与 TIGIT（强抑制，并兼具 ITIM）。",
        "t": "CD8+ T 细胞表达 CD226 与 TIGIT，竞争性识别配体 CD155/CD112 精细调控 T 细胞活化。",
        "b": "类别转换记忆 B 细胞的膜结合免疫球蛋白（mIgG/mIgE）胞内尾携带固有 ITT 模体，借 Grb2 与 Class IA PI3K 放大二次应答。",
        "myeloid": "该谱系无经典代表。"
      },
      "pmids": [
        "21324660",
        "26552706",
        "23154388",
        "24817116",
        "25743219",
        "32117298"
      ]
    },
    {
      "id": "ITSM",
      "name": "ITSM",
      "chinese_name": "免疫受体酪氨酸开关模体",
      "system": "tyrosine",
      "consensus_sequence": "TxYxx(V/I)（如 PD-1 为 TEY248ATI）",
      "trigger_mechanism": "由 Src 家族激酶（如 Fyn、Lck）磷酸化酪氨酸后，根据细胞内可利用的结合伴侣在激活与抑制之间切换——结合接头蛋白 SAP（SH2D1A）则招募 Fyn 并屏蔽磷酸酶转为激活，缺乏功能性 SAP 或在 PD-1 语境下则招募 SHP-1/SHP-2/SHIP/Csk 转为抑制。",
      "proximal_effectors": [
        "SAP (SH2D1A) + Fyn",
        "SHP-1 / SHP-2 / SHIP / Csk"
      ],
      "pathway_summary": "典型双向“分子开关”：人源 CD244 (2B4) 含 4 个 ITSM，正常表达 SAP 时作为共激活受体协同促杀伤，而人 XLP 患者缺乏功能性 SAP 时转为抑制 NK 活化；PD-1 则借 ITIM+ITSM 招募 SHP-2 介导强抑制。",
      "cross_lineage_notes": {
        "nk": "CD244 (2B4)、NTB-A 等 SLAM 家族共受体；肿瘤微环境诱导表达的 PD-1 亦携带 ITIM+ITSM。",
        "t": "PD-1（Lck 磷酸化 ITIM+ITSM 招募 SHP-2 抑制 TCR/CD28）与 SLAM (CD150)（SAP–Fyn 调控 T 细胞功能）。",
        "b": "SLAM 家族受体（如 SLAM/CD150、CD84、NTB-A）参与 B 细胞免疫调控。",
        "myeloid": "单核/巨噬/树突状细胞可表达 PD-1 调控吞噬与免疫抑制。"
      },
      "pmids": [
        "35408889",
        "17215871",
        "15713798",
        "33013909",
        "37484024"
      ]
    },
    {
      "id": "ITIM",
      "name": "ITIM",
      "chinese_name": "免疫受体酪氨酸抑制模体",
      "system": "tyrosine",
      "consensus_sequence": "S/I/V/LxYxxI/V/L（KIR 经典结合位点亦记为 V/IxYxxL/V）",
      "trigger_mechanism": "受体结合健康自身配体（如 HLA-I、唾液酸聚糖、CD47、胶原）后，由 Src 家族激酶磷酸化 ITIM 酪氨酸，招募含 SH2 结构域的蛋白酪氨酸磷酸酶（SHP-1/SHP-2）或肌醇 5'-磷酸酶（SHIP-1/SHIP-2）。",
      "proximal_effectors": [
        "SHP-1",
        "SHP-2",
        "SHIP-1 / SHIP-2",
        "c-Abl → Crk（NK 抑制协同节点）"
      ],
      "pathway_summary": "在人源 NK 细胞中，KIR-L 与 CD94/NKG2A 经 SHP-1 去磷酸化关键激活节点 Vav1，并经 c-Abl 磷酸化失活小接头 Crk，迅速拆解免疫突触；同时在稳态发育期通过教育/授权（licensing）维持 NK 对缺失自身靶细胞的应答能力。",
      "cross_lineage_notes": {
        "nk": "HLA-I 特异性（KIR-L、CD94/NKG2A、LILRB1）与非 HLA-I（TIGIT、CD96、Siglec-7/9、LAIR-1、诱导型 PD-1）。",
        "t": "PD-1（ITIM+ITSM）、TIGIT（ITIM+ITT-like）、LAIR-1（抑 Lck/CD3ζ/ZAP-70/MAPK）及部分 CD8+ T 细胞表达的 CD94/NKG2A。",
        "b": "FcγRIIB（招募 SHIP-1 水解 PIP3 拮抗 PI3K）与 CD22（Lyn→SHP-1 去磷酸化 CD79a/b、Syk 与 BLNK）。",
        "myeloid": "SIRPα（CD47→SHP-1/SHP-2 抑制巨噬细胞吞噬）、LILRB1（MHC-I 吞噬检查点）与 Siglec-10（CD24→SHP-1/2）。"
      },
      "pmids": [
        "35408889",
        "35757695",
        "32117298",
        "33013909",
        "23516982",
        "29681901",
        "37484024"
      ]
    },
    {
      "id": "TRAF_motif",
      "name": "TRAF-binding motif",
      "chinese_name": "TNFRSF 多酸性 TRAF 结合模体",
      "system": "non_tyrosine",
      "consensus_sequence": "多酸性 TRAF 结合保守区（人 CD137 为 234TTQEE238 与 246PEEEE250）",
      "trigger_mechanism": "非酪氨酸磷酸化体系：三聚体配体结合促使受体三聚化，直接通过胞内多酸性肽段招募 TRAF1/2/3/5/6 三聚体与 E3 泛素连接酶 cIAP1/2，以 K63/K48 多聚泛素链组装信号体（signalosome）。",
      "proximal_effectors": [
        "TRAF1 / TRAF2 / TRAF3 / TRAF5 / TRAF6",
        "cIAP1/2",
        "TAK1"
      ],
      "pathway_summary": "双分支驱动存活、增殖与炎症因子表达：① K63-泛素化激活 TAK1→IKKβ/IKK→经典 NF-κB1 与 ERK，并经 MKK→p38 MAPK/JNK；② cIAP1/2 对 TRAF3 进行 K48-泛素化降解→释放 NIK→激活非经典 NF-κB2。",
      "cross_lineage_notes": {
        "nk": "活化诱导表达的 4-1BB (CD137) 经 TRAF1/2/3+cIAP1/2 增强抗肿瘤与存活；CD27 经 TRAF 调控 NK 亚群活化。",
        "t": "4-1BB (CD137) 与 OX40 (CD134) 通过 TRAF2 等提供经典非酪氨酸共刺激，增强 T 细胞存活与分化。",
        "b": "CD40 结合 TFH 细胞 CD40L，经 TRAF2/TRAF5/TRAF6 激活 NF-κB 驱动 B 细胞成熟与类别转换。",
        "myeloid": "TRAF6 同时作为 TNFR 超家族（如 APC CD40）与 IL-1R/TLR 超家族共享的泛素信号枢纽。"
      },
      "pmids": [
        "30524423",
        "30405612",
        "26773716",
        "17633022"
      ]
    },
    {
      "id": "TIR_domain",
      "name": "TIR domain",
      "chinese_name": "Toll/IL-1 受体胞内结构域",
      "system": "non_tyrosine",
      "consensus_sequence": "约 200 aa 保守胞内 TIR 结构域（同源 TIR–TIR 结构域互作，非短肽酪氨酸模体）",
      "trigger_mechanism": "非酪氨酸磷酸化体系：胞外亮氨酸富集重复序列（LRR）识别病原相关分子模式（PAMP）后诱导 TLR 二聚化与构象重排，借胞内 TIR 结构域同源招募含 TIR 的接头蛋白（MyD88、TIRAP/Mal、TRIF/TICAM-1、TRAM）。",
      "proximal_effectors": [
        "MyD88 / TIRAP",
        "IRAKs → TRAF6 / TAB2 → TAK1",
        "TRIF (TICAM-1) / TRAM"
      ],
      "pathway_summary": "分化为两大主分支：① MyD88 依赖分支（除 TLR3 外全部人源 TLR）经 IRAK–TRAF6–TAB2–TAK1 激活 NF-κB 与 MAPK；② TRIF 依赖分支（TLR3 专属及 TLR4 共用）激活非 MyD88 抗病毒与 IFN 应答。",
      "cross_lineage_notes": {
        "nk": "人源 NK 表达多种 TLR（如表面 TLR2 走 MyD88、内体 TLR3 专走 TRIF、内体 TLR7/8 在 CD56bright NK 中经 MyD88 促 IFN-γ 与活化）。",
        "t": "该谱系无经典代表（当前检索文献中 TLR 固有模式识别教学主干集中于髓系 APC 与 NK 细胞）。",
        "b": "该谱系无经典代表（当前检索文献中 TLR 固有模式识别教学主干集中于髓系 APC 与 NK 细胞）。",
        "myeloid": "巨噬/DC/APC 细胞高表达 TLR4（LPS→MyD88 与 TRIF 双分支）及 TLR2 等经典模式识别受体。"
      },
      "pmids": [
        "32377528",
        "14751757",
        "15642149",
        "37451320",
        "17633022"
      ]
    }
  ],
  "receptors": [
    {
      "id": "nk_cd16",
      "name": "CD16 (FcγRIIIa)",
      "chinese_name": "低亲和力 IgG Fc 受体 IIIa",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "activating",
      "paired_with": [],
      "expression_context": "稳态高表达于人外周血成熟细胞毒性 NK 细胞",
      "human_ligands": [
        "抗体包被靶细胞表面的 IgG Fc 段"
      ],
      "adaptor_coupling": "非共价偶联 CD3ζ 与 FcRγ 同源或异源二聚体",
      "motif_ids": [
        "ITAM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itam_rec",
        "n_itam_syk",
        "n_lat_slp",
        "n_vav_pi3k",
        "n_cytotox",
        "n_cytokine"
      ],
      "signaling_steps": [
        "IgG Fc 交联 CD16",
        "Src 家族激酶磷酸化 CD3ζ/FcRγ ITAM",
        "招募激活 Syk 与 ZAP-70",
        "磷酸化 LAT、SLP-76、PI3K、PLCγ、Vav、Grb2"
      ],
      "downstream_effects": "强效触发抗体依赖性细胞介导的细胞毒作用（ADCC）、脱颗粒杀伤与 IFN-γ/TNF-α 分泌",
      "cross_lineage_comparison": "与人源 T 细胞 TCR/CD3 共用 CD3ζ ITAM 与 ZAP-70 信号语法，与髓系 FcR 共用 FcRγ ITAM",
      "pmids": [
        "35757695",
        "38411263",
        "32075046"
      ],
      "evidence_summary": "PMC OA 综述 35757695 明文确认人源 CD16 偶联 CD3ζ/FcRγ ITAM，经 Src→Syk/ZAP-70 激活 LAT/SLP-76/PI3K/PLCγ/Vav 级联。"
    },
    {
      "id": "nk_nkp46",
      "name": "NKp46 (NCR1)",
      "chinese_name": "天然细胞毒性受体 NKp46",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "activating",
      "paired_with": [],
      "expression_context": "人源 NK 细胞稳态固有表达的主要天然细胞毒性受体",
      "human_ligands": [
        "病毒感染细胞与肿瘤细胞表面应激/非自身配体（具体全谱配体清单：当前已检索文献未明文详述）"
      ],
      "adaptor_coupling": "偶联 CD3ζ 与 FcRγ 同源或异源二聚体",
      "motif_ids": [
        "ITAM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itam_rec",
        "n_itam_syk",
        "n_lat_slp",
        "n_vav_pi3k",
        "n_cytotox",
        "n_cytokine"
      ],
      "signaling_steps": [
        "识别异常靶细胞配体",
        "Src 激酶磷酸化 CD3ζ/FcRγ ITAM",
        "招募 Syk/ZAP-70",
        "下游 LAT/SLP-76/PLCγ/PI3K/Vav 活化"
      ],
      "downstream_effects": "介导人源 NK 细胞天然细胞毒杀伤与抗肿瘤/抗病毒细胞因子释放",
      "cross_lineage_comparison": "与 T 细胞 TCR/CD3、B 细胞 BCR 遵循同一双磷酸化 ITAM → 串联 SH2 激酶（Syk/ZAP-70）范式",
      "pmids": [
        "35757695",
        "30778167",
        "36742337",
        "24639677"
      ],
      "evidence_summary": "PMC OA 综述 35757695 与 36742337 明确 NKp46 为人源核心 NCR 之一，偶联 CD3ζ/FcRγ 经 ITAM 激活。"
    },
    {
      "id": "nk_nkp30",
      "name": "NKp30 (NCR3)",
      "chinese_name": "天然细胞毒性受体 NKp30",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "activating",
      "paired_with": [],
      "expression_context": "稳态表达于人源 NK 细胞（在肿瘤微环境中可受可溶性半乳糖凝集素-3 等因素抑制）",
      "human_ligands": [
        "肿瘤或应激细胞表面配体（可溶性 galectin-3 可作为抑制性配体干扰活化）"
      ],
      "adaptor_coupling": "偶联 CD3ζ 与 FcRγ 同源或异源二聚体",
      "motif_ids": [
        "ITAM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itam_rec",
        "n_itam_syk",
        "n_lat_slp",
        "n_vav_pi3k",
        "n_cytotox",
        "n_cytokine"
      ],
      "signaling_steps": [
        "配体结合触发受体聚集",
        "CD3ζ/FcRγ ITAM 酪氨酸磷酸化",
        "招募 Syk/ZAP-70",
        "触发 LAT/SLP-76/PLCγ/PI3K/Vav 级联"
      ],
      "downstream_effects": "触发人源 NK 对肿瘤与靶细胞的杀伤并分泌促炎细胞因子",
      "cross_lineage_comparison": "与 CD16、NKp46 共用同一 CD3ζ/FcRγ ITAM 接头模块",
      "pmids": [
        "35757695",
        "32117298",
        "30778167",
        "24639677"
      ],
      "evidence_summary": "PMC OA 综述 35757695 与 32117298 明确 NKp30 偶联 CD3ζ/FcRγ ITAM，并指出可溶性 galectin-3 在肿瘤环境中抑制 NKp30 活性。"
    },
    {
      "id": "nk_nkp44",
      "name": "NKp44 (NCR2)",
      "chinese_name": "天然细胞毒性受体 NKp44",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "activating",
      "paired_with": [],
      "expression_context": "人源 NK 细胞表达的 NCR 成员（文献归为主要人源 NCR 激活受体之一）",
      "human_ligands": [
        "肿瘤或感染靶细胞应激配体（细分亚型配体清单：当前已检索文献未明文详述）"
      ],
      "adaptor_coupling": "偶联 DAP12 (TYROBP/KARAP) 同源二聚体",
      "motif_ids": [
        "ITAM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itam_rec",
        "n_itam_syk",
        "n_lat_slp",
        "n_vav_pi3k",
        "n_cytotox",
        "n_cytokine"
      ],
      "signaling_steps": [
        "配体结合",
        "DAP12 胞内 ITAM 由 Src 激酶磷酸化",
        "招募激活 Syk/ZAP-70",
        "激活 LAT/SLP-76/PLCγ/PI3K/Vav"
      ],
      "downstream_effects": "驱动人源 NK 细胞杀伤肿瘤与异常靶细胞",
      "cross_lineage_comparison": "与髓系细胞 TREM2 共享完全相同的 DAP12 ITAM 接头蛋白模块",
      "pmids": [
        "35757695",
        "30778167",
        "10404635",
        "36742337"
      ],
      "evidence_summary": "PMC OA 综述 35757695 明文区分：CD16/NKp46/NKp30 偶联 CD3ζ/FcRγ，而 NKp44 与 KIR-S 经由 DAP12 ITAM 传导信号。"
    },
    {
      "id": "nk_kirs",
      "name": "KIR-S (激活性 KIR：KIR2DS/3DS)",
      "chinese_name": "激活性杀伤细胞免疫球蛋白样受体",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "activating",
      "paired_with": [
        "nk_kirl"
      ],
      "expression_context": "依据人 KIR 单倍型差异表达（A 单倍型仅含 KIR2DS4，B 单倍型含 KIR2DS1/2/3/5 与 KIR3DS1 等组合）",
      "human_ligands": [
        "经典 HLA-I 分子及其改变/肽段呈递复合物"
      ],
      "adaptor_coupling": "胞内尾短且无 ITIM，偶联含 ITAM 的 DAP12 接头蛋白",
      "motif_ids": [
        "ITAM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itam_rec",
        "n_itam_syk",
        "n_lat_slp",
        "n_vav_pi3k",
        "n_cytotox",
        "n_cytokine"
      ],
      "signaling_steps": [
        "识别特定 HLA-I 配体",
        "经 DAP12 ITAM 酪氨酸磷酸化",
        "招募 Syk/ZAP-70",
        "激活下游杀伤与因子级联"
      ],
      "downstream_effects": "与抑制性 KIR-L 构成 HLA-I 配对正反调控，触发 NK 抗肿瘤与抗病毒活性",
      "cross_lineage_comparison": "与髓系 DAP12 偶联激活受体（如 TREM2）共享 DAP12 ITAM 模块",
      "pmids": [
        "35757695",
        "10404635",
        "33013909"
      ],
      "evidence_summary": "PMC OA 综述 35757695 明确 KIR-S 经 DAP12 传导 ITAM 信号，并详述人 A/B 单倍型激活性 KIR 基因分布。"
    },
    {
      "id": "nk_nkg2c",
      "name": "CD94/NKG2C",
      "chinese_name": "C 型凝集素激活性异二聚体受体 NKG2C",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "activating",
      "paired_with": [
        "nk_nkg2a"
      ],
      "expression_context": "表达于部分人源 NK 细胞，在人巨细胞病毒（HCMV）感染后扩增的 CD57+ 适应性 NK 细胞中高度富集（亦见于少数 CD8+ T 细胞亚群）",
      "human_ligands": [
        "非经典 MHC-Ib 分子 HLA-E（载病毒或特定肽段）"
      ],
      "adaptor_coupling": "经跨膜区带正电残基非共价偶联含 ITAM 的 DAP12 (KARAP)",
      "motif_ids": [
        "ITAM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itam_rec",
        "n_itam_syk",
        "n_lat_slp",
        "n_cytotox",
        "n_cytokine"
      ],
      "signaling_steps": [
        "结合 HLA-E",
        "跨膜正电残基偶联的 DAP12 ITAM 磷酸化",
        "激活 Syk/ZAP-70 与 MEK–MAPK 级联"
      ],
      "downstream_effects": "触发 NK 效应功能与细胞因子分泌，并驱动人适应性 NK 细胞扩增与记忆样特征",
      "cross_lineage_comparison": "与 CD94/NKG2A 构成经典的 HLA-E 配对正反受体（正：DAP12 ITAM；负：NKG2A ITIM）",
      "pmids": [
        "9655483",
        "15140575",
        "11069065",
        "35757695",
        "33013909",
        "38411263"
      ],
      "evidence_summary": "9655483、15140575 与 11069065 确立人 CD94/NKG2C 借跨膜正电残基偶联 DAP12 识别 HLA-E 并激活 MAPK；35757695/33013909 确认其在人适应性 NK 细胞中的标志性作用。"
    },
    {
      "id": "nk_nkp80",
      "name": "NKp80",
      "chinese_name": "人 NK 细胞 C 型凝集素样共激活受体 NKp80",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "costimulatory",
      "paired_with": [],
      "expression_context": "人源 NK 细胞广泛表达的共激活受体，常与其他激活受体协同起效",
      "human_ligands": [
        "活化诱导 C 型凝集素 AICL（表达于恶性髓系细胞与活化单核细胞）"
      ],
      "adaptor_coupling": "受体自身胞内区直接携带非典型 hemITAM 样序列",
      "motif_ids": [
        "hemITAM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_hemitam_rec",
        "n_hemitam_syk",
        "n_vav_pi3k",
        "n_cytotox",
        "n_cytokine"
      ],
      "signaling_steps": [
        "识别 AICL",
        "胞内非典型 hemITAM 样序列磷酸化（第 6 位精氨酸 Arg6 限制磷酸化强度）",
        "有限度招募 Syk 激酶",
        "协同其他激活受体触发杀伤"
      ],
      "downstream_effects": "温和促进对恶性髓系靶细胞的溶解，并介导人 NK 细胞与单核细胞的双向对话",
      "cross_lineage_comparison": "与髓系 Dectin-1 共享 hemITAM→Syk 骨架，但因非保守 Arg6 主动调低活化强度以避免过度杀伤",
      "pmids": [
        "23609447",
        "29208681",
        "32117298"
      ],
      "evidence_summary": "23609447 明文揭示人 NKp80 的非典型 hemITAM 因 Arg6 削弱 Syk 招募而呈现受控活化；32117298 归类其为需与其他激活受体协同的共受体。"
    },
    {
      "id": "nk_nkp65",
      "name": "NKp65",
      "chinese_name": "皮肤免疫识别 C 型凝集素激活受体 NKp65",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "activating",
      "paired_with": [],
      "expression_context": "与配体基因 CLEC2A (KACL) 相邻编码于人天然杀伤基因复合体（NKC），参与皮肤专属免疫识别",
      "human_ligands": [
        "人角质形成细胞特异性配体 KACL (CLEC2A)"
      ],
      "adaptor_coupling": "受体氨基端胞内区直接携带功能性 hemITAM",
      "motif_ids": [
        "hemITAM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_hemitam_rec",
        "n_hemitam_syk",
        "n_lat_slp",
        "n_cytotox",
        "n_cytokine"
      ],
      "signaling_steps": [
        "高亲和力结合角质细胞表面 KACL",
        "氨基端 hemITAM 酪氨酸磷酸化",
        "招募激活 Syk 激酶"
      ],
      "downstream_effects": "刺激人 NK 细胞毒杀伤与促炎细胞因子释放",
      "cross_lineage_comparison": "同属 NKC 基因簇的 hemITAM 受体家族（与 NKp80、髓系 Dectin-1 同源）",
      "pmids": [
        "20194751",
        "29208681"
      ],
      "evidence_summary": "20194751 首次鉴定人 NKp65–KACL 对及其氨基端 hemITAM 为细胞毒性所必需；29208681 将其归入 NKC hemITAM–Syk 家族。"
    },
    {
      "id": "nk_nkg2d",
      "name": "NKG2D (KLRK1)",
      "chinese_name": "应激配体识别激活受体 NKG2D",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "activating",
      "paired_with": [],
      "expression_context": "几乎表达于所有人源 NK 细胞（亦表达于人 CD8+ T 细胞）",
      "human_ligands": [
        "细胞应激、病毒感染或肿瘤转化诱导的 MICA、MICB 与 ULBPs"
      ],
      "adaptor_coupling": "在人源细胞中专一偶联同源二聚体跨膜接头 DAP10 (HCST)（不偶联 DAP12）",
      "motif_ids": [
        "YxxM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_nkg2d",
        "n_dap10_yinm",
        "n_vav_pi3k",
        "n_lat_slp",
        "n_cytotox",
        "n_cytokine"
      ],
      "signaling_steps": [
        "识别 MICA/MICB/ULBPs",
        "DAP10 胞内 YxxM 模体磷酸化",
        "同时招募 p85-PI3K 与 Grb2–Vav1 中间体",
        "招募 EVL–WASP–VASP 促 F-actin 聚合，并激活 PLCγ2、钙内流与 JNK"
      ],
      "downstream_effects": "强效驱动细胞毒突触肌动蛋白重排、穿孔素/颗粒酶释放以及 TNF-α、IFN-γ 分泌",
      "cross_lineage_comparison": "不依赖 ITAM/Syk，而是与人 T 细胞 CD28 (YMNM) 共用 PI3K + Grb2 双招募 YxxM 语法",
      "pmids": [
        "35757695",
        "16582911",
        "32075046",
        "31235500",
        "18425106",
        "30778167"
      ],
      "evidence_summary": "35757695 确认人 NKG2D 专一偶联 DAP10；16582911 证明人 NK 需 DAP10 同时结合 p85 与 Grb2–Vav1 才具完整杀伤与钙流；31235500 与 32075046 补全 EVL/F-actin 与 PLCγ2/JNK 下游。"
    },
    {
      "id": "nk_cd226",
      "name": "CD226 (DNAM-1)",
      "chinese_name": "DNAX 辅助分子-1（配对激活共受体）",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "costimulatory",
      "paired_with": [
        "nk_tigit",
        "nk_cd96"
      ],
      "expression_context": "广泛表达于人源 NK 细胞、CD8+ T 细胞及其他免疫细胞",
      "human_ligands": [
        "CD155 (PVR) 与 CD112 (Nectin-2)"
      ],
      "adaptor_coupling": "受体胞内尾直接携带保守酪氨酸-天冬酰胺 ITT-like 模体",
      "motif_ids": [
        "ITT_like"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_cd226",
        "n_itt_grb2",
        "n_vav_pi3k",
        "n_lat_slp",
        "n_cytotox",
        "n_cytokine"
      ],
      "signaling_steps": [
        "竞争结合 CD155/CD112",
        "Src 激酶磷酸化胞内 ITT-like 模体",
        "结合接头 Grb2",
        "激活 Vav1、PI3K、PLC-γ1 及 Erk、Akt 与钙内流"
      ],
      "downstream_effects": "促进肌动蛋白聚合、颗粒极化、肿瘤/病毒靶细胞杀伤与细胞因子产生",
      "cross_lineage_comparison": "与抑制受体 TIGIT 不仅在胞外竞争配体 CD155，更在胞内共用 ITT-like→Grb2 结构却走向完全相反的正负下游",
      "pmids": [
        "26552706",
        "25743219",
        "32117298",
        "31143186"
      ],
      "evidence_summary": "26552706 完整解析 DNAM-1 经 Src→ITT-like→Grb2→Vav1/PI3K/PLC-γ1→Erk/Akt/钙流促进肌动蛋白聚合与颗粒极化。"
    },
    {
      "id": "nk_cd244",
      "name": "CD244 (2B4, SLAMF4)",
      "chinese_name": "SLAM 家族开关受体 2B4",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "switch",
      "paired_with": [],
      "expression_context": "稳态表达于人源 NK 细胞，常作为共激活受体与其他激活受体协同作用",
      "human_ligands": [
        "CD48 (SLAMF2，SLAM 家族唯一异源配体对)"
      ],
      "adaptor_coupling": "胞内尾直接携带 4 个 ITSM 开关模体，依赖胞内接头 SAP (SH2D1A) 决定正负方向",
      "motif_ids": [
        "ITSM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_cd244",
        "n_itsm_sap",
        "n_vav_pi3k",
        "n_cytotox"
      ],
      "signaling_steps": [
        "结合 CD48 后由 Fyn/Csk 磷酸化胞内 ITSM",
        "正常表达 SAP 时结合全部 4 个 ITSM 并招募 Fyn 促激活（第 1 个 ITSM 即可驱动激活）",
        "缺乏功能性 SAP（如人 XLP 患者）时第 3 个 ITSM 招募 SHP-1、SHP-2、SHIP 与 Csk 转为强抑制"
      ],
      "downstream_effects": "生理状态下与其他激活受体协同增强 NK 细胞毒杀伤；SAP 缺失时反转为抑制信号导致抗病毒（如 EBV）缺陷",
      "cross_lineage_comparison": "与 T/B 细胞 SLAM 家族共用 ITSM–SAP–Fyn 开关机制，揭示同一受体如何因胞内适配体不同翻转极性",
      "pmids": [
        "15713798",
        "17215871",
        "18425106",
        "32117298",
        "35408889"
      ],
      "evidence_summary": "15713798 精准定位 2B4 的 4 个 ITSM、SAP 阻断 SHP-1/2/SHIP/Csk 结合与招募 Fyn 的机制，并联系人类 XLP 患者表型。"
    },
    {
      "id": "nk_ntba",
      "name": "NTB-A (SLAMF6)",
      "chinese_name": "NK-T-B 抗原（SLAM 家族同源共受体）",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "switch",
      "paired_with": [],
      "expression_context": "表达于人源 NK、T 与 B 淋巴细胞，在 NK 中作为协同共受体",
      "human_ligands": [
        "同源亲和自结合（NTB-A–NTB-A 感知细胞邻近）"
      ],
      "adaptor_coupling": "胞内尾含 SLAM 家族 ITSM 模体，偶联 SAP 接头",
      "motif_ids": [
        "ITSM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_cd244",
        "n_itsm_sap",
        "n_vav_pi3k",
        "n_cytotox"
      ],
      "signaling_steps": [
        "同源结合触发 SFKs 磷酸化 ITSM",
        "结合 SAP 传导共刺激信号（缺乏 SAP 时倾向抑制）"
      ],
      "downstream_effects": "与其他 NK 激活受体组合协同增强细胞毒杀伤与免疫突触活化",
      "cross_lineage_comparison": "典型同源结合 SLAM 家族成员，横跨人源 NK、T 与 B 细胞",
      "pmids": [
        "32117298",
        "35408889",
        "17215871"
      ],
      "evidence_summary": "32117298 将 NTB-A 列为需与其他激活受体协同的 NK 共受体；35408889 与 17215871 确认 SLAM 家族同源结合及 ITSM–SAP 调控范式。"
    },
    {
      "id": "nk_kirl",
      "name": "KIR-L (抑制性 KIR：KIR2DL/3DL)",
      "chinese_name": "抑制性杀伤细胞免疫球蛋白样受体",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "inhibitory",
      "paired_with": [
        "nk_kirs"
      ],
      "expression_context": "稳态克隆性表达于成熟人源 NK 细胞，是识别经典自身 HLA-I 的主防线",
      "human_ligands": [
        "经典 HLA-I 等位基因决定簇（KIR2DL1/2/3 识别 HLA-C；KIR3DL1/2 识别 HLA-B/HLA-A）"
      ],
      "adaptor_coupling": "长胞内尾直接携带 ITIM（V/IxYxxL/V）",
      "motif_ids": [
        "ITIM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itim_rec",
        "n_itim_shp",
        "n_crk_inh",
        "n_vav_pi3k"
      ],
      "signaling_steps": [
        "结合靶细胞自身 HLA-I",
        "SFKs 磷酸化胞内 ITIM",
        "招募蛋白酪氨酸磷酸酶 SHP-1/SHP-2",
        "SHP-1 去磷酸化 Vav1，同时经 c-Abl 磷酸化失活接头 Crk"
      ],
      "downstream_effects": "急性阻断健康自身细胞被误杀并拆解杀伤突触；稳态发育期参与 NK 细胞教育/授权（licensing）",
      "cross_lineage_comparison": "与激活性 KIR-S 构成经典 HLA-I 配对受体，与 B 细胞 CD22、髓系 SIRPα 共用 ITIM→SHP-1 抑制核心",
      "pmids": [
        "32117298",
        "33013909",
        "30778167",
        "23516982",
        "36742337"
      ],
      "evidence_summary": "32117298、33013909 与 23516982 共同确认人 KIR-L 识别 HLA-C/B/A，经 ITIM→SHP-1 去磷酸化 Vav1 及 c-Abl 磷酸化 Crk 实现抑制并驱动 NK 教育。"
    },
    {
      "id": "nk_nkg2a",
      "name": "CD94/NKG2A",
      "chinese_name": "HLA-E 特异性抑制性受体 NKG2A",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "inhibitory",
      "paired_with": [
        "nk_nkg2c"
      ],
      "expression_context": "高表达于约半数人源 NK 细胞及部分肿瘤浸润 CD8+ T 细胞，是重要免疫检查点",
      "human_ligands": [
        "非经典 MHC-Ib 分子 HLA-E（广泛高表达于正常细胞及多种肿瘤）"
      ],
      "adaptor_coupling": "NKG2A 胞内尾直接携带 ITIM",
      "motif_ids": [
        "ITIM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itim_rec",
        "n_itim_shp",
        "n_crk_inh",
        "n_vav_pi3k"
      ],
      "signaling_steps": [
        "识别 HLA-E",
        "胞内 ITIM 磷酸化招募 SHP-1",
        "SHP-1 去磷酸化 Vav1 并经 c-Abl 磷酸化失活 Crk"
      ],
      "downstream_effects": "防止对 HLA-E+ 健康细胞产生自身免疫杀伤，同时与 KIR-L 共同介导 NK 教育/授权；在肿瘤中被利用为免疫逃逸检查点",
      "cross_lineage_comparison": "与 CD94/NKG2C 配对拮抗 HLA-E 识别，且同时作为调控人 NK 与 T 细胞活化的跨谱系检查点",
      "pmids": [
        "30778167",
        "32117298",
        "33013909",
        "36742337",
        "15140575"
      ],
      "evidence_summary": "30778167 与 32117298 明文确认人 CD94/NKG2A 识别 HLA-E，借 ITIM→SHP-1/Vav1/Crk 抑制 NK 并成为横跨 NK 与 T 细胞的治疗检查点。"
    },
    {
      "id": "nk_lilrb1",
      "name": "LILRB1 (ILT2 / CD85j)",
      "chinese_name": "白细胞免疫球蛋白样抑制受体 B1",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "inhibitory",
      "paired_with": [],
      "expression_context": "表达于部分人源 NK 细胞以及巨噬细胞、DC、B/T 等多种人免疫细胞",
      "human_ligands": [
        "广谱经典与非经典 HLA-I 分子（含 HLA-G 等）"
      ],
      "adaptor_coupling": "胞内尾直接携带 4 个 ITIM",
      "motif_ids": [
        "ITIM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itim_rec",
        "n_itim_shp",
        "n_vav_pi3k"
      ],
      "signaling_steps": [
        "结合 HLA-I",
        "4 个胞内 ITIM 酪氨酸磷酸化",
        "招募 SHP-1/SHP-2 磷酸酶抑制活化信号"
      ],
      "downstream_effects": "与 KIR、CD94/NKG2A 共同构筑人源 NK 对自身 HLA-I 的广谱耐受屏障",
      "cross_lineage_comparison": "横跨 NK 与髓系巨噬细胞：在巨噬细胞中同样经 MHC-I–LILRB1 轴充当“别吃我”吞噬检查点",
      "pmids": [
        "33013909",
        "32117298",
        "37484024",
        "36742337"
      ],
      "evidence_summary": "PMC OA 综述 33013909 明确指出人 LILRB1 携带 4 个 ITIM，与 KIR、CD94/NKG2A 并列为三大 HLA-I 特异性抑制受体；37484024 确认其巨噬细胞抑制作用。"
    },
    {
      "id": "nk_tigit",
      "name": "TIGIT",
      "chinese_name": "含 Ig 与 ITIM 结构域的 T/NK 抑制受体",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "inhibitory",
      "paired_with": [
        "nk_cd226",
        "nk_cd96"
      ],
      "expression_context": "稳态及活化表达于人源 NK 细胞与 T 细胞，为重要非 HLA-I 免疫检查点",
      "human_ligands": [
        "CD155 (PVR) 与 CD112（高亲和力竞争压制 CD226）"
      ],
      "adaptor_coupling": "胞内尾同时携带 ITIM 与 ITT-like 双模体（Tyr225/Asn227）",
      "motif_ids": [
        "ITIM",
        "ITT_like"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itim_rec",
        "n_tigit_ship",
        "n_vav_pi3k",
        "n_cytotox",
        "n_cytokine"
      ],
      "signaling_steps": [
        "与 CD226 竞争结合 CD155",
        "ITT-like 模体 Tyr225 磷酸化（协同 ITIM）",
        "分支①：结合 Grb2 招募 SHIP-1 终止 PI3K 与 MAPK 信号",
        "分支②：结合 β-arrestin 2 招募 SHIP-1 抑制 TRAF6 自身泛素化与 NF-κB 活化"
      ],
      "downstream_effects": "双路抑制人 NK 细胞：既阻断颗粒极化与细胞毒杀伤，又强力抑制 IFN-γ 分泌",
      "cross_lineage_comparison": "绝佳的“双模体 + 功能解耦”范例：与 CD226 共用 ITT-like→Grb2 结构，却因偶联 SHIP-1 彻底反转为强抑制",
      "pmids": [
        "23154388",
        "24817116",
        "25743219",
        "32117298",
        "33013909"
      ],
      "evidence_summary": "23154388 与 24817116 分别阐明 TIGIT ITT-like (Tyr225/Asn227) 经 Grb2–SHIP1 阻断 PI3K/MAPK 杀伤及经 β-arrestin 2–SHIP1 阻断 TRAF6/NF-κB/IFN-γ。"
    },
    {
      "id": "nk_cd96",
      "name": "CD96 (TACTILE)",
      "chinese_name": "Nectin 家族配对调控受体 CD96",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "inhibitory",
      "paired_with": [
        "nk_cd226",
        "nk_tigit"
      ],
      "expression_context": "表达于人源 NK 细胞与 T 细胞，参与黏附、归巢与功能负调控",
      "human_ligands": [
        "CD155 (PVR，与 CD226、TIGIT 共享竞争轴)"
      ],
      "adaptor_coupling": "胞内尾直接携带 ITIM（当前已检索综述将其归入含 ITIM 的抑制性检查点）",
      "motif_ids": [
        "ITIM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itim_rec",
        "n_itim_shp"
      ],
      "signaling_steps": [
        "竞争结合 CD155",
        "经胞内 ITIM 介导抑制性检查点调控并调节细胞黏附/归巢"
      ],
      "downstream_effects": "在 CD226/TIGIT/CD96 配对轴中平衡 NK 黏附与抑制阈值",
      "cross_lineage_comparison": "与 CD226、TIGIT 同属 nectin/nectin-like 配对受体家族，跨 NK 与 T 细胞协同微调效应应答",
      "pmids": [
        "25743219",
        "32117298",
        "33013909"
      ],
      "evidence_summary": "25743219、32117298 与 33013909 均将 CD96 归入识别 CD155、胞内携带 ITIM 的配对调控/检查点受体家族。"
    },
    {
      "id": "nk_siglec79",
      "name": "Siglec-7 / Siglec-9",
      "chinese_name": "唾液酸结合免疫球蛋白样凝集素 7/9",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "inhibitory",
      "paired_with": [],
      "expression_context": "人源 NK 细胞表面表达的两类主要抑制性 Siglec 糖链检查点",
      "human_ligands": [
        "靶细胞（尤其肿瘤细胞过度唾液酸化）表面的唾液酸聚糖"
      ],
      "adaptor_coupling": "胞内尾直接携带 ITIM",
      "motif_ids": [
        "ITIM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itim_rec",
        "n_itim_shp",
        "n_vav_pi3k"
      ],
      "signaling_steps": [
        "识别靶细胞表面唾液酸糖链",
        "ITIM 酪氨酸磷酸化",
        "招募激活胞内磷酸酶（SHP-1/SHP-2）"
      ],
      "downstream_effects": "构成非 HLA-I 糖链免疫检查点，抑制人源 NK 对高唾液酸化肿瘤细胞的杀伤",
      "cross_lineage_comparison": "与 B 细胞 CD22 (Siglec-2) 及髓系巨噬细胞 Siglec-10 同属唾液酸感知 ITIM 抑制家族",
      "pmids": [
        "31143186",
        "32117298",
        "33013909"
      ],
      "evidence_summary": "PMC OA 综述 31143186 明确指出人 NK 细胞表达 Siglec-7 与 Siglec-9 两类抑制性受体，借 ITIM 招募磷酸酶抑制抗肿瘤杀伤。"
    },
    {
      "id": "nk_lair1",
      "name": "LAIR-1 (CD305)",
      "chinese_name": "白细胞相关免疫球蛋白样受体-1",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "inhibitory",
      "paired_with": [],
      "expression_context": "广泛表达于人源 NK 细胞及 T、B、髓系细胞，属非 HLA-I 抑制受体",
      "human_ligands": [
        "细胞外基质胶原蛋白（Collagen）"
      ],
      "adaptor_coupling": "胞内尾直接携带 ITIM 与 ITIM-like 模体",
      "motif_ids": [
        "ITIM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itim_rec",
        "n_itim_shp"
      ],
      "signaling_steps": [
        "结合胶原配体",
        "胞内 ITIM 磷酸化招募磷酸酶（SHP-1/SHP-2）",
        "抑制近端 Src 激酶与下游活化磷酸化"
      ],
      "downstream_effects": "感知组织基质胶原微环境，抑制 NK 与 T 细胞过度活化",
      "cross_lineage_comparison": "在 T 细胞中同样结合胶原并抑制 Lck、Lyn、CD3ζ、ZAP-70 与 MAPK 磷酸化",
      "pmids": [
        "33013909",
        "35408889"
      ],
      "evidence_summary": "PMC OA 综述 33013909 与 35408889 明确 LAIR-1 为携带 ITIM 的胶原结合抑制受体。"
    },
    {
      "id": "nk_pd1",
      "name": "PD-1 (CD279, 肿瘤诱导型 NK)",
      "chinese_name": "程序性死亡受体-1（NK 诱导表达语境）",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "inhibitory",
      "paired_with": [],
      "expression_context": "非健康静息 NK 稳态高表达；在肿瘤患者微环境中受 IL-15、IL-12、IL-18 联合皮质醇诱导表达于部分人 NK 细胞",
      "human_ligands": [
        "PD-L1 (B7-H1) 与 PD-L2"
      ],
      "adaptor_coupling": "胞内尾同时携带 ITIM (VDY223GEL) 与 ITSM (TEY248ATI) 双模体",
      "motif_ids": [
        "ITIM",
        "ITSM"
      ],
      "pathway_diagram_id": "tyrosine_integration",
      "pathway_node_ids": [
        "n_itim_rec",
        "n_itim_shp",
        "n_vav_pi3k"
      ],
      "signaling_steps": [
        "肿瘤细胞 PD-L1 结合诱导表达的 PD-1",
        "SFKs 磷酸化胞内 ITIM 与 ITSM",
        "招募蛋白酪氨酸磷酸酶（SHP-2/SHP-1）抑制活化信号"
      ],
      "downstream_effects": "导致肿瘤患者 NK 细胞功能衰竭，阻断 PD-1/PD-L1 轴可协同恢复 T 与 NK 抗肿瘤活性",
      "cross_lineage_comparison": "与 T 细胞核心检查点 PD-1 共享完全一致的 ITIM (VDY223GEL) + ITSM (TEY248ATI) 双模体机制",
      "pmids": [
        "33013909",
        "30778167",
        "35408889",
        "32117298"
      ],
      "evidence_summary": "PMC OA 综述 33013909 明文界定人 NK 表达 PD-1 需要 IL-15/IL-12/IL-18 联合皮质醇诱导；35408889 给出 PD-1 精确 ITIM/ITSM 序列。"
    },
    {
      "id": "nk_41bb",
      "name": "4-1BB (CD137, TNFRSF9)",
      "chinese_name": "TNF 受体超家族共刺激分子 4-1BB",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "costimulatory",
      "paired_with": [],
      "expression_context": "活化后诱导表达于人源 NK 细胞与 T 细胞表面的非酪氨酸共刺激受体",
      "human_ligands": [
        "三聚体配体 CD137L (4-1BBL)"
      ],
      "adaptor_coupling": "胞内尾携带两个多酸性 TRAF 结合区（234TTQEE238 与 246PEEEE250），招募 TRAF1/2/3 与 cIAP1/2",
      "motif_ids": [
        "TRAF_motif"
      ],
      "pathway_diagram_id": "non_tyrosine_branches",
      "pathway_node_ids": [
        "nt_41bb",
        "nt_traf_comp",
        "nt_tak1",
        "nt_nik",
        "nt_survival"
      ],
      "signaling_steps": [
        "CD137L 三聚体交联 4-1BB",
        "234TTQEE238 与 246PEEEE250 招募 TRAF1/2/3 与 cIAP1/2 组装信号体",
        "分支①：K63-泛素化激活 TAK1→IKKβ/NF-κB1、ERK 与 MKK/p38 MAPK",
        "分支②：cIAP1/2 介导 TRAF3 K48 降解释放 NIK→激活非经典 NF-κB2"
      ],
      "downstream_effects": "不依赖酪氨酸激酶而强力抑制 NK 凋亡、促进增殖并放大抗肿瘤效应功能",
      "cross_lineage_comparison": "与 T 细胞 4-1BB/OX40、B 细胞 CD40 共用 TNFRSF→TRAF→泛素化→NF-κB/MAPK 语法",
      "pmids": [
        "30524423",
        "26773716",
        "32117298",
        "30405612"
      ],
      "evidence_summary": "PMC OA 综述 30524423 详述人 CD137 胞内 234TTQEE238/246PEEEE250 模体、TRAF1/2/3+cIAP1/2 信号体及 TAK1/NF-κB1/NF-κB2/p38/ERK 双分支。"
    },
    {
      "id": "nk_cd27",
      "name": "CD27 (TNFRSF7)",
      "chinese_name": "TNF 受体超家族分化与共刺激受体 CD27",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "costimulatory",
      "paired_with": [],
      "expression_context": "区分人源 NK 细胞功能成熟亚群并参与共刺激（肿瘤浸润功能障碍 NK 常呈 CD27 缺失）",
      "human_ligands": [
        "CD70（具体人 NK 亚群配体细节：当前已检索文献未明文详述）"
      ],
      "adaptor_coupling": "胞内尾含 TNFRSF TRAF 结合模体，偶联 TRAF（如 TRAF2/TRAF5）",
      "motif_ids": [
        "TRAF_motif"
      ],
      "pathway_diagram_id": "non_tyrosine_branches",
      "pathway_node_ids": [
        "nt_41bb",
        "nt_traf_comp",
        "nt_tak1",
        "nt_survival"
      ],
      "signaling_steps": [
        "受体三聚化",
        "借胞内 TRAF 结合模体招募 TRAF 接头蛋白（如 TRAF5/TRAF2）",
        "激活 NF-κB 与 MAPK 共刺激通路"
      ],
      "downstream_effects": "支持 NK 与淋巴细胞活化、亚群功能稳态与存活",
      "cross_lineage_comparison": "横跨人源 NK、T 与 B 细胞的 TNFRSF TRAF 依赖共刺激分子",
      "pmids": [
        "30405612",
        "32117298"
      ],
      "evidence_summary": "30405612 确认 CD27 为 TRAF（含 TRAF5）依赖的淋巴细胞激活 TNFRSF 成员；32117298 记录人肿瘤浸润 CD27- NK 亚群失能特征。"
    },
    {
      "id": "nk_tlr2",
      "name": "TLR2 (TLR2/1 或 TLR2/6)",
      "chinese_name": "人 NK 细胞表面 Toll 样受体 2",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "activating",
      "paired_with": [],
      "expression_context": "人源 NK 细胞中等水平表达的表面模式识别受体（与 TLR1 或 TLR6 形成异二聚体）",
      "human_ligands": [
        "细菌脂肽及外膜蛋白（如肺炎克雷伯菌 OmpA）"
      ],
      "adaptor_coupling": "胞内约 200 aa TIR 结构域同源招募 MyD88（协同 TIRAP/Mal）",
      "motif_ids": [
        "TIR_domain"
      ],
      "pathway_diagram_id": "non_tyrosine_branches",
      "pathway_node_ids": [
        "nt_tlr_myd",
        "nt_myd88",
        "nt_tak1",
        "nt_innate_out"
      ],
      "signaling_steps": [
        "LRR 胞外域结合细菌 PAMP 诱导异二聚化",
        "胞内 TIR 结构域招募 MyD88",
        "MyD88 结合 IRAKs 激活 TRAF6/TAB2 复合物",
        "激活 TAK1 → NF-κB 与 MAPK"
      ],
      "downstream_effects": "直接刺激人源 NK 细胞产生 IFN-γ 与 α-防御素等固有抗菌/免疫效应分子",
      "cross_lineage_comparison": "与髓系巨噬/DC 细胞 TLR2/TLR4 共享完全一致的 TIR→MyD88→IRAK→TRAF6→TAK1→NF-κB 级联",
      "pmids": [
        "32377528",
        "14751757",
        "15642149"
      ],
      "evidence_summary": "PMC OA 综述 32377528 详述人 NK 细胞表达 TLR2（与 TLR1/6 异二聚），识别 OmpA 后经 MyD88–IRAK–TRAF6–TAK1–NF-κB 诱导 IFN-γ 与 α-防御素。"
    },
    {
      "id": "nk_tlr3",
      "name": "TLR3",
      "chinese_name": "人 NK 细胞内体 Toll 样受体 3",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "activating",
      "paired_with": [],
      "expression_context": "人源 NK 细胞中等水平表达的内体病毒核酸感应受体",
      "human_ligands": [
        "病毒双链 RNA（dsRNA）及合成类似物"
      ],
      "adaptor_coupling": "唯一不依赖 MyD88、专一通过胞内 TIR 结构域结合 TRIF (TICAM-1)",
      "motif_ids": [
        "TIR_domain"
      ],
      "pathway_diagram_id": "non_tyrosine_branches",
      "pathway_node_ids": [
        "nt_tlr3",
        "nt_trif",
        "nt_trif_hub",
        "nt_innate_out"
      ],
      "signaling_steps": [
        "内体识别 dsRNA 诱导 TLR3 二聚化",
        "胞内 TIR 结构域专一招募 TRIF (TICAM-1)",
        "触发非 MyD88 抗病毒干扰素与 NF-κB 信号轴"
      ],
      "downstream_effects": "增强人源 NK 细胞抗病毒应答、细胞因子分泌与抗肿瘤潜能",
      "cross_lineage_comparison": "与髓系 TLR4 的 TRAM–TRIF 分支共用 TRIF 接头，但 TLR3 彻底不走 MyD88",
      "pmids": [
        "32377528",
        "14751757"
      ],
      "evidence_summary": "PMC OA 综述 32377528 明文指出除 TLR3 外所有 TLR 均走 MyD88，而 TLR3 专一通过 TIR 结合 TRIF (TICAM-1)。"
    },
    {
      "id": "nk_tlr78",
      "name": "TLR7 / TLR8",
      "chinese_name": "人 NK 细胞内体单链 RNA 受体 TLR7/8",
      "lineage": "nk",
      "is_nk_backbone": true,
      "role": "activating",
      "paired_with": [],
      "expression_context": "人源 NK 细胞（尤其 CD56bright NK 亚群中人 TLR8 具显著功能调控作用）",
      "human_ligands": [
        "病毒单链 RNA（ssRNA，如流感病毒、HIV）及咪唑喹啉类小分子激动剂"
      ],
      "adaptor_coupling": "胞内 TIR 结构域招募 MyD88",
      "motif_ids": [
        "TIR_domain"
      ],
      "pathway_diagram_id": "non_tyrosine_branches",
      "pathway_node_ids": [
        "nt_tlr_myd",
        "nt_myd88",
        "nt_tak1",
        "nt_innate_out"
      ],
      "signaling_steps": [
        "内体识别 ssRNA 或咪唑喹啉激动剂",
        "TIR 结构域招募 MyD88",
        "激活 IRAK–TRAF6–TAB2–TAK1 复合物",
        "启动 NF-κB 依赖与非依赖下游通路"
      ],
      "downstream_effects": "激活人源 NK（特别是 CD56bright 亚群）产生促炎细胞因子与趋化因子，增强抗病毒及肿瘤免疫治疗效果",
      "cross_lineage_comparison": "人源 TLR8 具有完整功能（区别于部分动物模型的无功能同源体），在人 NK 与髓系 APC 均走 MyD88 轴",
      "pmids": [
        "32377528",
        "37451320"
      ],
      "evidence_summary": "32377528 与 37451320 明确人源 TLR7/TLR8 识别 ssRNA 与咪唑喹啉，强调人 TLR8 在 CD56bright NK 细胞中的重要免疫调节功能。"
    },
    {
      "id": "t_tcr_cd3",
      "name": "TCR/CD3 复合体",
      "chinese_name": "T 细胞抗原受体–CD3 复合体",
      "lineage": "t",
      "is_nk_backbone": false,
      "role": "activating",
      "paired_with": [],
      "expression_context": "稳态固有表达于所有人源 αβ/γδ T 淋巴细胞",
      "human_ligands": [
        "抗原呈递细胞表面的肽–HLA (pMHC) 复合物"
      ],
      "adaptor_coupling": "TCR 自身胞内尾极短，依赖 CD3 亚基（含 CD3ζ 等）多拷贝 ITAM 传导信号",
      "motif_ids": [
        "ITAM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "识别 pMHC 触发受体聚集",
        "Src 激酶 Lck 磷酸化 CD3ζ 等 ITAM",
        "招募激活 ZAP-70 酪氨酸激酶",
        "触发下游 MAPK、钙流与 T 细胞克隆扩增"
      ],
      "downstream_effects": "提供 T 细胞适应性免疫激活的第一信号",
      "cross_lineage_comparison": "与人源 NK 细胞 CD16/NKp46/NKp30 共享 CD3ζ 接头蛋白与 ITAM→ZAP-70 核心语法，区别在于 NK 为胚系编码、T 细胞为基因重排抗原特异识别",
      "pmids": [
        "43078791",
        "35408889",
        "19295630"
      ],
      "evidence_summary": "43078791 与 PMC OA 综述 35408889 确认人 TCR–CD3 经 Lck 磷酸化 CD3ζ ITAM 招募 ZAP-70 驱动 MAPK 与 T 细胞活化。"
    },
    {
      "id": "t_cd28",
      "name": "CD28",
      "chinese_name": "T 细胞经典共刺激受体 CD28",
      "lineage": "t",
      "is_nk_backbone": false,
      "role": "costimulatory",
      "paired_with": [],
      "expression_context": "稳态表达于初始与效应人源 T 细胞，为避免 T 细胞无能的必需第二信号",
      "human_ligands": [
        "B7 家族分子（CD80 / CD86）"
      ],
      "adaptor_coupling": "胞内尾近膜端直接携带 YMNM 酪氨酸模体",
      "motif_ids": [
        "YxxM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "结合 APC 表面 B7 分子",
        "近膜端 YMNM 酪氨酸磷酸化",
        "结合并激活 PI3K p85α 亚基以及接头 Grb2、GADS",
        "协同 TCR/CD3 放大存活与增殖信号"
      ],
      "downstream_effects": "防止 T 细胞进入无能（anergy）状态，驱动高效活化与滤泡辅助 T 细胞（TFH）等分化",
      "cross_lineage_comparison": "与人源 NK 细胞 NKG2D–DAP10 (YxxM) 堪称跨谱系镜像：两者均独立于 ITAM，直接以 YxxM/YMNM 招募 p85-PI3K 与 Grb2",
      "pmids": [
        "30405612",
        "35408889"
      ],
      "evidence_summary": "PMC OA 综述 30405612 明文指出 CD28 近膜端 YMNM 模体结合并激活 PI3K p85α 及接头蛋白 Grb2 与 GADS；35408889 确认其防止 T 细胞无能。"
    },
    {
      "id": "t_cd226",
      "name": "CD226 (T 细胞共刺激)",
      "chinese_name": "CD8+ T 细胞表达的配对共受体 CD226",
      "lineage": "t",
      "is_nk_backbone": false,
      "role": "costimulatory",
      "paired_with": [],
      "expression_context": "表达于人源 CD8+ T 细胞及部分效应 T 细胞亚群",
      "human_ligands": [
        "CD155 (PVR) 与 CD112 (Nectin-2)"
      ],
      "adaptor_coupling": "胞内尾直接携带 ITT-like 模体",
      "motif_ids": [
        "ITT_like"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "结合 CD155/CD112",
        "Src 激酶磷酸化 ITT-like 模体",
        "招募 Grb2 协同放大 T 细胞活化与杀伤"
      ],
      "downstream_effects": "促进 CD8+ T 细胞抗肿瘤与抗病毒效应，并与 TIGIT 形成配体竞争平衡",
      "cross_lineage_comparison": "与 NK 细胞 CD226 共用同一受体与 ITT-like 信号模块，在人肿瘤与外周血 T 细胞中受 TIGIT 竞争或诱导纳米簇抑制",
      "pmids": [
        "26552706",
        "25743219",
        "32117298",
        "37596248"
      ],
      "evidence_summary": "26552706、25743219 与 32117298 证实 CD226 在人 CD8+ T 细胞与 NK 细胞中共享配体竞争轴；37596248 在人肿瘤与外周血样本中证实 TIGIT 可独立于 CD226 经纳米簇抑制 T 细胞活化。"
    },
    {
      "id": "t_pd1",
      "name": "PD-1 (T 细胞核心检查点)",
      "chinese_name": "程序性死亡受体-1（T 细胞经典语境）",
      "lineage": "t",
      "is_nk_backbone": false,
      "role": "inhibitory",
      "paired_with": [],
      "expression_context": "活化人源 T 细胞上调表达的关键外周耐受与肿瘤免疫检查点",
      "human_ligands": [
        "PD-L1 与 PD-L2"
      ],
      "adaptor_coupling": "胞内尾同时携带 ITIM (VDY223GEL) 与 ITSM (TEY248ATI) 双模体",
      "motif_ids": [
        "ITIM",
        "ITSM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "结合 PD-L1/PD-L2",
        "Lck 磷酸化 ITIM (VDY223GEL) 与 ITSM (TEY248ATI)",
        "招募 SHP-2（及 SHP-1）磷酸酶去磷酸化 TCR/CD28 下游信号"
      ],
      "downstream_effects": "维持外周 T 细胞耐受；在肿瘤微环境中介导 T 细胞耗竭",
      "cross_lineage_comparison": "经典双模体（ITIM+ITSM）抑制范式，亦在肿瘤微环境特定细胞因子+皮质醇刺激下迁移出现于人源 NK 细胞",
      "pmids": [
        "35408889",
        "30778167",
        "33013909"
      ],
      "evidence_summary": "PMC OA 综述 35408889 给出人 PD-1 精确序列 ITIM (VDY223GEL) 与 ITSM (TEY248ATI) 及 Lck 磷酸化与 SHP-2 招募机制。"
    },
    {
      "id": "t_slam",
      "name": "SLAM (CD150)",
      "chinese_name": "信号淋巴细胞激活分子 CD150",
      "lineage": "t",
      "is_nk_backbone": false,
      "role": "switch",
      "paired_with": [],
      "expression_context": "广泛表达于人源 T 与 B 淋巴细胞，感知淋巴细胞间接触",
      "human_ligands": [
        "同源亲和自结合（SLAM–SLAM）"
      ],
      "adaptor_coupling": "胞内尾含 ITSM 模体，结合胞内小接头 SAP (SH2D1A)",
      "motif_ids": [
        "ITSM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "同源结合诱导 ITSM 酪氨酸磷酸化",
        "结合 SAP 并借 SAP 招募激酶 Fyn 传导正向调控信号",
        "缺乏功能性 SAP（XLP）时信号转向抑制/免疫缺陷"
      ],
      "downstream_effects": "调控 T 细胞正常免疫应答、细胞因子极化与体液免疫辅助",
      "cross_lineage_comparison": "与 NK 细胞 CD244 (2B4) 共享完全一致的 ITSM–SAP–Fyn 双向开关模块，但 SLAM 为同源结合而 2B4 结合 CD48",
      "pmids": [
        "17215871",
        "15713798",
        "35408889"
      ],
      "evidence_summary": "17215871、15713798 与 35408889 确认 SLAM (CD150) 为同源结合受体，借 ITSM 结合 SAP 招募 Fyn 调控淋巴细胞免疫应答。"
    },
    {
      "id": "t_ox40",
      "name": "OX40 (CD134) / 4-1BB (T 细胞)",
      "chinese_name": "T 细胞 TNFRSF 共刺激受体 OX40 与 4-1BB",
      "lineage": "t",
      "is_nk_backbone": false,
      "role": "costimulatory",
      "paired_with": [],
      "expression_context": "T 细胞激活启动期上调表达的非酪氨酸共刺激受体",
      "human_ligands": [
        "OX40L / CD137L (4-1BBL)"
      ],
      "adaptor_coupling": "胞内尾携带多酸性 TRAF 结合模体，招募 TRAF2 等形成泛素信号体",
      "motif_ids": [
        "TRAF_motif"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "配体三聚体结合",
        "招募 TRAF2（及 TRAF1/3）介导多聚泛素化",
        "激活经典与非经典 NF-κB 及 MAPK 通路"
      ],
      "downstream_effects": "抑制活化 T 细胞凋亡、维持克隆存活并推动 TFH/效应 T 细胞分化",
      "cross_lineage_comparison": "与人源活化 NK 细胞 4-1BB 共用同一非酪氨酸 TRAF→泛素化→NF-κB 信号引擎",
      "pmids": [
        "30405612",
        "30524423",
        "26773716"
      ],
      "evidence_summary": "PMC OA 综述 30405612 与 30524423 确认 OX40 与 4-1BB 为 TRAF 依赖 TNFRSF 共刺激分子，经 TRAF2 激活 NF-κB 促进 T 细胞存活与分化。"
    },
    {
      "id": "b_bcr_cd79",
      "name": "BCR (CD79a/CD79b)",
      "chinese_name": "B 细胞抗原受体 Igα/Igβ 异二聚体",
      "lineage": "b",
      "is_nk_backbone": false,
      "role": "activating",
      "paired_with": [],
      "expression_context": "稳态表达于人源 B 淋巴细胞表面",
      "human_ligands": [
        "天然构象抗原"
      ],
      "adaptor_coupling": "膜免疫球蛋白偶联 CD79a/CD79b (Igα/Igβ) 异二聚体，胞内区携带 ITAM",
      "motif_ids": [
        "ITAM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "抗原交联 BCR",
        "Src 激酶 Lyn 磷酸化 CD79a/b 双酪氨酸 ITAM（单磷酸化仅招 Lyn 促无能）",
        "双磷酸化 ITAM 专一招募 Syk 激酶",
        "激活 BLNK、PLCγ 与 BTK"
      ],
      "downstream_effects": "驱动 B 细胞活化、增殖与抗体应答；慢性低水平单磷酸化则偏向无能耐受",
      "cross_lineage_comparison": "与 NK ITAM 受体共享 Syk，但下游接头支架换为 B 细胞专属 BLNK/BTK（对应 NK/T 的 LAT/SLP-76），且凸显单/双磷酸化阈值开关",
      "pmids": [
        "29681901",
        "19295630"
      ],
      "evidence_summary": "PMC OA 综述 29681901 明确指出 Syk 仅结合双磷酸化 CD79 ITAM 激活 BLNK/PLCγ/BTK，而无能 B 细胞中偏向单磷酸化招募 Lyn 走向抑制。"
    },
    {
      "id": "b_cd19",
      "name": "CD19",
      "chinese_name": "B 细胞 PI3K 放大共受体 CD19",
      "lineage": "b",
      "is_nk_backbone": false,
      "role": "costimulatory",
      "paired_with": [],
      "expression_context": "人源 B 细胞系标志性共受体，降低 BCR 激活阈值",
      "human_ligands": [
        "补体调理抗原复合物协同结合（具体 CD19 胞内残基编号：当前已检索文献未明文详述）"
      ],
      "adaptor_coupling": "受体胞内尾经 Lyn 磷酸化直接招募并激活 PI3K",
      "motif_ids": [
        "YxxM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "BCR 协同激活 Lyn 磷酸化 CD19 胞内酪氨酸",
        "招募并激活 PI3K 生成膜脂第二信使 PIP3",
        "PIP3 借 PH 结构域富集 BLNK、PLCγ、BTK、AKT 与 PDK1"
      ],
      "downstream_effects": "以正反馈渐进放大 B 细胞信号转导与活化效率",
      "cross_lineage_comparison": "与 NK 细胞 DAP10、T 细胞 CD28 同属“磷酸化酪氨酸→直接激活 PI3K 产 PIP3”的核心共刺激策略",
      "pmids": [
        "29681901"
      ],
      "evidence_summary": "PMC OA 综述 29681901 明文记录 Lyn 磷酸化 CD19 激活 PI3K 产生 PIP3 募集 BLNK、PLCγ、BTK、AKT 与 PDK1。"
    },
    {
      "id": "b_mig_itt",
      "name": "记忆 B 细胞膜 Ig (mIgG / mIgE)",
      "chinese_name": "类别转换记忆 B 细胞膜结合免疫球蛋白",
      "lineage": "b",
      "is_nk_backbone": false,
      "role": "costimulatory",
      "paired_with": [],
      "expression_context": "类别转换后的记忆 B 细胞表面固有表达",
      "human_ligands": [
        "再次遭遇的同源抗原"
      ],
      "adaptor_coupling": "膜免疫球蛋白胞内尾自身携带固有 ITT 磷酸化模体（区别于 IgM/IgD）",
      "motif_ids": [
        "ITT_like"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "抗原结合诱导 mIg 胞内尾 ITT 模体酪氨酸磷酸化",
        "直接招募近端效应分子 Grb2 与 Class IA PI3K",
        "放大 CD79 ITAM 启动的主激活级联"
      ],
      "downstream_effects": "赋予类别转换记忆 B 细胞更强、更快的抗原受体固有共刺激与二次应答",
      "cross_lineage_comparison": "ITT 模体的命名源头！揭示记忆 B 细胞、T 细胞与人 NK 细胞（CD226）复用同一套 ITT-like→Grb2/PI3K 共刺激工具箱",
      "pmids": [
        "21324660"
      ],
      "evidence_summary": "21324660 明确定义类别转换记忆 B 细胞膜 Ig 的固有 ITT 模体及其近端效应分子 Grb2 与 Class IA PI3K，并指出该模体同样被 T 与 NK 共刺激受体采用。"
    },
    {
      "id": "b_fcgr2b",
      "name": "FcγRIIB (CD32B)",
      "chinese_name": "B 细胞抑制性 IgG Fc 受体 IIb",
      "lineage": "b",
      "is_nk_backbone": false,
      "role": "inhibitory",
      "paired_with": [],
      "expression_context": "表达于人源 B 细胞（亦见于髓系/肥大细胞），介导抗体反馈抑制",
      "human_ligands": [
        "含 IgG 的抗原-抗体免疫复合物（与 BCR 共交联）"
      ],
      "adaptor_coupling": "胞内尾直接携带单个 ITIM，优先招募脂质磷酸酶 SHIP-1",
      "motif_ids": [
        "ITIM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "免疫复合物共交联 BCR 与 FcγRIIB",
        "Lyn 磷酸化 FcγRIIB 胞内 ITIM",
        "招募肌醇 5'-磷酸酶 SHIP-1（SHP-1 对其多非必需）",
        "SHIP-1 水解 PIP3 为 PIP2，阻断 BTK/PLCγ/AKT 膜募集"
      ],
      "downstream_effects": "负反馈终止 B 细胞过度活化、维持 B 细胞无能与体液免疫稳态",
      "cross_lineage_comparison": "典型“ITIM → 脂质磷酸酶 SHIP-1 耗竭 PIP3”范式，与 NK KIR-L/B 细胞 CD22 主走的“ITIM → 蛋白磷酸酶 SHP-1”形成教科书级对照",
      "pmids": [
        "29681901",
        "11043768"
      ],
      "evidence_summary": "PMC OA 综述 29681901 与 11043768 明确 FcγRIIB 经 ITIM 招募 SHIP-1 水解 PIP3 为 PIP2 抑制 PI3K 通路（SHP-1 对其可替代/非必需）。"
    },
    {
      "id": "b_cd22",
      "name": "CD22 (Siglec-2)",
      "chinese_name": "B 细胞唾液酸识别抑制受体 CD22",
      "lineage": "b",
      "is_nk_backbone": false,
      "role": "inhibitory",
      "paired_with": [],
      "expression_context": "高表达于人源 B 细胞表面，属 Siglec 家族抑制性共受体",
      "human_ligands": [
        "自身糖蛋白表面的唾液酸聚糖"
      ],
      "adaptor_coupling": "胞内尾携带多个 ITIM，招募蛋白酪氨酸磷酸酶 SHP-1",
      "motif_ids": [
        "ITIM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "识别自身唾液酸配体",
        "Lyn 磷酸化 CD22 胞内 ITIM",
        "招募 SHP-1 酪氨酸磷酸酶",
        "SHP-1 去磷酸化 CD79a/b ITAM、Syk 与 BLNK"
      ],
      "downstream_effects": "抬高 BCR 激活阈值，防止针对自身抗原的异常 B 细胞活化",
      "cross_lineage_comparison": "与人源 NK 细胞 Siglec-7/9 及髓系 Siglec-10 构成跨越淋巴/髓系三大谱系的“唾液酸→Siglec ITIM→SHP-1”统一轴",
      "pmids": [
        "29681901",
        "31143186"
      ],
      "evidence_summary": "PMC OA 综述 29681901 明文描述 Lyn 磷酸化 CD22 ITIM 招募 SHP-1 去磷酸化 CD79a/b ITAM、Syk 与 BLNK。"
    },
    {
      "id": "b_cd40",
      "name": "CD40 (TNFRSF5)",
      "chinese_name": "B 细胞 T 依赖辅助共刺激受体 CD40",
      "lineage": "b",
      "is_nk_backbone": false,
      "role": "costimulatory",
      "paired_with": [],
      "expression_context": "稳态表达于人源 B 细胞（亦表达于巨噬/DC 等抗原呈递细胞）",
      "human_ligands": [
        "滤泡辅助 T 细胞（TFH）表达的 CD40L (CD154)"
      ],
      "adaptor_coupling": "胞内尾含多酸性 TRAF 结合模体，招募 TRAF2、TRAF5 与 TRAF6",
      "motif_ids": [
        "TRAF_motif"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "TFH 细胞 CD40L 交联 B 细胞 CD40",
        "招募 TRAF2/TRAF5/TRAF6",
        "激活经典与非经典 NF-κB 及 MAPK 信号通路"
      ],
      "downstream_effects": "驱动 B 细胞活化、增殖、生发中心成熟、存活与抗体类别转换",
      "cross_lineage_comparison": "与 NK 细胞 4-1BB/CD27 及 T 细胞 OX40 同属非酪氨酸 TNFRSF→TRAF→NF-κB 体系，且 CD40 招募的 TRAF6 同时也是 TLR 信号枢纽",
      "pmids": [
        "30405612",
        "17633022",
        "29681901"
      ],
      "evidence_summary": "PMC OA 综述 30405612 与 17633022、29681901 确认 CD40–CD40L 经 TRAF2/5/6 驱动 B 细胞活化、成熟与抗体类别转换。"
    },
    {
      "id": "m_trem2",
      "name": "TREM2 / DAP12 (+ DAP10)",
      "chinese_name": "髓系细胞触发受体-2 复合体",
      "lineage": "myeloid",
      "is_nk_backbone": false,
      "role": "activating",
      "paired_with": [],
      "expression_context": "表达于人源巨噬细胞、破骨细胞与中枢小胶质细胞（人类 TREM2 或 DAP12 缺失致 Nasu-Hakola 病）",
      "human_ligands": [
        "脂质/凋亡细胞及神经退行微环境配体（具体配体细分清单：当前已检索文献未明文详述）"
      ],
      "adaptor_coupling": "主要偶联含 ITAM 的 DAP12，同时协同含 YxxM 的 DAP10 招募 PI3K（受 SHIP-1 直接结合 DAP12 负调控）",
      "motif_ids": [
        "ITAM",
        "YxxM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "配体结合 TREM2",
        "DAP12 胞内 ITAM 磷酸化招募 Syk；DAP10 协助招募 PI3K",
        "激活 ERK1/2、PI3K、PLCγ、Vav 与钙动员及肌动蛋白重排",
        "SHIP-1 可直接借 SH2 结构域结合 DAP12 阻断 PI3K 招募以限幅"
      ],
      "downstream_effects": "驱动髓系/小胶质细胞吞噬、存活、破骨细胞分化与炎症调控",
      "cross_lineage_comparison": "直接复用人源 NK 细胞的两大核心跨膜接头（NKp44/KIR-S/NKG2C 的 DAP12 + NKG2D 的 DAP10），展现跨谱系接头的高度模块化",
      "pmids": [
        "30127720",
        "20484116"
      ],
      "evidence_summary": "PMC OA 综述 30127720 确认 TREM2/DAP12 ITAM→Syk→ERK/PI3K/PLCγ/Vav；20484116 证实 DAP10 协同 PI3K 招募与 SHIP-1 负调控及人类 Nasu-Hakola 病关联。"
    },
    {
      "id": "m_dectin1",
      "name": "Dectin-1 (CLEC7A)",
      "chinese_name": "髓系 C 型凝集素模式识别受体 Dectin-1",
      "lineage": "myeloid",
      "is_nk_backbone": false,
      "role": "activating",
      "paired_with": [],
      "expression_context": "高表达于人源巨噬细胞、树突状细胞与中性粒细胞等髓系细胞",
      "human_ligands": [
        "真菌细胞壁等病原相关分子模式（PAMPs）"
      ],
      "adaptor_coupling": "受体胞内区直接携带单拷贝 hemITAM 模体",
      "motif_ids": [
        "hemITAM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "识别病原 PAMP",
        "胞内单拷贝 hemITAM 酪氨酸磷酸化",
        "招募激活 Syk 激酶",
        "驱动吞噬作用与促炎细胞因子产生"
      ],
      "downstream_effects": "启动髓系固有抗真菌吞噬清除与炎症应答",
      "cross_lineage_comparison": "与人源 NK 细胞 NKp80、NKp65 同处于 NKC 基因簇，共用单拷贝 hemITAM→Syk 激活模块",
      "pmids": [
        "29208681",
        "22469950"
      ],
      "evidence_summary": "29208681 明确将髓系 Dectin-1 与 NK 细胞 NKp80/NKp65 归入同一 NKC 编码的 hemITAM→Syk 受体家族。"
    },
    {
      "id": "m_ceacam3",
      "name": "CEACAM3",
      "chinese_name": "人中性粒细胞专属吞噬受体 CEACAM3",
      "lineage": "myeloid",
      "is_nk_backbone": false,
      "role": "activating",
      "paired_with": [],
      "expression_context": "专属表达于人源中性粒细胞（粒细胞）的进化特化吞噬受体",
      "human_ligands": [
        "结合 CEACAM 的人类特异致病菌表面分子"
      ],
      "adaptor_coupling": "胞内区直接携带 hemITAM 磷酸化模体",
      "motif_ids": [
        "hemITAM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "非调理素依赖直接捕获致病菌",
        "胞内 hemITAM 酪氨酸磷酸化组装信号复合物",
        "直接偶联小 GTP 酶 Rac 的上游激活因子与下游效应分子"
      ],
      "downstream_effects": "高效协调肌动蛋白细胞骨架重排、快速内化并杀灭致病菌",
      "cross_lineage_comparison": "展示了非 C 型凝集素（Ig 超家族）受体同样独立进化出 hemITAM 驱动极速吞噬，与 NKp80/Dectin-1 呼应",
      "pmids": [
        "22469950"
      ],
      "evidence_summary": "22469950 明文阐明 CEACAM3 为人粒细胞专属 hemITAM 吞噬受体，直接偶联 Rac 协调肌动蛋白重排与杀菌。"
    },
    {
      "id": "m_sirpa",
      "name": "SIRPα (CD172a)",
      "chinese_name": "信号调节蛋白 α（巨噬细胞“别吃我”检查点）",
      "lineage": "myeloid",
      "is_nk_backbone": false,
      "role": "inhibitory",
      "paired_with": [],
      "expression_context": "主要表达于人源巨噬细胞、树突状细胞等髓系细胞（及神经元）",
      "human_ligands": [
        "广泛表达于健康自身细胞及高表达于肿瘤细胞的 CD47"
      ],
      "adaptor_coupling": "胞内区直接携带 ITIM",
      "motif_ids": [
        "ITIM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "结合靶细胞 CD47",
        "SIRPα 胞内 ITIM 酪氨酸磷酸化",
        "招募蛋白酪氨酸磷酸酶 SHP-1 与 SHP-2",
        "抑制非肌球蛋白 IIA 在细胞膜聚集，阻断吞噬突触形成"
      ],
      "downstream_effects": "作为髓系核心“别吃我（do not eat me）”检查点防止误吞健康自身细胞，亦被肿瘤劫持逃逸吞噬",
      "cross_lineage_comparison": "髓系版“自我识别刹车”：功能逻辑与 NK 细胞 HLA-I→KIR-L/NKG2A→ITIM→SHP-1 高度对称",
      "pmids": [
        "37484024",
        "19144521",
        "32117298"
      ],
      "evidence_summary": "PMC OA 综述 37484024 与 19144521 确认 CD47–SIRPα 经 ITIM 招募 SHP-1/SHP-2 并减少非肌球蛋白 IIA 膜聚集以抑制巨噬细胞吞噬。"
    },
    {
      "id": "m_siglec10",
      "name": "Siglec-10 / LILRB1 (巨噬细胞)",
      "chinese_name": "巨噬细胞糖链与 MHC-I 抑制检查点",
      "lineage": "myeloid",
      "is_nk_backbone": false,
      "role": "inhibitory",
      "paired_with": [],
      "expression_context": "表达于人源肿瘤相关巨噬细胞等髓系细胞，与 SIRPα 共同构筑多维“别吃我”屏障",
      "human_ligands": [
        "CD24（Siglec-10 配体）与 MHC-I（LILRB1 配体）"
      ],
      "adaptor_coupling": "胞内尾直接携带 ITIM（LILRB1 含 4 个 ITIM）",
      "motif_ids": [
        "ITIM"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "CD24 结合 Siglec-10 或 MHC-I 结合 LILRB1",
        "胞内 ITIM 磷酸化",
        "招募 SHP-1 或 SHP-2 酪氨酸磷酸酶降低活化信号转导"
      ],
      "downstream_effects": "抑制巨噬细胞对表达 CD24 或 MHC-I 肿瘤细胞的吞噬杀伤并抑制自身免疫过度炎症",
      "cross_lineage_comparison": "与 NK 细胞 Siglec-7/9 及 LILRB1 共享同一套 ITIM→SHP-1/2 糖链/MHC-I 免疫检查点机制",
      "pmids": [
        "37484024",
        "33013909",
        "32117298"
      ],
      "evidence_summary": "PMC OA 综述 37484024 明确 CD24–Siglec-10 招募 SHP-1/SHP-2 及 MHC-I–LILRB1 抑制巨噬细胞吞噬。"
    },
    {
      "id": "m_tlr4",
      "name": "TLR4",
      "chinese_name": "髓系细胞脂多糖模式识别受体 TLR4",
      "lineage": "myeloid",
      "is_nk_backbone": false,
      "role": "activating",
      "paired_with": [],
      "expression_context": "经典高表达于人源巨噬细胞、树突状细胞等髓系抗原呈递细胞",
      "human_ligands": [
        "革兰氏阴性菌外膜脂多糖（LPS）"
      ],
      "adaptor_coupling": "约 200 aa 胞内 TIR 结构域同时偶联 TIRAP/Mal–MyD88 与 TRAM–TRIF 两条通路",
      "motif_ids": [
        "TIR_domain"
      ],
      "pathway_diagram_id": null,
      "pathway_node_ids": [],
      "signaling_steps": [
        "胞外 LRR 识别 LPS 诱导二聚化",
        "MyD88 分支：经 TIRAP→MyD88→IRAKs→TRAF6/TAB2→TAK1→NF-κB/MAPK",
        "TRIF 分支：经 TRAM→TRIF (TICAM-1) 启动抗病毒干扰素应答"
      ],
      "downstream_effects": "强效驱动髓系细胞分泌促炎细胞因子、趋化因子与干扰素，启动全身固有与适应性免疫",
      "cross_lineage_comparison": "汇总了人源 NK 细胞 TLR2/7/8（纯 MyD88）与 TLR3（纯 TRIF）两条独立分支的“双模模板”",
      "pmids": [
        "32377528",
        "14751757",
        "15642149",
        "37451320"
      ],
      "evidence_summary": "PMC OA 综述 32377528 与 14751757、15642149 确认 TLR4 识别 LPS 并借 TIR 结构域偶联 TIRAP/MyD88 与 TRAM/TRIF 双信号轴。"
    }
  ],
  "pathways": {
    "tyrosine_integration": {
      "id": "tyrosine_integration",
      "title": "人源 NK 细胞酪氨酸模体激活协同与抑制截断整合图",
      "subtitle": "展示 ITAM / hemITAM / YxxM / ITT-like / ITSM 五大激活与开关入口如何汇聚到 Vav1 / PI3K / PLCγ 枢纽，以及 ITIM 与 TIGIT ITT-like 如何精准截断",
      "nodes": [
        {
          "id": "n_itam_rec",
          "label": "CD16 / NKp46 / NKp30",
          "sublabel": "NKp44 · KIR-S · NKG2C",
          "layer": "receptor",
          "polarity": "activating",
          "description": "人源 NK 经典 ITAM 依赖激活受体：CD16/NKp46/NKp30 偶联 CD3ζ 与 FcRγ，NKp44/KIR-S/CD94-NKG2C 偶联 DAP12。",
          "x": 118,
          "y": 80,
          "pmids": [
            "35757695",
            "9655483",
            "15140575"
          ]
        },
        {
          "id": "n_hemitam_rec",
          "label": "NKp80 / NKp65",
          "sublabel": "识别 AICL / KACL",
          "layer": "receptor",
          "polarity": "costimulatory",
          "description": "NKC 编码的 C 型凝集素样受体，分别通过非典型 hemITAM 样模体与氨基端 hemITAM 传导激活/共激活信号，不依赖 ITAM 接头蛋白。",
          "x": 333,
          "y": 80,
          "pmids": [
            "29208681",
            "23609447",
            "20194751"
          ]
        },
        {
          "id": "n_nkg2d",
          "label": "NKG2D",
          "sublabel": "MICA / MICB / ULBPs",
          "layer": "receptor",
          "polarity": "activating",
          "description": "人源 NK 核心应激识别激活受体，在人体中严格仅与同源二聚体接头 DAP10 偶联。",
          "x": 548,
          "y": 80,
          "pmids": [
            "35757695",
            "32075046",
            "16582911"
          ]
        },
        {
          "id": "n_cd226",
          "label": "CD226 (DNAM-1)",
          "sublabel": "CD155 / CD112",
          "layer": "receptor",
          "polarity": "costimulatory",
          "description": "与 TIGIT、CD96 竞争结合 CD155 的激活共受体，依赖胞内 ITT-like 模体促进颗粒极化与杀伤。",
          "x": 763,
          "y": 80,
          "pmids": [
            "26552706",
            "25743219",
            "32117298"
          ]
        },
        {
          "id": "n_cd244",
          "label": "CD244 (2B4) / NTB-A",
          "sublabel": "CD48 / 同源结合",
          "layer": "receptor",
          "polarity": "switch",
          "description": "SLAM 家族双向开关受体，正常表达 SAP 时与其他激活受体协同，缺乏功能性 SAP 时转为抑制。",
          "x": 978,
          "y": 80,
          "pmids": [
            "15713798",
            "17215871",
            "32117298"
          ]
        },
        {
          "id": "n_itim_rec",
          "label": "KIR-L / NKG2A / LILRB1",
          "sublabel": "Siglec-7,9 · TIGIT · PD-1*",
          "layer": "receptor",
          "polarity": "inhibitory",
          "description": "人源 NK 抑制性受体与检查点：HLA-I 特异性 KIR-L/NKG2A/LILRB1 及非 HLA-I 受体 TIGIT/CD96/Siglec-7,9/LAIR-1 与肿瘤诱导型 PD-1。",
          "x": 1193,
          "y": 80,
          "pmids": [
            "33013909",
            "32117298",
            "30778167",
            "31143186"
          ]
        },
        {
          "id": "n_itam_syk",
          "label": "ITAM → Syk / ZAP-70",
          "sublabel": "CD3ζ/FcRγ/DAP12 · SFKs",
          "layer": "motif",
          "polarity": "activating",
          "description": "Src 家族激酶磷酸化接头蛋白 YxxL/Ix(6-8)YxxL/I 双酪氨酸后，招募并激活串联 SH2 激酶 Syk 与 ZAP-70。",
          "x": 118,
          "y": 220,
          "pmids": [
            "35757695",
            "38411263"
          ]
        },
        {
          "id": "n_hemitam_syk",
          "label": "hemITAM → Syk",
          "sublabel": "单拷贝酪氨酸 · 无接头",
          "layer": "motif",
          "polarity": "costimulatory",
          "description": "NKp80/NKp65 胞内单拷贝 hemITAM 直接磷酸化并招募 Syk 激酶（不依赖 CD3ζ/FcRγ/DAP12）；NKp80 第 6 位 Arg6 主动调低 Syk 招募强度。",
          "x": 333,
          "y": 220,
          "pmids": [
            "29208681",
            "23609447",
            "20194751"
          ]
        },
        {
          "id": "n_dap10_yinm",
          "label": "DAP10 YxxM 模体",
          "sublabel": "p85-PI3K + Grb2-Vav1",
          "layer": "motif",
          "polarity": "activating",
          "description": "DAP10 胞内 YxxM 磷酸化后必须同时结合 p85-PI3K 与 Grb2–Vav1 中间体，才能触发完整钙内流与细胞毒杀伤。",
          "x": 548,
          "y": 220,
          "pmids": [
            "16582911",
            "32075046",
            "31235500"
          ]
        },
        {
          "id": "n_itt_grb2",
          "label": "ITT-like → Grb2",
          "sublabel": "Src 激酶磷酸化",
          "layer": "motif",
          "polarity": "costimulatory",
          "description": "CD226 的保守酪氨酸-天冬酰胺 ITT-like 模体磷酸化后结合 Grb2，向下游激活 Vav1、PI3K 与 PLC-γ1。",
          "x": 763,
          "y": 220,
          "pmids": [
            "26552706",
            "21324660"
          ]
        },
        {
          "id": "n_itsm_sap",
          "label": "ITSM → SAP + Fyn",
          "sublabel": "TxYxx(V/I) 正向开关",
          "layer": "motif",
          "polarity": "switch",
          "description": "SAP 结合磷酸化 ITSM 并招募 Fyn 激酶，同时阻断 SHP-1/SHP-2/SHIP/Csk 结合（无 SAP 时切向抑制）。",
          "x": 978,
          "y": 220,
          "pmids": [
            "15713798",
            "35408889"
          ]
        },
        {
          "id": "n_itim_shp",
          "label": "ITIM → SHP-1 / SHP-2",
          "sublabel": "S/I/V/LxYxxI/V/L",
          "layer": "motif",
          "polarity": "inhibitory",
          "description": "KIR-L、CD94/NKG2A 等 ITIM 磷酸化后招募 SHP-1/SHP-2，快速阻断激活突触。",
          "x": 1193,
          "y": 220,
          "pmids": [
            "32117298",
            "35408889",
            "23516982"
          ]
        },
        {
          "id": "n_lat_slp",
          "label": "LAT / SLP-76 / PLCγ",
          "sublabel": "Ca²⁺ 内流 · MAPK / ERK",
          "layer": "hub",
          "polarity": "hub",
          "description": "Syk/ZAP-70 与共刺激通路共同汇聚至 LAT/SLP-76 支架与 PLCγ，驱动钙离子内流与 ERK/MAPK 活化。",
          "x": 220,
          "y": 385,
          "pmids": [
            "35757695",
            "26552706",
            "11069065"
          ]
        },
        {
          "id": "n_vav_pi3k",
          "label": "Vav1 / PI3K / EVL 枢纽",
          "sublabel": "F-actin 聚合 · Akt / JNK",
          "layer": "hub",
          "polarity": "hub",
          "description": "人源 NK 激活协同的核心整合点：ITAM、hemITAM、DAP10、CD226、2B4 共同驱动 Vav1、PI3K 及 EVL-WASP-VASP 介导的细胞骨架重排。",
          "x": 585,
          "y": 385,
          "pmids": [
            "35757695",
            "16582911",
            "31235500",
            "26552706"
          ]
        },
        {
          "id": "n_crk_inh",
          "label": "c-Abl → Crk 磷酸化失活",
          "sublabel": "KIR / NKG2A 拆解突触",
          "layer": "hub",
          "polarity": "inhibitory",
          "description": "KIR-L 与 CD94/NKG2A 抑制信号除借 SHP-1 去磷酸化 Vav1 外，还诱导 c-Abl 磷酸化并失活小接头 Crk 以拆解杀伤突触。",
          "x": 935,
          "y": 385,
          "pmids": [
            "32117298",
            "23516982",
            "23278746"
          ]
        },
        {
          "id": "n_tigit_ship",
          "label": "TIGIT ITT-like → SHIP-1",
          "sublabel": "Grb2 / β-arrestin 2 双支路",
          "layer": "hub",
          "polarity": "inhibitory",
          "description": "TIGIT 磷酸化 Tyr225 后分别借 Grb2→SHIP-1 终止 PI3K/MAPK 抑杀伤，并借 β-arrestin 2→SHIP-1 抑制 TRAF6/NF-κB 阻断 IFN-γ。",
          "x": 1193,
          "y": 385,
          "pmids": [
            "23154388",
            "24817116",
            "32117298"
          ]
        },
        {
          "id": "n_cytotox",
          "label": "颗粒极化与细胞毒杀伤",
          "sublabel": "穿孔素 / 颗粒酶 · ADCC",
          "layer": "effector",
          "polarity": "effector",
          "description": "当净信号超过激活阈值，F-actin 形成成熟杀伤突触并极化释放细胞毒颗粒，裂解病毒感染细胞或肿瘤靶细胞。",
          "x": 380,
          "y": 545,
          "pmids": [
            "35757695",
            "23516982",
            "32075046",
            "26552706"
          ]
        },
        {
          "id": "n_cytokine",
          "label": "细胞因子分泌 (IFN-γ)",
          "sublabel": "IFN-γ / TNF-α 免疫放大",
          "layer": "effector",
          "polarity": "effector",
          "description": "协同激活 MAPK/NF-κB 等下游通路，诱导 NK 细胞大量分泌 IFN-γ 与 TNF-α 塑造后续适应性免疫。",
          "x": 860,
          "y": 545,
          "pmids": [
            "35757695",
            "32075046",
            "24817116"
          ]
        }
      ],
      "edges": [
        {
          "id": "e1",
          "from": "n_itam_rec",
          "to": "n_itam_syk",
          "relation": "recruits",
          "label": "偶联接头 ITAM",
          "pmids": [
            "35757695",
            "9655483"
          ]
        },
        {
          "id": "e2",
          "from": "n_hemitam_rec",
          "to": "n_hemitam_syk",
          "relation": "activates",
          "label": "单拷贝 hemITAM",
          "pmids": [
            "29208681",
            "23609447",
            "20194751"
          ]
        },
        {
          "id": "e3",
          "from": "n_nkg2d",
          "to": "n_dap10_yinm",
          "relation": "recruits",
          "label": "人源专一偶联 DAP10",
          "pmids": [
            "35757695",
            "16582911"
          ]
        },
        {
          "id": "e4",
          "from": "n_cd226",
          "to": "n_itt_grb2",
          "relation": "activates",
          "label": "ITT-like 磷酸化",
          "pmids": [
            "26552706"
          ]
        },
        {
          "id": "e5",
          "from": "n_cd244",
          "to": "n_itsm_sap",
          "relation": "modulates",
          "label": "ITSM 结合 SAP",
          "pmids": [
            "15713798",
            "17215871"
          ]
        },
        {
          "id": "e6",
          "from": "n_itim_rec",
          "to": "n_itim_shp",
          "relation": "recruits",
          "label": "ITIM 招募 SHP-1/2",
          "pmids": [
            "32117298",
            "35408889"
          ]
        },
        {
          "id": "e7",
          "from": "n_itim_rec",
          "to": "n_tigit_ship",
          "relation": "recruits",
          "label": "TIGIT Tyr225 磷酸化",
          "pmids": [
            "23154388",
            "24817116"
          ]
        },
        {
          "id": "e8",
          "from": "n_itam_syk",
          "to": "n_lat_slp",
          "relation": "activates",
          "label": "磷酸化 LAT/SLP-76/PLCγ",
          "pmids": [
            "35757695"
          ]
        },
        {
          "id": "e9",
          "from": "n_itam_syk",
          "to": "n_vav_pi3k",
          "relation": "activates",
          "label": "激活 Vav / PI3K",
          "pmids": [
            "35757695"
          ]
        },
        {
          "id": "e22",
          "from": "n_hemitam_syk",
          "to": "n_lat_slp",
          "relation": "activates",
          "label": "Syk 触发杀伤/因子",
          "pmids": [
            "29208681",
            "20194751"
          ]
        },
        {
          "id": "e23",
          "from": "n_hemitam_syk",
          "to": "n_vav_pi3k",
          "relation": "activates",
          "label": "协同激活放大",
          "pmids": [
            "23609447",
            "32117298"
          ]
        },
        {
          "id": "e10",
          "from": "n_dap10_yinm",
          "to": "n_vav_pi3k",
          "relation": "activates",
          "label": "p85 + Grb2-Vav1 协同",
          "pmids": [
            "16582911",
            "31235500"
          ]
        },
        {
          "id": "e11",
          "from": "n_dap10_yinm",
          "to": "n_lat_slp",
          "relation": "activates",
          "label": "激活 PLCγ2 / 钙流",
          "pmids": [
            "32075046",
            "16582911"
          ]
        },
        {
          "id": "e12",
          "from": "n_itt_grb2",
          "to": "n_vav_pi3k",
          "relation": "activates",
          "label": "激活 Vav1 / PI3K / Akt",
          "pmids": [
            "26552706"
          ]
        },
        {
          "id": "e13",
          "from": "n_itsm_sap",
          "to": "n_vav_pi3k",
          "relation": "activates",
          "label": "Fyn 协同放大激活",
          "pmids": [
            "15713798",
            "32117298"
          ]
        },
        {
          "id": "e14",
          "from": "n_itim_shp",
          "to": "n_vav_pi3k",
          "relation": "inhibits",
          "label": "SHP-1 去磷酸化 Vav1",
          "pmids": [
            "32117298",
            "23516982"
          ]
        },
        {
          "id": "e15",
          "from": "n_itim_shp",
          "to": "n_crk_inh",
          "relation": "modulates",
          "label": "诱导 c-Abl 失活 Crk",
          "pmids": [
            "32117298",
            "23516982"
          ]
        },
        {
          "id": "e24",
          "from": "n_crk_inh",
          "to": "n_cytotox",
          "relation": "inhibits",
          "label": "阻断突触极化杀伤",
          "pmids": [
            "23516982",
            "23278746"
          ]
        },
        {
          "id": "e16",
          "from": "n_tigit_ship",
          "to": "n_vav_pi3k",
          "relation": "inhibits",
          "label": "SHIP-1 截断 PI3K/MAPK",
          "pmids": [
            "23154388"
          ]
        },
        {
          "id": "e17",
          "from": "n_tigit_ship",
          "to": "n_cytokine",
          "relation": "inhibits",
          "label": "阻断 TRAF6/NF-κB 抑 IFN-γ",
          "pmids": [
            "24817116"
          ]
        },
        {
          "id": "e18",
          "from": "n_lat_slp",
          "to": "n_cytotox",
          "relation": "activates",
          "label": "Ca²⁺ 触发脱颗粒",
          "pmids": [
            "35757695",
            "26552706"
          ]
        },
        {
          "id": "e19",
          "from": "n_vav_pi3k",
          "to": "n_cytotox",
          "relation": "activates",
          "label": "F-actin 与颗粒极化",
          "pmids": [
            "31235500",
            "26552706"
          ]
        },
        {
          "id": "e20",
          "from": "n_vav_pi3k",
          "to": "n_cytokine",
          "relation": "activates",
          "label": "JNK / ERK 促因子分泌",
          "pmids": [
            "32075046",
            "26552706"
          ]
        },
        {
          "id": "e21",
          "from": "n_lat_slp",
          "to": "n_cytokine",
          "relation": "activates",
          "label": "MAPK 促进 IFN-γ/TNF-α",
          "pmids": [
            "11069065",
            "35757695"
          ]
        }
      ]
    },
    "non_tyrosine_branches": {
      "id": "non_tyrosine_branches",
      "title": "人源 NK 细胞非酪氨酸类胞内模体信号分支图",
      "subtitle": "独立于 Src/Syk 酪氨酸磷酸化体系的两大经典通路：TNFRSF 多酸性 TRAF 信号体（泛素化驱动）与 TLR 胞内 TIR 结构域（MyD88 vs TRIF 双分支）",
      "nodes": [
        {
          "id": "nt_41bb",
          "label": "4-1BB (CD137) / CD27",
          "sublabel": "TNFRSF 共刺激（CD137L）",
          "layer": "receptor",
          "polarity": "costimulatory",
          "description": "人源活化 NK 细胞诱导表达的 TNFR 超家族受体，三聚体配体结合后不依赖酪氨酸磷酸化而借胞内模体招募 TRAF。",
          "x": 280,
          "y": 80,
          "pmids": [
            "30524423",
            "26773716",
            "30405612"
          ]
        },
        {
          "id": "nt_tlr_myd",
          "label": "TLR2 · TLR7 / TLR8",
          "sublabel": "脂肽 / OmpA · 病毒 ssRNA",
          "layer": "receptor",
          "polarity": "activating",
          "description": "人源 NK 细胞表达的表面（TLR2）与内体（TLR7/TLR8，尤其在 CD56bright NK）模式识别受体，走 MyD88 依赖分支。",
          "x": 700,
          "y": 80,
          "pmids": [
            "32377528",
            "37451320"
          ]
        },
        {
          "id": "nt_tlr3",
          "label": "TLR3",
          "sublabel": "内体病毒 dsRNA",
          "layer": "receptor",
          "polarity": "activating",
          "description": "唯一不依赖 MyD88、专一通过 TIR 结构域招募 TRIF (TICAM-1) 的人源 TLR。",
          "x": 1080,
          "y": 80,
          "pmids": [
            "32377528",
            "14751757"
          ]
        },
        {
          "id": "nt_traf_comp",
          "label": "TRAF 结合模体信号体",
          "sublabel": "4-1BB(TTQEE/PEEEE) · CD27",
          "layer": "motif",
          "polarity": "costimulatory",
          "description": "4-1BB 胞内尾 234TTQEE238 与 246PEEEE250 招募 TRAF1/2/3 与 cIAP1/2 组装泛素化信号体；CD27 经 TRAF（含 TRAF5）传导共刺激。",
          "x": 280,
          "y": 220,
          "pmids": [
            "30524423",
            "30405612"
          ]
        },
        {
          "id": "nt_myd88",
          "label": "TIR → MyD88 / IRAK",
          "sublabel": "TRAF6 + TAB2 复合物",
          "layer": "motif",
          "polarity": "activating",
          "description": "约 200 aa 胞内 TIR 结构域同源招募 MyD88，进而活化 IRAKs 并组装 TRAF6/TAB2 泛素信号复合物。",
          "x": 700,
          "y": 220,
          "pmids": [
            "32377528",
            "15642149",
            "17633022"
          ]
        },
        {
          "id": "nt_trif",
          "label": "TIR → TRIF (TICAM-1)",
          "sublabel": "非 MyD88 专属接头",
          "layer": "motif",
          "polarity": "activating",
          "description": "TLR3 经胞内 TIR 结构域直接结合 TRIF（TICAM-1），启动非 MyD88 抗病毒信号分支。",
          "x": 1080,
          "y": 220,
          "pmids": [
            "32377528",
            "14751757"
          ]
        },
        {
          "id": "nt_nik",
          "label": "TRAF3 降解 → NIK",
          "sublabel": "非经典 NF-κB2 分支",
          "layer": "hub",
          "polarity": "hub",
          "description": "cIAP1/2 对 TRAF3 进行 K48-泛素化降解，释放 NIK 激活非经典 NF-κB2 通路。",
          "x": 170,
          "y": 385,
          "pmids": [
            "30524423"
          ]
        },
        {
          "id": "nt_tak1",
          "label": "K63-泛素化 → TAK1",
          "sublabel": "IKKβ/NF-κB1 · ERK / p38",
          "layer": "hub",
          "polarity": "hub",
          "description": "TRAF2（TNFRSF）与 TRAF6（TLR–MyD88）均以 K63-泛素化汇聚激活 TAK1，进而启动经典 NF-κB 与 MAPK（ERK/p38）级联。",
          "x": 540,
          "y": 385,
          "pmids": [
            "30524423",
            "32377528",
            "17633022"
          ]
        },
        {
          "id": "nt_trif_hub",
          "label": "TRIF 抗病毒信号轴",
          "sublabel": "非 MyD88 干扰素与 NF-κB",
          "layer": "hub",
          "polarity": "hub",
          "description": "TRIF 下游独立驱动抗病毒干扰素应答与炎症因子产生，增强 NK 抗病毒活化。",
          "x": 1080,
          "y": 385,
          "pmids": [
            "32377528",
            "14751757"
          ]
        },
        {
          "id": "nt_survival",
          "label": "抗凋亡与增殖共刺激",
          "sublabel": "NF-κB1/2 维持 NK 存活",
          "layer": "effector",
          "polarity": "effector",
          "description": "4-1BB 等 TNFRSF 信号抑制活化免疫细胞凋亡，显著提升 NK 与 CTL 增殖及持久抗肿瘤效应。",
          "x": 310,
          "y": 545,
          "pmids": [
            "30524423",
            "26773716"
          ]
        },
        {
          "id": "nt_innate_out",
          "label": "IFN-γ 与 α-防御素释放",
          "sublabel": "病原感知与抗肿瘤增敏",
          "layer": "effector",
          "polarity": "effector",
          "description": "TLR 信号在人源 NK 细胞（尤其 CD56bright 亚群）中诱导 IFN-γ、α-防御素与促炎因子分泌并提升杀伤活性。",
          "x": 860,
          "y": 545,
          "pmids": [
            "32377528",
            "37451320",
            "15642149"
          ]
        }
      ],
      "edges": [
        {
          "id": "ne1",
          "from": "nt_41bb",
          "to": "nt_traf_comp",
          "relation": "recruits",
          "label": "三聚化招募 TRAF",
          "pmids": [
            "30524423",
            "30405612"
          ]
        },
        {
          "id": "ne2",
          "from": "nt_tlr_myd",
          "to": "nt_myd88",
          "relation": "recruits",
          "label": "TIR–TIR 招募 MyD88",
          "pmids": [
            "32377528",
            "14751757"
          ]
        },
        {
          "id": "ne3",
          "from": "nt_tlr3",
          "to": "nt_trif",
          "relation": "recruits",
          "label": "TIR–TIR 专一招募 TRIF",
          "pmids": [
            "32377528",
            "14751757"
          ]
        },
        {
          "id": "ne4",
          "from": "nt_traf_comp",
          "to": "nt_nik",
          "relation": "activates",
          "label": "K48 降解 TRAF3 释放 NIK",
          "pmids": [
            "30524423"
          ]
        },
        {
          "id": "ne5",
          "from": "nt_traf_comp",
          "to": "nt_tak1",
          "relation": "activates",
          "label": "K63-泛素化激活 TAK1",
          "pmids": [
            "30524423",
            "26773716"
          ]
        },
        {
          "id": "ne6",
          "from": "nt_myd88",
          "to": "nt_tak1",
          "relation": "activates",
          "label": "IRAK→TRAF6/TAB2→TAK1",
          "pmids": [
            "32377528",
            "17633022"
          ]
        },
        {
          "id": "ne7",
          "from": "nt_trif",
          "to": "nt_trif_hub",
          "relation": "activates",
          "label": "启动非 MyD88 分支",
          "pmids": [
            "32377528",
            "14751757"
          ]
        },
        {
          "id": "ne8",
          "from": "nt_nik",
          "to": "nt_survival",
          "relation": "activates",
          "label": "激活 NF-κB2",
          "pmids": [
            "30524423"
          ]
        },
        {
          "id": "ne9",
          "from": "nt_tak1",
          "to": "nt_survival",
          "relation": "activates",
          "label": "IKKβ/NF-κB1 + ERK/p38",
          "pmids": [
            "30524423",
            "26773716"
          ]
        },
        {
          "id": "ne10",
          "from": "nt_tak1",
          "to": "nt_innate_out",
          "relation": "activates",
          "label": "NF-κB 驱动 IFN-γ/防御素",
          "pmids": [
            "32377528"
          ]
        },
        {
          "id": "ne11",
          "from": "nt_trif_hub",
          "to": "nt_innate_out",
          "relation": "activates",
          "label": "增强抗病毒 IFN 与活化",
          "pmids": [
            "32377528",
            "14751757"
          ]
        }
      ]
    }
  },
  "integration_modules": [
    {
      "id": "mod_acute_synapse",
      "title": "急性免疫突触整合：多受体协同激活 vs. 抑制受体精准截断",
      "category": "acute_integration",
      "summary": "在缺乏单一抗原特异性受体的前提下，人源 NK 细胞通过动态加和与门控整合多组激活受体与抑制受体的瞬时信号，决定是否启动杀伤与细胞因子分泌。",
      "key_points": [
        "协同激活阈值：除 CD16 等强效 ITAM 受体外，静息 NK 细胞中往往没有单一激活受体占绝对主导，而是由 NKG2D、CD226、CD244 (2B4)、NKp80、NCRs 等组合发出协同信号突破阈值（PMID: 23516982, 32117298）。",
        "ITIM 急性截断双节点：KIR-L 与 CD94/NKG2A 识别自身 HLA-I 后借 ITIM 招募 SHP-1 去磷酸化激活核心枢纽 Vav1，并经 c-Abl 磷酸化失活小接头 Crk，在早期直接拆解免疫突触（PMID: 23516982, 32117298, 23278746）。",
        "非 HLA-I 抑制双分支：TIGIT 借 ITT-like (Tyr225) 同时偶联 Grb2–SHIP-1（终止 PI3K/MAPK 阻断颗粒极化）与 β-arrestin 2–SHIP-1（抑制 TRAF6 自身泛素化阻断 NF-κB 与 IFN-γ）（PMID: 23154388, 24817116）。",
        "非酪氨酸增益通路：活化诱导的 4-1BB (TRAF→TAK1/NF-κB1/2) 与 TLR2/3/7/8 (TIR→MyD88/TRIF) 提供独立于 Src/Syk 的存活与 IFN-γ 放大维度（PMID: 30524423, 32377528）。"
      ],
      "pmids": [
        "23516982",
        "32117298",
        "23278746",
        "23154388",
        "24817116",
        "30524423",
        "32377528"
      ]
    },
    {
      "id": "mod_education_licensing",
      "title": "稳态教育/授权（Education / Licensing）与可逆阈值校准",
      "category": "education_licensing",
      "summary": "表面看似矛盾：识别自身 HLA-I 的抑制性受体（KIR-L、CD94/NKG2A）在急性突触中阻断杀伤，却在稳态发育期赋予并维持 NK 细胞对“自我缺失（missing-self）”靶细胞的高功能应答胜任力。",
      "key_points": [
        "授权/武装模型（Licensing / Arming）：表达与自身 HLA-I 匹配的抑制性 KIR 或 CD94/NKG2A 的人源 NK 细胞，经持续自身抑制交互获得高效应功能；缺乏自源抑制受体的 NK 则保持低应答耐受态以防自身免疫（PMID: 23516982, 36742337, 29413815）。",
        "可逆校准（Revocable License / Tuning）：NK 细胞的功能胜任力并非一次性定型，而是随微环境中自身 HLA-I 表达水平、HLA 呈递肽段变化与细胞因子环境（如 IL-15、IL-12、IL-18 等预激）动态重塑活化阈值（PMID: 23516982, 36742337, 29512837）。",
        "与肿瘤免疫检查点的关联：肿瘤微环境中特定细胞因子（IL-15/IL-12/IL-18）联合皮质醇可诱导 NK 表达 PD-1，而肿瘤高表达 HLA-E、CD155 或唾液酸聚糖则劫持 NKG2A、TIGIT、Siglec-7/9 抑制轴实现逃逸（PMID: 33013909, 30778167, 31143186）。"
      ],
      "pmids": [
        "23516982",
        "29512837",
        "36742337",
        "29413815",
        "33013909",
        "30778167",
        "31143186"
      ]
    }
  ],
  "references": {
    "10404635": {
      "pmid": "10404635",
      "title": "DAP12: a key accessory protein for relaying signals by natural killer cell receptors.",
      "authors": "Campbell KS, Colonna M",
      "journal": "The international journal of biochemistry & cell biology",
      "pubdate": "1999 Jun",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10404635/",
      "source_type": "abstract",
      "supported_topics": [
        "KIR-S (激活性 KIR：KIR2DS/3DS)",
        "NKp44 (NCR2)"
      ]
    },
    "11043768": {
      "pmid": "11043768",
      "title": "Bilevel control of B-cell activation by the inositol 5-phosphatase SHIP.",
      "authors": "Brauweiler AM, Tamir I, Cambier JC",
      "journal": "Immunological reviews",
      "pubdate": "2000 Aug",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11043768/",
      "source_type": "abstract",
      "supported_topics": [
        "FcγRIIB (CD32B)"
      ]
    },
    "11069065": {
      "pmid": "11069065",
      "title": "Mitogen-activated protein kinase activity is involved in effector functions triggered by the CD94/NKG2-C NK receptor specific for HLA-E.",
      "authors": "Carretero M, Llano M, Navarro F et al.",
      "journal": "European journal of immunology",
      "pubdate": "2000 Oct",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/11069065/",
      "source_type": "abstract",
      "supported_topics": [
        "CD94/NKG2C",
        "通路:tyrosine_integration"
      ]
    },
    "14751757": {
      "pmid": "14751757",
      "title": "TLR signaling pathways.",
      "authors": "Takeda K, Akira S",
      "journal": "Seminars in immunology",
      "pubdate": "2004 Feb",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14751757/",
      "source_type": "abstract",
      "supported_topics": [
        "TLR2 (TLR2/1 或 TLR2/6)",
        "TLR3",
        "TLR4",
        "模体:TIR domain",
        "通路:non_tyrosine_branches"
      ]
    },
    "15140575": {
      "pmid": "15140575",
      "title": "Human NKG2F is expressed and can associate with DAP12.",
      "authors": "Kim DK, Kabat J, Borrego F et al.",
      "journal": "Molecular immunology",
      "pubdate": "2004 May",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15140575/",
      "source_type": "abstract",
      "supported_topics": [
        "CD94/NKG2A",
        "CD94/NKG2C",
        "通路:tyrosine_integration"
      ]
    },
    "15642149": {
      "pmid": "15642149",
      "title": "Toll-like receptor downstream signaling.",
      "authors": "Kawai T, Akira S",
      "journal": "Arthritis research & therapy",
      "pubdate": "2005",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15642149/",
      "source_type": "abstract",
      "supported_topics": [
        "TLR2 (TLR2/1 或 TLR2/6)",
        "TLR4",
        "模体:TIR domain",
        "通路:non_tyrosine_branches"
      ]
    },
    "15713798": {
      "pmid": "15713798",
      "title": "Molecular basis for positive and negative signaling by the natural killer cell receptor 2B4 (CD244).",
      "authors": "Eissmann P, Beauchamp L, Wooters J et al.",
      "journal": "Blood",
      "pubdate": "2005 Jun 15",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15713798/",
      "source_type": "abstract",
      "supported_topics": [
        "CD244 (2B4, SLAMF4)",
        "SLAM (CD150)",
        "模体:ITSM",
        "通路:tyrosine_integration"
      ]
    },
    "16582911": {
      "pmid": "16582911",
      "title": "NKG2D-mediated signaling requires a DAP10-bound Grb2-Vav1 intermediate and phosphatidylinositol-3-kinase in human natural killer cells.",
      "authors": "Upshaw JL, Arneson LN, Schoon RA et al.",
      "journal": "Nature immunology",
      "pubdate": "2006 May",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/16582911/",
      "source_type": "abstract",
      "supported_topics": [
        "NKG2D (KLRK1)",
        "模体:YxxM / YMNM",
        "通路:tyrosine_integration"
      ]
    },
    "17215871": {
      "pmid": "17215871",
      "title": "The role of SLAM family receptors in immune cell signaling.",
      "authors": "Ostrakhovitch EA, Li SS",
      "journal": "Biochemistry and cell biology = Biochimie et biologie cellulaire",
      "pubdate": "2006 Dec",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17215871/",
      "source_type": "abstract",
      "supported_topics": [
        "CD244 (2B4, SLAMF4)",
        "NTB-A (SLAMF6)",
        "SLAM (CD150)",
        "模体:ITSM",
        "通路:tyrosine_integration"
      ]
    },
    "17633022": {
      "pmid": "17633022",
      "title": "Molecular basis for the unique specificity of TRAF6.",
      "authors": "Chung JY, Lu M, Yin Q et al.",
      "journal": "Advances in experimental medicine and biology",
      "pubdate": "2007",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17633022/",
      "source_type": "abstract",
      "supported_topics": [
        "CD40 (TNFRSF5)",
        "模体:TIR domain",
        "模体:TRAF-binding motif",
        "通路:non_tyrosine_branches"
      ]
    },
    "18425106": {
      "pmid": "18425106",
      "title": "Up on the tightrope: natural killer cell activation and inhibition.",
      "authors": "Lanier LL",
      "journal": "Nature immunology",
      "pubdate": "2008 May",
      "doi": "10.1038/ni1581",
      "url": "https://pubmed.ncbi.nlm.nih.gov/18425106/",
      "source_type": "abstract",
      "supported_topics": [
        "CD244 (2B4, SLAMF4)",
        "NKG2D (KLRK1)"
      ]
    },
    "19144521": {
      "pmid": "19144521",
      "title": "Functions and molecular mechanisms of the CD47-SIRPalpha signalling pathway.",
      "authors": "Matozaki T, Murata Y, Okazawa H et al.",
      "journal": "Trends in cell biology",
      "pubdate": "2009 Feb",
      "doi": "10.1016/j.tcb.2008.12.001",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19144521/",
      "source_type": "abstract",
      "supported_topics": [
        "SIRPα (CD172a)"
      ]
    },
    "19295630": {
      "pmid": "19295630",
      "title": "Cross-regulation of signaling by ITAM-associated receptors.",
      "authors": "Ivashkiv LB",
      "journal": "Nature immunology",
      "pubdate": "2009 Apr",
      "doi": "10.1038/ni.1706",
      "url": "https://pubmed.ncbi.nlm.nih.gov/19295630/",
      "source_type": "abstract",
      "supported_topics": [
        "BCR (CD79a/CD79b)",
        "TCR/CD3 复合体",
        "模体:ITAM"
      ]
    },
    "20194751": {
      "pmid": "20194751",
      "title": "Interaction of C-type lectin-like receptors NKp65 and KACL facilitates dedicated immune recognition of human keratinocytes.",
      "authors": "Spreu J, Kuttruff S, Stejfova V et al.",
      "journal": "Proceedings of the National Academy of Sciences of the United States of America",
      "pubdate": "2010 Mar 16",
      "doi": "10.1073/pnas.0913108107",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20194751/",
      "source_type": "abstract",
      "supported_topics": [
        "NKp65",
        "模体:hemITAM",
        "通路:tyrosine_integration"
      ]
    },
    "20484116": {
      "pmid": "20484116",
      "title": "TREM2- and DAP12-dependent activation of PI3K requires DAP10 and is inhibited by SHIP1.",
      "authors": "Peng Q, Malhotra S, Torchia JA et al.",
      "journal": "Science signaling",
      "pubdate": "2010 May 18",
      "doi": "10.1126/scisignal.2000500",
      "url": "https://pubmed.ncbi.nlm.nih.gov/20484116/",
      "source_type": "abstract",
      "supported_topics": [
        "TREM2 / DAP12 (+ DAP10)",
        "模体:YxxM / YMNM"
      ]
    },
    "21324660": {
      "pmid": "21324660",
      "title": "The signaling tool box for tyrosine-based costimulation of lymphocytes.",
      "authors": "Engels N, Wienands J",
      "journal": "Current opinion in immunology",
      "pubdate": "2011 Jun",
      "doi": "10.1016/j.coi.2011.01.005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/21324660/",
      "source_type": "abstract",
      "supported_topics": [
        "模体:ITT / ITT-like",
        "记忆 B 细胞膜 Ig (mIgG / mIgE)",
        "通路:tyrosine_integration"
      ]
    },
    "22469950": {
      "pmid": "22469950",
      "title": "HemITAM signaling by CEACAM3, a human granulocyte receptor recognizing bacterial pathogens.",
      "authors": "Buntru A, Roth A, Nyffenegger-Jann NJ et al.",
      "journal": "Archives of biochemistry and biophysics",
      "pubdate": "2012 Aug 01",
      "doi": "10.1016/j.abb.2012.03.020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22469950/",
      "source_type": "abstract",
      "supported_topics": [
        "CEACAM3",
        "Dectin-1 (CLEC7A)",
        "模体:hemITAM"
      ]
    },
    "23154388": {
      "pmid": "23154388",
      "title": "Recruitment of Grb2 and SHIP1 by the ITT-like motif of TIGIT suppresses granule polarization and cytotoxicity of NK cells.",
      "authors": "Liu S, Zhang H, Li M et al.",
      "journal": "Cell death and differentiation",
      "pubdate": "2013 Mar",
      "doi": "10.1038/cdd.2012.141",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23154388/",
      "source_type": "abstract",
      "supported_topics": [
        "TIGIT",
        "急性免疫突触整合：多受体协同激活 vs. 抑制受体精准截断",
        "模体:ITT / ITT-like",
        "通路:tyrosine_integration"
      ]
    },
    "23278746": {
      "pmid": "23278746",
      "title": "Building tolerance by dismantling synapses: inhibitory receptor signaling in natural killer cells.",
      "authors": "Huse M, Catherine Milanoski S, Abeyweera TP",
      "journal": "Immunological reviews",
      "pubdate": "2013 Jan",
      "doi": "10.1111/imr.12014",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23278746/",
      "source_type": "abstract",
      "supported_topics": [
        "急性免疫突触整合：多受体协同激活 vs. 抑制受体精准截断",
        "通路:tyrosine_integration"
      ]
    },
    "23516982": {
      "pmid": "23516982",
      "title": "Controlling natural killer cell responses: integration of signals for activation and inhibition.",
      "authors": "Long EO, Kim HS, Liu D et al.",
      "journal": "Annual review of immunology",
      "pubdate": "2013",
      "doi": "10.1146/annurev-immunol-020711-075005",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23516982/",
      "source_type": "abstract",
      "supported_topics": [
        "KIR-L (抑制性 KIR：KIR2DL/3DL)",
        "急性免疫突触整合：多受体协同激活 vs. 抑制受体精准截断",
        "模体:ITIM",
        "稳态教育/授权（Education / Licensing）与可逆阈值校准",
        "通路:tyrosine_integration"
      ]
    },
    "23609447": {
      "pmid": "23609447",
      "title": "Attenuated natural killer (NK) cell activation through C-type lectin-like receptor NKp80 is due to an anomalous hemi-immunoreceptor tyrosine-based activation motif (HemITAM) with impaired Syk kinase recruitment capacity.",
      "authors": "Rückrich T, Steinle A",
      "journal": "The Journal of biological chemistry",
      "pubdate": "2013 Jun 14",
      "doi": "10.1074/jbc.M113.453548",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23609447/",
      "source_type": "abstract",
      "supported_topics": [
        "NKp80",
        "模体:hemITAM",
        "通路:tyrosine_integration"
      ]
    },
    "24639677": {
      "pmid": "24639677",
      "title": "Human NK cells: from surface receptors to the therapy of leukemias and solid tumors.",
      "authors": "Moretta L, Pietra G, Montaldo E et al.",
      "journal": "Frontiers in immunology",
      "pubdate": "2014",
      "doi": "10.3389/fimmu.2014.00087",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24639677/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "NKp30 (NCR3)",
        "NKp46 (NCR1)"
      ]
    },
    "24817116": {
      "pmid": "24817116",
      "title": "T-cell immunoglobulin and ITIM domain (TIGIT) receptor/poliovirus receptor (PVR) ligand engagement suppresses interferon-γ production of natural killer cells via β-arrestin 2-mediated negative signaling.",
      "authors": "Li M, Xia P, Du Y et al.",
      "journal": "The Journal of biological chemistry",
      "pubdate": "2014 Jun 20",
      "doi": "10.1074/jbc.M114.572420",
      "url": "https://pubmed.ncbi.nlm.nih.gov/24817116/",
      "source_type": "abstract",
      "supported_topics": [
        "TIGIT",
        "急性免疫突触整合：多受体协同激活 vs. 抑制受体精准截断",
        "模体:ITT / ITT-like",
        "通路:tyrosine_integration"
      ]
    },
    "25743219": {
      "pmid": "25743219",
      "title": "Balancing natural killer cell activation through paired receptors.",
      "authors": "Martinet L, Smyth MJ",
      "journal": "Nature reviews. Immunology",
      "pubdate": "2015 Apr",
      "doi": "10.1038/nri3799",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25743219/",
      "source_type": "abstract",
      "supported_topics": [
        "CD226 (DNAM-1)",
        "CD226 (T 细胞共刺激)",
        "CD96 (TACTILE)",
        "TIGIT",
        "模体:ITT / ITT-like",
        "通路:tyrosine_integration"
      ]
    },
    "26552706": {
      "pmid": "26552706",
      "title": "DNAM-1 controls NK cell activation via an ITT-like motif.",
      "authors": "Zhang Z, Wu N, Lu Y et al.",
      "journal": "The Journal of experimental medicine",
      "pubdate": "2015 Nov 16",
      "doi": "10.1084/jem.20150792",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26552706/",
      "source_type": "abstract",
      "supported_topics": [
        "CD226 (DNAM-1)",
        "CD226 (T 细胞共刺激)",
        "模体:ITT / ITT-like",
        "通路:tyrosine_integration"
      ]
    },
    "26773716": {
      "pmid": "26773716",
      "title": "Deciphering CD137 (4-1BB) signaling in T-cell costimulation for translation into successful cancer immunotherapy.",
      "authors": "Sanchez-Paulete AR, Labiano S, Rodriguez-Ruiz ME et al.",
      "journal": "European journal of immunology",
      "pubdate": "2016 Mar",
      "doi": "10.1002/eji.201445388",
      "url": "https://pubmed.ncbi.nlm.nih.gov/26773716/",
      "source_type": "abstract",
      "supported_topics": [
        "4-1BB (CD137, TNFRSF9)",
        "OX40 (CD134) / 4-1BB (T 细胞)",
        "模体:TRAF-binding motif",
        "通路:non_tyrosine_branches"
      ]
    },
    "29208681": {
      "pmid": "29208681",
      "title": "HemITAM: A single tyrosine motif that packs a punch.",
      "authors": "Bauer B, Steinle A",
      "journal": "Science signaling",
      "pubdate": "2017 Dec 05",
      "doi": "10.1126/scisignal.aan3676",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29208681/",
      "source_type": "abstract",
      "supported_topics": [
        "Dectin-1 (CLEC7A)",
        "NKp65",
        "NKp80",
        "模体:hemITAM",
        "通路:tyrosine_integration"
      ]
    },
    "29413815": {
      "pmid": "29413815",
      "title": "Natural killer cell education in human health and disease.",
      "authors": "Boudreau JE, Hsu KC",
      "journal": "Current opinion in immunology",
      "pubdate": "2018 Feb",
      "doi": "10.1016/j.coi.2017.11.003",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29413815/",
      "source_type": "abstract",
      "supported_topics": [
        "稳态教育/授权（Education / Licensing）与可逆阈值校准"
      ]
    },
    "29512837": {
      "pmid": "29512837",
      "title": "Natural killer cell cytotoxicity and its regulation by inhibitory receptors.",
      "authors": "Kumar S",
      "journal": "Immunology",
      "pubdate": "2018 Jul",
      "doi": "10.1111/imm.12921",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29512837/",
      "source_type": "abstract",
      "supported_topics": [
        "稳态教育/授权（Education / Licensing）与可逆阈值校准"
      ]
    },
    "29681901": {
      "pmid": "29681901",
      "title": "Putting on the Brakes: Regulatory Kinases and Phosphatases Maintaining B Cell Anergy.",
      "authors": "Franks SE, Cambier JC",
      "journal": "Frontiers in immunology",
      "pubdate": "2018",
      "doi": "10.3389/fimmu.2018.00665",
      "url": "https://pubmed.ncbi.nlm.nih.gov/29681901/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "BCR (CD79a/CD79b)",
        "CD19",
        "CD22 (Siglec-2)",
        "CD40 (TNFRSF5)",
        "FcγRIIB (CD32B)",
        "模体:ITAM"
      ]
    },
    "30127720": {
      "pmid": "30127720",
      "title": "Microglial TREM2/DAP12 Signaling: A Double-Edged Sword in Neural Diseases.",
      "authors": "Konishi H, Kiyama H",
      "journal": "Frontiers in cellular neuroscience",
      "pubdate": "2018",
      "doi": "10.3389/fncel.2018.00206",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30127720/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "TREM2 / DAP12 (+ DAP10)",
        "模体:ITAM"
      ]
    },
    "30405612": {
      "pmid": "30405612",
      "title": "Role of TRAFs in Signaling Pathways Controlling T Follicular Helper Cell Differentiation and T Cell-Dependent Antibody Responses.",
      "authors": "Pedros C, Altman A, Kong KF",
      "journal": "Frontiers in immunology",
      "pubdate": "2018",
      "doi": "10.3389/fimmu.2018.02412",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30405612/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "4-1BB (CD137, TNFRSF9)",
        "CD27 (TNFRSF7)",
        "CD28",
        "CD40 (TNFRSF5)",
        "OX40 (CD134) / 4-1BB (T 细胞)",
        "模体:TRAF-binding motif"
      ]
    },
    "30524423": {
      "pmid": "30524423",
      "title": "CD137 (4-1BB) Signalosome: Complexity Is a Matter of TRAFs.",
      "authors": "Zapata JM, Perez-Chacon G, Carr-Baena P et al.",
      "journal": "Frontiers in immunology",
      "pubdate": "2018",
      "doi": "10.3389/fimmu.2018.02618",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30524423/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "4-1BB (CD137, TNFRSF9)",
        "OX40 (CD134) / 4-1BB (T 细胞)",
        "急性免疫突触整合：多受体协同激活 vs. 抑制受体精准截断",
        "模体:TRAF-binding motif",
        "通路:non_tyrosine_branches"
      ]
    },
    "30778167": {
      "pmid": "30778167",
      "title": "Human NK cells: surface receptors, inhibitory checkpoints, and translational applications.",
      "authors": "Sivori S, Vacca P, Del Zotto G et al.",
      "journal": "Cellular & molecular immunology",
      "pubdate": "2019 May",
      "doi": "10.1038/s41423-019-0206-4",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30778167/",
      "source_type": "abstract",
      "supported_topics": [
        "CD94/NKG2A",
        "KIR-L (抑制性 KIR：KIR2DL/3DL)",
        "NKG2D (KLRK1)",
        "NKp30 (NCR3)",
        "NKp44 (NCR2)",
        "NKp46 (NCR1)"
      ]
    },
    "31143186": {
      "pmid": "31143186",
      "title": "Sugar Free: Novel Immunotherapeutic Approaches Targeting Siglecs and Sialic Acids to Enhance Natural Killer Cell Cytotoxicity Against Cancer.",
      "authors": "Daly J, Carlsten M, O'Dwyer M",
      "journal": "Frontiers in immunology",
      "pubdate": "2019",
      "doi": "10.3389/fimmu.2019.01047",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31143186/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "CD22 (Siglec-2)",
        "CD226 (DNAM-1)",
        "Siglec-7 / Siglec-9",
        "稳态教育/授权（Education / Licensing）与可逆阈值校准",
        "通路:tyrosine_integration"
      ]
    },
    "31235500": {
      "pmid": "31235500",
      "title": "NKG2D-DAP10 signaling recruits EVL to the cytotoxic synapse to generate F-actin and promote NK cell cytotoxicity.",
      "authors": "Wilton KM, Overlee BL, Billadeau DD",
      "journal": "Journal of cell science",
      "pubdate": "2019 Jul 18",
      "doi": "10.1242/jcs.230508",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31235500/",
      "source_type": "abstract",
      "supported_topics": [
        "NKG2D (KLRK1)",
        "模体:YxxM / YMNM",
        "通路:tyrosine_integration"
      ]
    },
    "32075046": {
      "pmid": "32075046",
      "title": "Recent Advances in Molecular Mechanisms of the NKG2D Pathway in Hepatocellular Carcinoma.",
      "authors": "Wang J, Li CD, Sun L",
      "journal": "Biomolecules",
      "pubdate": "2020 Feb 14",
      "doi": "10.3390/biom10020301",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32075046/",
      "source_type": "abstract",
      "supported_topics": [
        "CD16 (FcγRIIIa)",
        "NKG2D (KLRK1)",
        "模体:YxxM / YMNM",
        "通路:tyrosine_integration"
      ]
    },
    "32117298": {
      "pmid": "32117298",
      "title": "NK Cell-Based Immune Checkpoint Inhibition.",
      "authors": "Khan M, Arooj S, Wang H",
      "journal": "Frontiers in immunology",
      "pubdate": "2020",
      "doi": "10.3389/fimmu.2020.00167",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32117298/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "4-1BB (CD137, TNFRSF9)",
        "CD226 (DNAM-1)",
        "CD226 (T 细胞共刺激)",
        "CD244 (2B4, SLAMF4)",
        "CD27 (TNFRSF7)",
        "CD94/NKG2A"
      ]
    },
    "32377528": {
      "pmid": "32377528",
      "title": "Toll-Like Receptors in Natural Killer Cells and Their Application for Immunotherapy.",
      "authors": "Noh JY, Yoon SR, Kim TD et al.",
      "journal": "Journal of immunology research",
      "pubdate": "2020",
      "doi": "10.1155/2020/2045860",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32377528/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "TLR2 (TLR2/1 或 TLR2/6)",
        "TLR3",
        "TLR4",
        "TLR7 / TLR8",
        "急性免疫突触整合：多受体协同激活 vs. 抑制受体精准截断",
        "模体:TIR domain"
      ]
    },
    "33013909": {
      "pmid": "33013909",
      "title": "Inhibitory Receptors and Checkpoints in Human NK Cells, Implications for the Immunotherapy of Cancer.",
      "authors": "Sivori S, Della Chiesa M, Carlomagno S et al.",
      "journal": "Frontiers in immunology",
      "pubdate": "2020",
      "doi": "10.3389/fimmu.2020.02156",
      "url": "https://pubmed.ncbi.nlm.nih.gov/33013909/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "CD94/NKG2A",
        "CD94/NKG2C",
        "CD96 (TACTILE)",
        "KIR-L (抑制性 KIR：KIR2DL/3DL)",
        "KIR-S (激活性 KIR：KIR2DS/3DS)",
        "LAIR-1 (CD305)"
      ]
    },
    "35408889": {
      "pmid": "35408889",
      "title": "Immune Checkpoint Receptors Signaling in T Cells.",
      "authors": "Baldanzi G",
      "journal": "International journal of molecular sciences",
      "pubdate": "2022 Mar 24",
      "doi": "10.3390/ijms23073529",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35408889/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "CD244 (2B4, SLAMF4)",
        "CD28",
        "LAIR-1 (CD305)",
        "NTB-A (SLAMF6)",
        "PD-1 (CD279, 肿瘤诱导型 NK)",
        "PD-1 (T 细胞核心检查点)"
      ]
    },
    "35757695": {
      "pmid": "35757695",
      "title": "Role of the ITAM-Bearing Receptors Expressed by Natural Killer Cells in Cancer.",
      "authors": "Medjouel Khlifi H, Guia S, Vivier E et al.",
      "journal": "Frontiers in immunology",
      "pubdate": "2022",
      "doi": "10.3389/fimmu.2022.898745",
      "url": "https://pubmed.ncbi.nlm.nih.gov/35757695/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "CD16 (FcγRIIIa)",
        "CD94/NKG2C",
        "KIR-S (激活性 KIR：KIR2DS/3DS)",
        "NKG2D (KLRK1)",
        "NKp30 (NCR3)",
        "NKp44 (NCR2)"
      ]
    },
    "36742337": {
      "pmid": "36742337",
      "title": "NK cell education: Physiological and pathological influences.",
      "authors": "Rascle P, Woolley G, Jost S et al.",
      "journal": "Frontiers in immunology",
      "pubdate": "2023",
      "doi": "10.3389/fimmu.2023.1087155",
      "url": "https://pubmed.ncbi.nlm.nih.gov/36742337/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "CD94/NKG2A",
        "KIR-L (抑制性 KIR：KIR2DL/3DL)",
        "LILRB1 (ILT2 / CD85j)",
        "NKp44 (NCR2)",
        "NKp46 (NCR1)",
        "稳态教育/授权（Education / Licensing）与可逆阈值校准"
      ]
    },
    "37451320": {
      "pmid": "37451320",
      "title": "Human toll-like receptor 8 (TLR8) in NK cells: Implication for cancer immunotherapy.",
      "authors": "Veneziani I, Alicata C, Moretta L et al.",
      "journal": "Immunology letters",
      "pubdate": "2023 Sep",
      "doi": "10.1016/j.imlet.2023.07.003",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37451320/",
      "source_type": "abstract",
      "supported_topics": [
        "TLR4",
        "TLR7 / TLR8",
        "模体:TIR domain",
        "通路:non_tyrosine_branches"
      ]
    },
    "37484024": {
      "pmid": "37484024",
      "title": "New hope for tumor immunotherapy: the macrophage-related \"do not eat me\" signaling pathway.",
      "authors": "Deng H, Wang G, Zhao S et al.",
      "journal": "Frontiers in pharmacology",
      "pubdate": "2023",
      "doi": "10.3389/fphar.2023.1228962",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37484024/",
      "source_type": "pmc_oa_fulltext",
      "supported_topics": [
        "LILRB1 (ILT2 / CD85j)",
        "SIRPα (CD172a)",
        "Siglec-10 / LILRB1 (巨噬细胞)",
        "模体:ITIM",
        "模体:ITSM"
      ]
    },
    "37596248": {
      "pmid": "37596248",
      "title": "TIGIT can inhibit T cell activation via ligation-induced nanoclusters, independent of CD226 co-stimulation.",
      "authors": "Worboys JD, Vowell KN, Hare RK et al.",
      "journal": "Nature communications",
      "pubdate": "2023 Aug 18",
      "doi": "10.1038/s41467-023-40755-3",
      "url": "https://pubmed.ncbi.nlm.nih.gov/37596248/",
      "source_type": "abstract",
      "supported_topics": [
        "CD226 (T 细胞共刺激)"
      ]
    },
    "38411263": {
      "pmid": "38411263",
      "title": "ITAM-based receptors in natural killer cells.",
      "authors": "Aguilar OA, Fong LK, Lanier LL",
      "journal": "Immunological reviews",
      "pubdate": "2024 May",
      "doi": "10.1111/imr.13313",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38411263/",
      "source_type": "abstract",
      "supported_topics": [
        "CD16 (FcγRIIIa)",
        "CD94/NKG2C",
        "模体:ITAM",
        "通路:tyrosine_integration"
      ]
    },
    "43078791": {
      "pmid": "43078791",
      "title": "A Molecular Review of the T-Cell Receptor: CD3 Molecule Structure, Activation Pathways, and Clustering.",
      "authors": "Buttigieg JP, Bright R",
      "journal": "Immunology",
      "pubdate": "2026 Nov 24",
      "doi": "10.1111/imm.70238",
      "url": "https://pubmed.ncbi.nlm.nih.gov/43078791/",
      "source_type": "abstract",
      "supported_topics": [
        "TCR/CD3 复合体"
      ]
    },
    "9655483": {
      "pmid": "9655483",
      "title": "Association of DAP12 with activating CD94/NKG2C NK cell receptors.",
      "authors": "Lanier LL, Corliss B, Wu J et al.",
      "journal": "Immunity",
      "pubdate": "1998 Jun",
      "doi": "",
      "url": "https://pubmed.ncbi.nlm.nih.gov/9655483/",
      "source_type": "abstract",
      "supported_topics": [
        "CD94/NKG2C",
        "通路:tyrosine_integration"
      ]
    }
  }
};
