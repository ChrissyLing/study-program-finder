/* global window, document, fetch, localStorage */

const $ = (selector) => document.querySelector(selector)
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector))

function isEn () {
  return window.SPF_I18N?.getLang?.() === 'en'
}

function hasCjk (str) {
  return /[\u4e00-\u9fff]/.test(String(str || ''))
}

const I18N_DICT = {
  zh: {
    'brand.label': '选校索引',
    'nav.aria': '主功能导航',
    'nav.browse': '浏览项目',
    'nav.assessment': '背景评估',
    'nav.ppp': '性价比',
    'nav.favorites': '收藏',
    'nav.compare': '对比',
    'header.help': '说明',
    'header.sources': '来源',
    'masthead.prefix': 'UK · US · HK · SG · 共',
    'masthead.suffix': '个项目',
    'masthead.cycle': '2027 FALL · 27届申请季',
    'mobile.fitCheck': '去评估 →',
    'search.label': '搜索项目',
    'search.placeholder': '搜索项目 / 院校 / 城市…',
    'toolbar.mobileFilters': '筛选与排序',
    'toolbar.mobileFiltersOpen': '收起筛选',
    'toolbar.closingSoon': '临近截止',
    'toolbar.savedOnly': '仅看收藏',
    'toolbar.reset': '重置',
    'toolbar.track': '方向',
    'view.table': '表格',
    'view.cards': '卡片',
    'sort.keyAria': '排序字段',
    'sort.dirAria': '排序方向',
    'sort.qs': 'QS 排名',
    'sort.usnews': 'US 排名',
    'sort.ppp': '性价比 (PPP)',
    'sort.tuition': '学费',
    'sort.duration': '学制',
    'sort.deadline': '申请截止',
    'sort.fit': '匹配分档',
    'sort.name': '项目名',
    'sort.asc': '升序',
    'sort.desc': '降序',
    'assess.panelTitle': '申请者档案与匹配评估',
    'assess.panelDesc': '填一次档案，自动得到每个项目的 Reach / Match / Safety 分档，附理由说明。结果仅保存在本机。',
    'assess.secBasic': '基础背景',
    'assess.secBasicDesc': '尽量按实际情况填写；本工具不连接后端，也不会输出录取概率。',
    'assess.localBadge': '本地浏览器保存',
    'assess.schoolTier': '本科院校层级',
    'assess.schoolName': '学校名称（选填）',
    'assess.schoolNamePh': '例如：复旦大学 / Nottingham / HKU',
    'assess.major': '本科专业背景',
    'assess.secAcademic': '学术与标化',
    'assess.gpaMode': 'GPA 制式',
    'assess.ukClass': '英制等级',
    'assess.ielts': '雅思总分',
    'assess.toefl': '托福总分',
    'assess.langPh': '至少填 IELTS 或 TOEFL 其一',
    'assess.gre': 'GRE（选填）',
    'assess.gmat': 'GMAT（选填）',
    'assess.softLevel': '软背景强弱',
    'assess.targetDir': '目标方向（可多选）',
    'assess.targetReg': '目标地区（可多选）',
    'assess.runBtn': '保存并评估',
    'assess.saveBtn': '仅保存档案',
    'assess.clearBtn': '清空档案',
    'assess.localFoot': '档案与评估结果仅保存在本机。',
    'assess.statusTitle': '评估状态',
    'assess.tierNoteTitle': '关于分档',
    'assess.tierNoteBody': 'Reach / Match / Safety 只用于辅助排序与理解门槛，不代表真实录取概率。语言、GPA、截止、学费等仍以官网为准。',
    'assess.autoLoadTitle': '档案自动载入',
    'assess.autoLoadBody': '下次打开页面会自动回填你这里填的内容，但匹配结果不会自动恢复，需要手动点击“保存并评估”。',
    'tier.C9': 'C9',
    'tier.985': '985',
    'tier.211': '211',
    'tier.dom1': '双非一本',
    'tier.dom2': '双非普通',
    'tier.os100': '海本（QS 前 100）',
    'tier.os300': '海本（QS 100-300）',
    'tier.os300p': '海本（QS 300+）',
    'tier.other': '其他',
    'major.biz': '商科',
    'major.econ': '经济学',
    'major.math': '数学 / 统计',
    'major.cs': 'CS / 工科',
    'major.hum': '文社科',
    'major.art': '艺术 / 设计 / 表演',
    'major.other': '其他',
    'gpa.40': '4.0 制',
    'gpa.100': '百分制',
    'gpa.uk': '英制等级',
    'soft.basic': '基础',
    'soft.balanced': '均衡',
    'soft.strong': '突出',
    'ppp.top5Title': '性价比 TOP 5',
    'ppp.top5Desc': '学费换算到人民币后 ÷ QS 声望分；数值越低代表“每单位声望”花费越少。',
    'ppp.sortBtn': '按性价比排序',
    'col.program': '项目与院校',
    'col.qs': 'QS',
    'col.us': 'US',
    'col.tuition': '学费',
    'col.duration': '学制',
    'col.language': '语言',
    'col.deadline': '申请截止',
    'col.tier': '定位 / 性价比',
    'col.actions': '操作',
    'notice.label': '数据声明：',
    'notice.body': '学费 / 语言 / GPA / 截止等以学校官网为准（缺失字段明确标注）；匹配分档仅辅助排序，不构成录取预测；收藏、对比与档案仅保存在当前浏览器。',
    'footer.desc': '纯前端静态索引 · 数据来源于学校官网公开页与公开汇率 API。',
    'footer.help': '使用说明',
    'footer.sources': '字段来源',
    'footer.verify': '申请前请以学校官网为准',
    'scrollTop.aria': '回到顶部',
    'modal.close': '关闭',
    'modal.noteLabel': '说明：',
    'modal.noteBody': '收藏、对比、背景评估均仅保存在当前浏览器；学费、语言、截止等请以项目官网为准。',
    'modal.footerHint': '支持收藏与加入对比（最多 4 个同屏比较）。',
    'modal.officialSite': '打开官网 →',
    'help.title': '使用说明',
    'help.sub': '先浏览项目，再按需评估、收藏和对比。',
    'help.p1Title': '背景评估：',
    'help.p1Body': '保存或自动载入档案后，需手动点击「保存并评估」，页面才会显示 Reach / Match / Safety 结果。',
    'help.p2Title': '收藏与对比：',
    'help.p2Body': '支持在表格、卡片、详情页中收藏或加入对比（最多 4 个项目，使用 sticky 首列横向对比关键字段）。',
    'help.p3Title': '截止筛选：',
    'help.p3Body': '顶部「临近截止」筛选未来 45 天内截止或仍处于 Rolling 阶段的项目。',
    'help.p4Title': '学费与汇率：',
    'help.p4Body': '切换到「¥ RMB」时按公开 API 参考中间价折算学费，具体以学校官网与缴费时实际汇率为准。',
    'help.p5Title': '性价比 PPP：',
    'help.p5Body': '学费换算为人民币后除以 QS 声望分（220 − 排名）；数值越低代表“每单位声望”花费越少。',
    'help.disclaimerTitle': '数据声明',
    'help.disclaimerBody': '页面不连接后端服务；数据来自本地静态 JSON。若某字段缺失，会直接显示“数据缺失”，不会为了完整而补造。',
    'sources.title': '字段来源清单',
    'sources.sub': '用于追踪字段来源与复核日期。',
    'favModal.title': '收藏项目',
    'favModal.sub': '仅保存在当前浏览器。',
    'cmpModal.title': '项目对比',
    'cmpModal.sub': '同屏并列展示关键字段；最多 4 个项目。'
  },
  en: {
    'brand.label': 'Program Index',
    'nav.aria': 'Primary Navigation',
    'nav.browse': 'Browse',
    'nav.assessment': 'Fit Check',
    'nav.ppp': 'Value (PPP)',
    'nav.favorites': 'Saved',
    'nav.compare': 'Compare',
    'header.help': 'Guide',
    'header.sources': 'Sources',
    'masthead.prefix': 'UK · US · HK · SG ·',
    'masthead.suffix': 'Curated Programs',
    'masthead.cycle': '2027 FALL · ADMISSIONS CYCLE',
    'mobile.fitCheck': 'Fit Check →',
    'search.label': 'Search programs',
    'search.placeholder': 'Search program, university, or city...',
    'toolbar.mobileFilters': 'Filters',
    'toolbar.mobileFiltersOpen': 'Hide Filters',
    'toolbar.closingSoon': 'Closing Soon',
    'toolbar.savedOnly': 'Saved Only',
    'toolbar.reset': 'Reset',
    'toolbar.track': 'Track',
    'view.table': 'Table',
    'view.cards': 'Cards',
    'sort.keyAria': 'Sort by',
    'sort.dirAria': 'Sort direction',
    'sort.qs': 'QS Rank',
    'sort.usnews': 'US News Rank',
    'sort.ppp': 'Value (PPP)',
    'sort.tuition': 'Tuition',
    'sort.duration': 'Duration',
    'sort.deadline': 'Deadline',
    'sort.fit': 'Fit Tier',
    'sort.name': 'Program Name',
    'sort.asc': 'Asc',
    'sort.desc': 'Desc',
    'assess.panelTitle': 'Applicant Profile & Fit Check',
    'assess.panelDesc': 'Enter your academic profile once to compute Reach / Match / Safety tiers locally in your browser.',
    'assess.secBasic': 'Academic Background',
    'assess.secBasicDesc': 'Client-side heuristic only — does not transmit data or predict exact admission odds.',
    'assess.localBadge': 'Saved Locally',
    'assess.schoolTier': 'Undergraduate Institution Tier',
    'assess.schoolName': 'University Name (Optional)',
    'assess.schoolNamePh': 'e.g. Fudan / Nottingham / HKU',
    'assess.major': 'Undergraduate Major',
    'assess.secAcademic': 'Grades & Standardized Tests',
    'assess.gpaMode': 'GPA Scale',
    'assess.ukClass': 'UK Honours Class',
    'assess.ielts': 'IELTS Overall',
    'assess.toefl': 'TOEFL iBT',
    'assess.langPh': 'Enter IELTS or TOEFL',
    'assess.gre': 'GRE (Optional)',
    'assess.gmat': 'GMAT (Optional)',
    'assess.softLevel': 'Experience & Research',
    'assess.targetDir': 'Target Tracks (Multi-select)',
    'assess.targetReg': 'Target Regions (Multi-select)',
    'assess.runBtn': 'Save & Evaluate',
    'assess.saveBtn': 'Save Profile Only',
    'assess.clearBtn': 'Clear Profile',
    'assess.localFoot': 'Profile and results stay strictly in this browser.',
    'assess.statusTitle': 'Evaluation Status',
    'assess.tierNoteTitle': 'About Fit Tiers',
    'assess.tierNoteBody': 'Reach / Match / Safety tiers help structure your shortlist and check hard thresholds; always verify official criteria.',
    'assess.autoLoadTitle': 'Auto-Loaded Profile',
    'assess.autoLoadBody': 'Your saved inputs auto-fill on return, while match tiers require clicking "Save & Evaluate" to run.',
    'tier.C9': 'C9 League',
    'tier.985': '985 University',
    'tier.211': '211 University',
    'tier.dom1': 'Tier-1 Non-211',
    'tier.dom2': 'Other Domestic',
    'tier.os100': 'Overseas (QS Top 100)',
    'tier.os300': 'Overseas (QS 100–300)',
    'tier.os300p': 'Overseas (QS 300+)',
    'tier.other': 'Other',
    'major.biz': 'Business',
    'major.econ': 'Economics',
    'major.math': 'Mathematics / Statistics',
    'major.cs': 'CS / Engineering',
    'major.hum': 'Humanities & Social Sciences',
    'major.art': 'Art / Design',
    'major.other': 'Other',
    'gpa.40': '4.0 Scale',
    'gpa.100': '100-Point Scale',
    'gpa.uk': 'UK Honours',
    'soft.basic': 'Basic',
    'soft.balanced': 'Balanced',
    'soft.strong': 'Strong',
    'ppp.top5Title': 'Value Top 5',
    'ppp.top5Desc': 'Tuition converted to CNY divided by QS prestige score; lower indicates stronger value per prestige point.',
    'ppp.sortBtn': 'Sort by Value',
    'col.program': 'Program & University',
    'col.qs': 'QS',
    'col.us': 'US',
    'col.tuition': 'Tuition',
    'col.duration': 'Duration',
    'col.language': 'Language',
    'col.deadline': 'Deadline',
    'col.tier': 'Tier / Value',
    'col.actions': 'Actions',
    'notice.label': 'Disclaimer:',
    'notice.body': 'Tuition, language, GPA, and deadlines follow official university pages (missing fields are marked TBD); fit tiers are heuristic only; saved items stay in your browser.',
    'footer.desc': 'Static client-side index · Sourced from official program pages & public FX API.',
    'footer.help': 'Guide',
    'footer.sources': 'Sources',
    'footer.verify': 'Verify on official admissions pages',
    'scrollTop.aria': 'Back to top',
    'modal.close': 'Close',
    'modal.noteLabel': 'Note:',
    'modal.noteBody': 'Saved lists, comparisons, and fit checks stay local to this browser; verify official requirements before applying.',
    'modal.footerHint': 'Save or compare up to 4 programs side by side.',
    'modal.officialSite': 'Official Site →',
    'help.title': 'User Guide',
    'help.sub': 'Browse programs first, then run Fit Check, save, and compare.',
    'help.p1Title': 'Fit Check: ',
    'help.p1Body': 'After saving or auto-loading your profile, click "Save & Evaluate" to display Reach / Match / Safety tiers.',
    'help.p2Title': 'Save & Compare: ',
    'help.p2Body': 'Bookmark programs or add up to 4 to the side-by-side comparison table with a sticky first column.',
    'help.p3Title': 'Closing Soon: ',
    'help.p3Body': 'Filters programs with upcoming deadlines within 45 days or currently open on Rolling Admissions.',
    'help.p4Title': 'Tuition & FX: ',
    'help.p4Body': 'Switching to "¥ CNY" converts tuition using reference mid-market exchange rates from a public API.',
    'help.p5Title': 'Value (PPP): ',
    'help.p5Body': 'CNY-equivalent tuition divided by QS prestige score (220 − rank); lower means better cost-to-prestige ratio.',
    'help.disclaimerTitle': 'Data Policy',
    'help.disclaimerBody': 'No backend is used; data comes from static JSON. Missing fields are explicitly shown as TBD without fabrication.',
    'sources.title': 'Data Sources & Verification Log',
    'sources.sub': 'Tracking official field provenance and verification dates.',
    'favModal.title': 'Saved Programs',
    'favModal.sub': 'Stored locally in this browser.',
    'cmpModal.title': 'Program Comparison',
    'cmpModal.sub': 'Compare key admissions metrics side by side (up to 4 programs).'
  }
}

function t (key) {
  const lang = isEn() ? 'en' : 'zh'
  return I18N_DICT[lang]?.[key] ?? I18N_DICT.zh[key] ?? key
}

const REGION_LABELS = {
  UK: '英国',
  US: '美国',
  HongKong: '香港',
  Singapore: '新加坡'
}

const REGION_LABELS_EN = {
  UK: 'UK',
  US: 'US',
  HongKong: 'Hong Kong',
  Singapore: 'Singapore'
}

const REGION_SHORT_LABELS = {
  UK: 'UK',
  US: 'US',
  HongKong: 'HK',
  Singapore: 'SG'
}

function getRegionLabel (region) {
  if (isEn()) return REGION_LABELS_EN[region] || region || '—'
  return REGION_LABELS[region] || region || '—'
}

const DIRECTION_OPTIONS = [
  { value: 'BA', label: '商业分析', labelEn: 'Business Analytics', keywords: ['business analytics', 'msba', 'mban', '商业分析', 'analytics and business'] },
  { value: 'Finance', label: 'Finance', labelEn: 'Finance', keywords: ['finance', 'mfin', 'financial', '金融', 'quantitative finance'] },
  { value: 'MKT', label: 'MKT', labelEn: 'Marketing', keywords: ['marketing', 'mkt', '市场营销', '数字营销', '品牌营销', 'brand management'] },
  { value: 'Management', label: 'Management', labelEn: 'Management', keywords: ['management', 'strategy', 'management science', '管理', '战略', 'mba'] },
  { value: 'Economics', label: 'Economics', labelEn: 'Economics', keywords: ['economics', 'econ', '经济'] },
  { value: 'MIS', label: 'MIS', labelEn: 'MIS', keywords: ['mis', 'mism', 'information systems', 'business information systems', '资讯系统', '信息系统'] },
  { value: 'CS', label: '计算机', labelEn: 'Computer Science', keywords: ['computer science', 'computing', 'software engineering', 'informatics', 'cyber security', '计算机', '计算机科学', '软件工程', 'msc computer', 'ms computer', 'meng computer', 'artificial intelligence', 'machine learning', 'deep learning', 'robotics'] },
  { value: 'DataScience', label: '数据科学', labelEn: 'Data Science', keywords: ['data science', 'big data', 'statistical science', 'statistics', '数据科学', '大数据', 'analytics'] },
  { value: 'Media', label: '传媒 / 媒体', labelEn: 'Media & Comm', keywords: ['media', 'communication', 'communications', 'journalism', 'film', 'digital media', 'creative industries', '传媒', '传播', '新闻', '公共关系', 'public relations', 'advertising'] },
  { value: 'HCI', label: '交互 / 设计', labelEn: 'HCI & Design', keywords: ['human-computer', 'hci', 'interaction design', 'ux design', 'user experience', 'design informatics', '人机交互', '交互设计'] },
  { value: 'Law', label: '法律', labelEn: 'Law', keywords: ['law', 'legal', 'llm', 'juris', '法学', '法律', '知识产权法', 'international law', 'commercial law', 'corporate law'] },
  { value: 'Education', label: '教育', labelEn: 'Education', keywords: ['education', 'teaching', 'pedagogy', 'curriculum', 'tesol', 'tefl', '教育', '教育学', '师范', 'master of education', 'm.ed', 'ma education', 'ms.ed', 'med programme', 'med program'] }
]

const TAG_EN_MAP = {
  '经济/泛商': 'Econ & Biz'
}

function translateTagLabel (tag) {
  if (!isEn()) return tag
  return TAG_EN_MAP[tag] || tag
}

function getDirectionLabel (option) {
  return isEn() ? (option.labelEn || option.label) : option.label
}

function inferProgramTags (program) {
  const explicit = Array.isArray(program?.program?.tags) ? [...program.program.tags] : []
  const text = [
    program?.program?.name_en,
    program?.program?.name_zh,
    program?.program?.summary_zh
  ].filter(Boolean).join(' ').toLowerCase()

  const inferred = []
  DIRECTION_OPTIONS.forEach((option) => {
    if (option.keywords.some((keyword) => text.includes(keyword.toLowerCase()))) {
      inferred.push(option.value)
    }
  })
  return [...new Set([...explicit, ...inferred])]
}

const TARGET_REGION_OPTIONS = [
  { value: 'UK', label: 'UK' },
  { value: 'US', label: 'US' },
  { value: 'HongKong', label: 'HK' },
  { value: 'Singapore', label: 'SG' }
]

const STORAGE_KEYS = {
  profile: 'study-program-finder.saas.profile.v1',
  profileLegacy: 'study-program-finder.phase4.assessment',
  favorites: 'study-program-finder.saas.favorites.v1',
  compare: 'study-program-finder.saas.compare.v1',
  viewMode: 'study-program-finder.saas.view-mode.v1'
}

