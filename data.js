// 托福备战工作台核心数据（基于 2026 新版托福 1-6 分制）
// 默认预置：基线模考 Mock #0（26托福官方套题PF01，2026-12-28 23:00）

window.TOEFL_DEFAULT_DATA = {
  profile: {
    targetSchool: "东京大学 (UTokyo)",
    targetOverall: 5.0,
    sectionRequirement: "无单科小分要求",
    ieltsHistory: {
      overall: 6.5,
      reading: 8.0,
      listening: 6.0,
      writing: 6.0,
      speaking: 6.5
    }
  },

  mocks: [
    {
      id: "mock-0",
      phase: "基线模考 (Mock #0)",
      isBaseline: true,
      name: "26托福官方套题PF01",
      date: "2026-12-28",
      reading: 3.0,
      listening: 4.5,
      writing: 3.0,
      speaking: null, // 未评分（新东方剩余口语评分0次）
      readingRouting: "Module 2 (Easy 档)",
      listeningRouting: "Module 2 (Hard 档)",
      notes: "首次接触2026新版托福。听力超常发挥(4.5)直通Hard档；阅读因前两篇Complete the Words耗时9分钟+拼写失误，导致最后学术文章仅剩38秒并掉入Easy档，属于严重假性低分；写作主要失分在拼写错误、词数刚过线与Build a Sentence语序。"
    }
  ],

  baselineDiagnostic: {
    reading: {
      score: 3.0,
      correct: 28,
      total: 48,
      accuracy: "58.3%",
      totalTime: "22m 54s",
      module1: {
        correct: 15,
        total: 33,
        accuracy: "45.5%",
        time: "16m 01s",
        tasks: [
          { name: "Complete the Words — 化石进化 (Q1-10)", correct: 5, total: 10, time: "3m 39s", status: "warn" },
          { name: "Complete the Words — 中世纪历史 (Q11-20)", correct: 3, total: 10, time: "5m 21s", status: "danger" },
          { name: "Read in Daily Life — 公司野餐邮件 (Q21-22)", correct: 2, total: 2, time: "1m 00s", status: "good" },
          { name: "Read in Daily Life — 会议准备群聊 (Q23-25)", correct: 2, total: 3, time: "2m 56s", status: "warn" },
          { name: "Read in Daily Life — 新员工团建邮件 (Q26-28)", correct: 2, total: 3, time: "2m 27s", status: "warn" },
          { name: "Academic Passage — 微塑料的影响 (Q29-33)", correct: 1, total: 5, time: "0m 38s", status: "danger" }
        ]
      },
      module2: {
        correct: 13,
        total: 15,
        accuracy: "86.7%",
        time: "6m 53s",
        tasks: [
          { name: "Complete the Words — 科技与智能手机 (Q1-10)", correct: 8, total: 10, time: "2m 19s", status: "good" },
          { name: "Read in Daily Life — 服务预约邮件 (Q11-12)", correct: 2, total: 2, time: "1m 03s", status: "good" },
          { name: "Read in Daily Life — CKQ公司会议邮件 (Q13-15)", correct: 3, total: 3, time: "3m 31s", status: "good" }
        ]
      },
      mistakes: [
        { q: "M1 Q3", type: "Complete the Words", user: "未作答", right: "remains", cause: "学术词提取慢/空白" },
        { q: "M1 Q5", type: "Complete the Words", user: "recent", right: "reveal", cause: "前缀误猜（词性不符：此处需动词）" },
        { q: "M1 Q6", type: "Complete the Words", user: "special", right: "species", cause: "形近词误猜（此处需名词“物种”）" },
        { q: "M1 Q8", type: "Complete the Words", user: "demonstated", right: "demonstrate", cause: "拼写漏字母(r)+时态误加d" },
        { q: "M1 Q9", type: "Complete the Words", user: "grauall", right: "gradual", cause: "拼写失误（漏d、多l）" },
        { q: "M1 Q12", type: "Complete the Words", user: "behave", right: "became", cause: "前缀误猜（语境需系动词“成为”）" },
        { q: "M1 Q13", type: "Complete the Words", user: "previewed", right: "prevalent", cause: "高阶学术词陌生（普遍的）" },
        { q: "M1 Q14", type: "Complete the Words", user: "parament", right: "paradigm", cause: "高阶学术词拼写陌生（范式）" },
        { q: "M1 Q16", type: "Complete the Words", user: "hieraraccys", right: "hierarchies", cause: "复数变形与拼写错误" },
        { q: "M1 Q18", type: "Complete the Words", user: "consoliations", right: "consolidation", cause: "拼写漏d+误加复数s" },
        { q: "M1 Q19", type: "Complete the Words", user: "未作答", right: "authority", cause: "高频词未联想到/时间紧张" },
        { q: "M1 Q20", type: "Complete the Words", user: "foundion", right: "founding", cause: "词尾拼写错误" },
        { q: "M1 Q25", type: "Daily Life (IM)", user: "D (Take notes)", right: "C (Check text messages)", cause: "群聊人物动作定位偏差" },
        { q: "M1 Q27", type: "Daily Life (Email)", user: "B (选菜单)", right: "A (照顾不同饮食限制)", cause: "未识别 accommodate dietary restrictions 同义替换" },
        { q: "M1 Q30-33", type: "Academic Passage", user: "C / B / C / 空", right: "D / A / A / C", cause: "时间彻底耗尽（4题合计仅剩31秒盲选）" },
        { q: "M2 Q1-2", type: "Complete the Words", user: "examble / held", right: "example / help", cause: "基础词拼写笔误（b/p混淆、d/p混淆）" }
      ]
    },

    listening: {
      score: 4.5,
      correct: 29,
      total: 35,
      accuracy: "82.9%",
      totalTime: "9m 41s",
      module1: { correct: 18, total: 20, accuracy: "90.0%", time: "5m 40s" },
      module2: { correct: 11, total: 15, accuracy: "73.3%", time: "4m 01s" },
      mistakes: [
        { q: "M1 Q9", type: "Conversation (营销计划)", user: "B (他特别喜欢社媒部分)", right: "A (社媒方案不是他自己想的)", cause: "对话细节/归属关系漏听" },
        { q: "M1 Q13", type: "Announcement (小组评分)", user: "C (按小组整体评分)", right: "D (按个人表现评分)", cause: "规则变化对比信息（group vs individual）混淆" },
        { q: "M2 Q2", type: "Choose a Response", user: "A (It's in the suggestion box)", right: "C (She's been very helpful...)", cause: "未抓住人名指代 Ms. Lee → She" },
        { q: "M2 Q9", type: "Academic Talk (黄石野狼再野化)", user: "D (强调生态结果不可预测)", right: "A (举例说明再野化的成功案例)", cause: "修辞目的题：把细节过度推演成了主旨" },
        { q: "M2 Q10", type: "Academic Talk (黄石野狼再野化)", user: "D (物种数量有限)", right: "B (附近居民的反对意见)", cause: "讲座转折处（challenge/objections）漏记" },
        { q: "M2 Q13", type: "Academic Talk (旁观者效应)", user: "A (等待情况自行解决)", right: "C (大多数人提供了帮助)", cause: "实验对照组（独处 vs 多人在场）结果记反" }
      ]
    },

    writing: {
      score: 3.0,
      buildSentence: {
        correct: 7,
        total: 10,
        time: "6m 07s",
        mistakes: [
          {
            q: "Q6 (46s)",
            prompt: "Which cafe do you prefer to visit?",
            user: "I prefer the shop where serves organic coffee",
            right: "I prefer the shop that serves organic coffee",
            cause: "定语从句缺主语时必须用 that/which，不能用关系副词 where"
          },
          {
            q: "Q7 (43s)",
            prompt: "Why did you choose that travel destination?",
            user: "My favorite place in beautiful beaches has covered white sand",
            right: "My favorite place has beautiful beaches covered in white sand",
            cause: "过去分词短语 (covered in white sand) 作后置定语修饰 beaches"
          },
          {
            q: "Q9 (26s)",
            prompt: "Who will be presenting at the conference next week?",
            user: "I am uncertain about who will be it",
            right: "I am uncertain about who it will be",
            cause: "宾语从句必须用陈述语序（wh-词 + 主语 it + 谓语 will be）"
          }
        ]
      },
      email: {
        prompt: "给教务长 Dr. Smith 写邮件：感谢其组织客座讲座，说明讲座为何有价值，并请求未来举办更多类似主题讲座。",
        originalHtml: `Dear Dr.Smith
  I am the student who recently <span class="err-mark">took a part in</span> the guest lecture of yours and I was fully touched by <span class="err-mark">how wonderful your lecture is</span> that I want to <span class="err-mark">thank for your organizing</span> the lecture.
  The lecture let me know the lack of my writing skills and how to improve it and <span class="err-mark">give</span> a lot of impressive <span class="err-mark">ieas</span>
  <span class="err-mark">I am really wish</span> the lecture which includes <span class="err-mark">thecould</span> be more in the future and <span class="err-mark">I am definately will attend</span> it.
 <span class="err-mark">Thanks!</span>`,
        polishedHtml: `Dear Dr. Smith,

I am writing to express my sincere gratitude for organizing the recent guest lecture on academic writing. As a student who attended the session, I found the talk remarkably insightful and practical.

Specifically, the speaker's strategies for structuring complex arguments helped me identify clear gaps in my own writing and gave me concrete techniques to improve my essays. <span class="fix-mark">I gained several valuable ideas that I can apply directly to my coursework.</span>

Given how beneficial this event was for students, <span class="fix-mark">I would greatly appreciate it if the university could host more guest lectures on similar academic and research-writing topics</span> in the coming semester. I would certainly look forward to attending them.

Best regards,
[Your Name]`,
        issues: [
          "多处基础拼写与打字笔误：ieas (ideas)、thecould (粘连)、definately (definitely)。",
          "典型中式语法错误：I am really wish、I am definately will attend（be动词与实义动词/情态动词叠用）。",
          "语域偏随意：给教务长(Provost)写信结尾用 Thanks! 过于口语，应改用 Best regards / Sincerely。",
          "内容略单薄：未说明具体哪一点有收获，也未明确提出希望举办什么类似主题。"
        ]
      },
      discussion: {
        prompt: "Dr. Diaz 环境科学讨论：科研经费应投向寻找宜居星球/太空探索（Paul观点），还是改善地球现状（Kelly观点）？（建议100词以上）",
        originalHtml: `It is <span class="err-mark">ture</span> that scientists are too urgent to find other planets by the development of technology. Truly it can help make the connections stronger between <span class="err-mark">counties</span> and promote the skills humankind solving tough problems. But as a person living on earth I support <span class="err-mark">redecing the finding other planets</span> which could be the power to get our <span class="err-mark">recsources</span> on earth . And we have to know the situation on <span class="err-mark">earths are</span> getting harder now and we need more renewable power ,so we need the scientists to focus on our earth more and more until we can make our life getting better`,
        polishedHtml: `While I understand <span class="fix-mark">Paul's argument</span> that space exploration can drive technological breakthroughs and international cooperation, <span class="fix-mark">I strongly agree with Kelly</span> that scientific funding should prioritize solving urgent problems on Earth.

First, relocating humanity to another habitable planet remains an uncertain, centuries-long prospect, whereas climate change, resource depletion, and extreme weather are threatening billions of people right now. Redirecting budgets toward renewable energy, carbon capture, and sustainable agriculture delivers immediate, measurable benefits. For instance, investments in solar and battery storage have already lowered clean-energy costs worldwide.

Therefore, until we stabilize Earth's ecosystems and secure a livable future for current generations, terrestrial sustainability must remain our top funding priority.`,
        issues: [
          "未直接回应讨论区同学（Paul / Kelly），缺乏学术讨论的互动感（Academic Discussion 重要评分点）。",
          "拼写错误集中：ture (true)、counties (countries)、redecing (reducing)、recsources (resources)、earths are。",
          "论证停留在泛泛而谈（make our life getting better），缺少一个具体例证（如太阳能/电池储能、气候灾害等）。",
          "字数约103词刚踩及格线，建议稳定写到 135–160 词并留出最后 90 秒专门查拼写。"
        ]
      }
    },

    speaking: {
      score: null,
      note: "本次模考因新东方剩余口语评分次数为 0，尚未出分。结合你之前雅思口语 6.5 的底子，预估基线约 4.0–4.5，后续模考可重点关注高频校园/职场词汇的流利输出。",
      tasks: [
        { name: "Listen and Repeat (Q1-7)", detail: "图书馆导览地图场景（7句复述），含关键表达：reference section, circulation desk, reserve online。" },
        { name: "Take an Interview (Q8-11)", detail: "个人与职场时间管理访谈（4题），涉及高频考点词：behind schedule, tardiness（迟到）, staff retention（员工留存率）。" }
      ]
    }
  },

  roadmap: [
    {
      section: "阅读 Reading",
      current: "3.0",
      target: "5.5",
      priority: "P0 · 最大提分金矿（雅思8.0底子）",
      accent: "blue",
      summary: "你这次阅读 3.0 是典型的「自适应路由掉档」假性低分。只要打破 Module 1 的完形耗时陷阱、顺利进入 Hard Module 2，阅读是帮你把总分拉上 5.0 的第一主力。",
      phases: [
        {
          title: "阶段一：冲破 Hard 路由线（未来 1–2 周 / 模考 #1-#3）",
          items: [
            { id: "r-1", text: "给每篇 Complete the Words 设定硬性时间上限（≤ 2分30秒），卡壳超过15秒直接跳过，绝不挤占后面学术文章的时间。" },
            { id: "r-2", text: "完形填空「三步检查法」：先判词性（动/名/形/副）→ 再核对首字母与空缺字母数 → 最后检查单复数与时态（消灭 demonstated / hierarchies 类拼写失分）。" },
            { id: "r-3", text: "给 Module 1 最后的 Academic Passage 强制保留至少 5 分钟，确保 5 题全做完（杜绝这次仅剩38秒盲选的情况）。" }
          ]
        },
        {
          title: "阶段二：稳住 Hard 档高正确率（第 3–6 周）",
          items: [
            { id: "r-4", text: "Daily Life 邮件/群聊题目标 100% 正确率：重点抓取动作主体（谁做什么）与同义替换（如 dietary restrictions）。" },
            { id: "r-5", text: "Academic Passage 恢复雅思阅读 8.0 的定位与推理手感，重点攻克修辞目的题与句子插入/主旨题。" },
            { id: "r-6", text: "每次模考后把所有 Complete the Words 拼错或没想起来的词录入本工作台「重点生词本」，碎片时间翻看。" }
          ]
        }
      ]
    },
    {
      section: "听力 Listening",
      current: "4.5",
      target: "5.5",
      priority: "P1 · 强势稳分锚点",
      accent: "emerald",
      summary: "首考即 4.5（M1 正确率 90% 直通 Hard 档），远超你之前雅思听力 6.0 的表现！托福听力节奏很适合你，把它推到 5.5 可以为口语/写作留出巨大容错空间。",
      phases: [
        {
          title: "阶段一：消灭 Hard 档学术讲座失分（未来 2–3 周）",
          items: [
            { id: "l-1", text: "Academic Talk 听写结构信号词：凡听到例子（如 Yellowstone wolves）立刻标记「支撑什么观点」，防止修辞目的题过度推演。" },
            { id: "l-2", text: "实验类讲座（如 Bystander Effect）用左右两栏极简笔记区分「对照组 vs 实验组（独处 vs 多人）」，避免结果记反。" },
            { id: "l-3", text: "听到 challenge / problem / however / objection 等转折词时立刻提神，这是 Hard 档高频出题点。" }
          ]
        },
        {
          title: "阶段二：短题零失误冲 5.5（第 4–6 周）",
          items: [
            { id: "l-4", text: "Choose a Response 和 Announcements 盯紧人称代词（Ms. Lee → She）与规则变更词（group vs individual）。" },
            { id: "l-5", text: "保持每周 2 次完整模考听力输入，将 Module 2 正确率从 73% 稳定提升至 87%+（≤2错）。" }
          ]
        }
      ]
    },
    {
      section: "写作 Writing",
      current: "3.0",
      target: "4.5",
      priority: "P0 · 最快见效的提分项",
      accent: "rose",
      summary: "写作从 3.0 提到 4.5 几乎不需要复杂词藻，只需解决三个立竿见影的硬伤：拼写查错、Build a Sentence 语序规则、Academic Discussion 结构展开。",
      phases: [
        {
          title: "阶段一：止血拼写与句式（未来 1–2 周）",
          items: [
            { id: "w-1", text: "Build a Sentence 专攻三大失分语法：定语从句主语用 that/which 不用 where；过去分词后置定语；宾语从句陈述语序（who it will be），目标 9–10/10。" },
            { id: "w-2", text: "Email 与 Academic Discussion 强制留出最后 90 秒专门通读查拼写，彻底消灭 ture / counties / definately / ieas 类低级失误。" },
            { id: "w-3", text: "戒掉 be 动词叠用病句（I am wish / I am will），Email 开头结尾固定一套得体的正式职场/学术套句。" }
          ]
        },
        {
          title: "阶段二：冲刺 4.5–5.0 表达深度（第 3–6 周）",
          items: [
            { id: "w-4", text: "Academic Discussion 采用「四段式/三步法」：点名回应同学观点（While Paul argues..., I agree with Kelly...）+ 核心理由 + 1个具体现实例子，稳定写到 140–160 词。" },
            { id: "w-5", text: "整理 15 个高频学术论证动词与连接词（prioritize, deliver measurable benefits, whereas, consequently），每次模考刻意复用。" }
          ]
        }
      ]
    },
    {
      section: "口语 Speaking",
      current: "未评分 (估4.0)",
      target: "4.5",
      priority: "P2 · 保持稳健不拖后腿",
      accent: "sky",
      summary: "你有雅思口语 6.5 的基础，新版托福取消了独立/综合长难学术复述，改为更贴近真实的 Listen & Repeat + Interview，对你非常友好。",
      phases: [
        {
          title: "阶段一：摸清真实基线（未来 1–2 周）",
          items: [
            { id: "s-1", text: "在后续 3 次关键模考中至少获取 1–2 次口语 AI/人工评分，确认真实分值是否已在 4.0–4.5 区间。" },
            { id: "s-2", text: "Listen and Repeat 训练意群切分（chunking），遇到较长校园句（如 circulation desk / reference section）优先保证主干完整与语音清晰。" }
          ]
        },
        {
          title: "阶段二：Interview 观点流畅度（第 3–6 周）",
          items: [
            { id: "s-3", text: "针对 Interview 4 题递进结构（个人习惯 → 对比选择 → 社会现象原因 → 立场讨论），准备「结论 + 原因 + 短例子」的 35–45 秒回答节奏。" },
            { id: "s-4", text: "熟悉职场与校园高频访谈词（如 tardiness, staff retention, behind schedule），避免听懂题目却卡词。" }
          ]
        }
      ]
    }
  ],

  vocab: [
    // 完形拼写与盲区错词 (13)
    {
      id: "v1", word: "remains", pos: "n.", meaning: "遗骸；遗迹；剩余物",
      category: "完形错词", source: "PF01 阅读 M1 Q3",
      example: "Paleontologists examined the fossilized remains of ancient marine reptiles to trace evolutionary shifts.",
      exampleZh: "古生物学家研究了古代海洋爬行动物的化石遗骸，以追溯演化变迁。",
      note: "化石进化语境（fossil remains），模考时留空未填。", starred: true, mastered: false
    },
    {
      id: "v2", word: "reveal", pos: "v.", meaning: "揭示；展现；透露",
      category: "完形错词", source: "PF01 阅读 M1 Q5",
      example: "Ice-core samples from Antarctica reveal dramatic fluctuations in atmospheric carbon levels over millennia.",
      exampleZh: "南极冰芯样本揭示了数千年来大气碳含量的剧烈波动。",
      note: "误填成 recent。注意句中需要动词而非形容词。", starred: true, mastered: false
    },
    {
      id: "v3", word: "species", pos: "n.", meaning: "物种（单复数同形）",
      category: "完形错词", source: "PF01 阅读 M1 Q6",
      example: "Habitat fragmentation poses a severe threat to migratory species that rely on continuous forest corridors.",
      exampleZh: "栖息地破碎化对依赖连续森林廊道的迁徙物种构成了严重威胁。",
      note: "误填成 special。生物学高频词，单复数皆为 species。", starred: true, mastered: false
    },
    {
      id: "v4", word: "demonstrate", pos: "v.", meaning: "证明；论证；演示",
      category: "完形错词", source: "PF01 阅读 M1 Q8",
      example: "Recent archaeological findings demonstrate that early agricultural societies developed complex irrigation networks.",
      exampleZh: "近期的考古发现证明，早期农业社会发展出了复杂的灌溉网络。",
      note: "拼写成 demonstated（漏了 r 且多加了 d）。", starred: false, mastered: false
    },
    {
      id: "v5", word: "gradual", pos: "adj.", meaning: "逐渐的；渐进的",
      category: "完形错词", source: "PF01 阅读 M1 Q9",
      example: "Geologists attribute the canyon's depth to the gradual erosion of sedimentary rock by river currents.",
      exampleZh: "地质学家将峡谷的深度归因于河水对沉积岩的渐进侵蚀。",
      note: "拼写成 grauall（漏了 d，结尾是单 l）。", starred: false, mastered: false
    },
    {
      id: "v6", word: "prevalent", pos: "adj.", meaning: "普遍的；盛行的；流行的",
      category: "完形错词", source: "PF01 阅读 M1 Q13",
      example: "During the medieval period, feudal landownership became increasingly prevalent across Western Europe.",
      exampleZh: "在中世纪时期，封建土地所有制在西欧变得日益普遍。",
      note: "误填成 previewed。托福阅读/写作超高频学术形容词。", starred: true, mastered: false
    },
    {
      id: "v7", word: "paradigm", pos: "n.", meaning: "范式；典范；模式",
      category: "完形错词", source: "PF01 阅读 M1 Q14",
      example: "The discovery of plate tectonics established a new scientific paradigm in modern earth sciences.",
      exampleZh: "板块构造学说的发现为现代地球科学确立了全新的科学范式。",
      note: "拼写成 parament。注意末尾不发音的 g（para-digm）。", starred: true, mastered: false
    },
    {
      id: "v8", word: "hierarchies", pos: "n. (pl.)", meaning: "等级制度；层级体系（单数 hierarchy）",
      category: "完形错词", source: "PF01 阅读 M1 Q16",
      example: "Urbanization reshaped traditional social hierarchies by creating a wealthy merchant class.",
      exampleZh: "城市化通过催生富裕的商人阶层重塑了传统的社会等级制度。",
      note: "拼写成 hieraraccys。注意辅音+y变复数：y → ies。", starred: true, mastered: false
    },
    {
      id: "v9", word: "consolidation", pos: "n.", meaning: "巩固；加强；合并",
      category: "完形错词", source: "PF01 阅读 M1 Q18",
      example: "The consolidation of royal power allowed monarchs to standardize taxation and legal codes.",
      exampleZh: "王权的巩固使君主得以统一税收制度和法律条文。",
      note: "拼写成 consoliations（漏了 d）。词根 solid（稳固）。", starred: true, mastered: false
    },
    {
      id: "v10", word: "authority", pos: "n.", meaning: "权威；权力；官方机构",
      category: "完形错词", source: "PF01 阅读 M1 Q19",
      example: "Local guilds gradually gained the authority to regulate trade standards within medieval towns.",
      exampleZh: "地方行会逐渐获得了在中世纪城镇内规范贸易标准的权力。",
      note: "中世纪历史语境，模考留空。常与 consolidation of authority 搭配。", starred: false, mastered: false
    },
    {
      id: "v11", word: "founding", pos: "n. / adj.", meaning: "建立；创立；创始的",
      category: "完形错词", source: "PF01 阅读 M1 Q20",
      example: "The founding of early European universities fostered systematic scholarship in law and philosophy.",
      exampleZh: "早期欧洲大学的创立促进了法学与哲学领域的系统性学术研究。",
      note: "拼写成 foundion。动词 found（创立）的动名词形式。", starred: false, mastered: false
    },
    {
      id: "v12", word: "became", pos: "v.", meaning: "成为；变得（become 过去式）",
      category: "完形错词", source: "PF01 阅读 M1 Q12",
      example: "As maritime trade expanded, coastal ports became vital hubs for cultural and economic exchange.",
      exampleZh: "随着海上贸易的扩张，沿海港口成为了文化与经济交流的重要枢纽。",
      note: "误填成 behave。看到 be- 前缀时先看后文是否接形容词/名词表语。", starred: false, mastered: false
    },
    {
      id: "v13", word: "example", pos: "n.", meaning: "例子；范例（另注意 help 别拼成 held）",
      category: "完形错词", source: "PF01 阅读 M2 Q1-2",
      example: "Smartphones are a prime example of technologies that help people stay connected across distances.",
      exampleZh: "智能手机是帮助人们跨越距离保持联系的典型技术范例。",
      note: "模考拼写成 examble / held。属于手快笔误（b/p、d/p），提交前需扫一眼。", starred: false, mastered: false
    },

    // 模考高频学术/场景词 (9)
    {
      id: "v14", word: "profound", pos: "adj.", meaning: "深远的；深刻的（= significant）",
      category: "学术高频", source: "PF01 阅读 M1 Q29",
      example: "Microplastic accumulation in oceans may have a profound impact on marine food webs.",
      exampleZh: "海洋中的微塑料累积可能对海洋食物网产生深远影响。",
      note: "本题你做对了！保留作为写作替换 important 的高级词汇。", starred: false, mastered: true
    },
    {
      id: "v15", word: "accommodate", pos: "v.", meaning: "满足（需求）；照顾；容纳",
      category: "学术高频", source: "PF01 阅读 M1 Q27",
      example: "The conference caterers can accommodate various dietary restrictions if notified a week in advance.",
      exampleZh: "如果提前一周通知，会议餐饮服务商可以照顾到各种饮食限制。",
      note: "错题考点：accommodate various dietary restrictions（照顾不同饮食限制）。", starred: true, mastered: false
    },
    {
      id: "v16", word: "dietary restrictions", pos: "n. phr.", meaning: "饮食限制（如素食、过敏等）",
      category: "学术高频", source: "PF01 阅读 M1 Q27",
      example: "Please indicate any dietary restrictions on the workshop registration form before Friday.",
      exampleZh: "请在周五前于研讨会报名表上注明任何饮食限制。",
      note: "校园/公司活动邮件高频词组。", starred: false, mastered: false
    },
    {
      id: "v17", word: "rewilding", pos: "n.", meaning: "再野化（生态恢复，重新引入野生动物）",
      category: "学术高频", source: "PF01 听力 M2 Q8-11",
      example: "Rewilding Yellowstone with gray wolves restored ecological balance by regulating elk populations.",
      exampleZh: "通过向黄石公园重新引入灰狼进行再野化，控制了麋鹿数量并恢复了生态平衡。",
      note: "黄石公园野狼讲座核心主题词。", starred: true, mastered: false
    },
    {
      id: "v18", word: "bystander effect", pos: "n. phr.", meaning: "旁观者效应（心理学）",
      category: "学术高频", source: "PF01 听力 M2 Q12-15",
      example: "According to the bystander effect, individuals are less likely to intervene when many others are present.",
      exampleZh: "根据旁观者效应，当周围有许多其他人在场时，个体伸出援手的可能性会降低。",
      note: "心理学高频讲座主题：周围人越多，个体伸出援手的概率越低。", starred: false, mastered: false
    },
    {
      id: "v19", word: "resilience", pos: "n.", meaning: "韧性；恢复力；适应力",
      category: "学术高频", source: "PF01 听力 M1 Q17-20",
      example: "Strong social networks enhance community resilience during economic downturns and natural disasters.",
      exampleZh: "紧密的社会关系网能增强社区在经济低迷和自然灾害期间的恢复力。",
      note: "Social Capital 讲座词（community resilience 社区韧性）。", starred: false, mastered: false
    },
    {
      id: "v20", word: "tardiness", pos: "n.", meaning: "迟到；拖延",
      category: "学术高频", source: "PF01 口语 Q10",
      example: "Flexible work schedules have been proposed as one way to reduce employee tardiness in large cities.",
      exampleZh: "弹性工作时间被提议作为减少大城市员工迟到率的一种方式。",
      note: "口语 Interview 题目关键词（tardiness amongst workers 员工迟到率）。", starred: true, mastered: false
    },
    {
      id: "v21", word: "staff retention", pos: "n. phr.", meaning: "员工留存率",
      category: "学术高频", source: "PF01 口语 Q11",
      example: "Investing in professional development programs significantly improves long-term staff retention.",
      exampleZh: "投资于职业发展项目能够显著提高长期员工留存率。",
      note: "职场类口语/写作高频搭配（retain v. 保留）。", starred: true, mastered: false
    },
    {
      id: "v22", word: "circulation desk", pos: "n. phr.", meaning: "（图书馆）借还书台 / 流通服务台",
      category: "学术高频", source: "PF01 口语 Q6",
      example: "Students can pick up reserved course textbooks at the main circulation desk near the entrance.",
      exampleZh: "学生可以在入口附近的主借还书台领取预约的课程教材。",
      note: "校园场景高频词，同场还有 reference section（参考书区）。", starred: false, mastered: false
    },

    // 写作易拼错词 (3)
    {
      id: "v23", word: "definitely", pos: "adv.", meaning: "肯定地；明确地",
      category: "写作易拼错", source: "PF01 写作 Email",
      example: "If the department hosts similar academic seminars next semester, I will definitely attend.",
      exampleZh: "如果院系下学期举办类似的学术研讨会，我一定会参加。",
      note: "误拼为 definately。记住词根 finite（有限的）→ de-finite-ly。", starred: true, mastered: false
    },
    {
      id: "v24", word: "resources", pos: "n. (pl.)", meaning: "资源",
      category: "写作易拼错", source: "PF01 写作 Discussion",
      example: "Governments should allocate more financial resources to renewable energy infrastructure on Earth.",
      exampleZh: "政府应当将更多财政资源分配给地球上的可再生能源基础设施。",
      note: "误拼为 recsources（多打了 c）。拆分记忆：re + source + s。", starred: false, mastered: false
    },
    {
      id: "v25", word: "reducing", pos: "v. (-ing)", meaning: "减少；降低",
      category: "写作易拼错", source: "PF01 写作 Discussion",
      example: "Reducing carbon emissions requires coordinated policy action from both developed and developing countries.",
      exampleZh: "减少碳排放需要发达国家和发展中国家采取协调一致的政策行动。",
      note: "误拼为 redecing；同时注意 countries 别打成 counties（县），true 别打成 ture。", starred: false, mastered: false
    }
  ]
};
