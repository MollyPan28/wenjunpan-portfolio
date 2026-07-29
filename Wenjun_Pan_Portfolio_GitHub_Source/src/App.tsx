import { useEffect, useRef, useState } from "react";

type Lang = "zh" | "en";

const copy = {
  zh: {
    nav: ["项目", "教育", "经历", "关于"],
    eyebrow: "潘文珺 · 个人作品集",
    titleA: "用数据理解市场，",
    titleB: "把分析变成决策。",
    intro: "密歇根大学统计学本科生，辅修经济学。这里整理了我的研究、咨询与市场分析项目，以及我如何从资料中发现问题、形成结论。",
    aboutLink: "关于我",
    contact: "查看联系方式",
    work: "代表项目",
    workSub: "这里整理了四个来自学术研究、市场进入、政府咨询和行业研究的项目。点击卡片，可以查看项目背景、我的工作和最终结论。",
    education: "教育经历",
    experience: "经历与实践",
    experienceSub: "除了上面的代表项目，我还参与过教学、咨询、金融研究和校园项目。点击不同类别，可以查看具体经历。",
    method: "我是怎么做项目的",
    about: "关于我",
  },
  en: {
    nav: ["Work", "Education", "Experience", "About"],
    eyebrow: "STATISTICS × BUSINESS RESEARCH × COMMUNICATION",
    titleA: "Turning complexity",
    titleB: "into clear decisions.",
    intro: "I’m Molly Pan, a Statistics student with an Economics minor at the University of Michigan. I look for structure in messy information and turn evidence into decisions people can understand and act on.",
    aboutLink: "About me",
    contact: "Get in touch",
    work: "Explore selected cases",
    workSub: "Each case starts with a real question. Open one to see how I organized evidence, developed a point of view, and delivered the work.",
    education: "Education",
    experience: "Beyond one page",
    experienceSub: "Open a pathway to see how my experiences connect.",
    method: "How I work",
    about: "About",
  },
};

const projects = [
  {
    id: "urop",
    number: "01",
    tag: "ACADEMIC RESEARCH",
    tagZh: "学术研究",
    title: "女性 STEM 身份认同研究",
    titleEn: "Identity & Leadership in Women in STEM",
    question: "身份认同、领导力与学业自我效能之间，究竟存在怎样的关系？",
    questionEn: "How are STEM identity, leadership, and academic self-efficacy connected?",
    fact: "N=62 · 6所院校 · SPSS / R",
    factEn: "N=62 · 6 institutions · SPSS / R",
    theme: "coral",
    contribution: "独立完成研究问题细化、数据清洗、信度检验、相关与回归分析、32页论文、数据可视化、学术海报及成果展汇报。",
    contributionEn: "Independently refined the research questions, cleaned the data, ran reliability, correlation, and regression analyses, wrote a 32-page paper, created the visuals and poster, and presented the work at the symposium.",
    judgment: "STEM身份认同越强，学生的领导力表现通常越突出；结果说明两者存在关联，但不能直接解释因果。",
    judgmentEn: "Stronger STEM identity was associated with stronger leadership; the evidence supports a relationship, not a causal claim.",
    decisionValue: "为女性STEM培养项目设计导师支持、领导力实践与同伴社群提供实证参考。",
    decisionValueEn: "Provides evidence for STEM programs considering mentoring, leadership practice, and peer-community support.",
  },
  {
    id: "upgrad",
    number: "02",
    tag: "MARKET ENTRY",
    tagZh: "市场准入",
    title: "upGrad 美国市场准入",
    titleEn: "U.S. Market Entry for upGrad",
    question: "印度市场已验证的获客模式，进入美国后还能复制多少？",
    questionEn: "How much of upGrad's India acquisition model can translate to the U.S.?",
    fact: "5家竞品 · 波特五力 · 英文汇报",
    factEn: "5 competitors · Five Forces · English presentation",
    theme: "blue",
    contribution: "负责5家美国平台的产品、定价、商业模式、目标客群与定位对标，参与市场结构判断和团队结论整合，并面向项目创始人完成英文汇报。",
    contributionEn: "Owned the five-platform benchmark across product, pricing, business model, target customer, and positioning; contributed to the market-structure assessment and team synthesis; and presented the recommendation to the founder in English.",
    judgment: "印度市场的D2C模式只能部分复制；美国市场的渠道、品牌建设方式与单位经济模型必须本地化。",
    judgmentEn: "The India D2C model was only partially transferable; U.S. channels, brand building, and unit economics required localization.",
    decisionValue: "支持团队将进入重点调整为优先验证雇主合作和B2B需求，再分阶段拓展D2C业务。",
    decisionValueEn: "Supported a phased entry recommendation: validate employer partnerships and B2B demand before selectively expanding D2C.",
  },
  {
    id: "urban",
    number: "03",
    tag: "PUBLIC-SECTOR CONSULTING",
    tagZh: "政府咨询",
    title: "城市建设项目数据治理",
    titleEn: "Urban Project Data Governance",
    question: "如何把跨类型、跨区域资料变成可比较、可追踪的数据基础？",
    questionEn: "How can cross-category, cross-district records become comparable and trackable?",
    fact: "59个项目 · 483条地块 · Excel",
    factEn: "59 projects · 483 land records · Excel",
    theme: "green",
    contribution: "使用Excel整理59个市属高校大修项目并搭建8类设施指标比较表；整合8个行政区、17个大型居住社区的483条地块记录，统一跨区域字段。",
    contributionEn: "Used Excel to structure 59 municipal university renovation projects into eight facility benchmarks and standardized 483 land records across eight districts and 17 large residential communities.",
    judgment: "不同项目与行政区的字段命名、统计口径和建设状态存在差异，直接汇总难以支持横向比较与持续追踪。",
    judgmentEn: "Differences in field names, definitions, and project status made direct cross-project comparison and ongoing tracking unreliable.",
    decisionValue: "形成可横向比较、可持续更新的数据基础，为同类项目评审、地块规划与进度跟踪提供参考。",
    decisionValueEn: "Created a comparable, updateable data foundation for peer review, land-use planning, and progress tracking.",
  },
  {
    id: "markets",
    number: "04",
    tag: "MARKET INTELLIGENCE",
    tagZh: "市场研究",
    title: "基金与科技企业研究支持",
    titleEn: "Fund & Technology Market Intelligence",
    question: "如何把分散的公开信息整理成便于团队复盘与讨论的研究材料？",
    questionEn: "How can fragmented public information become decision-ready research material?",
    fact: "51只基金 · 77家企业 · 6份纪要",
    factEn: "51 funds · 77 companies · 6 briefs",
    theme: "gold",
    contribution: "横向整理20家基金公司旗下51只指数增强基金，交叉核验77家科技企业公开信息，完成6份会议纪要，并独立制作煤炭行业专题材料和晨会分享。",
    contributionEn: "Compared 51 index-enhancement funds across 20 asset managers, cross-checked public information on 77 technology companies, produced six meeting briefs, and independently delivered a coal-sector brief and internal presentation.",
    judgment: "基金和企业信息来源分散，数据口径、更新时间和分类方式并不完全一致，需要交叉核验后才能比较。",
    judgmentEn: "Fund and company information was fragmented across sources with inconsistent definitions, update timing, and classifications, requiring cross-checks before comparison.",
    decisionValue: "将公开信息整理为统一结构，支持团队比较产品表现、识别赛道并沉淀便于晨会复盘的研究材料。",
    decisionValueEn: "Converted public information into a consistent structure for product comparison, sector identification, and discussion-ready market briefs.",
  },
];