function getExperienceDisclaimer () {
  return isEn()
    ? 'Heuristic reference only, not official admissions data.'
    : '经验性参考，非官方数据，仅供决策参考'
}

function getSoftBackgroundHelper (level) {
  const zh = {
    basic: '基础：经历较少，默认按较弱软背景估计。',
    balanced: '均衡：有一定相关经历，默认按中档软背景估计。',
    strong: '突出：有多段强相关经历或更强科研 / 头部平台经历，默认按强软背景估计。'
  }
  const en = {
    basic: 'Basic: limited relevant internships or research.',
    balanced: 'Balanced: solid relevant internships or project experience.',
    strong: 'Strong: multiple relevant top-tier internships or research publications.'
  }
  const map = isEn() ? en : zh
  return map[level] || map.balanced
}

const INSTITUTION_TIER_SCORES = {
  C9: 100,
  985: 88,
  211: 75,
  双非一本: 62,
  双非普通: 52,
  '海本(QS前100)': 88,
  '海本(QS100-300)': 75,
  '海本(QS300+)': 62,
  其他: 52
}

const UK_GPA_CLASS_SCORES = {
  'First Class': 88,
  '2:1': 78,
  '2:2': 68
}

const ELITE_SCHOOL_KEYWORDS = ['清华', '北京大学', '北大', '复旦', '上海交通', '上交', '浙江大学', '浙大', '中国科学技术大学', '中科大', '南京大学', '南大', '中国人民大学', '人大', '上海财经', '中央财经', '对外经济贸易', '香港大学', '香港中文大学', '香港科技大学']

const DEADLINE_SOON_DAYS = 45

const state = {
  programs: [],
  currentModalProgramId: null,
  currentMessageTimer: null,
  latestAssessmentResults: new Map(),
  hasEvaluated: false,
  pppFilters: {
    regions: new Set(),
    tiers: new Set(),
    directions: new Set()
  },
  filters: {
    q: '',
    regions: new Set(),
    tags: new Set(),
    sortKey: 'qs',
    sortDir: 'asc',
    onlyFavorites: false,
    deadlineSoon: false,
    viewMode: loadViewMode()
  },
  favorites: loadIdArray(STORAGE_KEYS.favorites),
  compareIds: loadIdArray(STORAGE_KEYS.compare),
  profileBundle: loadProfileBundle(),
  currentView: 'browse',
  tagsExpanded: false,
  userToggledViewMode: false,
  mobileFiltersOpen: false
}

const APP_VIEWS = ['browse', 'assessment', 'ppp', 'favorites', 'compare']

function getViewFromHash () {
  const match = location.hash.match(/^#\/([a-z]+)/)
  const name = match?.[1]
  return APP_VIEWS.includes(name) ? name : 'browse'
}

function navigateTo (view) {
  if (!APP_VIEWS.includes(view)) return
  const next = view === 'browse' ? '' : `#/${view}`
  if (location.hash === next || (view === 'browse' && (location.hash === '' || location.hash === '#'))) {
    syncAppView()
    return
  }
  location.hash = next
}

function setupBrowseToolbar () {
  if ($('#view-browse-toolbar')) return
}

function getViewShellsHtml () {
  const en = isEn()
  return {
    assessment: `
      <div class="space-y-4">
        <div class="border-b border-paper-200 pb-3">
          <div class="font-editorial italic text-[22px] text-ink-950">${en ? 'Applicant Profile & Fit Check' : 'Applicant Profile & Assessment'}</div>
          <p class="mt-1 text-[13px] text-ink-600">${en ? 'Enter your profile and click "Save & Evaluate" to display Reach / Match / Safety tiers across all programs.' : '填写档案后点击「保存并评估」，浏览页会同步显示 Reach / Match / Safety 分档。'}</p>
        </div>
        <div id="assessment-page-slot"></div>
      </div>
    `,
    ppp: `
      <div class="space-y-4">
        <div class="border-b border-paper-200 pb-3">
          <div class="font-editorial italic text-[22px] text-ink-950">Tuition Value Index (PPP)</div>
          <p class="mt-1 text-[13px] text-ink-600">${en ? 'Tuition converted to CNY divided by QS prestige score; lower is better value. Tiers: S / A / B / C.' : '学费换算人民币后 ÷ QS 声望分，数值越低越划算；全库分档为 S / A / B / C。'}</p>
        </div>
        <div class="rounded-[4px] border border-paper-200 bg-ivory p-4 space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-[13px] font-semibold uppercase tracking-wider text-ink-700">${en ? 'Filters' : '筛选条件'}</div>
            <button id="ppp-filter-reset" type="button" class="ed-btn px-3 py-1 text-[13px]">${en ? 'Reset' : '重置'}</button>
          </div>
          <div class="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            <div>
              <div class="text-[13px] font-semibold text-ink-700">${en ? 'Region' : '地区'}</div>
              <div id="ppp-filter-regions" class="mt-1.5 flex flex-wrap gap-1.5"></div>
            </div>
            <div>
              <div class="text-[13px] font-semibold text-ink-700">${en ? 'PPP Tier' : 'PPP 档位'}</div>
              <div id="ppp-filter-tiers" class="mt-1.5 flex flex-wrap gap-1.5"></div>
            </div>
          </div>
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-[13px] font-semibold text-ink-700">${en ? 'Track / Discipline' : '专业 / 方向'}</div>
              <span id="ppp-filter-directions-hint" class="text-[12px] text-ink-500">${en ? 'Multi-select' : '可多选'}</span>
            </div>
            <div id="ppp-filter-directions" class="mt-1.5 flex flex-wrap gap-1.5"></div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 border-t border-paper-200 pt-2.5 text-[13px] text-ink-600">
            <div>${en ? 'Includes programs with both verified tuition and QS ranking.' : '提示：仅统计学费与 QS 均完整、可计算 PPP 的项目。'}</div>
            <div class="tabular-nums rounded-[3px] border border-paper-200 bg-paper-100 px-2.5 py-0.5 text-[12px] font-medium text-ink-800">${en ? 'Matched:' : '命中'} <span id="ppp-filter-count">—</span>${en ? '' : ' 个'}</div>
          </div>
        </div>
        <div id="ppp-page-slot" class="space-y-3.5"></div>
      </div>
    `,
    favorites: `
      <div class="rounded-[4px] border border-paper-200 bg-ivory p-5">
        <div class="border-b border-paper-200 pb-3">
          <h2 class="font-editorial italic text-[22px] text-ink-950">${en ? 'Saved Programs' : 'Saved Favorites'}</h2>
          <p class="mt-1 text-[13px] text-ink-600">${en ? 'Bookmarked programs (saved locally in this browser)' : '已收藏项目（仅保存在当前浏览器）'}</p>
        </div>
        <div id="favorites-page-body" class="mt-4 space-y-3"></div>
      </div>
    `,
    compare: `
      <div class="rounded-[4px] border border-paper-200 bg-ivory p-5">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-paper-200 pb-3">
          <div>
            <h2 class="font-editorial italic text-[22px] text-ink-950">Program Comparison</h2>
            <p class="mt-1 text-[13px] text-ink-600">${en ? 'Compare up to 4 programs side by side' : '最多并列对比 4 个项目'}</p>
          </div>
          <button id="compare-clear-page" type="button" class="ed-btn px-3 py-1.5 text-[13px]">${en ? 'Clear Queue' : '清空队列'}</button>
        </div>
        <div id="compare-page-body" class="mt-4"></div>
      </div>
    `
  }
}

function setupViewShells () {
  const main = $('main')
  const app = $('#app')
  if (!main || !app || $('#view-browse')) return

  const shells = getViewShellsHtml()

  Object.entries(shells).forEach(([name, html]) => {
    const shell = document.createElement('div')
    shell.id = `view-${name}`
    shell.className = 'app-view hidden space-y-5'
    shell.innerHTML = html
    main.insertBefore(shell, app)
  })

  const browse = document.createElement('div')
  browse.id = 'view-browse'
  browse.className = 'app-view space-y-4'
  app.parentNode.insertBefore(browse, app)
  browse.appendChild(app)

  const panel = $('#assessment-panel')
  const slot = $('#assessment-page-slot')
  if (panel && slot) {
    const summary = panel.querySelector('summary')
    if (summary) summary.remove()
    panel.open = true
    panel.classList.remove('overflow-hidden')
    slot.appendChild(panel)
  }

  const ppp = $('#ppp-highlight')
  if (ppp) {
    ppp.classList.remove('hidden')
    $('#ppp-page-slot')?.appendChild(ppp)
  }
}

function refreshViewShellsCopy () {
  const shells = getViewShellsHtml()
  const panel = $('#assessment-panel')
  const ppp = $('#ppp-highlight')
  const oldSlot = $('#assessment-page-slot')
  const oldPppSlot = $('#ppp-page-slot')
  if (panel && oldSlot && panel.parentElement === oldSlot) document.body.appendChild(panel)
  if (ppp && oldPppSlot && ppp.parentElement === oldPppSlot) document.body.appendChild(ppp)

  Object.entries(shells).forEach(([name, html]) => {
    const el = $(`#view-${name}`)
    if (el) el.innerHTML = html
  })

  if (panel) $('#assessment-page-slot')?.appendChild(panel)
  if (ppp) $('#ppp-page-slot')?.appendChild(ppp)

  const root = $('#view-ppp')
  if (root) {
    delete root.dataset.pppBound
    bindPppPageFilters()
  }
  $('#compare-clear-page')?.addEventListener('click', () => $('#compare-clear')?.click())
}

function setupViewLayout () {
  setupBrowseToolbar()
  setupViewShells()
}

function syncAppView () {
  const view = getViewFromHash()
  state.currentView = view

  APP_VIEWS.forEach((name) => {
    const el = $(`#view-${name}`)
    if (el) el.classList.toggle('hidden', name !== view)
  })

  $('#view-browse-toolbar')?.classList.toggle('hidden', view !== 'browse')

  $$('[data-nav-view]').forEach((btn) => {
    const active = btn.getAttribute('data-nav-view') === view
    btn.classList.toggle('nav-tab--active', active)
    btn.setAttribute('aria-current', active ? 'page' : 'false')
  })

  if (view === 'favorites') renderFavoritesPage()
  if (view === 'compare') {
    renderComparePage()
    bindScrollShells($('#view-compare'))
  }
  if (view === 'ppp') {
    renderPppHighlight()
    bindPppPageFilters()
    renderPppPageFilters()
    renderPppPageList()
    bindScrollShells($('#view-ppp'))
  }
  if (view === 'browse') {
    apply()
    scrollBrowseListIntoView()
  }

  window.scrollTo({ top: 0, behavior: 'auto' })
}

let browseListScrolledOnce = false

function scrollBrowseListIntoView () {
  if (browseListScrolledOnce || state.currentView !== 'browse') return
  const table = $('#table-view')
  if (!table) return
  const top = table.getBoundingClientRect().top
  if (top < window.innerHeight * 0.65) {
    browseListScrolledOnce = true
    return
  }
  browseListScrolledOnce = true
  table.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function renderFavoritesPage () {
  const container = $('#favorites-page-body')
  if (!container) return
  const en = isEn()
  if (!state.favorites.length) {
    container.innerHTML = `<div class="rounded-[4px] border border-dashed border-paper-200 bg-paper-50 p-6 text-[13px] text-ink-600">${en ? 'No saved programs yet. Bookmark any program from the table or cards view.' : '当前还没有收藏项目。可在浏览页表格或卡片中点击收藏。'}</div>`
    return
  }
  container.innerHTML = state.favorites.map((id) => {
    const program = getProgramById(id)
    if (!program) return ''
    return `
      <div class="rounded-[4px] border border-paper-200 bg-paper-50 p-4">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div class="min-w-0">
            <div class="text-[15px] font-semibold text-ink-950">${escapeHtml(getProgramPrimaryTitle(program))}</div>
            ${!en ? renderProgramNameEn(program, 'mt-0.5 text-[13px] text-[#4D4450]') : ''}
            <div class="mt-1 text-[13px] text-ink-600">${escapeHtml(getProgramUniCity(program))} · ${escapeHtml(getRegionLabel(program.region))}</div>
          </div>
          <div class="flex flex-wrap gap-2 shrink-0">
            <button type="button" data-action="open-detail" data-id="${escapeHtml(program.id)}" class="ed-btn px-3 py-1.5 text-[13px]">${en ? 'Details' : '查看详情'}</button>
            <button type="button" data-action="toggle-compare" data-id="${escapeHtml(program.id)}" class="ed-btn px-3 py-1.5 text-[13px]">${escapeHtml(isCompared(program.id) ? (en ? 'Remove Compare' : '移出对比') : (en ? 'Add Compare' : '加入对比'))}</button>
            <button type="button" data-action="toggle-favorite" data-id="${escapeHtml(program.id)}" class="ed-btn px-3 py-1.5 text-[13px] text-brand-700">${en ? 'Remove' : '取消收藏'}</button>
          </div>
        </div>
      </div>
    `
  }).join('')
}

function renderComparePage () {
  const container = $('#compare-page-body')
  if (!container) return
  const modalBody = $('#compare-modal-body')
  if (!modalBody) return
  renderCompareModalBody()
  container.innerHTML = modalBody.innerHTML
}

function setupViewNavigation () {
  document.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-nav-view]')
    if (!btn) return
    event.preventDefault()
    navigateTo(btn.getAttribute('data-nav-view'))
  })
  window.addEventListener('hashchange', syncAppView)
}

function escapeHtml (str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function isFiniteNumber (value) {
  return typeof value === 'number' && Number.isFinite(value)
}

function toNumberOrNull (value) {
  if (value === null || value === undefined || value === '') return null
  const num = Number(value)
  return Number.isFinite(num) ? num : null
}

function loadJson (key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed === null || parsed === undefined ? fallback : parsed
  } catch {
    return fallback
  }
}

