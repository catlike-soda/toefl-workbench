// 开源托福 5.0 学术词库（基于 NAWL CC BY-SA 4.0 & Coxhead AWL Sublists 5-10 高频 C1 学术词）
// 以及「50% 个人错词 + 50% 5.0 学术生僻词」托福短文完形题库

window.TOEFL_ACADEMIC_BANK = {
  sources: [
    {
      name: "NAWL (New Academic Word List, CC BY-SA 4.0)",
      desc: "Browne, Culligan & Phillips 基于 2.88 亿词现代学术语料构建的开源学术词表（约 960 词，覆盖 CEFR B2–C1 / 托福 5.0 核心学术文本）。",
      url: "https://www.newgeneralservicelist.com/nawl-new-academic-word-list"
    },
    {
      name: "AWL (Academic Word List · 570 Word Families)",
      desc: "Averil Coxhead 经典学术词表，托福阅读与 Complete the Words 高频骨架词来源（GitHub 开源 JSON/YAML 镜像：lpmi-13/machine_readable_wordlists）。",
      url: "https://github.com/lpmi-13/machine_readable_wordlists"
    }
  ],

  // 50 个精选 NAWL / AWL Band 5.0 (C1) 托福高频学术词（偏易拼错/生僻学术词）
  words: [
    { word: "empirical", pos: "adj.", meaning: "实证的；以实验/观察为依据的", field: "科学方法", example: "The theory remained speculative until empirical data from ocean drilling confirmed it.", exampleZh: "在海洋钻探的实证数据证实它之前，该理论一直停留在推测阶段。" },
    { word: "correlate", pos: "v.", meaning: "相关联；相互影响", field: "统计学", example: "Higher atmospheric temperatures strongly correlate with earlier spring snowmelt in alpine regions.", exampleZh: "更高的气温与高山地区春季融雪提前高度相关。" },
    { word: "plausible", pos: "adj.", meaning: "合理的；貌似可信的", field: "论证推理", example: "Historians offered a plausible explanation for the sudden abandonment of the coastal settlement.", exampleZh: "历史学家为该沿海聚落突然被废弃提供了一种合理的解释。" },
    { word: "parameter", pos: "n.", meaning: "参数；限定范围", field: "工程/科研", example: "Researchers adjusted each experimental parameter to isolate the effect of soil acidity.", exampleZh: "研究人员调整了每一项实验参数，以分离土壤酸度的影响。" },
    { word: "fluctuate", pos: "v.", meaning: "波动；起伏不定", field: "生态/经济", example: "Predator populations tend to fluctuate in response to seasonal changes in prey availability.", exampleZh: "捕食者种群数量往往会随着猎物数量的季节性变化而波动。" },
    { word: "sedimentary", pos: "adj.", meaning: "沉积的（岩石/地层）", field: "地质学", example: "Well-preserved marine fossils are most commonly found within layered sedimentary rock.", exampleZh: "保存完好的海洋化石最常见于层状沉积岩之中。" },
    { word: "excavate", pos: "v.", meaning: "发掘；挖掘（遗址/化石）", field: "考古学", example: "Archaeologists spent three summers trying to excavate the buried temple foundation.", exampleZh: "考古学家花了三个夏天试图发掘这座被掩埋的神庙地基。" },
    { word: "reconstruct", pos: "v.", meaning: "重建；复原（历史/模型）", field: "古生物/历史", example: "Scientists use pollen trapped in lake beds to reconstruct ancient regional climates.", exampleZh: "科学家利用封存在湖床中的花粉来复原古代区域气候。" },
    { word: "stratified", pos: "adj.", meaning: "分层的；等级化的", field: "社会学/地质", example: "Early bronze-age cities developed highly stratified societies divided by wealth and occupation.", exampleZh: "早期青铜时代城市发展出了按财富与职业划分的高度分层社会。" },
    { word: "legitimate", pos: "adj.", meaning: "合法的；正当的；合情理的", field: "政治/历史", example: "Rulers relied on written charters to establish legitimate control over distant provinces.", exampleZh: "统治者依靠书面特许状来确立对偏远省份的合法控制。" },
    { word: "cohesion", pos: "n.", meaning: "凝聚力；结合力", field: "社会学", example: "Shared civic festivals played a central role in maintaining social cohesion within medieval towns.", exampleZh: "共同的市民节庆在维系中世纪城镇的社会凝聚力方面发挥了核心作用。" },
    { word: "monopoly", pos: "n.", meaning: "垄断；独占权", field: "历史/经济", example: "Merchant guilds often held a legal monopoly over the production of specialized textiles.", exampleZh: "商人行会通常对特定纺织品的生产拥有法定垄断权。" },
    { word: "subsequent", pos: "adj.", meaning: "随后的；后来的", field: "通用学术", example: "The volcanic eruption triggered a subsequent decade of unusually cool summers across Europe.", exampleZh: "那次火山喷发引发了随后十年欧洲异常凉爽的夏季。" },
    { word: "equilibrium", pos: "n.", meaning: "平衡；均衡状态", field: "生态/物理", example: "Removing an apex predator can disrupt the delicate ecological equilibrium of a forest.", exampleZh: "移除顶级捕食者可能会破坏森林微妙的生态平衡。" },
    { word: "mitigate", pos: "v.", meaning: "减轻；缓和（危害/风险）", field: "环境科学", example: "Coastal wetlands help mitigate storm damage by absorbing excess floodwater.", exampleZh: "沿海湿地通过吸收多余的洪水来帮助减轻风暴破坏。" },
    { word: "fragmentation", pos: "n.", meaning: "破碎化；分裂", field: "生态学", example: "Highway construction accelerates habitat fragmentation and isolates wildlife populations.", exampleZh: "高速公路建设加速了栖息地破碎化并孤立了野生动物种群。" },
    { word: "depletion", pos: "n.", meaning: "消耗；枯竭", field: "环境/资源", example: "Excessive groundwater pumping has caused severe aquifer depletion in arid farming basins.", exampleZh: "过度抽取地下水已导致干旱农业盆地出现严重的含水层枯竭。" },
    { word: "viable", pos: "adj.", meaning: "可行的；能存活的", field: "通用学术", example: "Offshore wind turbines have become an economically viable alternative to coal-fired power plants.", exampleZh: "海上风力涡轮机已成为燃煤发电厂在经济上可行的替代方案。" },
    { word: "phenomenon", pos: "n.", meaning: "现象（复数 phenomena）", field: "心理学/科学", example: "Social psychologists first documented this phenomenon following several urban emergencies.", exampleZh: "社会心理学家在几起城市突发事件后首次记录了这一现象。" },
    { word: "incentive", pos: "n.", meaning: "激励；动机；刺激措施", field: "经济/管理", example: "Tax credits provide a strong financial incentive for companies to adopt cleaner manufacturing.", exampleZh: "税收抵免为企业采用更清洁的生产方式提供了强有力的经济激励。" },
    { word: "ubiquitous", pos: "adj.", meaning: "无处不在的；普遍存在的", field: "科技/社会", example: "Digital calendars and automated alerts have become ubiquitous tools in modern offices.", exampleZh: "电子日历和自动提醒已成为现代办公室中无处不在的工具。" },
    { word: "hypothesis", pos: "n.", meaning: "假设；假说", field: "科学方法", example: "Field observations eventually forced biologists to revise their original migration hypothesis.", exampleZh: "实地观察最终迫使生物学家修正了他们最初的迁徙假说。" },
    { word: "indigenous", pos: "adj.", meaning: "本土的；原生的；土著的", field: "生态/人类学", example: "Invasive plant species often outcompete indigenous grasses for sunlight and soil nutrients.", exampleZh: "入侵植物物种往往在阳光和土壤养分上胜过本土草类。" },
    { word: "perpetuate", pos: "v.", meaning: "使长存；使延续（多指不良现象）", field: "社会学", example: "Unequal access to higher education can perpetuate economic disparities across generations.", exampleZh: "高等教育机会的不平等可能会使经济差距代代延续。" },
    { word: "predominant", pos: "adj.", meaning: "占主导地位的；显著的", field: "通用学术", example: "Limestone is the predominant rock type underlying the region's underground cave systems.", exampleZh: "石灰岩是该地区地下洞穴系统下占主导地位的岩石类型。" },
    { word: "proliferate", pos: "v.", meaning: "激增；大量繁殖/扩散", field: "生物/科技", example: "Algae blooms proliferate rapidly when agricultural runoff enriches lakes with nitrogen.", exampleZh: "当农业径流使湖泊富含氮元素时，藻华会迅速大量繁殖。" },
    { word: "susceptible", pos: "adj.", meaning: "易受影响的；易感染的", field: "生物/医学", example: "Monoculture crops are far more susceptible to sudden pest outbreaks than diverse farms.", exampleZh: "单一栽培作物比多样化农场更容易遭受突发虫害侵袭。" },
    { word: "trajectory", pos: "n.", meaning: "轨迹；发展路径", field: "物理/社会", example: "Astronomers calculated the comet's trajectory using decades of orbital measurements.", exampleZh: "天文学家利用数十年的轨道测量数据计算出了这颗彗星的运行轨迹。" },
    { word: "unprecedented", pos: "adj.", meaning: "史无前例的；前所未有的", field: "环境/历史", example: "Glaciers in the northern hemisphere are retreating at an unprecedented rate this century.", exampleZh: "本世纪北半球的冰川正以前所未有的速度退缩。" },
    { word: "ambiguous", pos: "adj.", meaning: "模棱两可的；含糊不清的", field: "语言/论证", example: "Because the ancient inscription was damaged, its exact legal meaning remains ambiguous.", exampleZh: "由于古代铭文受损，其确切的法律含义仍然模棱两可。" },
    { word: "anomaly", pos: "n.", meaning: "异常现象；反常事物", field: "天文/科学", example: "Climatologists investigated the temperature anomaly recorded across the Pacific Ocean.", exampleZh: "气候学家调查了太平洋海域记录到的气温异常现象。" },
    { word: "deteriorate", pos: "v.", meaning: "恶化；退化", field: "环境/材料", example: "Without humidity control, medieval parchment manuscripts quickly deteriorate over time.", exampleZh: "如果没有湿度控制，中世纪羊皮纸手稿会随时间迅速劣化。" },
    { word: "discrepancy", pos: "n.", meaning: "差异；不一致；矛盾", field: "科研/统计", example: "A notable discrepancy emerged between laboratory predictions and real-world ocean readings.", exampleZh: "实验室预测与真实海洋观测数据之间出现了显著差异。" },
    { word: "disseminate", pos: "v.", meaning: "传播；散布（知识/信息）", field: "历史/传媒", example: "The invention of the printing press allowed scholars to disseminate scientific treatises widely.", exampleZh: "印刷术的发明使学者们得以广泛传播科学论著。" },
    { word: "exacerbate", pos: "v.", meaning: "加剧；使恶化", field: "环境/社会", example: "Prolonged droughts can exacerbate soil erosion and trigger regional dust storms.", exampleZh: "持续干旱会加剧土壤侵蚀并引发区域性沙尘暴。" },
    { word: "heterogeneous", pos: "adj.", meaning: "异质的；由不同成分组成的", field: "生物/社会", example: "Coral reefs support a remarkably heterogeneous community of marine organisms.", exampleZh: "珊瑚礁支撑着一个极其异质多样化的海洋生物群落。" },
    { word: "inevitable", pos: "adj.", meaning: "不可避免的；必然的", field: "通用学术", example: "Some economists argue that automation makes certain workplace shifts inevitable.", exampleZh: "一些经济学家认为，自动化使得某些职场变革不可避免。" },
    { word: "infrastructure", pos: "n.", meaning: "基础设施", field: "城市/经济", example: "Modernizing public transit infrastructure is essential for lowering urban carbon emissions.", exampleZh: "公共交通基础设施的现代化对于降低城市碳排放至关重要。" },
    { word: "intrinsic", pos: "adj.", meaning: "固有的；内在的；本质的", field: "哲学/心理", example: "Psychologists found that intrinsic motivation often sustains creativity better than cash rewards.", exampleZh: "心理学家发现，内在动机往往比金钱奖励更能持久地激发创造力。" },
    { word: "magnitude", pos: "n.", meaning: "量级；巨大；重要性", field: "地质/物理", example: "Seismographs measure both the depth and the magnitude of tectonic earthquakes.", exampleZh: "地震仪既测量构造地震的深度，也测量其震级。" },
    { word: "preliminary", pos: "adj.", meaning: "初步的；预备的", field: "科研", example: "Preliminary trials suggest that the new battery material retains capacity in freezing weather.", exampleZh: "初步试验表明，这种新型电池材料在严寒天气下仍能保持容量。" },
    { word: "qualitative", pos: "adj.", meaning: "定性的；性质上的", field: "社科研究", example: "The sociologist combined qualitative interviews with census statistics to study migration.", exampleZh: "这位社会学家将定性访谈与人口普查统计数据结合起来研究迁徙问题。" },
    { word: "terrestrial", pos: "adj.", meaning: "陆地的；地球上的", field: "生物/天文", example: "Studying extreme terrestrial microbes helps astrobiologists search for life on Mars.", exampleZh: "研究极端陆地微生物有助于天体生物学家在火星上寻找生命。" },
    { word: "synthesis", pos: "n.", meaning: "综合；合成", field: "化学/学术", example: "Photosynthesis relies on sunlight to drive the chemical synthesis of glucose in plants.", exampleZh: "光合作用依靠阳光驱动植物体内葡萄糖的化学合成。" },
    { word: "concurrent", pos: "adj.", meaning: "同时发生的；并存的", field: "通用学术", example: "Two concurrent climate shifts altered vegetation patterns across the northern plains.", exampleZh: "两次同时发生的气候转变改变了北部平原的植被格局。" },
    { word: "aggregate", pos: "n. / adj.", meaning: "总计；聚合体；总体的", field: "统计/地质", example: "Analysts examined the aggregate impact of small local policies on national energy use.", exampleZh: "分析师研究了地方小政策对全国能源消耗的总体影响。" },
    { word: "complementary", pos: "adj.", meaning: "互补的；相辅相成的", field: "通用学术", example: "Solar and wind generation often play complementary roles in stabilizing a regional power grid.", exampleZh: "太阳能和风能发电在稳定区域电网方面往往发挥着互补作用。" },
    { word: "diminish", pos: "v.", meaning: "减少；削弱；降低", field: "通用学术", example: "Overfishing can rapidly diminish predator diversity within coastal ecosystems.", exampleZh: "过度捕捞会迅速削弱沿海生态系统中的捕食者多样性。" },
    { word: "obscure", pos: "adj. / v.", meaning: "模糊的；晦涩的；遮掩", field: "历史/天文", example: "Dense interstellar dust clouds often obscure distant stars from optical telescopes.", exampleZh: "致密的星际尘埃云常常会遮挡光学望远镜对遥远恒星的观测。" },
    { word: "speculate", pos: "v.", meaning: "推测；推断", field: "通用学术", example: "Anthropologists speculate that early trade routes connected inland villages to the coast.", exampleZh: "人类学家推测，早期贸易路线将内陆村庄与海岸连接了起来。" }
  ],

  // 4 篇 2026 托福 Complete the Words 仿真短文（每篇 10 空：5 个你已错过的词 + 5 个 NAWL/AWL 5.0 学术词）
  passages: [
    {
      id: "p1",
      title: "Passage 1 · 古生物化石与演化证据 (Paleontology)",
      topic: "自然科学 · 模拟 PF01 化石进化升级版",
      timeLimitSec: 150,
      text: "Fossilized {{remains}} preserved inside layered {{sedimentary}} rock provide scientists with {{empirical}} evidence of ancient life. When paleontologists {{excavate}} deep cliff formations, the specimens they uncover often {{reveal}} how prehistoric {{species}} adapted to environments that tended to {{fluctuate}} dramatically over millennia. Rather than sudden leaps, comparative anatomy can {{demonstrate}} a {{gradual}} transition in bone structure, allowing researchers to {{reconstruct}} extinct ecosystems with remarkable precision.",
      blanks: {
        remains: { tag: "missed", meaning: "遗骸；遗迹 (n.)" },
        sedimentary: { tag: "nawl", meaning: "沉积的 (adj.)" },
        empirical: { tag: "nawl", meaning: "实证的 (adj.)" },
        excavate: { tag: "nawl", meaning: "发掘；挖掘 (v.)" },
        reveal: { tag: "missed", meaning: "揭示；展现 (v.)" },
        species: { tag: "missed", meaning: "物种 (n.)" },
        fluctuate: { tag: "nawl", meaning: "波动；起伏 (v.)" },
        demonstrate: { tag: "missed", meaning: "证明；论证 (v.)" },
        gradual: { tag: "missed", meaning: "逐渐的 (adj.)" },
        reconstruct: { tag: "nawl", meaning: "复原；重建 (v.)" }
      }
    },
    {
      id: "p2",
      title: "Passage 2 · 中世纪欧洲权力与社会秩序 (Medieval History)",
      topic: "人文历史 · 模拟 PF01 中世纪历史升级版",
      timeLimitSec: 150,
      text: "During the Middle Ages, feudalism became the {{prevalent}} political {{paradigm}} across Western Europe. Life was organized into rigid, {{stratified}} social {{hierarchies}} in which land ownership determined legal status. Over several centuries, the {{consolidation}} of royal {{authority}} enabled monarchs to claim {{legitimate}} rule over regional lords. Meanwhile, urban merchant guilds fostered civic {{cohesion}} while maintaining a tight {{monopoly}} over crafts, laying the groundwork for {{subsequent}} commercial expansion.",
      blanks: {
        prevalent: { tag: "missed", meaning: "普遍的；盛行的 (adj.)" },
        paradigm: { tag: "missed", meaning: "范式；典范 (n.)" },
        stratified: { tag: "nawl", meaning: "分层的 (adj.)" },
        hierarchies: { tag: "missed", meaning: "等级制度 (n. pl.)" },
        consolidation: { tag: "missed", meaning: "巩固；合并 (n.)" },
        authority: { tag: "missed", meaning: "权威；权力 (n.)" },
        legitimate: { tag: "nawl", meaning: "合法的；正当的 (adj.)" },
        cohesion: { tag: "nawl", meaning: "凝聚力 (n.)" },
        monopoly: { tag: "nawl", meaning: "垄断 (n.)" },
        subsequent: { tag: "nawl", meaning: "随后的 (adj.)" }
      }
    },
    {
      id: "p3",
      title: "Passage 3 · 生态再野化与资源保护 (Ecology & Environment)",
      topic: "环境生态 · 结合听力黄石野狼 + 写作地球资源",
      timeLimitSec: 150,
      text: "Large-scale {{rewilding}} initiatives can have a {{profound}} effect on restoring ecological {{equilibrium}} in damaged parks. By reintroducing native predators and {{reducing}} human interference, conservationists help {{mitigate}} the harm caused by habitat {{fragmentation}} and natural {{resources}} {{depletion}}. Although local communities sometimes question whether such programs remain economically {{viable}}, long-term field studies show that healthy biodiversity strengthens overall ecosystem {{resilience}}.",
      blanks: {
        rewilding: { tag: "missed", meaning: "再野化 (n.)" },
        profound: { tag: "missed", meaning: "深远的 (adj.)" },
        equilibrium: { tag: "nawl", meaning: "生态平衡 (n.)" },
        reducing: { tag: "missed", meaning: "减少 (v.-ing)" },
        mitigate: { tag: "nawl", meaning: "减轻；缓和 (v.)" },
        fragmentation: { tag: "nawl", meaning: "破碎化 (n.)" },
        resources: { tag: "missed", meaning: "资源 (n. pl.)" },
        depletion: { tag: "nawl", meaning: "枯竭；消耗 (n.)" },
        viable: { tag: "nawl", meaning: "可行的 (adj.)" },
        resilience: { tag: "missed", meaning: "韧性；恢复力 (n.)" }
      }
    },
    {
      id: "p4",
      title: "Passage 4 · 职场行为与时间管理研究 (Workplace Psychology)",
      topic: "社会心理 · 结合口语访谈 + 邮件场景",
      timeLimitSec: 150,
      text: "Workplace researchers have recently studied an intriguing {{phenomenon}}: rising employee {{tardiness}} in major metropolitan areas. Surveys {{correlate}} this trend with longer commutes, although rigid scheduling policies offer another {{plausible}} explanation. Since the {{founding}} of remote-first tech firms, flexible hours have {{became}} far more common, and digital scheduling apps are now {{ubiquitous}}. When employers {{accommodate}} diverse personal needs and offer a clear {{incentive}} for punctuality, team morale will {{definitely}} improve.",
      blanks: {
        phenomenon: { tag: "nawl", meaning: "现象 (n.)" },
        tardiness: { tag: "missed", meaning: "迟到；拖延 (n.)" },
        correlate: { tag: "nawl", meaning: "相关联 (v.)" },
        plausible: { tag: "nawl", meaning: "合理的 (adj.)" },
        founding: { tag: "missed", meaning: "创立；建立 (n.)" },
        became: { tag: "missed", meaning: "成为 (v. 过去式)" },
        ubiquitous: { tag: "nawl", meaning: "无处不在的 (adj.)" },
        accommodate: { tag: "missed", meaning: "照顾；满足需求 (v.)" },
        incentive: { tag: "nawl", meaning: "激励措施 (n.)" },
        definitely: { tag: "missed", meaning: "肯定地 (adv.)" }
      }
    }
  ]
};