const experienceGroups = [
  {
    id: "research",
    number: "01",
    title: "研究与教学",
    en: "RESEARCH & EDUCATION",
    lead: "从提出问题、完成统计检验，到把复杂概念讲清楚。",
    leadEn: "From framing questions and running statistical tests to explaining complex ideas clearly.",
    items: [
      ["2025.08—2026.04", "University of Michigan · UROP", "研究助理", "基于既有项目问卷研究女性 STEM 学生的身份认同、领导力与学业自我效能；完成数据清洗、统计分析、32页论文、学术海报及成果展汇报。"],
      ["2025—至今", "University of Michigan · STATS 250", "Instructional Assistant", "面向100余名本科生支持统计学入门课程教学，通过小组讨论、答疑和作业评阅帮助学生理解概率、统计推断与基础分析思维，并凭工作表现续聘。"],
    ],
    itemsEn: [
      ["2025.08—2026.04", "University of Michigan · UROP", "Research Assistant", "Studied STEM identity, leadership, and academic self-efficacy among women in STEM using an existing program survey; completed data cleaning, statistical analysis, a 32-page paper, an academic poster, and a symposium presentation."],
      ["2025—Present", "University of Michigan · STATS 250", "Instructional Assistant", "Supported an introductory statistics course serving more than 100 undergraduates through small-group instruction, office-hour support, and assignment grading; reappointed based on performance."],
    ],
  },
  {
    id: "consulting",
    number: "02",
    title: "商业与战略",
    en: "BUSINESS & STRATEGY",
    lead: "从市场进入判断，到咨询项目中的数据底座与行业研究。",
    leadEn: "From market-entry decisions to the data foundations and industry research behind consulting work.",
    items: [
      ["2026.06—07", "AperioHub Advisory", "商业分析实习生", "在国际化英文团队中参与 upGrad 美国市场准入项目，完成竞品对标与市场结构分析；结合团队情景测算形成分阶段进入建议，并面向机构创始人完成终期英文汇报。"],
      ["2025.06—08", "上海投资咨询集团", "咨询实习生", "参与高校修缮申报与大型居住社区配套规划项目，将跨类型、跨区域资料整理为可比较的指标表与标准化数据台账，支持项目评审和进度跟踪。"],
      ["2024.09—12", "CAMAL Group", "国际商业战略实习生", "研究目标行业与竞争环境，协助营销与传播策略制定；持续整合研究信息，并以 Excel 向项目负责人提供结构化更新。"],
    ],
    itemsEn: [
      ["2026.06—07", "AperioHub Advisory", "Business Analyst Intern", "Conducted market research and competitive analysis for upGrad’s U.S. market entry strategy; worked in an international, English-speaking team, supported a phased B2B-first recommendation, and delivered the final client presentation to the founder."],
      ["2025.06—08", "Shanghai Investment Consulting Group", "Consulting Intern", "Supported university renovation and large residential-community planning projects by converting cross-category and cross-district records into comparable indicator tables and standardized datasets."],
      ["2024.09—12", "CAMAL Group", "International Business Strategy Intern", "Researched target industries and competitive landscapes, supported marketing and communications strategy, and maintained structured Excel updates for the project lead."],
    ],
  },
  {
    id: "finance",
    number: "03",
    title: "市场与客户运营",
    en: "MARKET & CLIENT OPERATIONS",
    lead: "把公开市场信息与一线客户需求，转化为可比较的研究和准确的服务判断。",
    leadEn: "Connecting public market information with frontline client needs through research and service judgment.",
    items: [
      ["2026.06", "中信证券", "市场拓展部实习生", "整理20家基金公司旗下51只指数增强基金，横向比较规模、阶段收益、跟踪标的与超额收益；交叉核验77家科技企业公开信息，完成6份会议纪要及煤炭板块专题材料。"],
      ["2026.07—08", "中国民生银行田林支行", "网点运营实习生", "日均服务15—20名客户，识别需求并分流至柜台、智能设备或客户经理；为老年客户提供手机银行与自助设备引导，并准确转接个人及对公复杂业务。"],
    ],
    itemsEn: [
      ["2026.06", "CITIC Securities", "Market Development Intern", "Compared 51 index-enhancement funds from 20 asset managers across scale, period returns, benchmarks, and excess returns; verified public information on 77 technology companies and produced six meeting briefs and a coal-sector presentation."],
      ["2026.07—08", "China Minsheng Bank · Tianlin Branch", "Branch Operations Intern", "Served 15–20 customers daily, identified needs, and routed them to counters, self-service devices, or relationship managers; assisted older customers with mobile banking and accurately escalated complex retail and corporate inquiries."],
    ],
  },
  {
    id: "operations",
    number: "04",
    title: "领导力与职业发展",
    en: "LEADERSHIP & DEVELOPMENT",
    lead: "在校园项目与职业导师计划中，训练协作、推进与问题解决。",
    leadEn: "Building collaboration, execution, and problem-solving skills through campus leadership and professional mentorship.",
    items: [
      ["2023—24", "Wake Forest Sustainability Leadership Group", "可持续实验室项目负责人", "推动20余个生物实验室参与可持续运营实践，与实验室负责人协调节能措施和项目执行，积累跨团队沟通与推进经验。"],
      ["2024.10—12", "Accenture × Wake Forest", "Mentoring Program Mentee", "通过咨询顾问的一对一指导与实践项目，了解咨询项目方法、客户沟通、问题解决及数字化转型思路。"],
    ],
    itemsEn: [
      ["2023—24", "Wake Forest Sustainability Leadership Group", "Sustainable Labs Project Lead", "Engaged more than 20 biology laboratories in sustainable operations and coordinated energy-saving practices with laboratory managers, building cross-team communication and implementation experience."],
      ["2024.10—12", "Accenture × Wake Forest", "Mentoring Program Mentee", "Learned consulting methodology, client communication, problem solving, and digital-transformation approaches through one-to-one mentoring and hands-on project work."],
    ],
  },
];