function saveJson (key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function getDefaultProfileState () {
  return {
    schoolTier: '双非普通',
    schoolName: '',
    major: '商科',
    gpaMode: '4.0',
    gpaValue: '',
    gpaUkClass: '2:1',
    ielts: '',
    toefl: '',
    gre: '',
    gmat: '',
    softLevel: 'balanced',
    targetDirections: [],
    targetRegions: []
  }
}

function loadProfileBundle () {
  const fallback = {
    savedAt: null,
    data: getDefaultProfileState()
  }
  const stored = loadJson(STORAGE_KEYS.profile, null)
  if (stored && stored.data) {
    return {
      savedAt: stored.savedAt || null,
      data: normalizeProfileState(stored.data)
    }
  }

  const legacy = loadJson(STORAGE_KEYS.profileLegacy, null)
  if (legacy) {
    return {
      savedAt: null,
      data: normalizeProfileState(legacy)
    }
  }

  return fallback
}

function normalizeProfileState (raw) {
  const fallback = getDefaultProfileState()
  return {
    ...fallback,
    ...raw,
    softLevel: raw?.softLevel || fallback.softLevel,
    targetDirections: Array.isArray(raw?.targetDirections) ? raw.targetDirections : fallback.targetDirections,
    targetRegions: Array.isArray(raw?.targetRegions) ? raw.targetRegions : fallback.targetRegions
  }
}

function saveProfileState (nextState) {
  const bundle = {
    savedAt: new Date().toISOString(),
    data: normalizeProfileState(nextState)
  }
  state.profileBundle = bundle
  saveJson(STORAGE_KEYS.profile, bundle)
  saveJson(STORAGE_KEYS.profileLegacy, bundle.data)
  renderProfileStorageStatus()
  return bundle
}

function clearProfileState () {
  localStorage.removeItem(STORAGE_KEYS.profile)
  localStorage.removeItem(STORAGE_KEYS.profileLegacy)
  state.profileBundle = {
    savedAt: null,
    data: getDefaultProfileState()
  }
  state.latestAssessmentResults = new Map()
  state.hasEvaluated = false
  renderProfileStorageStatus()
}

function loadIdArray (key) {
  const parsed = loadJson(key, [])
  return Array.isArray(parsed) ? parsed.filter(Boolean) : []
}

function saveFavorites () {
  saveJson(STORAGE_KEYS.favorites, state.favorites)
}

function saveCompareIds () {
  saveJson(STORAGE_KEYS.compare, state.compareIds)
}

function loadViewMode () {
  if (typeof window !== 'undefined' && window.innerWidth < 768) return 'cards'
  return localStorage.getItem(STORAGE_KEYS.viewMode) === 'cards' ? 'cards' : 'table'
}

function saveViewMode (mode) {
  localStorage.setItem(STORAGE_KEYS.viewMode, mode)
}

function formatSavedTime (iso) {
  const en = isEn()
  if (!iso) return en ? 'Not saved' : '未保存'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return en ? 'Saved' : '已保存'
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

function showAppMessage (message, tone = 'brand') {
  const el = $('#app-message')
  if (!el) return
  const toneMap = {
    brand: 'border-brand-100 bg-brand-50 text-ink-950',
    warn: 'border-[#DFCEAE] bg-[#F6EFE0] text-[#7A561E]',
    danger: 'border-[#DFB3AE] bg-[#F7E3E1] text-[#8E2A23]'
  }
  el.className = `mb-3.5 rounded-[4px] border px-4 py-3 text-[14px] ${toneMap[tone] || toneMap.brand}`
  el.textContent = message
  el.classList.remove('hidden')
  window.clearTimeout(state.currentMessageTimer)
  state.currentMessageTimer = window.setTimeout(() => el.classList.add('hidden'), 3600)
}

function parseDateMs (value) {
  if (!value) return null
  const m = String(value).match(/(\d{4})-(\d{2})-(\d{2})/)
  if (!m) return null
  const d = new Date(`${m[1]}-${m[2]}-${m[3]}T23:59:59`)
  return Number.isNaN(d.getTime()) ? null : d.getTime()
}

function getProgramDeadlineMs (program) {
  const rounds = Array.isArray(program?.deadline?.rounds) ? program.deadline.rounds : []
  const future = []
  const past = []
  const now = Date.now()
  rounds.forEach((round) => {
    const ms = parseDateMs(round?.end)
    if (!ms) return
    if (ms >= now) future.push(ms)
    else past.push(ms)
  })
  if (future.length) return Math.min(...future)
  if (past.length) return Math.max(...past)
  return null
}

function getDeadlineUrgency (program) {
  const text = `${program?.deadline?.cycle_label || ''} ${program?.deadline?.note || ''}`
  const isRolling = /rolling/i.test(text)
  const ms = getProgramDeadlineMs(program)
  const now = Date.now()
  if (ms && ms >= now) {
    const days = Math.ceil((ms - now) / 86400000)
    if (days <= 14) return { kind: 'soon', days }
    if (days <= DEADLINE_SOON_DAYS) return { kind: 'near', days }
    return { kind: 'far', days }
  }
  if (ms && ms < now) return { kind: 'past', days: Math.ceil((now - ms) / 86400000) }
  if (isRolling) return { kind: 'rolling' }
  return { kind: 'unknown' }
}

function normalizeProgram (program) {
  const nameZh = program?.program?.name_zh || program?.program?.name_en || '未命名项目'
  const nameEn = String(program?.program?.name_en || '').trim()
  const uniZh = program?.university?.name_zh || program?.university?.name_en || '未命名学校'
  const uniEn = String(program?.university?.name_en || '').trim() || uniZh
  const region = program?.region || '—'
  const tags = inferProgramTags(program)
  const haystack = [
    program?.id,
    nameZh,
    nameEn,
    uniZh,
    uniEn,
    program?.city,
    program?.country,
    region,
    program?.program?.summary_zh,
    ...tags
  ].filter(Boolean).join(' ').toLowerCase()

  const deadlineMs = getProgramDeadlineMs(program)
  const urgency = getDeadlineUrgency(program)

  return {
    ...program,
    __name: nameZh,
    __nameZh: nameZh,
    __nameEn: nameEn || nameZh,
    __uni: uniZh,
    __uniZh: uniZh,
    __uniEn: uniEn,
    __regionLabel: REGION_LABELS[region] || region,
    __tags: tags,
    __haystack: haystack,
    __deadlineMs: deadlineMs,
    __urgency: urgency
  }
}

function getProgramPrimaryTitle (program) {
  return isEn() ? (program.__nameEn || program.__nameZh) : program.__nameZh
}

function getProgramUniName (program) {
  return isEn() ? (program.__uniEn || program.__uniZh) : program.__uniZh
}

function getProgramUniCity (program) {
  const city = program.city || (isEn() ? 'City TBD' : '城市未知')
  return `${getProgramUniName(program)} · ${city}`
}

function renderProgramNameEn (program, className = 'mt-0.5 text-[12px] leading-snug text-[#544B56]') {
  if (isEn()) return ''
  const nameEn = program?.__nameEn
  if (!nameEn || nameEn === program?.__nameZh) return ''
  return `<div class="${className}">${escapeHtml(nameEn)}</div>`
}

function getProgramById (id) {
  return state.programs.find((program) => program.id === id) || null
}

function makePill (text, tone = 'neutral') {
  const toneCls = {
    neutral: 'bg-paper-100 text-ink-700 border-paper-200',
    brand: 'bg-[#F4E6E0] text-[#9B3522] border-[#DFBFB4]',
    warn: 'bg-[#F5EFE0] text-[#855D1E] border-[#DFCEAE]',
    danger: 'bg-[#F7E3E1] text-[#8E2A23] border-[#DFB3AE]',
    reach: 'bg-[#F4E6E0] text-[#9B3522] border-[#DFBFB4]',
    success: 'bg-[#E8EDDF] text-[#3D5A36] border-[#C5D1B8]',
    tierTop: 'bg-[#F4E6E0] text-[#9B3522] border-[#DFBFB4]',
    tierHigh: 'bg-paper-100 text-ink-950 border-paper-300',
    tierMid: 'bg-[#F5EFE0] text-[#855D1E] border-[#DFCEAE]',
    tierAccessible: 'bg-[#E8EDDF] text-[#3D5A36] border-[#C5D1B8]'
  }
  return `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border px-2 py-0.5 text-[12px] font-semibold ${toneCls[tone] || toneCls.neutral}">${escapeHtml(text)}</span>`
}

function normalizeDifficultyLabel (rawLabel) {
  const label = String(rawLabel || '').trim()
  if (!label) return '数据缺失'
  if (label.includes('冲刺') || label.includes('高') || label.includes('难') || label === 'top') return '冲刺'
  if (label.includes('匹配') || label.includes('中') || label === 'mid' || label === 'high') return '匹配'
  if (label.includes('保底') || label.includes('低') || label.includes('稳') || label === 'accessible') return '保底'
  return label
}

function makeDifficultyBadge (rawLabel) {
  const en = isEn()
  const label = normalizeDifficultyLabel(rawLabel)
  if (label === '冲刺') return makePill(en ? 'Competitive' : '冲刺', 'reach')
  if (label === '匹配') return makePill(en ? 'Target' : '匹配', 'warn')
  if (label === '保底') return makePill(en ? 'Accessible' : '保底', 'success')
  return makePill(en && label === '数据缺失' ? 'TBD' : label, 'neutral')
}

function makeQsBadge (qs) {
  const rank = qs?.rank
  if (!isFiniteNumber(rank)) return '<span class="text-[12px] text-ink-500">—</span>'
  if (rank <= 15) return `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border border-[#DDD4C9] bg-[#EFEAE0] px-2.5 py-0.5 tabular-nums text-[13px] font-semibold text-[#29202D]">#${rank}</span>`
  if (rank <= 50) return `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border border-[#D9D0C8] bg-[#FAF8F3] px-2.5 py-0.5 tabular-nums text-[13px] font-semibold text-[#29202D]">#${rank}</span>`
  return `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border border-[#D9D0C8] bg-transparent px-2.5 py-0.5 tabular-nums text-[13px] font-medium text-[#544B56]">#${rank}</span>`
}

function makeUsNewsBadge (program) {
  if (program?.region !== 'US') return '<span class="text-[12px] text-ink-500">—</span>'
  const rank = program?.university?.us_rank?.rank
  if (!isFiniteNumber(rank)) return `<span class="text-[12px] text-ink-500">${isEn() ? 'TBD' : '待核实'}</span>`
  if (rank <= 15) return `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border border-[#DDD4C9] bg-[#EFEAE0] px-2.5 py-0.5 tabular-nums text-[13px] font-semibold text-[#29202D]">US #${rank}</span>`
  if (rank <= 30) return `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border border-[#D9D0C8] bg-[#FAF8F3] px-2.5 py-0.5 tabular-nums text-[13px] font-semibold text-[#29202D]">US #${rank}</span>`
  return `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border border-[#D9D0C8] bg-transparent px-2.5 py-0.5 tabular-nums text-[13px] font-medium text-[#544B56]">US #${rank}</span>`
}

function makeSelectivityTierBadge (program) {
  const en = isEn()
  const toneMap = {
    top: [en ? 'Top Tier' : '顶尖梯队', 'tierTop'],
    high: [en ? 'Selective' : '高门槛', 'tierHigh'],
    mid: [en ? 'Moderate' : '中等竞争', 'tierMid'],
    accessible: [en ? 'Accessible' : '门槛友好', 'tierAccessible']
  }
  const mapped = toneMap[program?.selectivity_tier]
  if (mapped) return makePill(mapped[0], mapped[1])
  return makeDifficultyBadge(program?.difficulty_label?.label)
}

function formatDuration (duration) {
  const en = isEn()
  if (!duration || duration.value === null || duration.value === undefined) return en ? 'TBD' : '待核实'
  if (en) {
    const val = Number(duration.value)
    const unit = String(duration.unit || '').toLowerCase()
    if (unit === 'months' || unit === 'month') return `${duration.value} mo`
    if (unit === 'years' || unit === 'year') return `${duration.value} ${val === 1 ? 'yr' : 'yrs'}`
    if (unit === 'semesters' || unit === 'semester') return `${duration.value} ${val === 1 ? 'term' : 'terms'}`
    return `${duration.value}${duration.unit ? ` ${duration.unit}` : ''}`
  }
  const unitMap = { months: '个月', month: '个月', year: '年', years: '年', semesters: '学期' }
  return `${duration.value}${unitMap[duration.unit] || duration.unit || ''}`
}

function formatTuitionPlain (tuition) {
  if (!tuition || !isFiniteNumber(Number(tuition.amount))) return isEn() ? 'TBD' : '数据缺失'
  return `${String(tuition.currency || '').toUpperCase()} ${Number(tuition.amount).toLocaleString('en-US')}`
}

function renderTuitionDisplay (tuition, options = {}) {
  if (window.FXUI?.renderTuitionDisplay) return window.FXUI.renderTuitionDisplay(tuition, options)
  return `<div class="text-sm font-semibold text-ink-950">${escapeHtml(formatTuitionPlain(tuition))}</div>`
}

function summarizeDeadline (deadline) {
  if (window.DeadlineUI?.summarize) return window.DeadlineUI.summarize(deadline)
  return isEn() ? 'TBD' : '数据缺失'
}

const FALLBACK_TO_CNY = {
  USD: 7.1,
  CNY: 1,
  GBP: 9.4,
  EUR: 7.7,
  HKD: 0.91,
  SGD: 5.3,
  AUD: 4.7,
  JPY: 0.046,
  KRW: 0.0052,
  CAD: 5.2
}

function getTuitionCny (program) {
  const amount = program?.tuition?.amount
  const currency = String(program?.tuition?.currency || '').toUpperCase()
  if (!isFiniteNumber(Number(amount)) || !currency) return null
  const amt = Number(amount)
  if (window.FXUI?.getMeta) {
    const meta = window.FXUI.getMeta()
    if (meta?.rates && Number.isFinite(meta.rates.CNY) && Number.isFinite(meta.rates[currency])) {
      return amt * (meta.rates.CNY / meta.rates[currency])
    }
  }
  const rate = FALLBACK_TO_CNY[currency]
  return rate ? amt * rate : null
}

function getValueIndex (program) {
  const rank = program?.qs?.rank
  if (!isFiniteNumber(rank)) return null
  const cny = getTuitionCny(program)
  if (!isFiniteNumber(cny) || cny <= 0) return null
  const prestige = Math.max(10, 220 - rank)
  return cny / prestige
}

function precomputePppRanks () {
  const indices = state.programs
    .map((program) => ({ id: program.id, idx: getValueIndex(program) }))
    .filter((item) => isFiniteNumber(item.idx))
    .sort((a, b) => a.idx - b.idx)

  const idToTier = new Map()
  const total = indices.length
  indices.forEach((item, position) => {
    const pct = total > 1 ? position / (total - 1) : 0
    let tier
    if (pct <= 0.2) tier = 'S'
    else if (pct <= 0.5) tier = 'A'
    else if (pct <= 0.8) tier = 'B'
    else tier = 'C'
    idToTier.set(item.id, { tier, position: position + 1, total, valueIndex: item.idx })
  })

  state.programs.forEach((program) => {
    program.__ppp = idToTier.get(program.id) || null
  })
}

const PPP_TIER_STYLES = {
  S: { labelZh: 'PPP S · 顶尖', labelEn: 'PPP S · Top', cls: 'border-[#C5D1B8] bg-[#E8EDDF] text-[#3D5A36]' },
  A: { labelZh: 'PPP A · 较优', labelEn: 'PPP A · Strong', cls: 'border-[#C5D1B8] bg-[#F1F4EC] text-[#3D5A36]' },
  B: { labelZh: 'PPP B · 一般', labelEn: 'PPP B · Fair', cls: 'border-paper-200 bg-paper-100 text-ink-700' },
  C: { labelZh: 'PPP C · 偏贵', labelEn: 'PPP C · Pricey', cls: 'border-[#DFCEAE] bg-[#F5EFE0] text-[#855D1E]' }
}

function getPppTierLabel (tier) {
  const style = PPP_TIER_STYLES[tier]
  if (!style) return `PPP ${tier}`
  return isEn() ? style.labelEn : style.labelZh
}

function renderPppBadge (program, compact = false) {
  const ppp = program?.__ppp
  if (!ppp) return ''
  const style = PPP_TIER_STYLES[ppp.tier]
  if (!style) return ''
  const label = getPppTierLabel(ppp.tier)
  const size = compact ? 'text-[12px] px-2 py-0.5' : 'text-[12px] px-2.5 py-0.5'
  const title = isEn()
    ? `Tuition ÷ QS prestige rank: #${ppp.position} of ${ppp.total}`
    : `基于学费 ÷ QS 启发式：排名 ${ppp.position}/${ppp.total}`
  return `<span class="inline-flex items-center gap-1 whitespace-nowrap rounded-[3px] border tabular-nums ${style.cls} ${size} font-medium" title="${escapeHtml(title)}">${escapeHtml(label)}</span>`
}

function renderPppPlainText (program) {
  const ppp = program?.__ppp
  if (!ppp) return `<span class="text-[12px] text-ink-500">${isEn() ? 'PPP N/A' : 'PPP 待计算'}</span>`
  const label = getPppTierLabel(ppp.tier)
  const title = isEn()
    ? `Tuition ÷ QS prestige rank: #${ppp.position} of ${ppp.total}`
    : `基于学费 ÷ QS 启发式：排名 ${ppp.position}/${ppp.total}`
  return `<span class="tabular-nums text-[12px] text-ink-600" title="${escapeHtml(title)}">${escapeHtml(label)}</span>`
}

function renderDeadlineBadge (program) {
  const urgency = program?.__urgency
  const en = isEn()
  if (!urgency) return ''
  if (urgency.kind === 'soon') return `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border border-[#DFBFB4] bg-[#F4E6E0] px-2 py-0.5 tabular-nums text-[12px] font-semibold text-[#A2331E]">${en ? `${urgency.days}d left` : `${urgency.days}天内`}</span>`
  if (urgency.kind === 'near') return `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border border-[#DFCEAE] bg-[#F5EFE0] px-2 py-0.5 tabular-nums text-[12px] font-semibold text-[#855D1E]">${en ? `${urgency.days}d left` : `${urgency.days}天`}</span>`
  if (urgency.kind === 'rolling') return '<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border border-[#D9D0C8] bg-[#EFEAE0] px-2 py-0.5 tabular-nums text-[12px] font-medium text-[#645B63]">Rolling</span>'
  if (urgency.kind === 'past') return `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border border-[#D9D0C8] bg-[#EFEAE0] px-2 py-0.5 text-[12px] font-medium text-[#645B63]">${en ? 'Closed' : '已截止'}</span>`
  return ''
}

function formatConciseLanguage (program) {
  const ielts = program?.language_requirement?.ielts?.overall
  const toefl = program?.language_requirement?.toefl_ibt?.overall
  if (ielts && toefl) {
    return `
      <div class="tabular-nums text-[13.5px] font-medium text-ink-900">IELTS ${escapeHtml(ielts)}</div>
      <div class="mt-0.5 tabular-nums text-[12px] text-ink-600">TOEFL ${escapeHtml(toefl)}</div>
    `
  }
  if (ielts) return `<div class="tabular-nums text-[13.5px] font-medium text-ink-900">IELTS ${escapeHtml(ielts)}</div>`
  if (toefl) return `<div class="tabular-nums text-[13.5px] font-medium text-ink-900">TOEFL ${escapeHtml(toefl)}</div>`
  return `<span class="text-[13px] text-ink-500">${isEn() ? 'TBD' : '待核实'}</span>`
}

function getEnglishCareerTracks (program) {
  const tags = Array.isArray(program?.__tags) ? program.__tags : []
  const map = {
    BA: 'Business Analytics & Decision Science',
    DataScience: 'Data Science & Quantitative Modeling',
    Finance: 'Finance, Risk & Investment Management',
    Economics: 'Economic Analysis, Policy & Consulting',
    MKT: 'Marketing Analytics & Brand Strategy',
    Management: 'Strategy, Consulting & General Management',
    MIS: 'Information Systems & Product Analytics',
    CS: 'Software Engineering, AI & Computing',
    Media: 'Digital Media, Communications & Content Strategy',
    HCI: 'UX Research, HCI & Product Design',
    Law: 'Legal Practice, Corporate & International Law',
    Education: 'Education Leadership, Pedagogy & EdTech'
  }
  const tracks = tags.map((tag) => map[tag]).filter(Boolean)
  if (tracks.length) return tracks.slice(0, 3).join('; ')
  return 'Refer to official program career outcomes page.'
}

function getEmploymentSummary (program) {
  if (isEn()) {
    const rawEn = program?.employment?.common_directions || program?.employment?.note || ''
    if (rawEn && !hasCjk(rawEn)) return rawEn
    return getEnglishCareerTracks(program)
  }
  return program?.employment_direction?.content_zh || program?.employment?.common_directions || program?.employment?.note || '数据缺失'
}

function getProgramOverviewText (program) {
  if (isEn()) {
    const parts = []
    if (program?.program?.degree_level) parts.push(`Degree: ${program.program.degree_level}`)
    if (program?.__tags?.length) parts.push(`Tracks: ${program.__tags.map(translateTagLabel).join(', ')}`)
    if (program?.is_list_based === true) parts.push('Admissions note: Institution list-sensitive.')
    if (program?.is_list_based === false) parts.push('Admissions note: Not strictly list-restricted.')
    return parts.join(' · ') || 'Official graduate degree program.'
  }
  return program.program?.summary_zh || '数据缺失'
}

function formatLanguageRequirement (program) {
  const parts = []
  if (program?.language_requirement?.ielts?.overall) parts.push(`IELTS ${program.language_requirement.ielts.overall}`)
  if (program?.language_requirement?.toefl_ibt?.overall) parts.push(`TOEFL ${program.language_requirement.toefl_ibt.overall}`)
  if (!parts.length && program?.language_requirement?.official_note && !(isEn() && hasCjk(program.language_requirement.official_note))) {
    parts.push(program.language_requirement.official_note)
  }
  return parts.length ? parts.join(' / ') : (isEn() ? 'TBD' : '数据缺失')
}

function formatGpaRequirement (program) {
  const min = program?.gpa?.official_min
  if (min && isFiniteNumber(min.value) && isFiniteNumber(min.scale)) return `${min.value}/${min.scale}`
  const note = program?.gpa?.official_note
  if (note && !(isEn() && hasCjk(note))) return note
  if (isEn() && note) {
    if (/2[.:]1|upper second/i.test(note)) return 'UK 2:1 Honours (or equivalent)'
    if (/first class|1st/i.test(note)) return 'First-Class Honours (or equivalent)'
    return 'See official academic entry requirements'
  }
  return isEn() ? 'TBD' : '数据缺失'
}

function translateTestValue (val) {
  const s = String(val || '').trim()
  if (!isEn() || !hasCjk(s)) return s
  if (/不强制/.test(s)) return 'Not Required'
  if (/可选|建议/.test(s)) return 'Optional / Recommended'
  if (/要求|必须/.test(s)) return 'Required'
  return 'See Official Site'
}

function formatGreGmat (program) {
  const en = isEn()
  const parts = []
  if (program?.gre_gmat?.gre) parts.push(`GRE: ${translateTestValue(program.gre_gmat.gre)}`)
  if (program?.gre_gmat?.gmat) parts.push(`GMAT: ${translateTestValue(program.gre_gmat.gmat)}`)
  if (!parts.length) {
    if (program?.gre_required === true || program?.gmat_required === true) return en ? 'GRE or GMAT required' : '要求提交 GRE 或 GMAT'
    if (program?.gre_required === false && program?.gmat_required === false) return en ? 'Not required' : '不强制'
  }
  return parts.length ? parts.join(en ? '; ' : '；') : (en ? 'TBD' : '数据缺失')
}

function createToggleChip ({ value, label, dataset }) {
  return `
    <label class="inline-flex cursor-pointer items-center gap-2 rounded-[3px] border border-paper-200 bg-ivory px-3 py-1.5 text-[13px] text-ink-800 hover:bg-paper-100 transition-colors">
      <input type="checkbox" value="${escapeHtml(value)}" ${dataset} class="h-3.5 w-3.5 accent-[#B7432B]" />
      <span>${escapeHtml(label)}</span>
    </label>
  `
}

function renderAssessmentTargets () {
  const dirWrap = $('#assessment-target-directions')
  const regWrap = $('#assessment-target-regions')
  if (!dirWrap || !regWrap) return
  const checkedDirs = new Set($$('[data-assessment-direction]:checked').map((el) => el.value))
  const checkedRegs = new Set($$('[data-assessment-region]:checked').map((el) => el.value))

  dirWrap.innerHTML = DIRECTION_OPTIONS.map((item) => createToggleChip({ value: item.value, label: getDirectionLabel(item), dataset: 'data-assessment-direction' })).join('')
  regWrap.innerHTML = TARGET_REGION_OPTIONS.map((item) => createToggleChip({ value: item.value, label: item.label, dataset: 'data-assessment-region' })).join('')

  $$('[data-assessment-direction]').forEach((input) => {
    if (checkedDirs.has(input.value)) input.checked = true
  })
  $$('[data-assessment-region]').forEach((input) => {
    if (checkedRegs.has(input.value)) input.checked = true
  })
}

function getProfileFormState () {
  return {
    schoolTier: $('#assessment-school-tier').value,
    schoolName: $('#assessment-school-name').value.trim(),
    major: $('#assessment-major').value,
    gpaMode: $('#assessment-gpa-mode').value,
    gpaValue: $('#assessment-gpa-value').value,
    gpaUkClass: $('#assessment-gpa-uk-class').value,
    ielts: $('#assessment-ielts').value,
    toefl: $('#assessment-toefl').value,
    gre: $('#assessment-gre').value,
    gmat: $('#assessment-gmat').value,
    softLevel: $('#assessment-soft-level').value,
    targetDirections: $$('[data-assessment-direction]:checked').map((input) => input.value),
    targetRegions: $$('[data-assessment-region]:checked').map((input) => input.value)
  }
}

function applyProfileStateToForm (profileState) {
  const nextState = normalizeProfileState(profileState)
  $('#assessment-school-tier').value = nextState.schoolTier
  $('#assessment-school-name').value = nextState.schoolName
  $('#assessment-major').value = nextState.major
  $('#assessment-gpa-mode').value = nextState.gpaMode
  $('#assessment-gpa-value').value = nextState.gpaValue
  $('#assessment-gpa-uk-class').value = nextState.gpaUkClass
  $('#assessment-ielts').value = nextState.ielts
  $('#assessment-toefl').value = nextState.toefl
  $('#assessment-gre').value = nextState.gre
  $('#assessment-gmat').value = nextState.gmat
  $('#assessment-soft-level').value = nextState.softLevel

  $$('[data-assessment-direction]').forEach((input) => {
    input.checked = nextState.targetDirections.includes(input.value)
  })
  $$('[data-assessment-region]').forEach((input) => {
    input.checked = nextState.targetRegions.includes(input.value)
  })

  syncGpaMode()
  syncSoftLevelHelper()
}

function syncGpaMode () {
  const mode = $('#assessment-gpa-mode').value
  const valueWrap = $('#assessment-gpa-value-wrap')
  const ukWrap = $('#assessment-gpa-uk-wrap')
  const input = $('#assessment-gpa-value')
  const helper = $('#assessment-gpa-helper')
  const isUk = mode === 'uk'
  const en = isEn()

  valueWrap.classList.toggle('hidden', isUk)
  ukWrap.classList.toggle('hidden', !isUk)

  if (mode === '4.0') {
    input.placeholder = en ? 'e.g. 3.7' : '例如 3.7'
    input.step = '0.01'
    input.max = '4.0'
    helper.textContent = en
      ? 'Entered on 4.0 scale; exact comparison runs when official GPA minimums are published.'
      : '当前按 4.0 制输入；硬门槛只在项目给出可量化 GPA 时做精确比较。'
  } else if (mode === '100') {
    input.placeholder = en ? 'e.g. 88' : '例如 88'
    input.step = '0.1'
    input.max = '100'
    helper.textContent = en
      ? 'Entered on 100-point scale; linearly scaled for coarse matching against 4.0-scale programs.'
      : '当前按百分制输入；若项目官方 GPA 是 4.0 制，会按线性近似换算，仅用于前端粗筛。'
  } else {
    helper.textContent = en
      ? 'Entered as UK Honours class; mapped heuristically against numeric GPA requirements.'
      : '当前按 UK honours 等级输入；若项目只给数值 GPA，会用经验映射辅助比较。'
  }
}

function syncSoftLevelHelper () {
  $('#assessment-soft-helper').textContent = getSoftBackgroundHelper($('#assessment-soft-level').value)
}

function renderProfileStorageStatus () {
  const en = isEn()
  const status = state.profileBundle.savedAt
    ? (en
        ? `Saved profile: ${formatSavedTime(state.profileBundle.savedAt)}; auto-loads on refresh without running evaluation.`
        : `已保存档案：${formatSavedTime(state.profileBundle.savedAt)}；刷新后会自动载入，但不会自动评估。`)
    : (en ? 'No saved profile detected' : '未检测到已保存档案')
  const el = $('#profile-storage-status')
  if (el) el.textContent = status
}

function getSoftBackgroundMapping (level) {
  const map = {
    basic: { internshipCount: '0', internshipQuality: '无', researchPaper: false, researchRA: false },
    balanced: { internshipCount: '1-2', internshipQuality: '普通公司', researchPaper: false, researchRA: false },
    strong: { internshipCount: '3-4', internshipQuality: '头部公司', researchPaper: true, researchRA: true }
  }
  return map[level] || map.balanced
}

function validateProfile (profileState) {
  const en = isEn()
  if (profileState.gpaMode !== 'uk' && !profileState.gpaValue) return en ? 'Please enter your GPA first.' : '请先填写 GPA。'
  if (!profileState.ielts && !profileState.toefl) return en ? 'Please enter at least IELTS or TOEFL.' : '请至少填写 IELTS 或 TOEFL 其一。'
  return ''
}

function getAssessmentProfile (profileState) {
  const mapping = getSoftBackgroundMapping(profileState.softLevel)
  return {
    ...profileState,
    ...mapping,
    gpaValue: profileState.gpaMode === 'uk' ? null : toNumberOrNull(profileState.gpaValue),
    gpaScale: profileState.gpaMode === '100' ? 100 : profileState.gpaMode === '4.0' ? 4.0 : null,
    ielts: toNumberOrNull(profileState.ielts),
    toefl: toNumberOrNull(profileState.toefl),
    gre: toNumberOrNull(profileState.gre),
    gmat: toNumberOrNull(profileState.gmat),
    targetDirections: new Set(profileState.targetDirections || []),
    targetRegions: new Set(profileState.targetRegions || [])
  }
}

function getStudentGpaPercentile (student) {
  if (student.gpaMode === 'uk') return UK_GPA_CLASS_SCORES[student.gpaUkClass] || 72
  if (student.gpaScale === 4.0 && isFiniteNumber(student.gpaValue)) return Math.max(0, Math.min(100, (student.gpaValue / 4.0) * 100))
  if (student.gpaScale === 100 && isFiniteNumber(student.gpaValue)) return Math.max(0, Math.min(100, student.gpaValue))
  return null
}

function convertGpa (value, fromScale, toScale) {
  if (!isFiniteNumber(value) || !isFiniteNumber(fromScale) || !isFiniteNumber(toScale)) return null
  if (fromScale === toScale) return value
  return value / fromScale * toScale
}

function normalizeOfficialGpaMin (program) {
  const raw = program?.gpa?.official_min
  if (!raw || typeof raw !== 'object') return null
  const scale = raw.scale === 4 ? 4.0 : raw.scale
  if (!isFiniteNumber(raw.value) || !(scale === 4.0 || scale === 100)) return null
  return { value: raw.value, scale }
}

function getStudentGpaOnScale (student, targetScale) {
  if (student.gpaMode === 'uk') {
    const percentile = getStudentGpaPercentile(student)
    return targetScale === 100 ? percentile : percentile / 25
  }
  return convertGpa(student.gpaValue, student.gpaScale, targetScale)
}

function checkHardGates (student, program) {
  const en = isEn()
  const items = []
  const push = (tone, label, text) => items.push({ tone, label, text })
  const officialGpa = normalizeOfficialGpaMin(program)

  if (!officialGpa) {
    push('info', 'GPA', en ? 'No quantitative minimum GPA published; verify manually.' : '官网未给出可直接量化的 GPA 门槛，需手动核对。')
  } else {
    const studentGpa = getStudentGpaOnScale(student, officialGpa.scale)
    const tolerance = officialGpa.scale === 100 ? 2 : 0.1
    const scaleText = officialGpa.scale === 100 ? '100' : '4.0'
    if (!isFiniteNumber(studentGpa)) {
      push('warn', 'GPA', en ? `Unable to compare against official minimum ${officialGpa.value}/${scaleText}.` : `未能读取你的 GPA，当前无法与官方最低 ${officialGpa.value}/${scaleText} 对比。`)
    } else if (studentGpa >= officialGpa.value) {
      push('success', 'GPA', en ? `Met: ~${studentGpa.toFixed(2)}/${scaleText} ≥ min ${officialGpa.value}/${scaleText}` : `达标：约 ${studentGpa.toFixed(2)}/${scaleText} ≥ 官方最低 ${officialGpa.value}/${scaleText}`)
    } else if (officialGpa.value - studentGpa <= tolerance) {
      push('warn', 'GPA', en ? `Borderline: -${(officialGpa.value - studentGpa).toFixed(2)} below min ${officialGpa.value}/${scaleText}` : `临界：约差 ${(officialGpa.value - studentGpa).toFixed(2)}（官方最低 ${officialGpa.value}/${scaleText}）`)
    } else {
      push('danger', 'GPA', en ? `Below min: -${(officialGpa.value - studentGpa).toFixed(2)} below ${officialGpa.value}/${scaleText}` : `不达标：约差 ${(officialGpa.value - studentGpa).toFixed(2)}（官方最低 ${officialGpa.value}/${scaleText}）`)
    }
  }

  const languageComparisons = []
  if (isFiniteNumber(program?.min_ielts)) languageComparisons.push({ label: 'IELTS', score: student.ielts, min: program.min_ielts, tolerance: 0.5 })
  if (isFiniteNumber(program?.min_toefl)) languageComparisons.push({ label: 'TOEFL', score: student.toefl, min: program.min_toefl, tolerance: 5 })

  if (!languageComparisons.length) {
    push('info', en ? 'Language' : '语言', en ? 'No numeric IELTS / TOEFL minimum listed.' : '官网未列出可直接比对的 IELTS / TOEFL 最低分。')
  } else {
    const comparable = languageComparisons.filter((item) => isFiniteNumber(item.score))
    if (!comparable.length) {
      push('warn', en ? 'Language' : '语言', en ? 'Corresponding test score not entered yet.' : '你还没填写对应语言成绩，当前只能先视为待核对。')
    } else {
      const best = comparable.sort((a, b) => (b.score - b.min) - (a.score - a.min))[0]
      const diff = best.score - best.min
      const gapStr = Math.abs(diff).toFixed(best.label === 'IELTS' ? 1 : 0)
      if (diff >= 0) push('success', best.label, en ? `Met: ${best.score} ≥ min ${best.min}` : `达标：${best.score} ≥ 官方最低 ${best.min}`)
      else if (Math.abs(diff) <= best.tolerance) push('warn', best.label, en ? `Borderline: -${gapStr} (min ${best.min})` : `临界：差 ${gapStr}（官方最低 ${best.min}）`)
      else push('danger', best.label, en ? `Below min: -${gapStr} (min ${best.min})` : `不达标：差 ${gapStr}（官方最低 ${best.min}）`)
    }
  }

  const standardizedRequired = program?.gre_required === true || program?.gmat_required === true
  const hasStandardizedScore = isFiniteNumber(student.gre) || isFiniteNumber(student.gmat)
  if (standardizedRequired && !hasStandardizedScore) {
    push('danger', 'GRE/GMAT', en ? 'GRE or GMAT is required; none entered.' : '该项目要求提交 GRE 或 GMAT，你当前未填写。')
  } else if (standardizedRequired) {
    push('success', 'GRE/GMAT', en ? `Provided: ${isFiniteNumber(student.gre) ? `GRE ${student.gre}` : `GMAT ${student.gmat}`}` : `已提供：${isFiniteNumber(student.gre) ? `GRE ${student.gre}` : `GMAT ${student.gmat}`}`)
  } else if (program?.gre_required === 'optional' || program?.gmat_required === 'optional') {
    const scoreTxt = isFiniteNumber(student.gre) ? `GRE ${student.gre}` : isFiniteNumber(student.gmat) ? `GMAT ${student.gmat}` : (en ? 'Not submitted' : '未提交')
    push('info', 'GRE/GMAT', en ? `${scoreTxt}; optional / recommended.` : `${scoreTxt}；官网口径为可选 / 建议。`)
  } else if (program?.gre_required === false && program?.gmat_required === false) {
    push('success', 'GRE/GMAT', en ? 'Not required.' : '官网口径为不强制。')
  } else {
    push('info', 'GRE/GMAT', en ? 'Requirement policy not specified.' : '官网未明确写清是否必须提交。')
  }

  const hasDanger = items.some((item) => item.tone === 'danger')
  const hasWarnOrInfo = items.some((item) => item.tone === 'warn' || item.tone === 'info')
  return { status: hasDanger ? 'red' : hasWarnOrInfo ? 'yellow' : 'green', items }
}

function inferTargetSchool (student) {
  if (student.schoolTier === 'C9' || student.schoolTier === '985' || student.schoolTier === '海本(QS前100)') return true
  if (student.schoolName && ELITE_SCHOOL_KEYWORDS.some((keyword) => student.schoolName.includes(keyword))) return true
  return false
}

function getProgramFocus (program) {
  const text = [
    ...(Array.isArray(program?.program?.tags) ? program.program.tags : []),
    program?.program?.name_en,
    program?.program?.name_zh,
    program?.program?.summary_zh
  ].filter(Boolean).join(' ').toLowerCase()

  if (/hci|interaction design|ux design|design informatics|人机交互|交互设计|user experience/.test(text)) return 'hci'
  if (/media|communication|journalism|传播|传媒|新闻|film|creative industries|advertising|public relations/.test(text)) return 'media'
  if (/\blaw\b|legal|llm|法学|法律|juris/.test(text)) return 'law'
  if (/education|teaching|tesol|tefl|教育|教育学|pedagogy/.test(text)) return 'education'
  if (/finance|financial|mfin|金融|economics|econ|经济|analytics|business analytics|msba|mis|mism|data science|big data|statistics|数据科学|大数据|statistical/.test(text)) return 'quant'
  if (/marketing|\bmkt\b|市场营销|数字营销|品牌营销|整合营销|营销科学/.test(text)) return 'marketing'
  return 'general'
}

function getMajorFitAdjustment (student, program) {
  const focus = getProgramFocus(program)
  const major = student.major

  if (focus === 'quant') {
    if (major === '数学统计' || major === 'CS/工科' || major === '经济学') return 4
    if (major === '商科') return 1
    if (major === '艺术类') return -2
    return -4
  }
  if (focus === 'marketing') {
    if (major === '商科' || major === '文社科' || major === '艺术类') return 2
    return 0
  }
  if (focus === 'media') {
    if (major === '艺术类' || major === '文社科') return 3
    if (major === '商科') return 2
    return 0
  }
  if (focus === 'hci') {
    if (major === '艺术类') return 4
    if (major === 'CS/工科') return 3
    if (major === '文社科') return 1
    return 0
  }
  if (focus === 'law') {
    if (major === '文社科' || major === '经济学') return 2
    if (major === '艺术类') return 0
    return -1
  }
  if (focus === 'education') {
    if (major === '文社科' || major === '艺术类' || major === '商科') return 2
    return 0
  }
  if (major === '商科' || major === '经济学') return 2
  return 0
}

function getSoftBonus (student) {
  const countBonus = { 0: 0, '1-2': 4, '3-4': 8, '5+': 10 }
  const qualityBonus = { 无: 0, 普通公司: 3, 头部公司: 6 }
  let researchBonus = 0
  if (student.researchPaper) researchBonus += 4
  if (student.researchRA) researchBonus += 2
  return Math.min(15, (countBonus[student.internshipCount] || 0) + (qualityBonus[student.internshipQuality] || 0) + researchBonus)
}

function getStandardizedBonus (student) {
  let bonus = 0
  if (isFiniteNumber(student.gre) && student.gre >= 325) bonus += 5
  if (isFiniteNumber(student.gmat) && student.gmat >= 700) bonus += 5
  return Math.min(10, bonus)
}

function computeBackgroundScore (student, program) {
  const institutionScore = INSTITUTION_TIER_SCORES[student.schoolTier] || INSTITUTION_TIER_SCORES['其他']
  const gpaPercentile = getStudentGpaPercentile(student) ?? 65
  const softBonus = getSoftBonus(student)
  const standardizedBonus = getStandardizedBonus(student)
  const majorFit = getMajorFitAdjustment(student, program)
  return {
    score: institutionScore * 0.4 + gpaPercentile * 0.45 + softBonus * 1.3 + standardizedBonus * 1.2 + majorFit,
    institutionScore,
    gpaPercentile,
    softBonus,
    standardizedBonus,
    majorFit
  }
}

function getBaseline (program, student) {
  const tierBaseline = { top: 86, high: 76, mid: 64, accessible: 54 }
  let baseline = tierBaseline[program?.selectivity_tier] ?? 64
  const reasonsZh = []
  const reasonsEn = []
  const targetSchool = inferTargetSchool(student)

  if (program?.selectivity_tier === 'top') {
    reasonsZh.push('QS / 项目知名度处于顶档')
    reasonsEn.push('Top-tier global prestige & selectivity')
  } else if (program?.selectivity_tier === 'high') {
    reasonsZh.push('QS / 项目知名度处于高竞争档')
    reasonsEn.push('Highly competitive program selectivity')
  } else if (program?.selectivity_tier === 'mid') {
    reasonsZh.push('整体竞争强度中等偏上')
    reasonsEn.push('Moderate selectivity')
  } else {
    reasonsZh.push('整体竞争强度相对友好')
    reasonsEn.push('Accessible selectivity')
  }

  if (program?.is_list_based === true) {
    baseline += 5
    reasonsZh.push('学校通常更看重本科院校名单 / 背景匹配')
    reasonsEn.push('Undergrad institution tier strongly weighted')
    if (!targetSchool) {
      baseline += 4
      reasonsZh.push('当前背景不属于明显 target school 档，需要更高综合分才更稳')
      reasonsEn.push('Non-target school tier requires higher overall profile score')
    }
  } else if (program?.is_list_based === null) {
    baseline += 1
    reasonsZh.push('list-based 情况未完全明确，按保守口径估计')
    reasonsEn.push('List policy unclear; conservative baseline applied')
  }

  return { baseline, reasonsZh, reasonsEn }
}

function programMatchesDirection (program, selectedDirections) {
  if (!selectedDirections || selectedDirections.size === 0) return true
  const tagList = Array.isArray(program?.__tags)
    ? program.__tags
    : (Array.isArray(program?.program?.tags) ? program.program.tags : [])
  const text = [
    ...tagList,
    program?.program?.name_en,
    program?.program?.name_zh,
    program?.program?.summary_zh,
    program?.employment_direction?.content_zh
  ].filter(Boolean).join(' ').toLowerCase()

  const selected = DIRECTION_OPTIONS.filter((item) => selectedDirections.has(item.value))
  return selected.some((option) => option.keywords.some((keyword) => text.includes(keyword.toLowerCase())))
}

function evaluateProgram (student, program) {
  const hardGate = checkHardGates(student, program)
  const background = computeBackgroundScore(student, program)
  const baseline = getBaseline(program, student)
  const regionMatched = student.targetRegions.size === 0 || student.targetRegions.has(program.region)
  const directionMatched = programMatchesDirection(program, student.targetDirections)
  const gap = background.score - baseline.baseline

  let kind = 'match'
  if (hardGate.status === 'red') kind = 'hard_fail'
  else if (gap <= -8) kind = 'reach'
  else if (hardGate.status === 'green' && gap >= 6) kind = 'safe'

  const toneMap = { hard_fail: 'danger', reach: 'reach', match: 'warn', safe: 'success' }
  const labelMapZh = { hard_fail: '不达标', reach: 'Reach', match: 'Match', safe: 'Safety' }
  const labelMapEn = { hard_fail: 'Below Req.', reach: 'Reach', match: 'Match', safe: 'Safety' }
  const targetNotes = []
  if (!regionMatched) targetNotes.push(isEn() ? 'Outside your selected target regions' : '当前不在你勾选的目标地区内')
  if (!directionMatched) targetNotes.push(isEn() ? 'Outside your selected target tracks' : '当前不在你勾选的目标方向内')

  const en = isEn()
  const reasons = en ? baseline.reasonsEn : baseline.reasonsZh
  return {
    kind,
    tone: toneMap[kind],
    label: en ? labelMapEn[kind] : labelMapZh[kind],
    hardGate,
    background,
    baseline,
    targetNotes,
    shortReason: kind === 'hard_fail'
      ? (en
          ? `Hard threshold unmet; ${reasons.join('; ')}.`
          : `硬门槛存在未达标项；同时 ${reasons.join('，')}。`)
      : (en
          ? `${reasons.join('; ')}. Profile score ${background.score.toFixed(1)} vs baseline ${baseline.baseline.toFixed(1)}.`
          : `${reasons.join('，')}，你的综合背景分约 ${background.score.toFixed(1)}，基准线约 ${baseline.baseline.toFixed(1)}。`),
    experienceDisclaimer: getExperienceDisclaimer()
  }
}

function runAssessment (programs, student) {
  const results = new Map()
  const counts = { hard_fail: 0, reach: 0, match: 0, safe: 0 }
  programs.forEach((program) => {
    const result = evaluateProgram(student, program)
    results.set(program.id, result)
    counts[result.kind] += 1
  })
  return { results, counts }
}

function renderGateItem (item) {
  const toneClass = {
    success: 'border-[#C5D1B8] bg-[#E8EDDF] text-[#3D5A36]',
    warn: 'border-[#DFCEAE] bg-[#F5EFE0] text-[#855D1E]',
    danger: 'border-[#DFB3AE] bg-[#F7E3E1] text-[#8E2A23]',
    info: 'border-paper-200 bg-paper-50 text-ink-700'
  }
  const sep = isEn() ? ': ' : '：'
  return `<li class="rounded-[3px] border px-3 py-2 ${toneClass[item.tone] || toneClass.info}"><span class="font-semibold">${escapeHtml(item.label)}</span>${sep}${escapeHtml(item.text)}</li>`
}

function renderUserEvaluationBadge (program) {
  if (!state.hasEvaluated) return ''
  const result = state.latestAssessmentResults.get(program.id)
  if (!result) return ''
  const prefix = isEn() ? 'Fit: ' : '匹配：'
  return makePill(`${prefix}${result.label}`, result.tone)
}

function renderUserEvaluationDetail (program, compact = false) {
  if (!state.hasEvaluated) return ''
  const result = state.latestAssessmentResults.get(program.id)
  if (!result) return ''
  const en = isEn()
  const textSize = compact ? 'text-[13px]' : 'text-[14px]'
  return `
    <details class="mt-2 rounded-[4px] border border-paper-200 bg-paper-50 px-3 py-2 ${textSize}" data-stop-row-click>
      <summary class="cursor-pointer list-none font-medium text-ink-950 hover:text-brand-600">${en ? 'View Fit Breakdown' : '查看匹配说明'}</summary>
      <div class="mt-2.5 space-y-2.5">
        <div class="flex flex-wrap gap-1.5">${renderUserEvaluationBadge(program)}</div>
        <ul class="space-y-1.5 text-[13px] text-ink-800">${result.hardGate.items.map((item) => renderGateItem(item)).join('')}</ul>
        <div class="rounded-[3px] border border-paper-200 bg-ivory px-3 py-2 text-[13px] text-ink-700">
          <div class="font-semibold text-ink-950">${en ? 'Rationale' : '分档理由'}</div>
          <p class="mt-1">${escapeHtml(result.shortReason)}</p>
          <p class="mt-1 tabular-nums">${en ? 'Profile' : '背景分'} ${escapeHtml(result.background.score.toFixed(1))} vs ${en ? 'Baseline' : '基准线'} ${escapeHtml(result.baseline.baseline.toFixed(1))}</p>
          ${result.targetNotes.length ? `<p class="mt-1">${en ? 'Target note: ' : '目标提醒：'}${escapeHtml(result.targetNotes.join('；'))}</p>` : ''}
        </div>
        <div class="rounded-[3px] border border-[#DFCEAE] bg-[#F5EFE0] px-3 py-2 text-[13px] text-[#855D1E]">${escapeHtml(result.experienceDisclaimer)}</div>
      </div>
    </details>
  `
}

function sortPrograms (programs) {
  const factor = state.filters.sortDir === 'asc' ? 1 : -1
  const fitOrder = { safe: 1, match: 2, reach: 3, hard_fail: 4 }
  const getValue = (program) => {
    if (state.filters.sortKey === 'qs') return program?.qs?.rank ?? Number.POSITIVE_INFINITY
    if (state.filters.sortKey === 'usnews') return program?.region === 'US' ? (program?.university?.us_rank?.rank ?? Number.POSITIVE_INFINITY) : Number.POSITIVE_INFINITY
    if (state.filters.sortKey === 'tuition') return program?.tuition?.amount ?? Number.POSITIVE_INFINITY
    if (state.filters.sortKey === 'duration') return program?.duration?.value ?? Number.POSITIVE_INFINITY
    if (state.filters.sortKey === 'deadline') return program?.__deadlineMs ?? Number.POSITIVE_INFINITY
    if (state.filters.sortKey === 'ppp') return program?.__ppp?.valueIndex ?? Number.POSITIVE_INFINITY
    if (state.filters.sortKey === 'fit') {
      if (!state.hasEvaluated) return program?.qs?.rank ?? Number.POSITIVE_INFINITY
      const kind = state.latestAssessmentResults.get(program.id)?.kind
      return fitOrder[kind] ?? 99
    }
    return getProgramPrimaryTitle(program) ?? ''
  }

  return [...programs].sort((a, b) => {
    const av = getValue(a)
    const bv = getValue(b)
    if (typeof av === 'string' || typeof bv === 'string') {
      return String(av).localeCompare(String(bv), isEn() ? 'en' : 'zh-Hans-CN') * factor
    }
    return (av - bv) * factor
  })
}

function isDeadlineSoonProgram (program) {
  const urgency = program?.__urgency
  if (!urgency) return false
  return urgency.kind === 'soon' || urgency.kind === 'near' || urgency.kind === 'rolling'
}

function getFilteredPrograms () {
  let next = [...state.programs]
  if (state.filters.q.trim()) next = next.filter((program) => program.__haystack.includes(state.filters.q.trim().toLowerCase()))
  if (state.filters.regions.size) next = next.filter((program) => state.filters.regions.has(program.region))
  if (state.filters.tags.size) next = next.filter((program) => program.__tags.some((tag) => state.filters.tags.has(tag)))
  if (state.filters.onlyFavorites) next = next.filter((program) => state.favorites.includes(program.id))
  if (state.filters.deadlineSoon) next = next.filter(isDeadlineSoonProgram)
  return sortPrograms(next)
}

function isFavorite (id) {
  return state.favorites.includes(id)
}

function isCompared (id) {
  return state.compareIds.includes(id)
}

function toggleFavorite (id) {
  state.favorites = isFavorite(id) ? state.favorites.filter((item) => item !== id) : [...state.favorites, id]
  saveFavorites()
  apply()
  if (state.currentModalProgramId === id && !$('#modal').classList.contains('hidden')) openModal(getProgramById(id))
}

function toggleCompare (id) {
  if (isCompared(id)) {
    state.compareIds = state.compareIds.filter((item) => item !== id)
  } else {
    if (state.compareIds.length >= 4) {
      showAppMessage(isEn() ? 'You can compare up to 4 programs at once.' : '对比队列最多同时保留 4 个项目。', 'warn')
      return
    }
    state.compareIds = [...state.compareIds, id]
  }
  saveCompareIds()
  apply()
  if (state.currentModalProgramId === id && !$('#modal').classList.contains('hidden')) openModal(getProgramById(id))
  if (!$('#compare-modal').classList.contains('hidden')) renderCompareModalBody()
}

function renderTableActionButtons (program) {
  const en = isEn()
  const fav = isFavorite(program.id)
  const cmp = isCompared(program.id)
  const favTitle = fav ? (en ? 'Remove from Saved' : '取消收藏') : (en ? 'Save program' : '收藏项目')
  const cmpTitle = cmp ? (en ? 'Remove from Compare' : '移出对比') : (en ? 'Add to Compare' : '加入对比')
  const favCls = fav
    ? 'border-[#DFBFB4] bg-[#F4E6E0] text-[#9B3522] hover:border-[#B7432B]'
    : 'border-paper-200 bg-ivory text-ink-700 hover:bg-paper-100 hover:border-paper-300'
  const cmpCls = cmp
    ? 'border-ink-950 bg-ink-950 text-ivory hover:bg-ink-800'
    : 'border-paper-200 bg-ivory text-ink-700 hover:bg-paper-100 hover:border-paper-300'
  return `
    <div class="flex items-center justify-end gap-1.5" data-stop-row-click>
      <button type="button" data-action="toggle-favorite" data-id="${escapeHtml(program.id)}" title="${escapeHtml(favTitle)}" aria-label="${escapeHtml(favTitle)}" class="inline-flex h-[28px] w-[32px] items-center justify-center rounded-[3px] border text-[13px] font-medium transition-colors ${favCls}">${fav ? '★' : '☆'}</button>
      <button type="button" data-action="toggle-compare" data-id="${escapeHtml(program.id)}" title="${escapeHtml(cmpTitle)}" aria-label="${escapeHtml(cmpTitle)}" class="inline-flex h-[28px] w-[32px] items-center justify-center rounded-[3px] border text-[13px] font-semibold transition-colors ${cmpCls}">${cmp ? '✓' : '+'}</button>
    </div>
  `
}

function renderActionButtons (program, compact = false) {
  const en = isEn()
  const fav = isFavorite(program.id)
  const cmp = isCompared(program.id)
  const favoriteLabel = fav ? (en ? '★ Saved' : '★ 已收藏') : (en ? '☆ Save' : '☆ 收藏')
  const compareLabel = cmp ? (en ? '✓ Added' : '✓ 已选') : (en ? '+ Compare' : '+ 对比')
  const sizeCls = compact
    ? 'px-2.5 py-1 text-[12.5px]'
    : 'px-3 py-1.5 text-[13px]'
  const favCls = fav
    ? 'border-[#DFBFB4] bg-[#F4E6E0] text-[#9B3522] hover:border-[#B7432B]'
    : 'border-paper-200 bg-ivory text-ink-700 hover:bg-paper-100 hover:border-paper-300'
  const cmpCls = cmp
    ? 'border-ink-950 bg-ink-950 text-ivory hover:bg-ink-800'
    : 'border-paper-200 bg-ivory text-ink-700 hover:bg-paper-100 hover:border-paper-300'
  return `
    <div class="flex flex-wrap gap-1.5" data-stop-row-click>
      <button type="button" data-action="toggle-favorite" data-id="${escapeHtml(program.id)}" class="inline-flex items-center gap-1 whitespace-nowrap rounded-[3px] border font-medium transition-colors ${sizeCls} ${favCls}">${escapeHtml(favoriteLabel)}</button>
      <button type="button" data-action="toggle-compare" data-id="${escapeHtml(program.id)}" class="inline-flex items-center gap-1 whitespace-nowrap rounded-[3px] border font-medium transition-colors ${sizeCls} ${cmpCls}">${escapeHtml(compareLabel)}</button>
    </div>
  `
}

const REGION_CHIP_STYLES = {
  US: 'border-[#E4CBC4] bg-[#F5EBE8] text-[#8C3B2B]',
  UK: 'border-[#CEDAE5] bg-[#EAEFF4] text-[#35506B]',
  HongKong: 'border-[#C9DBD0] bg-[#EAF0EC] text-[#355442]',
  Singapore: 'border-[#E2D4B7] bg-[#F4EFE4] text-[#7A5B26]'
}

function renderRegionChip (region) {
  const en = isEn()
  const label = en ? (REGION_SHORT_LABELS[region] || region || '—') : (REGION_LABELS[region] || region || '—')
  const cls = REGION_CHIP_STYLES[region] || 'border-paper-200 bg-paper-100 text-ink-700'
  return `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] border px-1.5 py-0.5 text-[11.5px] font-medium ${cls}">${escapeHtml(label)}</span>`
}

function renderEmptyStateHtml () {
  const en = isEn()
  return `
    <div class="mx-auto max-w-md py-6 text-center">
      <div class="text-[15px] font-semibold text-ink-950">${en ? 'No matching programs' : '没有符合当前条件的项目'}</div>
      <p class="mt-1.5 text-[13px] text-ink-600">${en ? 'Try broadening your region or track filters, or clear the search query.' : '试试放宽地区或方向筛选，或清空搜索关键词。'}</p>
      <button type="button" data-action="reset-filters" class="ed-btn mt-3.5 px-4 py-1.5 text-[13px]">${en ? 'Reset Filters' : '重置全部筛选'}</button>
    </div>
  `
}

function renderTable (programs) {
  if (!programs.length) {
    $('#table-body').innerHTML = `<tr><td colspan="9" class="px-6 py-12">${renderEmptyStateHtml()}</td></tr>`
    return
  }
  const en = isEn()
  $('#table-body').innerHTML = programs.map((program) => {
    const primaryStatusBadge = state.hasEvaluated
      ? renderUserEvaluationBadge(program)
      : (program?.difficulty_label?.label ? makeDifficultyBadge(program.difficulty_label.label) : makeSelectivityTierBadge(program))
    return `
      <tr class="table-row cursor-pointer align-top transition-colors" data-open-program="${escapeHtml(program.id)}">
        <td class="sticky-first-col border-b border-[#E5DDD3] px-3.5 py-2.5 align-top">
          <div class="min-w-0">
            <button type="button" data-action="open-detail" data-id="${escapeHtml(program.id)}" class="text-left text-[14.5px] font-semibold leading-snug text-ink-950 hover:text-brand-600 transition-colors">${escapeHtml(getProgramPrimaryTitle(program))}</button>
            ${!en ? renderProgramNameEn(program, 'mt-0.5 text-[12px] leading-snug text-[#544B56]') : ''}
            <div class="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[12.5px] text-ink-600">
              <span>${escapeHtml(getProgramUniCity(program))}</span>
              ${renderRegionChip(program.region)}
              ${program.__tags.slice(0, 3).map((tag) => `<span class="inline-flex items-center whitespace-nowrap rounded-[2px] bg-paper-100 px-1.5 py-0.5 text-[11.5px] font-medium text-ink-700">${escapeHtml(translateTagLabel(tag))}</span>`).join('')}
            </div>
            ${renderUserEvaluationDetail(program, true)}
          </div>
        </td>
        <td class="border-b border-[#E5DDD3] px-3 py-2.5 align-top whitespace-nowrap">${makeQsBadge(program.qs)}</td>
        <td class="border-b border-[#E5DDD3] px-3 py-2.5 align-top whitespace-nowrap">${makeUsNewsBadge(program)}</td>
        <td class="border-b border-[#E5DDD3] px-3 py-2.5 align-top whitespace-nowrap">${renderTuitionDisplay(program.tuition, { context: 'table' })}</td>
        <td class="border-b border-[#E5DDD3] px-3 py-2.5 align-top whitespace-nowrap tabular-nums text-[13.5px] font-medium text-ink-900">${escapeHtml(formatDuration(program.duration))}</td>
        <td class="border-b border-[#E5DDD3] px-3 py-2.5 align-top whitespace-nowrap">${formatConciseLanguage(program)}</td>
        <td class="border-b border-[#E5DDD3] px-3 py-2.5 align-top whitespace-nowrap">
          <div class="flex flex-col items-start gap-1">
            <span class="tabular-nums text-[13.5px] font-medium text-ink-900">${escapeHtml(summarizeDeadline(program.deadline))}</span>
            ${renderDeadlineBadge(program)}
          </div>
        </td>
        <td class="border-b border-[#E5DDD3] px-3 py-2.5 align-top whitespace-nowrap">
          <div class="flex flex-col items-start gap-1">
            ${primaryStatusBadge}
            ${renderPppPlainText(program)}
          </div>
        </td>
        <td class="border-b border-[#E5DDD3] px-3 py-2.5 align-top whitespace-nowrap">${renderTableActionButtons(program)}</td>
      </tr>
    `
  }).join('')
}

function renderCards (programs) {
  if (!programs.length) {
    $('#cards-view').innerHTML = `
      <div class="md:col-span-2 xl:col-span-3 rounded-[4px] border border-dashed border-paper-200 bg-ivory p-6">
        ${renderEmptyStateHtml()}
      </div>
    `
    return
  }
  const en = isEn()
  $('#cards-view').innerHTML = programs.map((program) => `
    <article class="program-card flex flex-col justify-between rounded-[4px] border border-paper-200 bg-ivory p-4">
      <div>
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <button type="button" data-action="open-detail" data-id="${escapeHtml(program.id)}" class="text-left text-[15px] font-semibold leading-snug text-ink-950 hover:text-brand-600 transition-colors">${escapeHtml(getProgramPrimaryTitle(program))}</button>
            ${!en ? renderProgramNameEn(program, 'mt-0.5 text-[12.5px] leading-snug text-ink-600') : ''}
            <div class="mt-1 text-[13px] text-ink-600">${escapeHtml(getProgramUniCity(program))}</div>
            <div class="mt-2 flex flex-wrap items-center gap-1.5">${renderRegionChip(program.region)}${renderDeadlineBadge(program)}</div>
          </div>
          <div class="shrink-0 flex flex-col items-end gap-1">
            ${makeQsBadge(program.qs)}
            ${program.region === 'US' ? makeUsNewsBadge(program) : ''}
          </div>
        </div>
        <div class="mt-3 grid grid-cols-2 gap-2.5 text-[13px]">
          <div class="rounded-[3px] border border-paper-200 bg-paper-50 px-3 py-2">${renderTuitionDisplay(program.tuition, { context: 'card' })}</div>
          <div class="rounded-[3px] border border-paper-200 bg-paper-50 px-3 py-2">
            <div class="text-[12px] text-ink-600">${en ? 'Duration / Language' : '学制 / 语言'}</div>
            <div class="mt-1 tabular-nums text-[14px] font-semibold text-ink-950">${escapeHtml(formatDuration(program.duration))}</div>
            <div class="mt-0.5 tabular-nums text-[12px] text-ink-600">${escapeHtml(formatLanguageRequirement(program))}</div>
          </div>
        </div>
        <div class="mt-3 flex flex-wrap gap-1.5">
          ${makeSelectivityTierBadge(program)}
          ${renderPppBadge(program)}
          ${program?.difficulty_label?.label ? makeDifficultyBadge(program.difficulty_label.label) : ''}
          ${renderUserEvaluationBadge(program)}
        </div>
        <div class="mt-3 text-[13px] leading-relaxed text-ink-700 line-clamp-2">${escapeHtml(getProgramOverviewText(program))}</div>
        <div class="mt-2.5 flex flex-wrap gap-1.5">${program.__tags.slice(0, 4).map((tag) => `<span class="inline-flex items-center whitespace-nowrap rounded-[3px] bg-paper-100 px-2 py-0.5 text-[12px] text-ink-700">${escapeHtml(translateTagLabel(tag))}</span>`).join('')}</div>
      </div>
      <div class="mt-3.5 pt-3 border-t border-paper-200/80 flex items-center justify-between gap-2">
        <div class="tabular-nums text-[12.5px] text-ink-600">${en ? 'Deadline: ' : '截止：'}${escapeHtml(summarizeDeadline(program.deadline))}</div>
        ${renderActionButtons(program, true)}
      </div>
      ${renderUserEvaluationDetail(program)}
    </article>
  `).join('')
}

function renderCountsBadges (counts) {
  const inline = $('#evaluation-counts-inline')
  if (!inline) return
  if (!counts) {
    inline.innerHTML = ''
    inline.classList.add('hidden')
    return
  }
  inline.classList.remove('hidden')
  const en = isEn()
  inline.innerHTML = [
    makePill(`${en ? 'Below Req.' : '不达标'} ${counts.hard_fail}`, 'danger'),
    makePill(`Reach ${counts.reach}`, 'reach'),
    makePill(`Match ${counts.match}`, 'warn'),
    makePill(`Safety ${counts.safe}`, 'success')
  ].join('')
}

function renderAssessmentBanner () {
  const banner = $('#evaluation-banner')
  const status = $('#assessment-status')
  const headerBtn = $('#header-assessment-status')
  const en = isEn()

  if (!state.hasEvaluated) {
    if (banner) {
      banner.textContent = state.profileBundle.savedAt
        ? (en
            ? 'Saved profile loaded. Click "Save & Evaluate" to compute personal fit tiers.'
            : '已自动载入浏览器中的档案，但暂未运行评估。点击“保存并评估”后才会显示个人匹配结果。')
        : (en
            ? 'Not evaluated yet. Fill in your profile and click "Save & Evaluate".'
            : '尚未评估。填写档案后点击“保存并评估”。')
    }
    if ($('#assessment-summary') && banner) $('#assessment-summary').textContent = banner.textContent
    if (status) status.textContent = en ? 'Not Evaluated' : '尚未评估'
    if (headerBtn) {
      headerBtn.textContent = state.profileBundle.savedAt
        ? (en ? 'Profile Saved · Fit Check →' : '档案已存 · 去评估 →')
        : (en ? 'Fit Check →' : '未评估 · 去评估 →')
      headerBtn.className = 'hidden md:inline-flex items-center gap-1 rounded-[3px] border border-paper-200 bg-ivory px-3 py-1.5 text-[12px] font-medium text-ink-900 hover:border-ink-900 transition-colors'
    }
    renderCountsBadges(null)
    return
  }

  const counts = { hard_fail: 0, reach: 0, match: 0, safe: 0 }
  state.latestAssessmentResults.forEach((result) => { counts[result.kind] += 1 })
  const text = en
    ? `Evaluated: Below Req. ${counts.hard_fail} · Reach ${counts.reach} · Match ${counts.match} · Safety ${counts.safe}`
    : `已评估：不达标 ${counts.hard_fail} · Reach ${counts.reach} · Match ${counts.match} · Safety ${counts.safe}`
  if (banner) {
    const full = en
      ? `Evaluated ${state.programs.length} programs: Below Req. ${counts.hard_fail}, Reach ${counts.reach}, Match ${counts.match}, Safety ${counts.safe}.`
      : `已评估 ${state.programs.length} 个项目：不达标 ${counts.hard_fail}，Reach ${counts.reach}，Match ${counts.match}，Safety ${counts.safe}。`
    banner.innerHTML = `<p class="font-semibold text-ink-950">${escapeHtml(full)}</p><p class="mt-1.5 text-[13px] text-ink-600">${escapeHtml(getExperienceDisclaimer())} ${en ? 'Verify tuition, language, GPA, and deadlines on official sites.' : '学费、语言、GPA、截止等信息仍需以官网为准。'}</p>`
  }
  if ($('#assessment-summary') && banner) $('#assessment-summary').innerHTML = banner.innerHTML
  if (status) status.textContent = text
  if (headerBtn) {
    headerBtn.textContent = en
      ? `Reach ${counts.reach} · Match ${counts.match} · Safety ${counts.safe}`
      : `已评估 · R${counts.reach} M${counts.match} S${counts.safe}`
    headerBtn.className = 'hidden md:inline-flex items-center gap-1 rounded-[3px] border border-[#C5D1B8] bg-[#E8EDDF] px-3 py-1.5 tabular-nums text-[12px] font-medium text-[#3D5A36] hover:border-[#526546] transition-colors'
  }
  renderCountsBadges(counts)
}

function renderRegionFilters () {
  const wrap = $('#filter-regions')
  if (!wrap) return
  wrap.innerHTML = ['UK', 'US', 'HongKong', 'Singapore'].map((key) => {
    const active = state.filters.regions.has(key)
    return `<button type="button" data-filter-region="${escapeHtml(key)}" class="rounded-[3px] border px-2.5 py-1 text-xs ${active ? 'border-ink-950 bg-ink-950 text-ivory' : 'border-paper-200 bg-ivory text-ink-700'}">${escapeHtml(getRegionLabel(key))}</button>`
  }).join('')
}

function renderRegionTabs () {
  const wrap = $('#region-tabs')
  if (!wrap) return
  const en = isEn()
  const total = state.programs.length
  const counts = state.programs.reduce((acc, program) => {
    acc[program.region] = (acc[program.region] || 0) + 1
    return acc
  }, {})
  const tabs = [
    { key: '__all', label: en ? 'All' : '全部', count: total },
    ...['UK', 'US', 'HongKong', 'Singapore'].map((key) => ({
      key,
      label: getRegionLabel(key),
      count: counts[key] || 0
    }))
  ]
  const onlySelected = state.filters.regions.size === 1
  wrap.innerHTML = tabs.map((tab) => {
    const active = tab.key === '__all' ? state.filters.regions.size === 0 : (onlySelected && state.filters.regions.has(tab.key))
    return `
      <button type="button" data-region-tab="${escapeHtml(tab.key)}" class="h-full px-2.5 sm:px-3 inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap transition-colors ${active ? 'bg-ink-950 text-ivory' : 'bg-ivory text-ink-700 hover:bg-paper-100'}">
        <span>${escapeHtml(tab.label)}</span>
        <span class="tabular-nums text-[12px] ${active ? 'text-ivory/80' : 'text-ink-500'}">${tab.count}</span>
      </button>
    `
  }).join('')
}

function renderTagFilters () {
  const wrap = $('#filter-tags')
  if (!wrap) return
  const en = isEn()
  const tagCount = new Map()
  state.programs.forEach((program) => program.__tags.forEach((tag) => {
    tagCount.set(tag, (tagCount.get(tag) || 0) + 1)
  }))
  const sorted = Array.from(tagCount.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  const limit = 10
  const visible = state.tagsExpanded
    ? sorted
    : sorted.filter(([tag], index) => index < limit || state.filters.tags.has(tag))
  const hiddenCount = sorted.length - visible.length

  const tagsHtml = visible.map(([tag, count]) => {
    const active = state.filters.tags.has(tag)
    return `
      <button type="button" data-filter-tag="${escapeHtml(tag)}" class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[3px] border px-2.5 py-1 text-[13px] font-medium transition-colors ${active ? 'border-ink-950 bg-ink-950 text-ivory' : 'border-paper-200 bg-ivory text-ink-700 hover:bg-paper-100'}">
        <span>${escapeHtml(translateTagLabel(tag))}</span>
        <span class="tabular-nums text-[12px] ${active ? 'text-ivory/80' : 'text-ink-500'}">${count}</span>
      </button>
    `
  }).join('')

  const toggleHtml = (hiddenCount > 0 || (state.tagsExpanded && sorted.length > limit))
    ? `<button type="button" data-toggle-tags-expand class="inline-flex items-center whitespace-nowrap rounded-[3px] border border-dashed border-paper-300 bg-transparent px-2.5 py-1 text-[13px] font-medium text-ink-600 hover:border-ink-900 hover:text-ink-950 transition-colors">${state.tagsExpanded ? (en ? 'Less' : '收起') : (en ? `+ More (${hiddenCount})` : `+ 更多方向 (${hiddenCount})`)}</button>`
    : ''

  wrap.innerHTML = tagsHtml + toggleHtml
  const countEl = $('#filter-tags-count')
  if (countEl) countEl.textContent = en ? `${sorted.length} tracks` : `共 ${sorted.length} 个标签`
}

function renderHeroQuickTags () {
  const wrap = $('#hero-quick-tags')
  if (!wrap) return
  const tagCount = new Map()
  state.programs.forEach((program) => program.__tags.forEach((tag) => {
    tagCount.set(tag, (tagCount.get(tag) || 0) + 1)
  }))
  const top = Array.from(tagCount.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6)
  wrap.innerHTML = top.map(([tag, count]) => {
    const active = state.filters.tags.has(tag)
    return `<button type="button" class="chip chip-compact" aria-pressed="${active ? 'true' : 'false'}" data-filter-tag="${escapeHtml(tag)}">${escapeHtml(translateTagLabel(tag))} <span class="tabular-nums text-[12px] opacity-75">${count}</span></button>`
  }).join('')
}

function formatCnyShort (cny) {
  if (!isFiniteNumber(cny)) return '—'
  if (isEn()) return `¥${Math.round(cny).toLocaleString()}`
  if (cny >= 10000) return `¥${(cny / 10000).toFixed(1)}万`
  return `¥${Math.round(cny).toLocaleString()}`
}

function renderPppHighlight () {
  const section = $('#ppp-highlight')
  const list = $('#ppp-highlight-list')
  if (!section || !list) return
  const ranked = state.programs
    .filter((program) => program.__ppp)
    .sort((a, b) => a.__ppp.valueIndex - b.__ppp.valueIndex)
    .slice(0, 5)
  if (!ranked.length) {
    section.classList.add('hidden')
    return
  }
  const en = isEn()
  section.classList.remove('hidden')
  list.innerHTML = ranked.map((program, index) => {
    const cny = getTuitionCny(program)
    const rank = program?.qs?.rank
    return `
      <button type="button" data-action="open-detail" data-id="${escapeHtml(program.id)}" class="text-left rounded-[4px] border border-sage-100 bg-ivory p-3.5 transition-colors hover:border-sage-600/50">
        <div class="flex items-center justify-between gap-2">
          <span class="inline-flex h-6 w-6 items-center justify-center rounded-[2px] bg-sage-600 tabular-nums text-[12px] font-semibold text-ivory">${index + 1}</span>
          ${makeQsBadge(program.qs)}
        </div>
        <div class="mt-2 text-[14px] font-semibold text-ink-950 line-clamp-2">${escapeHtml(getProgramPrimaryTitle(program))}</div>
        ${!en ? renderProgramNameEn(program, 'mt-0.5 text-[12px] leading-snug text-[#4D4450] line-clamp-1') : ''}
        <div class="mt-1 text-[12.5px] text-ink-600 line-clamp-1">${escapeHtml(getProgramUniName(program))}</div>
        <div class="mt-2.5 flex items-center justify-between tabular-nums text-[12.5px] text-sage-700">
          <span>${en ? '~' : '约 '}${escapeHtml(formatCnyShort(cny))}</span>
          <span>QS #${escapeHtml(rank ?? '—')}</span>
        </div>
      </button>
    `
  }).join('')
}

function getPppEligiblePrograms () {
  return state.programs.filter((program) => program.__ppp)
}

function renderPppPageFilters () {
  const regionsWrap = $('#ppp-filter-regions')
  const tiersWrap = $('#ppp-filter-tiers')
  const directionsWrap = $('#ppp-filter-directions')
  if (!regionsWrap || !tiersWrap || !directionsWrap) return
  const en = isEn()

  const regionOptions = Object.keys(REGION_LABELS)
  regionsWrap.innerHTML = regionOptions.map((region) => {
    const active = state.pppFilters.regions.has(region)
    return `<button type="button" data-ppp-region="${escapeHtml(region)}" class="inline-flex items-center whitespace-nowrap rounded-[3px] border px-3 py-1 text-[13px] font-medium transition-colors ${active ? 'border-ink-950 bg-ink-950 text-ivory' : 'border-paper-200 bg-ivory text-ink-800 hover:bg-paper-100'}">${escapeHtml(getRegionLabel(region))}</button>`
  }).join('')

  const tierOptions = ['S', 'A', 'B', 'C']
  tiersWrap.innerHTML = tierOptions.map((tier) => {
    const active = state.pppFilters.tiers.has(tier)
    const style = PPP_TIER_STYLES[tier]
    const label = getPppTierLabel(tier)
    return `<button type="button" data-ppp-tier="${escapeHtml(tier)}" class="inline-flex items-center whitespace-nowrap rounded-[3px] border px-3 py-1 tabular-nums text-[13px] font-medium transition-colors ${active ? 'border-ink-950 bg-ink-950 text-ivory' : (style ? style.cls : 'border-paper-200 bg-ivory text-ink-800') + ' hover:opacity-85'}">${escapeHtml(label)}</button>`
  }).join('')

  const pppPrograms = getPppEligiblePrograms()
  const directionCount = new Map()
  pppPrograms.forEach((program) => {
    program.__tags.forEach((tag) => {
      directionCount.set(tag, (directionCount.get(tag) || 0) + 1)
    })
  })
  directionsWrap.innerHTML = DIRECTION_OPTIONS.map((option) => {
    const count = directionCount.get(option.value) || 0
    const active = state.pppFilters.directions.has(option.value)
    const disabled = count === 0
    return `<button type="button" data-ppp-direction="${escapeHtml(option.value)}" ${disabled ? 'disabled' : ''} class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[3px] border px-3 py-1 text-[13px] font-medium transition-colors ${disabled ? 'cursor-not-allowed border-paper-200 bg-paper-50 text-ink-400' : active ? 'border-ink-950 bg-ink-950 text-ivory' : 'border-paper-200 bg-ivory text-ink-800 hover:bg-paper-100'}">
      <span>${escapeHtml(getDirectionLabel(option))}</span>
      <span class="tabular-nums text-[12px] opacity-75">${count}</span>
    </button>`
  }).join('')

  const hint = $('#ppp-filter-directions-hint')
  if (hint) {
    hint.textContent = state.pppFilters.directions.size
      ? (en ? `${state.pppFilters.directions.size} selected` : `已选 ${state.pppFilters.directions.size} 个方向`)
      : (en ? 'Multi-select' : '可多选')
  }
}

function getPppFilteredPrograms () {
  let next = getPppEligiblePrograms()
  if (state.pppFilters.regions.size) next = next.filter((program) => state.pppFilters.regions.has(program.region))
  if (state.pppFilters.tiers.size) next = next.filter((program) => state.pppFilters.tiers.has(program.__ppp.tier))
  if (state.pppFilters.directions.size) {
    next = next.filter((program) => program.__tags.some((tag) => state.pppFilters.directions.has(tag)))
  }
  return next.sort((a, b) => a.__ppp.valueIndex - b.__ppp.valueIndex)
}

function renderPppPageList () {
  const slot = $('#ppp-page-slot')
  const countEl = $('#ppp-filter-count')
  if (!slot) return
  const en = isEn()

  const ranked = getPppFilteredPrograms()
  if (countEl) countEl.textContent = String(ranked.length)

  if (!ranked.length) {
    slot.innerHTML = `<div class="rounded-[4px] border border-dashed border-paper-200 bg-ivory p-6 text-[13px] text-ink-600">${en ? 'No eligible programs match these PPP filters. Click Reset or adjust Region / Track / PPP Tier.' : '当前筛选条件下没有可计算 PPP 的项目。你可以点击「重置」，或调整地区 / 专业方向 / PPP 档位。'}</div>`
    return
  }

  slot.innerHTML = `
    <div class="rounded-[4px] border border-paper-200 bg-ivory overflow-hidden">
      <div class="overflow-x-auto nice-scrollbar smooth-x-scroll">
        <table class="min-w-[960px] w-full border-separate border-spacing-0">
          <thead class="bg-paper-100">
            <tr class="text-left text-[13px] font-semibold text-ink-700">
              <th class="border-b-2 border-[#CFC5BA] px-3.5 py-3 whitespace-nowrap">#</th>
              <th class="border-b-2 border-[#CFC5BA] px-3.5 py-3 whitespace-nowrap">${en ? 'Program' : '项目'}</th>
              <th class="border-b-2 border-[#CFC5BA] px-3.5 py-3 whitespace-nowrap">${en ? 'Region' : '地区'}</th>
              <th class="border-b-2 border-[#CFC5BA] px-3.5 py-3 whitespace-nowrap">PPP</th>
              <th class="border-b-2 border-[#CFC5BA] px-3.5 py-3 text-right whitespace-nowrap">${en ? 'Tuition (~CNY)' : '学费（约 RMB）'}</th>
              <th class="border-b-2 border-[#CFC5BA] px-3.5 py-3 whitespace-nowrap">QS</th>
            </tr>
          </thead>
          <tbody>
            ${ranked.map((program) => {
              const cny = getTuitionCny(program)
              return `
                <tr class="table-row cursor-pointer align-top transition-colors" data-open-program="${escapeHtml(program.id)}">
                  <td class="border-b border-[#E5DDD3] px-3.5 py-3 tabular-nums text-[13px] font-semibold text-ink-900 whitespace-nowrap">#${escapeHtml(program.__ppp.position)}</td>
                  <td class="border-b border-[#E5DDD3] px-3.5 py-3">
                    <div class="text-[14.5px] font-semibold text-ink-950">${escapeHtml(getProgramPrimaryTitle(program))}</div>
                    ${!en ? renderProgramNameEn(program, 'mt-0.5 text-[12px] leading-snug text-[#4D4450]') : ''}
                    <div class="mt-1 text-[13px] text-ink-600">${escapeHtml(getProgramUniCity(program))}</div>
                    <div class="mt-1.5 flex flex-wrap gap-1.5">${renderPppBadge(program, true)}${program.__tags.slice(0, 3).map((tag) => makePill(translateTagLabel(tag))).join('')}</div>
                  </td>
                  <td class="border-b border-[#E5DDD3] px-3.5 py-3 text-[13px] text-ink-700 whitespace-nowrap">${escapeHtml(getRegionLabel(program.region))}</td>
                  <td class="border-b border-[#E5DDD3] px-3.5 py-3 whitespace-nowrap">${renderPppBadge(program, true)}</td>
                  <td class="border-b border-[#E5DDD3] px-3.5 py-3 text-right tabular-nums text-[15px] font-semibold text-ink-950 whitespace-nowrap">${escapeHtml(formatCnyShort(cny))}</td>
                  <td class="border-b border-[#E5DDD3] px-3.5 py-3 whitespace-nowrap">${makeQsBadge(program.qs)}</td>
                </tr>
              `
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `
}

function bindPppPageFilters () {
  const root = $('#view-ppp')
  if (!root || root.dataset.pppBound === 'true') return
  root.dataset.pppBound = 'true'

  root.addEventListener('click', (event) => {
    const btn = event.target?.closest?.('[data-ppp-region],[data-ppp-tier],[data-ppp-direction]')
    if (!btn || btn.disabled) return

    const region = btn.getAttribute('data-ppp-region')
    const tier = btn.getAttribute('data-ppp-tier')
    const direction = btn.getAttribute('data-ppp-direction')
    if (region) {
      if (state.pppFilters.regions.has(region)) state.pppFilters.regions.delete(region)
      else state.pppFilters.regions.add(region)
    }
    if (tier) {
      if (state.pppFilters.tiers.has(tier)) state.pppFilters.tiers.delete(tier)
      else state.pppFilters.tiers.add(tier)
    }
    if (direction) {
      if (state.pppFilters.directions.has(direction)) state.pppFilters.directions.delete(direction)
      else state.pppFilters.directions.add(direction)
    }
    renderPppPageFilters()
    renderPppPageList()
  })

  $('#ppp-filter-reset')?.addEventListener('click', () => {
    state.pppFilters.regions = new Set()
    state.pppFilters.tiers = new Set()
    state.pppFilters.directions = new Set()
    renderPppPageFilters()
    renderPppPageList()
  })
}

function renderHeroStats () {
  const total = state.programs.length
  const regionCount = new Set(state.programs.map((p) => p.region).filter(Boolean)).size
  const tagCount = new Set(state.programs.flatMap((p) => p.__tags)).size
  const now = Date.now()
  const monthFromNow = now + 31 * 86400000
  const deadlineSoon = state.programs.filter((p) => p.__deadlineMs && p.__deadlineMs >= now && p.__deadlineMs <= monthFromNow).length
  const set = (id, value) => { const el = $(id); if (el) el.textContent = value }
  set('#hero-total', total)
  set('#hero-stat-programs', total)
  set('#hero-stat-regions', regionCount)
  set('#hero-stat-tags', tagCount)
  set('#hero-stat-deadline', deadlineSoon)
}

function renderFavoritesPreview () {
  const wrap = $('#favorites-preview')
  if (!wrap) return
  const en = isEn()
  if (!state.favorites.length) {
    wrap.innerHTML = `<div class="rounded-[4px] border border-dashed border-paper-200 bg-paper-50 px-3 py-3 text-[13px] text-ink-600">${en ? 'No saved programs yet.' : '还没有收藏项目。'}</div>`
    return
  }
  wrap.innerHTML = state.favorites.slice(0, 6).map((id) => {
    const program = getProgramById(id)
    if (!program) return ''
    return `
      <div class="rounded-[4px] border border-paper-200 bg-paper-50 px-3 py-2.5">
        <button type="button" data-action="open-detail" data-id="${escapeHtml(program.id)}" class="text-left text-[13px] font-medium text-ink-950 hover:text-brand-600">${escapeHtml(getProgramPrimaryTitle(program))}</button>
        <div class="mt-0.5 text-[12px] text-ink-600">${escapeHtml(getProgramUniName(program))}</div>
      </div>
    `
  }).join('')
}

function renderComparePreview () {
  const wrap = $('#compare-preview')
  if (!wrap) return
  const en = isEn()
  if (!state.compareIds.length) {
    wrap.innerHTML = `<div class="rounded-[4px] border border-dashed border-paper-200 bg-paper-50 px-3 py-3 text-[13px] text-ink-600">${en ? 'Compare queue is empty.' : '对比队列为空。'}</div>`
    return
  }
  wrap.innerHTML = state.compareIds.map((id, index) => {
    const program = getProgramById(id)
    if (!program) return ''
    return `
      <div class="flex items-start justify-between gap-3 rounded-[4px] border border-paper-200 bg-paper-50 px-3 py-2.5">
        <div class="min-w-0">
          <div class="tabular-nums text-[12px] text-ink-500">#${index + 1}</div>
          <button type="button" data-action="open-detail" data-id="${escapeHtml(program.id)}" class="mt-0.5 text-left text-[13px] font-medium text-ink-950 hover:text-brand-600">${escapeHtml(getProgramPrimaryTitle(program))}</button>
        </div>
        <button type="button" data-action="toggle-compare" data-id="${escapeHtml(program.id)}" class="ed-btn px-2.5 py-1 text-[12px]">${en ? 'Remove' : '移除'}</button>
      </div>
    `
  }).join('')
}

function renderFavoriteModalBody () {
  const container = $('#favorites-modal-body')
  if (!container) return
  const en = isEn()
  if (!state.favorites.length) {
    container.innerHTML = `<div class="rounded-[4px] border border-dashed border-paper-200 bg-ivory p-6 text-[13px] text-ink-600">${en ? 'No saved programs yet.' : '当前还没有收藏项目。'}</div>`
    return
  }
  container.innerHTML = `<div class="space-y-3">${state.favorites.map((id) => {
    const program = getProgramById(id)
    if (!program) return ''
    return `
      <div class="rounded-[4px] border border-paper-200 bg-ivory p-4">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div class="min-w-0">
            <div class="text-[15px] font-semibold text-ink-950">${escapeHtml(getProgramPrimaryTitle(program))}</div>
            ${!en ? renderProgramNameEn(program, 'mt-0.5 text-[13px] leading-snug text-[#4D4450]') : ''}
            <div class="mt-1 text-[13px] text-ink-600">${escapeHtml(getProgramUniCity(program))} · ${escapeHtml(getRegionLabel(program.region))}</div>
          </div>
          <div class="flex flex-wrap gap-2 shrink-0">
            <button type="button" data-action="open-detail" data-id="${escapeHtml(program.id)}" class="ed-btn px-3 py-1.5 text-[13px]">${en ? 'Details' : '查看详情'}</button>
            <button type="button" data-action="toggle-compare" data-id="${escapeHtml(program.id)}" class="ed-btn px-3 py-1.5 text-[13px]">${escapeHtml(isCompared(program.id) ? (en ? 'Remove Compare' : '移出对比') : (en ? 'Add Compare' : '加入对比'))}</button>
            <button type="button" data-action="toggle-favorite" data-id="${escapeHtml(program.id)}" class="ed-btn px-3 py-1.5 text-[13px] text-brand-700">${en ? 'Remove' : '取消收藏'}</button>
          </div>
        </div>
      </div>
    `
  }).join('')}</div>`
}

function renderCompareModalBody () {
  const container = $('#compare-modal-body')
  const en = isEn()
  const programs = state.compareIds.map((id) => getProgramById(id)).filter(Boolean)
  if (!programs.length) {
    container.innerHTML = `<div class="rounded-[4px] border border-dashed border-paper-200 bg-paper-50 p-6 text-[13px] text-ink-600">${en ? 'Compare queue is empty. Add programs from the table, cards, or detail view.' : '当前对比队列为空。你可以从表格、卡片或详情页中加入项目。'}</div>`
    return
  }

  const missingLabel = en ? 'TBD' : '数据缺失'
  const rows = [
    [en ? 'Program / University' : '项目 / 院校', (program) => {
      if (en) return `${getProgramPrimaryTitle(program)}\n${getProgramUniName(program)}`
      return [program.__nameZh, program.__nameEn && program.__nameEn !== program.__nameZh ? program.__nameEn : '', program.__uniZh].filter(Boolean).join('\n')
    }],
    ['QS', (program) => program?.qs?.rank ? `#${program.qs.rank}` : missingLabel],
    [en ? 'US News Rank' : 'US 排名（US News）', (program) => program?.region === 'US' ? (program?.university?.us_rank?.rank ? `#${program.university.us_rank.rank}` : missingLabel) : '—'],
    [en ? 'Region / City' : '地区 / 城市', (program) => `${getRegionLabel(program.region)} · ${program.city || (en ? 'City TBD' : '城市未知')}`],
    [en ? 'Tuition' : '学费', (program) => formatTuitionPlain(program.tuition)],
    [en ? 'Duration' : '学制', (program) => formatDuration(program.duration)],
    [en ? 'Tier' : '项目梯队', (program) => {
      const raw = normalizeDifficultyLabel(program?.difficulty_label?.label || program?.selectivity_tier || '')
      if (!en) return raw || missingLabel
      if (raw === '冲刺') return 'Competitive'
      if (raw === '匹配') return 'Target'
      if (raw === '保底') return 'Accessible'
      return missingLabel
    }],
    [en ? 'Deadline' : '申请截止', (program) => summarizeDeadline(program.deadline)],
    [en ? 'Career Outcomes' : '就业方向', (program) => getEmploymentSummary(program)],
    [en ? 'Language' : '语言要求', (program) => formatLanguageRequirement(program)],
    [en ? 'GPA / Academic' : 'GPA / 学术门槛', (program) => formatGpaRequirement(program)],
    ['GRE / GMAT', (program) => formatGreGmat(program)],
    [en ? 'Value (PPP)' : '性价比 PPP', (program) => program?.__ppp ? `${getPppTierLabel(program.__ppp.tier)} (#${program.__ppp.position}/${program.__ppp.total})` : (en ? 'Tuition or QS missing' : '学费或 QS 缺失')],
    [en ? 'Fit Tier' : '个人匹配', (program) => state.hasEvaluated ? (state.latestAssessmentResults.get(program.id)?.label || (en ? 'Not Evaluated' : '未评估')) : (en ? 'Not Evaluated' : '尚未评估')],
    [en ? 'Official Site' : '官网', (program) => program?.website?.program_url || missingLabel]
  ]

  container.innerHTML = `
    <div class="rounded-[4px] border border-brand-100 bg-brand-50 px-3.5 py-2.5 text-[13px] text-ink-800">${en ? 'Tip: Compare table supports horizontal scroll with a sticky first column; data stays in your browser.' : '说明：对比表支持横向滚动与 sticky 首列；数据仅保存在当前浏览器。'}</div>
    <div class="scroll-shell mt-3.5 rounded-[4px] border border-paper-200 bg-ivory overflow-hidden" data-scroll-shell>
      <div class="scroll-shell__fade scroll-shell__fade--left"></div>
      <div class="scroll-shell__fade scroll-shell__fade--right"></div>
      <div class="overflow-x-auto nice-scrollbar smooth-x-scroll" data-scroll-area>
        <table class="min-w-[880px] w-full border-separate border-spacing-0 text-[13px]">
          <thead class="bg-paper-100">
            <tr>
              <th class="sticky-key-col sticky-key-col--head border-b-2 border-[#CFC5BA] px-3.5 py-3 text-left text-[13px] font-semibold text-ink-700">${en ? 'Field' : '字段'}</th>
              ${programs.map((program) => `
                <th class="border-b-2 border-[#CFC5BA] px-3.5 py-3 text-left align-top text-[13px] font-semibold text-ink-700 min-w-[240px]">
                  <div class="text-[14px] font-semibold text-ink-950">${escapeHtml(getProgramPrimaryTitle(program))}</div>
                  ${!en ? renderProgramNameEn(program, 'mt-0.5 text-[12.5px] font-normal leading-snug text-[#4D4450]') : ''}
                  <div class="mt-0.5 text-[12px] font-normal text-ink-600">${escapeHtml(getProgramUniName(program))}</div>
                  <div class="mt-2.5 flex flex-wrap gap-1.5">
                    <button type="button" data-action="open-detail" data-id="${escapeHtml(program.id)}" class="ed-btn px-2.5 py-1 text-[12px]">${en ? 'Details' : '详情'}</button>
                    <button type="button" data-action="toggle-compare" data-id="${escapeHtml(program.id)}" class="ed-btn px-2.5 py-1 text-[12px] text-brand-700">${en ? 'Remove' : '移除'}</button>
                  </div>
                </th>
              `).join('')}
            </tr>
          </thead>
          <tbody class="bg-ivory">
            ${rows.map(([label, render]) => `
              <tr class="align-top">
                <td class="sticky-key-col border-b border-[#E5DDD3] px-3.5 py-3 font-medium text-ink-950 whitespace-nowrap">${escapeHtml(label)}</td>
                ${programs.map((program) => {
                  const content = render(program)
                  if ((label === '官网' || label === 'Official Site') && program?.website?.program_url) {
                    return `<td class="border-b border-[#E5DDD3] px-3.5 py-3 text-ink-700"><a class="break-all text-brand-600 hover:underline" href="${escapeHtml(program.website.program_url)}" target="_blank" rel="noreferrer">${en ? 'Official Site' : '打开官网'}</a></td>`
                  }
                  return `<td class="border-b border-[#E5DDD3] px-3.5 py-3 text-ink-700 whitespace-pre-wrap">${escapeHtml(content)}</td>`
                }).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `
}

function buildFieldRow (label, value, url) {
  const en = isEn()
  const missing = en ? 'TBD' : '数据缺失'
  const val = value === null || value === undefined || value === '' ? missing : value
  return `
    <div class="rounded-[4px] border border-paper-200 bg-ivory px-3.5 py-3">
      <div class="flex items-start justify-between gap-3">
        <div class="text-[13px] font-semibold text-ink-700">${escapeHtml(label)}</div>
        ${url ? `<a class="text-[12px] text-brand-600 hover:underline" href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${en ? 'Source' : '来源'}</a>` : `<span class="text-[12px] text-ink-500">${en ? 'Source TBD' : '来源缺失'}</span>`}
      </div>
      <div class="mt-1.5 text-[14px] text-ink-950 whitespace-pre-wrap">${escapeHtml(String(val))}</div>
    </div>
  `
}

function openModal (program) {
  if (!program) return
  const en = isEn()
  state.currentModalProgramId = program.id
  $('#modal-title').textContent = getProgramPrimaryTitle(program)
  $('#modal-sub').textContent = en
    ? `${getProgramUniCity(program)} · ${getRegionLabel(program.region)}`
    : [
        program.__nameEn && program.__nameEn !== program.__nameZh ? program.__nameEn : '',
        `${getProgramUniCity(program)} · ${getRegionLabel(program.region)}`
      ].filter(Boolean).join(' · ')
  $('#modal-program-url').setAttribute('href', program?.website?.program_url || '#')
  $('#modal-favorite').textContent = isFavorite(program.id) ? (en ? 'Saved' : '已收藏') : (en ? 'Save' : '收藏')
  $('#modal-compare').textContent = isCompared(program.id) ? (en ? 'In Compare' : '已加入对比') : (en ? 'Compare' : '加入对比')

  const sections = []
  sections.push(`
    <section class="rounded-[4px] border border-paper-200 bg-ivory p-4">
      <div class="grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-4">
        <div class="rounded-[4px] border border-paper-200 bg-paper-50 p-3"><div class="text-[12px] text-ink-600">QS</div><div class="mt-1.5">${makeQsBadge(program.qs)}</div></div>
        <div class="rounded-[4px] border border-paper-200 bg-paper-50 p-2">${renderTuitionDisplay(program.tuition, { context: 'detail' })}</div>
        <div class="rounded-[4px] border border-paper-200 bg-paper-50 p-3"><div class="text-[12px] text-ink-600">${en ? 'Duration' : '学制'}</div><div class="mt-1.5 tabular-nums text-[15px] font-semibold text-ink-950">${escapeHtml(formatDuration(program.duration))}</div></div>
        <div class="rounded-[4px] border border-paper-200 bg-paper-50 p-3"><div class="text-[12px] text-ink-600">${en ? 'Region & City' : '地区 / 城市'}</div><div class="mt-1.5 text-[15px] font-semibold text-ink-950">${escapeHtml(`${getRegionLabel(program.region)} · ${program.city || (en ? 'City TBD' : '城市未知')}`)}</div></div>
      </div>
      <div class="mt-3 rounded-[4px] border border-paper-200 bg-paper-50 p-3.5">
        <div class="text-[13px] font-semibold text-ink-700">${en ? 'Program Overview' : '项目简介'}</div>
        <div class="mt-1.5 text-[14px] leading-relaxed text-ink-950 whitespace-pre-wrap">${escapeHtml(getProgramOverviewText(program))}</div>
      </div>
      <div class="mt-3 flex flex-wrap gap-1.5">${makeSelectivityTierBadge(program)} ${renderPppBadge(program)} ${program?.difficulty_label?.label ? makeDifficultyBadge(program.difficulty_label.label) : ''} ${renderUserEvaluationBadge(program)}</div>
      ${renderUserEvaluationDetail(program)}
      ${!state.hasEvaluated ? `<div class="mt-3 rounded-[4px] border border-dashed border-paper-200 bg-paper-50 px-3.5 py-2.5 text-[13px] text-ink-600">${en ? 'Fit Check has not run yet. Open Fit Check in the top navigation to see personalized match notes.' : '当前尚未运行背景评估。点击顶部「去评估」完成档案后，可查看该项目的个人匹配说明。'}</div>` : ''}
    </section>
  `)

  sections.push(`
    <section>
      <h4 class="text-[15px] font-semibold text-ink-950">${en ? 'Admissions Requirements' : '申请要求'}</h4>
      <p class="mt-0.5 text-[13px] text-ink-600">${en ? 'Published minimum or baseline criteria; competitive admits often exceed stated minimums.' : '展示项目公开要求或官方说明，实际录取通常高于最低门槛。'}</p>
      <div class="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        ${buildFieldRow(en ? 'Language Requirement' : '语言要求', formatLanguageRequirement(program), Array.isArray(program?.language_requirement?.source_urls) ? program.language_requirement.source_urls[0] : null)}
        ${buildFieldRow(en ? 'GPA / Academic' : 'GPA / 学术门槛', formatGpaRequirement(program), program?.gpa?.source_url || null)}
        ${buildFieldRow('GRE / GMAT', formatGreGmat(program), program?.gre_gmat?.source_url || (Array.isArray(program?.gre_gmat?.source_urls) ? program.gre_gmat.source_urls[0] : null))}
        ${buildFieldRow(en ? 'Deadline Summary' : '申请截止摘要', summarizeDeadline(program.deadline), program?.deadline?.source_url || null)}
      </div>
    </section>
  `)

  sections.push(window.DeadlineUI?.renderDeadlineSection ? window.DeadlineUI.renderDeadlineSection(program.deadline) : '')

  sections.push(`
    <section>
      <h4 class="text-[15px] font-semibold text-ink-950">${en ? 'Career Outcomes & Official Links' : '就业与去向'}</h4>
      <div class="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        ${buildFieldRow(en ? 'Career Tracks' : '就业方向', getEmploymentSummary(program), program?.employment_direction?.source_url || null)}
        ${buildFieldRow(en ? 'Program Website' : '项目官网', program?.website?.program_url || (en ? 'TBD' : '数据缺失'), program?.website?.program_url || null)}
      </div>
    </section>
  `)

  $('#modal-body').innerHTML = sections.join('')
  $('#modal').classList.remove('hidden')
  document.body.style.overflow = 'hidden'
  bindScrollShells($('#modal'))
}

function closeOverlay (id) {
  const el = $(id)
  if (!el) return
  el.classList.add('hidden')
  if (['#modal', '#help', '#sources', '#favorites-modal', '#compare-modal'].every((selector) => $(selector).classList.contains('hidden'))) {
    document.body.style.overflow = ''
  }
}

function openSimpleOverlay (id) {
  $(id).classList.remove('hidden')
  document.body.style.overflow = 'hidden'
}

function applyStaticI18n () {
  const en = isEn()
  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n')
    if (key) el.textContent = t(key)
  })
  $$('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder')
    if (key) el.setAttribute('placeholder', t(key))
  })
  $$('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria')
    if (key) el.setAttribute('aria-label', t(key))
  })

  const zhBtn = $('#lang-toggle-zh')
  const enBtn = $('#lang-toggle-en')
  if (zhBtn && enBtn) {
    const activeCls = 'h-full px-2.5 text-[12px] font-medium transition-colors bg-ink-950 text-ivory'
    const idleCls = 'h-full px-2.5 text-[12px] font-medium transition-colors bg-ivory text-ink-600 hover:bg-paper-100'
    zhBtn.className = !en ? activeCls : idleCls
    enBtn.className = en ? activeCls : idleCls
  }

  const mastTitle = $('#masthead-title')
  const mastSub = $('#masthead-en-sub')
  if (mastTitle && mastSub) {
    if (en) {
      mastTitle.textContent = 'Graduate Programs Index'
      mastTitle.className = 'font-editorial italic text-[24px] sm:text-[26px] leading-tight text-ink-950 tracking-[-0.02em]'
      mastSub.className = 'hidden'
    } else {
      mastTitle.textContent = '全球研究生项目索引'
      mastTitle.className = 'font-editorial-zh text-[22px] sm:text-[24px] font-semibold leading-tight text-ink-950 tracking-[-0.01em]'
      mastSub.textContent = 'Graduate Programs Index'
      mastSub.className = 'font-editorial italic text-[14px] text-ink-500 hidden sm:inline'
    }
  }

  const mobFiltersBtn = $('#mobile-filters-toggle')
  if (mobFiltersBtn) {
    const span = mobFiltersBtn.querySelector('span')
    if (span) span.textContent = state.mobileFiltersOpen ? t('toolbar.mobileFiltersOpen') : t('toolbar.mobileFilters')
  }
}

function apply () {
  const en = isEn()
  const programs = getFilteredPrograms()
  const countText = en
    ? `Showing ${programs.length} / ${state.programs.length}`
    : `显示 ${programs.length} / ${state.programs.length}`
  $('#stat-count').textContent = countText
  const mobileCount = $('#stat-count-mobile')
  if (mobileCount) mobileCount.textContent = countText

  const browseSummary = $('#browse-stat-summary')
  if (browseSummary) browseSummary.textContent = String(state.programs.length)
  $('#favorites-count-badge').textContent = String(state.favorites.length)
  $('#compare-count-badge').textContent = `${state.compareIds.length}/4`
  const favFilterBtn = $('#toggle-favorite-filter')
  if (favFilterBtn) {
    favFilterBtn.textContent = t('toolbar.savedOnly')
    favFilterBtn.setAttribute('aria-pressed', state.filters.onlyFavorites ? 'true' : 'false')
  }
  $('#sort-key').value = state.filters.sortKey
  $('#sort-dir').value = state.filters.sortDir

  const deadlineChip = $('#filter-deadline-soon')
  if (deadlineChip) deadlineChip.setAttribute('aria-pressed', state.filters.deadlineSoon ? 'true' : 'false')

  renderAssessmentBanner()
  renderTable(programs)
  renderCards(programs)

  const isTable = state.filters.viewMode === 'table'
  $('#table-view').classList.toggle('hidden', !isTable)
  const cardsView = $('#cards-view')
  cardsView.classList.toggle('hidden', isTable)
  cardsView.classList.toggle('grid', !isTable)
  $('#view-mode-table').className = `h-full px-3 text-[13px] font-medium transition-colors ${isTable ? 'bg-ink-950 text-ivory' : 'bg-ivory text-ink-600 hover:bg-paper-100'}`
  $('#view-mode-cards').className = `h-full px-3 text-[13px] font-medium transition-colors ${!isTable ? 'bg-ink-950 text-ivory' : 'bg-ivory text-ink-600 hover:bg-paper-100'}`

  if (state.currentView === 'browse') {
    renderFavoritesPreview()
    renderComparePreview()
  }
  renderProfileStorageStatus()
  renderRegionTabs()
  renderTagFilters()
  renderHeroQuickTags()
  if (state.currentView === 'ppp') {
    renderPppHighlight()
    renderPppPageFilters()
    renderPppPageList()
  }
  if (state.currentView === 'favorites') renderFavoritesPage()
  if (state.currentView === 'compare') renderComparePage()
  bindScrollShells(document)
  if (state.currentView === 'browse') scrollBrowseListIntoView()
}

function handleLanguageChange () {
  applyStaticI18n()
  refreshViewShellsCopy()
  window.FXUI?.refresh?.()
  renderAssessmentTargets()
  syncGpaMode()
  syncSoftLevelHelper()

  if (state.hasEvaluated) {
    const snapshot = getProfileFormState()
    const { results } = runAssessment(state.programs, getAssessmentProfile(snapshot))
    state.latestAssessmentResults = results
  }

  apply()

  if (state.currentModalProgramId && !$('#modal').classList.contains('hidden')) {
    openModal(getProgramById(state.currentModalProgramId))
  }
  if (!$('#favorites-modal')?.classList.contains('hidden')) renderFavoriteModalBody()
  if (!$('#compare-modal')?.classList.contains('hidden')) renderCompareModalBody()
}

function bindScrollShells (scope = document) {
  $$('[data-scroll-shell]', scope).forEach((shell) => {
    const area = shell.querySelector('[data-scroll-area]')
    if (!area) return
    const sync = () => {
      shell.dataset.leftShadow = area.scrollLeft > 4 ? 'true' : 'false'
      shell.dataset.rightShadow = area.scrollLeft + area.clientWidth < area.scrollWidth - 4 ? 'true' : 'false'
    }
    if (!shell.dataset.boundScroll) {
      shell.dataset.boundScroll = 'true'
      area.addEventListener('scroll', sync, { passive: true })
      window.addEventListener('resize', sync)
    }
    sync()
  })
}

async function openSources () {
  openSimpleOverlay('#sources')
  const pre = $('#sources-content')
  pre.textContent = isEn() ? 'Loading…' : '加载中…'
  try {
    const res = await fetch('./docs/data_sources.md', { cache: 'no-store' })
    pre.textContent = await res.text()
  } catch (error) {
    pre.textContent = `${isEn() ? 'Failed to load: ' : '加载失败：'}${String(error)}`
  }
}

function runAssessmentFromCurrentForm () {
  const snapshot = getProfileFormState()
  const validationError = validateProfile(snapshot)
  if (validationError) {
    showAppMessage(validationError, 'warn')
    navigateTo('assessment')
    $('#assessment-panel').open = true
    return
  }
  saveProfileState(snapshot)
  const { results } = runAssessment(state.programs, getAssessmentProfile(snapshot))
  state.latestAssessmentResults = results
  state.hasEvaluated = true
  showAppMessage(isEn()
    ? 'Evaluation completed based on your profile. Results remain local to this browser.'
    : '已根据当前档案完成评估。结果仅在本地前端生成。')
  apply()
  if (state.currentModalProgramId && !$('#modal').classList.contains('hidden')) openModal(getProgramById(state.currentModalProgramId))
}

function resetAllFilters () {
  state.filters.q = ''
  state.filters.regions = new Set()
  state.filters.tags = new Set()
  state.filters.sortKey = 'qs'
  state.filters.sortDir = 'asc'
  state.filters.onlyFavorites = false
  state.filters.deadlineSoon = false
  const searchEl = $('#search')
  if (searchEl) searchEl.value = ''
  renderRegionFilters()
  renderTagFilters()
  apply()
}

async function main () {
  const loading = $('#loading')
  const en = isEn()

  if (location.protocol === 'file:') {
    loading.innerHTML = `<div class="rounded-[4px] border border-[#DFCEAE] bg-[#F6EFE0] p-5"><div class="text-sm font-semibold text-[#7A561E]">${en ? 'Please open via a local HTTP server' : '请用本地服务器打开'}</div><p class="mt-2 text-xs text-ink-700">${en ? 'Opening HTML directly via file:// cannot fetch JSON data. Run ' : '直接双击 HTML 无法加载项目数据。请在 study-program-finder 目录运行 '}<code class="rounded-[2px] bg-ivory px-1.5 py-0.5 tabular-nums text-xs">python3 -m http.server 8000</code>${en ? ' and open ' : '，再访问 '}<code class="rounded-[2px] bg-ivory px-1.5 py-0.5 tabular-nums text-xs">http://127.0.0.1:8000/</code></p></div>`
    return
  }

  try {
    const res = await fetch('./data/programs.json', { cache: 'no-store' })
    const raw = await res.text()
    if (!res.ok) {
      let message = en ? `Failed to load program data (HTTP ${res.status}).` : `无法加载项目数据（HTTP ${res.status}）。`
      try {
        const errBody = JSON.parse(raw)
        if (errBody?.error === 'usage_exceeded' || /usage exceeded/i.test(errBody?.message || '')) {
          message = en
            ? 'Hosting bandwidth limit reached (503). Please preview locally.'
            : '线上站点托管平台（Netlify）本月流量/用量已超限，暂时返回 503，与是否填写背景信息无关。请在 Netlify 控制台查看用量，或改用本地预览。'
        }
      } catch {
        // not JSON error body
      }
      if (res.status === 503 && !message.includes('Netlify')) {
        message += en ? ' Try running python3 -m http.server 8000 locally.' : ' 若使用 study-program-finder.netlify.app，多为托管额度问题；本地请在项目目录运行 python3 -m http.server 8000。'
      } else if (res.status !== 503) {
        message += en ? ' Run python3 -m http.server 8000 locally.' : ' 本地预览请在 study-program-finder 目录运行：python3 -m http.server 8000'
      }
      throw new Error(message)
    }
    const payload = JSON.parse(raw)
    state.programs = (payload.programs || []).map(normalizeProgram)
  } catch (error) {
    const hint = error?.message?.includes('Netlify')
      ? '<p class="mt-2.5 text-xs text-ink-600">本地预览：<code class="rounded-[2px] bg-paper-100 px-1.5 py-0.5 tabular-nums text-xs">cd study-program-finder && python3 -m http.server 8000</code>，再打开 <code class="rounded-[2px] bg-paper-100 px-1.5 py-0.5 tabular-nums text-xs">http://127.0.0.1:8000/</code></p>'
      : `<p class="mt-2.5 text-xs text-ink-600">${en ? 'Ensure you are serving the site over HTTP rather than file://.' : '请确认未用 file:// 直接打开；在项目目录启动本地 HTTP 服务后再访问。'}</p>`
    loading.innerHTML = `<div class="rounded-[4px] border border-paper-200 bg-ivory p-5"><div class="text-sm font-semibold text-ink-950">${en ? 'Load Error' : '加载失败'}</div><p class="mt-2 text-xs text-ink-700">${escapeHtml(String(error?.message || error))}</p>${hint}</div>`
    return
  }

  try {
    renderAssessmentTargets()
    applyProfileStateToForm(state.profileBundle.data)
    renderRegionFilters()
    renderTagFilters()
    renderHeroStats()
    await window.FXUI?.init({ onChange: () => { precomputePppRanks(); apply() } })
    precomputePppRanks()

    setupViewLayout()
    setupViewNavigation()
    applyStaticI18n()
    syncAppView()

    window.SPF_I18N?.onChange?.(handleLanguageChange)

    $('#search').addEventListener('input', (event) => { state.filters.q = event.target.value || ''; apply() })
    $('#sort-key').addEventListener('change', (event) => { state.filters.sortKey = event.target.value; apply() })
    $('#sort-dir').addEventListener('change', (event) => { state.filters.sortDir = event.target.value; apply() })
    $('#toggle-favorite-filter').addEventListener('click', () => { state.filters.onlyFavorites = !state.filters.onlyFavorites; apply() })
    $('#btn-reset').addEventListener('click', resetAllFilters)

    $('#filter-deadline-soon')?.addEventListener('click', () => {
      state.filters.deadlineSoon = !state.filters.deadlineSoon
      apply()
    })

    $('#mobile-filters-toggle')?.addEventListener('click', () => {
      state.mobileFiltersOpen = !state.mobileFiltersOpen
      const secondary = $('#browse-secondary-filters')
      const btn = $('#mobile-filters-toggle')
      if (secondary) secondary.classList.toggle('hidden', !state.mobileFiltersOpen)
      if (btn) {
        btn.setAttribute('aria-expanded', state.mobileFiltersOpen ? 'true' : 'false')
        btn.setAttribute('aria-pressed', state.mobileFiltersOpen ? 'true' : 'false')
        const span = btn.querySelector('span')
        if (span) span.textContent = state.mobileFiltersOpen ? t('toolbar.mobileFiltersOpen') : t('toolbar.mobileFilters')
      }
    })

    window.addEventListener('resize', () => {
      if (state.userToggledViewMode) return
      const targetMode = window.innerWidth < 768 ? 'cards' : loadJsonViewModeFallback()
      if (state.filters.viewMode !== targetMode) {
        state.filters.viewMode = targetMode
        apply()
      }
    })

    const scrollTopBtn = $('#scroll-top')
    const updateScrollTop = () => {
      if (!scrollTopBtn) return
      scrollTopBtn.classList.toggle('is-visible', window.scrollY > 480)
    }
    window.addEventListener('scroll', updateScrollTop, { passive: true })
    scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
    updateScrollTop()

    $('#footer-help')?.addEventListener('click', () => openSimpleOverlay('#help'))
    $('#footer-sources')?.addEventListener('click', openSources)

    $('#ppp-sort-shortcut')?.addEventListener('click', () => {
      state.filters.sortKey = 'ppp'
      state.filters.sortDir = 'asc'
      navigateTo('browse')
      apply()
      $('#table-view')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })

    $('#view-mode-table')?.addEventListener('click', () => {
      state.userToggledViewMode = true
      state.filters.viewMode = 'table'
      saveViewMode('table')
      apply()
    })
    $('#view-mode-cards')?.addEventListener('click', () => {
      state.userToggledViewMode = true
      state.filters.viewMode = 'cards'
      saveViewMode('cards')
      apply()
    })
    $('#assessment-gpa-mode')?.addEventListener('change', syncGpaMode)
    $('#assessment-soft-level')?.addEventListener('change', syncSoftLevelHelper)

    $('#profile-save').addEventListener('click', () => {
      saveProfileState(getProfileFormState())
      showAppMessage(isEn() ? 'Profile saved in this browser.' : '档案已保存到当前浏览器。')
    })
    $('#profile-save-side').addEventListener('click', () => $('#profile-save').click())
    $('#assessment-run').addEventListener('click', runAssessmentFromCurrentForm)
    $('#profile-clear').addEventListener('click', () => {
      clearProfileState()
      applyProfileStateToForm(getDefaultProfileState())
      showAppMessage(isEn() ? 'Cleared saved profile and evaluation results.' : '已清空本地档案与当前评估结果。', 'warn')
      apply()
    })
    $('#profile-clear-side').addEventListener('click', () => $('#profile-clear').click())
    $('#compare-clear')?.addEventListener('click', () => {
      state.compareIds = []
      saveCompareIds()
      apply()
      if (!$('#compare-modal')?.classList.contains('hidden')) renderCompareModalBody()
      if (state.currentView === 'compare') renderComparePage()
    })
    $('#compare-clear-page')?.addEventListener('click', () => $('#compare-clear')?.click())

    $('#btn-open-favorites-side')?.addEventListener('click', () => navigateTo('favorites'))
    $('#btn-open-compare-side')?.addEventListener('click', () => navigateTo('compare'))
    $('#btn-help').addEventListener('click', () => openSimpleOverlay('#help'))
    $('#help-close').addEventListener('click', () => closeOverlay('#help'))
    $('#btn-open-sources').addEventListener('click', openSources)
    $('#sources-close').addEventListener('click', () => closeOverlay('#sources'))

    $('#favorites-close')?.addEventListener('click', () => closeOverlay('#favorites-modal'))
    $('#compare-close')?.addEventListener('click', () => closeOverlay('#compare-modal'))
    $('#modal-close').addEventListener('click', () => closeOverlay('#modal'))
    $('#modal-favorite').addEventListener('click', () => state.currentModalProgramId && toggleFavorite(state.currentModalProgramId))
    $('#modal-compare').addEventListener('click', () => state.currentModalProgramId && toggleCompare(state.currentModalProgramId))

    document.addEventListener('click', (event) => {
      const langBtn = event.target.closest('[data-lang-toggle]')
      if (langBtn) {
        event.preventDefault()
        window.SPF_I18N?.setLang?.(langBtn.getAttribute('data-lang-toggle'))
        return
      }

      const regionTab = event.target.closest('[data-region-tab]')
      if (regionTab) {
        const key = regionTab.getAttribute('data-region-tab')
        if (key === '__all') {
          state.filters.regions = new Set()
        } else {
          const onlySelected = state.filters.regions.size === 1 && state.filters.regions.has(key)
          state.filters.regions = onlySelected ? new Set() : new Set([key])
        }
        renderRegionFilters()
        apply()
        return
      }

      const regionButton = event.target.closest('[data-filter-region]')
      if (regionButton) {
        const key = regionButton.getAttribute('data-filter-region')
        if (state.filters.regions.has(key)) state.filters.regions.delete(key)
        else state.filters.regions.add(key)
        renderRegionFilters()
        apply()
        return
      }

      const tagButton = event.target.closest('[data-filter-tag]')
      if (tagButton) {
        const key = tagButton.getAttribute('data-filter-tag')
        if (state.filters.tags.has(key)) state.filters.tags.delete(key)
        else state.filters.tags.add(key)
        renderTagFilters()
        apply()
        return
      }

      const expandTagsBtn = event.target.closest('[data-toggle-tags-expand]')
      if (expandTagsBtn) {
        state.tagsExpanded = !state.tagsExpanded
        renderTagFilters()
        return
      }

      const actionButton = event.target.closest('[data-action]')
      if (actionButton) {
        const id = actionButton.getAttribute('data-id')
        const action = actionButton.getAttribute('data-action')
        event.preventDefault()
        event.stopPropagation()
        if (action === 'toggle-favorite') toggleFavorite(id)
        if (action === 'toggle-compare') toggleCompare(id)
        if (action === 'open-detail') openModal(getProgramById(id))
        if (action === 'open-assessment') navigateTo('assessment')
        if (action === 'reset-filters') resetAllFilters()
        if (state.currentView === 'favorites') renderFavoritesPage()
        if (state.currentView === 'compare') renderComparePage()
        if (!$('#favorites-modal')?.classList.contains('hidden')) renderFavoriteModalBody()
        return
      }

      const rowTrigger = event.target.closest('[data-open-program]')
      if (rowTrigger && !event.target.closest('[data-stop-row-click]')) {
        openModal(getProgramById(rowTrigger.getAttribute('data-open-program')))
      }
    })

    window.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return
      closeOverlay('#modal')
      closeOverlay('#help')
      closeOverlay('#sources')
      closeOverlay('#favorites-modal')
      closeOverlay('#compare-modal')
    })
  } catch (initError) {
    console.error(initError)
    showAppMessage(`${isEn() ? 'UI initialization error: ' : '界面初始化出错：'}${initError.message}`, 'warn')
  } finally {
    revealBrowseApp()
    apply()
  }
}

function loadJsonViewModeFallback () {
  return localStorage.getItem(STORAGE_KEYS.viewMode) === 'cards' ? 'cards' : 'table'
}

function revealBrowseApp () {
  $('#loading')?.classList.add('hidden')
  $('#view-browse')?.classList.remove('hidden')
  $('#app')?.classList.remove('hidden')
}

main()