function ProjectPreview({ id, lang }: { id: string; lang: Lang }) {
  const zh = lang === "zh";
  if (id === "urop") {
    return (
      <div className="preview researchPreview">
        <p>{zh ? "女性 STEM 学生研究" : "WOMEN IN STEM RESEARCH"}</p>
        <h4>{zh ? "什么影响学生在 STEM 领域的投入与成长？" : "What shapes students’ engagement and growth in STEM?"}</h4>
        <div className="researchVariables">
          <span>{zh ? "身份认同" : "Identity"}</span><i>→</i><span>{zh ? "领导力" : "Leadership"}</span><i>↔</i><span>{zh ? "学业自我效能" : "Self-efficacy"}</span>
        </div>
        <div className="researchFinding">
          <small>{zh ? "核心发现" : "KEY FINDING"}</small>
          <b>{zh ? "身份认同越强，领导力表现越突出" : "Stronger identity is associated with stronger leadership"}</b>
        </div>
      </div>
    );
  }
  if (id === "upgrad") {
    return (
      <div className="preview transferPreview">
        <p>{zh ? "最终判断" : "ASSESSMENT"}</p>
        <strong>{zh ? <>部分可复制，<br/>但必须本地化</> : <>PARTIALLY<br/>TRANSFERABLE</>}</strong>
        <div><span>{zh ? "课程与合作能力" : "Core capabilities"}</span><i>{zh ? "可迁移" : "transfer"}</i></div>
        <div><span>{zh ? "获客渠道与经济模型" : "Channels & economics"}</span><i>{zh ? "需本地化" : "localize"}</i></div>
      </div>
    );
  }
  if (id === "urban") {
    return (
      <div className="preview urbanPreview">
        <div><b>59</b><span>{zh ? "高校修缮项目" : "UNIVERSITY PROJECTS"}</span><small>{zh ? "8类设施 · 指标比较" : "8 facility types · benchmarks"}</small></div>
        <i />
        <div><b>483</b><span>{zh ? "配套地块" : "LAND RECORDS"}</span><small>{zh ? "8区17社区 · 字段统一" : "8 districts · standardized fields"}</small></div>
        <p>{zh ? "同类项目评审 · 规划与进度跟踪" : "PROJECT REVIEW · PLANNING · PROGRESS TRACKING"}</p>
      </div>
    );
  }
  return (
    <div className="preview intelligencePreview">
      <p>{zh ? "研究支持体系" : "RESEARCH SYSTEM"}</p>
      <div><b>51</b><span>{zh ? "指数增强基金" : "INDEX FUNDS"}</span></div>
      <div><b>77</b><span>{zh ? "科技企业" : "TECH COMPANIES"}</span></div>
      <div><b>06</b><span>{zh ? "会议纪要" : "MARKET BRIEFS"}</span></div>
      <em>{zh ? "公开信息 → 结构化研究材料" : "PUBLIC INFORMATION → STRUCTURED BRIEF"}</em>
    </div>
  );
}

function CaseContent({ id, lang }: { id: string; lang: Lang }) {
  const zh = lang === "zh";
  if (id === "urop") {
    return (
      <>
        <section className="caseHero uropHero">
          <img src="/urop-poster-preview.jpg" alt="UROP poster preview" />
          <div>
            <p>{zh ? "核心发现" : "CORE FINDING"}</p>
            <b>{zh ? "身份认同越强" : "Stronger identity"}</b>
            <span>{zh ? "领导力表现也越突出" : "is associated with stronger leadership"}</span>
            <h3>{zh ? "统计结果支持两者存在显著正向关系" : "The statistical evidence supports a significant positive relationship."}</h3>
          </div>
        </section>
        <section className="caseSection twoCol">
          <div><span>{zh ? "01 / 为什么研究这个问题" : "01 / WHY THIS QUESTION"}</span><h3>{zh ? "从亲身经历出发的研究兴趣" : "A research question grounded in lived experience"}</h3><p>{zh ? "作为女性 STEM 学生，我对 STEM 领域中的归属感、身份认同和领导力发展有直接体会；统计学背景则让我能够用实证方法检验这些心理与教育问题。" : "As a woman in STEM, I have firsthand experience with belonging, identity, and leadership development. My statistics background gave me the tools to examine these educational and psychological questions empirically."}</p></div>
          <div><span>{zh ? "02 / 数据与方法" : "02 / DATA & METHOD"}</span><h3>{zh ? "把既有项目问卷转化为研究问题" : "Turning an existing program survey into a research study"}</h3><p>{zh ? "使用2022年合作项目向工作坊参与者收集的问卷数据，选取 STEM 身份认同、领导力与学业自我效能三个变量，共14个题项；以62名来自6所院校的女性 STEM 学生为样本，完成信度、相关、回归与组间差异分析。" : "Using survey data collected from workshop participants in 2022, I selected 14 items covering STEM identity, leadership, and academic self-efficacy. The sample included 62 women in STEM from six institutions, followed by reliability, correlation, regression, and group-difference analyses."}</p></div>
        </section>
        <section className="findings">
          <article><b>01</b><h4>{zh ? "清晰关系" : "Clear relationship"}</h4><p>{zh ? "越认同自己属于 STEM，学生呈现出的领导力水平通常越高。" : "Students who identified more strongly with STEM also tended to report stronger leadership."}</p></article>
          <article><b>02</b><h4>{zh ? "谨慎解释" : "Careful interpretation"}</h4><p>{zh ? "领导力虽与学业自信有关，但两者同时纳入模型后，未形成独立显著预测。" : "Leadership related to academic confidence, but neither factor independently predicted it when modeled together."}</p></article>
          <article><b>03</b><h4>{zh ? "实践启示" : "Program implication"}</h4><p>{zh ? "STEM 培育项目可通过导师支持、领导力实践和协作社群强化身份发展。" : "STEM programs can strengthen identity through mentoring, leadership practice, and collaborative communities."}</p></article>
        </section>
        <div className="caseActions"><a href="/molly-pan-urop-poster.pdf" target="_blank">{zh ? "查看完整学术海报 ↗" : "View full poster ↗"}</a><a href="/molly-pan-urop-paper.pdf" target="_blank">{zh ? "阅读完整论文 ↗" : "Read full paper ↗"}</a></div>
      </>
    );
  }
  if (id === "upgrad") {
    return (
      <>
        <section className="verdict">
          <p>{zh ? "最终判断" : "FINAL ASSESSMENT"}</p>
          <h3>{zh ? "部分可复制，但必须本地化。" : "Partially transferable."}</h3>
          <span>{zh ? "核心能力可以迁移，但渠道、品牌建立方式与单位经济模型必须本地化。" : "Core capabilities can transfer, but channels, brand building, and unit economics must be localized."}</span>
        </section>
        <section className="transferColumns">
          <article className="yes"><span>{zh ? "可以迁移" : "WHAT CAN TRANSFER"}</span><h4>{zh ? "可以迁移的市场基础" : "Transferable market foundations"}</h4><ul>{(zh ? ["职业提升与再技能培训需求","美国市场的高客单价空间","课程与大学、企业合作的能力","面向成人学习者的数字化交付"] : ["Demand for professional upskilling","Premium pricing potential in the U.S.","University and employer partnerships","Digital delivery for adult learners"]).map(x=><li key={x}>{x}</li>)}</ul></article>
          <article className="no"><span>{zh ? "必须改变" : "WHAT MUST CHANGE"}</span><h4>{zh ? "不能直接复制的印度打法" : "What cannot be copied directly"}</h4><ul>{(zh ? ["依赖顾问销售与投放的 D2C 获客","以低价作为主要差异化的定位","缺少本地品牌与雇主网络时的转化假设","将印度单位经济参数直接外推至美国"] : ["D2C acquisition led by counselors and paid media","Price-led differentiation","Conversion assumptions without local brand or employer networks","Directly extrapolating India unit economics to the U.S."]).map(x=><li key={x}>{x}</li>)}</ul></article>
        </section>
        <section className="caseSection">
          <span>{zh ? "竞争格局" : "COMPETITIVE LANDSCAPE"}</span><h3>{zh ? "5家平台对标之后，问题不只是价格" : "After benchmarking five platforms, price was only part of the problem"}</h3>
          <div className="competitorStrip">
            {["Coursera","Udemy","Springboard","General Assembly","edX"].map((x,i)=><div key={x}><b>0{i+1}</b><span>{x}</span></div>)}
          </div>
          <p className="wideCopy">{zh ? "从产品、定价、商业模式、目标客群与市场定位五个维度比较后发现：美国用户存在付费空间，但头部平台已经积累品牌、大学认证与雇主资源。波特五力分析进一步显示行业竞争、买方议价能力和替代品压力均较高，单纯低价难以形成可持续差异化。" : "Across product, pricing, business model, customer, and positioning, the research found real willingness to pay—but incumbents already hold strong brands, university credentials, and employer relationships. Porter’s Five Forces also indicated intense rivalry, strong buyer power, and many substitutes, making low price an unsustainable differentiator."}</p>
        </section>
        <section className="entryPath">
          <span>{zh ? "建议的进入路径" : "RECOMMENDED ENTRY PATH"}</span>
          <div><b>01</b><h4>{zh ? "雇主合作切入" : "Employer partnerships"}</h4><p>{zh ? "借助企业培训预算和可信背书，降低陌生品牌的获客难度。" : "Use corporate learning budgets and trusted endorsements to reduce acquisition friction."}</p></div>
          <div><b>02</b><h4>{zh ? "企业端先行验证" : "B2B validation"}</h4><p>{zh ? "先验证获客、转化与课程适配，再校准单位经济。" : "Validate acquisition, conversion, and course-market fit before recalibrating unit economics."}</p></div>
          <div><b>03</b><h4>{zh ? "分阶段选择性扩张" : "Selective expansion"}</h4><p>{zh ? "在品牌与本地网络形成后，再选择性拓展个人消费者市场。" : "Expand selectively into D2C only after building local brand and networks."}</p></div>
        </section>
        <p className="sourceNote">{zh ? "说明：财务数字来自团队情景测算，仅用于方向性判断；本人负责竞品分析、结论解读与方案表达，不将模型结果视为经审计事实。" : "Note: Financial figures came from a team scenario model and were used directionally. My contribution focused on benchmarking, interpreting the implications, and communicating the recommendation; the model was not treated as audited fact."}</p>
      </>
    );
  }
  if (id === "urban") {
    return (
      <>
        <section className="caseIntroStatement"><p>THE WORK IN ONE VIEW</p><h3>{zh ? "两条数据工作流，分别服务于“横向评审”和“跨区域追踪”。" : "Two data workstreams supported peer benchmarking and cross-district progress tracking."}</h3></section>
        <section className="workstreams">
          <article><span>WORKSTREAM A</span><b>59</b><h4>{zh ? "市属高校大修项目" : "Municipal university renovation projects"}</h4><p>{zh ? "按宿舍、教学楼、食堂、图书馆等8类设施建立对比表。" : "Built comparison tables across eight facility types, including dormitories, teaching buildings, dining halls, and libraries."}</p><div className="metricTags">{(zh ? ["申报 / 审定金额","核减率","单方造价","均值 / 中位数 / 极值"] : ["Requested / approved cost","Reduction rate","Cost per square meter","Mean / median / range"]).map(x=><i key={x}>{x}</i>)}</div><em>{zh ? "输出 → 同类项目指标参照" : "OUTPUT → PEER PROJECT BENCHMARKS"}</em></article>
          <article><span>WORKSTREAM B</span><b>483</b><h4>{zh ? "大型居住社区配套地块" : "Large residential-community land records"}</h4><p>{zh ? "整合8个行政区、17个大型居住社区，统一跨区域字段。" : "Consolidated records from eight districts and 17 large residential communities into a consistent field structure."}</p><div className="metricTags">{(zh ? ["配套类别","用地性质","建设状态","评估 / 调整建议"] : ["Facility category","Land-use type","Construction status","Assessment / adjustment"]).map(x=><i key={x}>{x}</i>)}</div><em>{zh ? "输出 → 标准化台账与进度跟踪" : "OUTPUT → STANDARDIZED REGISTER & TRACKING"}</em></article>
        </section>
        <section className="governanceFlow">
          <span>MY PROCESS</span>
          {(zh ? ["资料归集","字段清洗","口径统一","公式测算","交叉核验","结构化交付"] : ["Collect records","Clean fields","Align definitions","Calculate metrics","Cross-check","Deliver structure"]).map((x,i)=><div key={x}><b>0{i+1}</b><p>{x}</p></div>)}
        </section>
        <p className="sourceNote">{zh ? "信息边界：仅展示工作方法、分析维度和汇总规模；不展示项目名称、金额、地块编号、内部评价或客户原表。" : "Information boundary: This case shows only the workflow, analytical dimensions, and aggregate scale. Project names, amounts, land identifiers, internal assessments, and client source files are not disclosed."}</p>
      </>
    );
  }
  return (
    <>
      <section className="caseIntroStatement"><p>RESEARCH SYSTEM</p><h3>{zh ? "把不同粒度的公开信息，变成团队能够检索、比较和讨论的材料。" : "Turning public information at different levels of detail into searchable, comparable, discussion-ready research."}</h3></section>
      <section className="researchSystem">
        <article><b>51</b><h4>{zh ? "指数增强基金" : "Index-enhancement funds"}</h4><p>{zh ? "覆盖20家基金公司，横向整理基金规模、1/3/6/12个月收益、跟踪指数及超额收益。" : "Compared fund scale, 1/3/6/12-month returns, benchmark indices, and excess returns across 20 asset managers."}</p></article>
        <article><b>77</b><h4>{zh ? "科技企业" : "Technology companies"}</h4><p>{zh ? "交叉核验主营业务、赛道布局与融资历程，统一信息结构与来源口径。" : "Cross-checked core businesses, sector positioning, and financing histories using a consistent information structure and sourcing standard."}</p></article>
        <article><b>06</b><h4>{zh ? "会议纪要" : "Meeting briefs"}</h4><p>{zh ? "从业务、市场与行业信息中提炼晨会要点，并独立制作煤炭板块专题材料。" : "Synthesized business, market, and industry discussions into concise briefs and independently produced a coal-sector presentation."}</p></article>
      </section>
      <section className="briefFlow">
        {(zh ? ["公开信息检索","结构化归集","横向比较","人工核验","简报与晨会分享"] : ["Search public sources","Structure records","Compare peers","Verify manually","Brief and present"]).map((x,i)=><div key={x}><b>{String(i+1).padStart(2,"0")}</b><span>{x}</span></div>)}
      </section>
      <section className="caseSection twoCol">
        <div><span>VALUE TO THE TEAM</span><h3>{zh ? "更便于横向比较" : "Made comparison easier"}</h3><p>{zh ? "把分散信息整理成统一字段，使同类基金、公司与行业主题能够更快地进行横向比较。" : "Structured fragmented information into consistent fields so funds, companies, and industry themes could be compared more efficiently."}</p></div>
        <div><span>MY CONTRIBUTION</span><h3>{zh ? "从资料到可讨论判断" : "From source material to discussion-ready insight"}</h3><p>{zh ? "除基础整理外，持续提炼值得关注的差异、变化与行业逻辑，并将其转化为会议纪要和专题材料。" : "Beyond data organization, identified meaningful differences, changes, and industry logic, then translated them into meeting briefs and thematic research."}</p></div>
      </section>
      <p className="sourceNote">{zh ? "信息边界：仅展示公开信息的研究流程、比较维度与汇总规模，不展示内部材料或非公开判断。" : "Information boundary: This case shows only the public-information workflow, comparison dimensions, and aggregate scale. Internal materials and non-public judgments are not disclosed."}</p>
    </>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("zh");
  const [activeCase, setActiveCase] = useState<string | null>(null);
  const [openExperience, setOpenExperience] = useState("");
  const [contactOpen, setContactOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const contactRef = useRef<HTMLDivElement>(null);
  const t = copy[lang];
  const unified = lang === "zh" ? {
    eyebrow: "潘文珺 · 个人作品集",
    titleA: "用数据理解市场，",
    titleB: "把分析变成决策。",
    intro: "密歇根大学统计学本科生，辅修经济学。这里整理了我的研究、咨询与市场分析项目，以及我如何从资料中发现问题、形成结论。",
    work: "代表项目",
    workSub: "这里整理了四个来自学术研究、市场进入、政府咨询和行业研究的项目。点击卡片，可以查看项目背景、我的工作和最终结论。",
    proof: [
      ["研究", "从问卷、公开资料与业务数据中寻找答案"],
      ["分析", "比较用户、竞品、行业与项目指标"],
      ["判断", "区分事实、方向性测算与结论边界"],
      ["表达", "用中英文报告、图表与汇报推动沟通"],
    ],
  } : {
    eyebrow: "USER RESEARCH × MARKET ANALYSIS × BUSINESS JUDGMENT",
    titleA: "Understand markets and people through data,",
    titleB: "turn complexity into clear decisions.",
    intro: "I’m Molly Pan, a Statistics student with an Economics minor at the University of Michigan. I combine quantitative research, competitive analysis, and structured communication to extract insight from user, market, and business information—and translate evidence into actionable recommendations.",
    work: "Explore selected cases",
    workSub: "Four project types, one consistent approach: define the question, organize evidence, form a judgment, and communicate it clearly.",
    proof: [
      ["Research", "Investigate questions using surveys, public sources, and business data"],
      ["Analysis", "Compare users, competitors, industries, and project metrics"],
      ["Judgment", "Separate facts, directional estimates, and interpretive limits"],
      ["Communication", "Deliver bilingual reports, visuals, and presentations"],
    ],
  };
  const selected = projects.find(p => p.id === activeCase);
  const projectOrder = ["upgrad", "urop", "urban", "markets"];
  const orderedProjects = projectOrder.map(id => projects.find(p => p.id === id)!);
  const experienceOrder = ["research", "consulting", "finance", "operations"];
  const orderedExperience = experienceOrder.map(id => experienceGroups.find(group => group.id === id)!);
  const selectedNumber = selected ? String(orderedProjects.findIndex(p => p.id === selected.id) + 1).padStart(2, "0") : "";

  useEffect(() => {
    if (!activeCase) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setActiveCase(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", close); };
  }, [activeCase]);

  useEffect(() => {
    if (!contactOpen) return;
    const closeContact = (event: PointerEvent) => {
      if (contactRef.current && !contactRef.current.contains(event.target as Node)) setContactOpen(false);
    };
    document.addEventListener("pointerdown", closeContact);
    return () => document.removeEventListener("pointerdown", closeContact);
  }, [contactOpen]);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("mollypan@umich.edu");
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 1800);
  };

  return (
    <main className={lang}>
      <nav className="nav">
        <a className="brand" href="#top">MP<span>.</span></a>
        <div className="navlinks"><a href="#work">{t.nav[0]}</a><a href="#education">{t.nav[1]}</a><a href="#experience">{t.nav[2]}</a><a href="#about">{t.nav[3]}</a></div>
        <button className="lang" onClick={() => setLang(lang === "zh" ? "en" : "zh")}>{lang === "zh" ? "EN" : "中文"}</button>
      </nav>

      <section className="hero" id="top">
        <div className="heroCopy">
          <p className="eyebrow">{unified.eyebrow}</p>
          <h1><span>{unified.titleA}</span><br/><em>{unified.titleB}</em></h1>
          <p className="intro">{unified.intro}</p>
          <div className="actions">
            <a
              className="primary"
              href={lang === "zh" ? "/molly-pan-resume-zh.pdf" : "/Wenjun_Pan_Resume.pdf"}
              download={lang === "zh" ? "潘文珺-简历.pdf" : "Wenjun_Pan_Resume.pdf"}
            >
              {lang === "zh" ? "下载简历（PDF）↓" : "Download Resume (PDF) ↓"}
            </a>
            <div className="contactMenu" ref={contactRef}>
              <button className="secondary contactTrigger" type="button" aria-expanded={contactOpen} aria-controls="contact-card" onClick={() => setContactOpen(open => !open)}>
                {t.contact}
              </button>
              <span className="contactHoverHint">{lang === "zh" ? "邮箱 · LinkedIn" : "Email · LinkedIn"}</span>
              {contactOpen && <aside className="contactCard" id="contact-card">
                <div className="contactCardHead">
                  <div><small>{lang === "zh" ? "联系方式" : "CONTACT"}</small><h3>{lang === "zh" ? "联系我" : "Let’s connect"}</h3></div>
                  <button type="button" aria-label={lang === "zh" ? "关闭联系方式" : "Close contact card"} onClick={() => setContactOpen(false)}>×</button>
                </div>
                <p>{lang === "zh" ? "想进一步了解我的项目，或者有合适的实习与全职机会，都欢迎联系我。" : "Open to conversations about market research, business analysis, and international opportunities."}</p>
                <div className="contactRow"><span>{lang === "zh" ? "邮箱" : "Email"}</span><b>mollypan@umich.edu</b><button type="button" onClick={copyEmail}>{emailCopied ? (lang === "zh" ? "已复制 ✓" : "Copied ✓") : (lang === "zh" ? "复制" : "Copy")}</button></div>
                <a className="contactRow" href="https://www.linkedin.com/in/wenjun-pan-673047334" target="_blank" rel="noreferrer"><span>LinkedIn</span><b>{lang === "zh" ? "查看个人主页" : "View profile"}</b><i>↗</i></a>
                <div className="contactLocation"><span>{lang === "zh" ? "所在地" : "Location"}</span><b>{lang === "zh" ? "上海 / 安娜堡" : "Shanghai / Ann Arbor"}</b></div>
              </aside>}
            </div>
          </div>
          <p className="resumeNote">{lang === "zh" ? "一页概览我的教育背景、专业经历、研究项目与技术技能。" : "A one-page overview of my education, professional experience, research, and technical skills."}</p>
        </div>
        <div className="portraitCard"><img src="/molly-research.jpg" alt="Molly Pan presenting her research poster"/><div><strong>{lang === "zh" ? "2026 本科生研究成果展" : "2026 UROP Research Symposium"}</strong><span>{lang === "zh" ? "密歇根大学 · 安娜堡" : "University of Michigan · Ann Arbor"}</span></div></div>
      </section>

      <section className="section work" id="work">
        <div className="sectionHead"><p>01 / WORK</p><div><h2>{unified.work}</h2><span>{unified.workSub}</span></div></div>
        <div className="caseGrid">
          {orderedProjects.map((p, index) => <button key={p.id} className={`caseCard ${p.theme}`} onClick={() => setActiveCase(p.id)}><ProjectPreview id={p.id} lang={lang}/><div className="caseCardBody"><div><span>{String(index + 1).padStart(2, "0")}</span><b>{lang === "zh" ? p.tagZh : p.tag}</b></div><h3>{lang === "zh" ? p.title : p.titleEn}</h3><p>{lang === "zh" ? p.question : p.questionEn}</p><footer><span>{lang === "zh" ? p.fact : p.factEn}</span><b>{lang === "zh" ? "查看项目 ↗" : "Open case ↗"}</b></footer></div></button>)}
        </div>
      </section>

      <section className="section education" id="education">
        <div className="sectionHead"><p>02 / EDUCATION</p><div><h2>{t.education}</h2></div></div>
        <div className="schools">
          <article><span>2025.01—2027.05</span><i className="um">M</i><div><small>ANN ARBOR, MICHIGAN</small><h3>University of Michigan</h3><b>{lang === "zh" ? "统计学理学学士 · 经济学辅修 · GPA 3.84" : "B.S. in Statistics · Minor in Economics · GPA 3.84"}</b><p>{lang === "zh" ? "课程涵盖概率论、理论统计、调查设计与抽样、应用广义线性模型及中级微观经济学；担任 STATS 250 教学助理，并参与 UROP 本科研究项目。" : "Coursework includes probability, theoretical statistics, survey design and sampling, applied generalized linear models, and intermediate microeconomics. I also serve as a STATS 250 Instructional Assistant and participate in the UROP research program."}</p></div></article>
          <article><span>2023.08—2024.12</span><i className="wf">WF</i><div><small>WINSTON-SALEM, NORTH CAROLINA</small><h3>Wake Forest University</h3><b>{lang === "zh" ? "统计学方向学习经历 · GPA 3.98" : "Statistics coursework · GPA 3.98"}</b><p>{lang === "zh" ? "在跨学科通识环境中建立统计与定量分析基础；参与咨询导师项目、国际商业战略实习，并负责校园可持续实验室项目。" : "Built a foundation in statistics and quantitative analysis within an interdisciplinary liberal-arts environment; joined a consulting mentorship program, completed an international business strategy internship, and led a campus sustainable-labs project."}</p></div></article>
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="sectionHead light"><p>03 / EXPERIENCE</p><div><h2>{t.experience}</h2><span>{t.experienceSub}</span></div></div>
        <div className="experienceGrid">
          {orderedExperience.map(group => {
            const open = openExperience === group.id;
            const items = lang === "zh" ? group.items : group.itemsEn;
            return <article key={group.id} className={open ? "experienceCard open" : "experienceCard"}>
              <button onClick={() => setOpenExperience(open ? "" : group.id)} aria-expanded={open}><span>{group.number}</span><div><small>{group.en}</small><h3>{lang === "zh" ? group.title : group.en}</h3><p>{lang === "zh" ? group.lead : group.leadEn}</p><em className="expandHint">{open ? (lang === "zh" ? "点击收起" : "Click to collapse") : (lang === "zh" ? "点击展开经历" : "Click to view experience")}</em></div><b>{open ? "−" : "+"}</b></button>
              <div className="experienceDetail">{items.map(item => <div key={item[1]+item[2]}><span>{item[0]}</span><div><h4>{item[1]}</h4><b>{item[2]}</b><p>{item[3]}</p></div></div>)}</div>
            </article>;
          })}
        </div>
      </section>

      <section className="section method">
        <div className="sectionHead"><p>04 / PROCESS</p><div><h2>{t.method}</h2><span>{lang === "zh" ? "我会使用 AI 提高资料整理和表达效率，但分析、核验与最终判断由我完成。" : "AI improves speed; judgment, verification, and communication remain human responsibilities."}</span></div></div>
        <div className="methodRail">{(lang === "zh" ? [["01","先弄清问题","明确要回答什么、结果给谁看，以及现有信息能够支持怎样的结论。"],["02","整理资料","汇总问卷、公开资料或业务数据，统一口径，并检查缺失、矛盾和异常信息。"],["03","分析并形成结论","根据问题选择统计分析、竞品比较或指标分析，并区分事实、推测和仍需验证的部分。"],["04","把结果讲清楚","根据使用场景整理成图表、报告、研究海报或汇报材料，让读者快速看懂重点和依据。"]] : [["01","Define the question","Clarify the audience, business objective, and information boundary before translating an open-ended problem into comparable variables, metrics, and hypotheses."],["02","Organize evidence","Gather surveys, public sources, and business data, then use Excel, R, and SPSS to clean, verify, and structure the evidence."],["03","Form a judgment","Use statistical testing, competitive benchmarking, and metric comparison while separating facts, directional estimates, and conclusions that require caution."],["04","Deliver clearly","Choose visuals, reports, research posters, or presentations to make the evidence, key message, and next steps easy to understand."]]).map(x=><article key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div>
      </section>

      <section className="about" id="about">
        <div className="aboutPhoto"><img src="/molly-life.jpg" alt="Molly Pan"/></div>
        <div><p className="eyebrow">05 / ABOUT</p><h2>{t.about}</h2><p>{lang === "zh" ? "我一直对人的选择和社会行为感兴趣。大学里的心理学、哲学和历史课程，让我接触到不同的思考方式，也逐渐把这份兴趣延伸到市场洞察、用户研究和咨询。" : "I am grateful for the liberal-arts education I received in college. Courses in psychology, philosophy, and history introduced me to different ways of thinking and helped me realize that what truly interests me is not only numbers, but also the people, choices, and social behavior behind them."}</p><p>{lang === "zh" ? "统计学则给了我一套验证想法的工具。无论是研究女性 STEM 学生，还是分析市场和竞品，我都喜欢先把问题理清，再用数据寻找证据，最后把结论讲明白。未来，我希望继续把对人的理解、定量分析和清晰表达结合起来。" : "Statistics provides the research tools for this interest. After encountering the subject, I found that it suited the way I think and helped me test intuition and understand uncertainty. After entering the University of Michigan, I chose Statistics as my major and continued studying Economics, a subject I first encountered in high school. I now hope to combine social-science questions, statistical analysis, and clear communication to understand markets and users more deeply and help teams form evidence-based, actionable judgments."}</p><div className="skills"><span>{lang === "zh" ? "定量研究" : "Quantitative Research"}</span><span>{lang === "zh" ? "市场研究" : "Market Research"}</span><span>{lang === "zh" ? "竞品分析" : "Competitive Analysis"}</span><span>{lang === "zh" ? "问卷分析" : "Survey Analysis"}</span><span>R / SPSS</span><span>Excel / PowerPoint</span></div><a className="professionalLink" href="https://www.linkedin.com/in/wenjun-pan-673047334" target="_blank" rel="noreferrer">{lang === "zh" ? "查看 LinkedIn 主页" : "View LinkedIn profile"} <span>↗</span></a></div>
      </section>

      {selected && <div className="caseModal" role="dialog" aria-modal="true" aria-label={lang === "zh" ? selected.title : selected.titleEn}><button className="backdrop" onClick={() => setActiveCase(null)} aria-label={lang === "zh" ? "关闭" : "Close"}/><article className="casePanel"><header><div><span>{selectedNumber} / {lang === "zh" ? selected.tagZh : selected.tag}</span><h2>{lang === "zh" ? selected.title : selected.titleEn}</h2><p>{lang === "zh" ? selected.question : selected.questionEn}</p></div><button onClick={() => setActiveCase(null)} aria-label={lang === "zh" ? "关闭" : "Close"}>×</button></header><section className="caseSummary"><article><span>{lang === "zh" ? "我的工作" : "MY WORK"}</span><p>{lang === "zh" ? selected.contribution : selected.contributionEn}</p></article><article><span>{lang === "zh" ? "关键判断" : "KEY JUDGMENT"}</span><p>{lang === "zh" ? selected.judgment : selected.judgmentEn}</p></article><article><span>{lang === "zh" ? "决策价值" : "DECISION VALUE"}</span><p>{lang === "zh" ? selected.decisionValue : selected.decisionValueEn}</p></article></section><CaseContent id={selected.id} lang={lang}/></article></div>}

      <footer className="siteFooter"><strong>MOLLY PAN © 2026</strong><span>{lang === "zh" ? "项目内容经概括与匿名化处理。" : "Project content has been summarized and anonymized."}</span><a href="#top">{lang === "zh" ? "返回顶部 ↑" : "BACK TO TOP ↑"}</a></footer>
    </main>
  );
}
