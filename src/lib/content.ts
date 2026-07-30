/** 公开内容包：仅含可对客信息。报价与演示密码禁止写入本文件。 */

export const SITE = {
  name: "轻赢宝",
  nameEn: "EaseHUB",
  tagline: "智慧酒店软硬件一站式解决方案",
  description:
    "酒店系统 PMS · 全平台直连 · 自助入住 · 智能硬件。帮酒店更易管理、更易获客、更易营销、更易降本。",
  demoUrl: "https://pms.qingyingbao.com",
  phone: "400-000-3665",
  stats: [
    { value: "6500+", label: "累计服务商家" },
    { value: ">90%", label: "商家续订率" },
    { value: "+30%", label: "综合收益提升空间" },
    { value: "7×24", label: "全程服务支持" },
  ],
} as const;

export const NAV = [
  { href: "#products", label: "产品矩阵" },
  { href: "#scenes", label: "核心场景" },
  { href: "#compare", label: "版本对比" },
  { href: "#demo", label: "在线体验" },
] as const;

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  badge?: string;
  accent: string;
  /** 右侧预览图；缺图时用占位 */
  image?: string;
};

/** 官网只展示对外主线，不堆全部内部模块 */
export const PRODUCTS: Product[] = [
  {
    id: "pms",
    name: "云 PMS + 微 PMS",
    subtitle: "电脑端 + 手机端",
    summary:
      "房态、房价、订单、入住退房、报表一体化。前台约 1 小时上手，老板手机也能管店。",
    highlights: [
      "实时房态与远期房态",
      "房价日历与库存",
      "快捷 / 团队预订",
      "订单与智慧支付",
      "经营报表与分析",
    ],
    badge: "核心",
    accent: "from-blue-600 to-cyan-500",
    image: "/images/old-plate1.png",
  },
  {
    id: "channel",
    name: "渠道直连",
    subtitle: "全平台价库同步",
    summary:
      "美团、携程、飞猪、抖音、京东等订单、价格、库存实时同步，减少漏单与乱价。",
    highlights: [
      "主流 OTA 直连",
      "价库实时同步",
      "订单聚合管理",
      "渠道动销诊断",
    ],
    badge: "增长",
    accent: "from-indigo-600 to-blue-500",
    image: "/images/old-plate3.png",
  },
  {
    id: "marketing",
    name: "会员私域",
    subtitle: "直销 · 分销 · 复购",
    summary: "微信订房、会员等级储值积分、分销码拉新，帮酒店沉淀自己的客人。",
    highlights: [
      "微信订房小程序",
      "会员等级与储值",
      "分销码与分润",
      "会员商城",
    ],
    badge: "私域",
    accent: "from-rose-600 to-orange-500",
    image: "/images/old-plate4.png",
  },
  {
    id: "self-checkin",
    name: "自助入住",
    subtitle: "三种路径 · 无人前台",
    summary:
      "手机扫码入住、Pad 刷脸入住、自助机发卡，公安上传与开门取电全链路打通。",
    highlights: [
      "手机扫码入住",
      "Pad 刷脸入住",
      "自助机发卡",
      "公安 PSB 上传",
      "门锁 / 取电联动",
    ],
    badge: "热门",
    accent: "from-emerald-600 to-teal-400",
    image: "/images/old-self.png",
  },
  {
    id: "esports",
    name: "电竞硬件监测",
    subtitle: "硬件变动预警",
    summary:
      "电竞场景插件可实时监测电脑硬件状态；出现硬件变动时，向老板、管家及 PMS 推送预警通知。",
    highlights: [
      "电脑硬件实时监测",
      "硬件变动即时预警",
      "通知老板 / 管家 / PMS",
      "降低设备丢失与纠纷",
    ],
    badge: "电竞",
    accent: "from-slate-700 to-slate-500",
    image: "/images/esports-monitor.png",
  },
  {
    id: "ops",
    name: "代运营服务",
    subtitle: "系统 + 运营增长",
    summary: "渠道精细化运营、促销与收益诊断，由顾问团队与系统协同交付。",
    highlights: ["渠道运营", "促销动销", "收益诊断", "一对一方案"],
    accent: "from-sky-600 to-blue-500",
    image: "/images/marketing.png",
  },
];

export const SCENES = [
  {
    id: "manage",
    title: "易管理",
    slogan: "一部手机，对老板在家把店管好",
    points: [
      "全部业务可脱离电脑处理",
      "收益目标与进度提醒",
      "客源、渠道、房型多维分析",
      "热点事件：演唱会等城市热点可看",
    ],
  },
  {
    id: "acquire",
    title: "易获客",
    slogan: "渠道多，提升酒店收入",
    points: [
      "主流平台快速对接",
      "订单价格房量实时同步",
      "卖房宝拓展增量客源",
      "全网评论聚合管理",
    ],
  },
  {
    id: "market",
    title: "易营销",
    slogan: "会员直销 + 新媒体玩法",
    points: [
      "酒店直销小程序",
      "会员等级、折扣、储值、积分",
      "分销码拉新分润",
      "抖音团购券 / 达人直播接入",
    ],
  },
  {
    id: "cost",
    title: "易降本",
    slogan: "自助入住与智能硬件减人工",
    points: [
      "三种自助路径降低前台人力",
      "公安上传与开门取电联动",
      "客房派单与消耗清晰可见",
      "渠道自动对账减少差错",
    ],
  },
  {
    id: "esports",
    title: "电竞场景",
    slogan: "硬件变动实时预警",
    points: [
      "监测电竞电脑硬件状态",
      "硬件变动即时告警",
      "同步通知老板、管家、PMS",
      "降低设备丢失与客诉纠纷",
    ],
  },
] as const;

export type CompareRow = {
  category: string;
  module: string;
  standard: "yes" | "no" | "optional";
  pro: "yes" | "no" | "optional";
};

/**
 * 版本对比明细：对齐官方版本对比图 + 功能点清单，给客户看能力边界。
 * yes=标配，optional=可选加购，no=不含
 */
export const COMPARE_ROWS: CompareRow[] = [
  // 云 PMS（电脑端）
  { category: "云 PMS", module: "实时房态图", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "远期房态", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "远期房间明细", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "联房管理", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "房价 / 价格日历", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "库存管理", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "快捷预订", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "团队预订", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "自动排房", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "快捷入住 / 退房", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "订单管理", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "预售券订单", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "客户档案", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "协议单位", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "小商品管理", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "商品消费 / 退单", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "消费明细打印", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "小商品关联库存", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "收入报表", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "经营报表", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "交接班报表", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "应收账报表", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "宾客账报表", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "客房打扫报表", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "早餐报表", standard: "yes", pro: "yes" },
  { category: "云 PMS", module: "智慧支付（微信 / 支付宝）", standard: "yes", pro: "yes" },

  // 微 PMS（手机端）
  { category: "微 PMS", module: "手机房态图", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "手机远期房态 / 明细", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "手机联房管理", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "手机房价 / 库存", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "手机快捷 / 团队预订", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "手机自动排房", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "手机快捷入住", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "手机订单管理", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "手机经营报表", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "预测分析报表", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "前台端", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "老板端", standard: "yes", pro: "yes" },
  { category: "微 PMS", module: "曝光转化分析", standard: "optional", pro: "yes" },
  { category: "微 PMS", module: "热点事件分析", standard: "optional", pro: "yes" },
  { category: "微 PMS", module: "门店收益达成分析", standard: "optional", pro: "yes" },

  // 渠道直连
  { category: "渠道直连", module: "携程系直连", standard: "yes", pro: "yes" },
  { category: "渠道直连", module: "美团直连", standard: "yes", pro: "yes" },
  { category: "渠道直连", module: "飞猪直连", standard: "yes", pro: "yes" },
  { category: "渠道直连", module: "抖音直连", standard: "yes", pro: "yes" },
  { category: "渠道直连", module: "京东直连", standard: "yes", pro: "yes" },
  { category: "渠道直连", module: "订单同步", standard: "yes", pro: "yes" },
  { category: "渠道直连", module: "价格 / 库存 / 房态同步", standard: "yes", pro: "yes" },
  { category: "渠道直连", module: "评论同步管理", standard: "yes", pro: "yes" },
  { category: "渠道直连", module: "自动接单", standard: "yes", pro: "yes" },
  { category: "渠道直连", module: "营销活动对接", standard: "optional", pro: "yes" },
  { category: "渠道直连", module: "美团民宿直连", standard: "optional", pro: "optional" },

  // 房务
  { category: "房务管理", module: "客房派单", standard: "optional", pro: "yes" },
  { category: "房务管理", module: "客耗品管理", standard: "no", pro: "yes" },
  { category: "房务管理", module: "房务统计分析", standard: "no", pro: "yes" },

  // 单店营销
  { category: "单店营销", module: "微信订房", standard: "optional", pro: "yes" },
  { category: "单店营销", module: "会员商城", standard: "optional", pro: "yes" },
  { category: "单店营销", module: "会员卡售卖", standard: "optional", pro: "yes" },
  { category: "单店营销", module: "会员发展", standard: "optional", pro: "yes" },
  { category: "单店营销", module: "会员分销码", standard: "optional", pro: "yes" },
  { category: "单店营销", module: "PC 会员管理", standard: "optional", pro: "yes" },
  { category: "单店营销", module: "PC 会员报表", standard: "optional", pro: "yes" },

  // 自助入住
  { category: "自助入住", module: "客人扫码自助入住", standard: "optional", pro: "yes" },
  { category: "自助入住", module: "自助机 / Pad 对接", standard: "optional", pro: "yes" },
  { category: "自助入住", module: "AI 灵犀 · 陌生人识别", standard: "optional", pro: "yes" },

  // 外部对接
  { category: "外部对接", module: "门锁对接", standard: "yes", pro: "yes" },
  { category: "外部对接", module: "身份证读卡器对接", standard: "yes", pro: "yes" },
  { category: "外部对接", module: "电子房价牌", standard: "optional", pro: "yes" },
  { category: "外部对接", module: "公安系统接口", standard: "optional", pro: "yes" },
  { category: "外部对接", module: "智能电视对接", standard: "optional", pro: "optional" },

  // 扩展
  { category: "扩展能力", module: "电竞硬件防盗监测", standard: "optional", pro: "optional" },
  { category: "扩展能力", module: "技术支持 + 硬件对接服务", standard: "yes", pro: "yes" },
];

export const VERSION_OPTIONS = [
  { id: "standard", label: "标准版", desc: "单店核心经营 + 主流渠道直连" },
  { id: "pro", label: "专业版", desc: "含营销、自助入住、收益与派单等进阶能力" },
  { id: "unsure", label: "暂不确定", desc: "希望顾问根据门店情况推荐" },
] as const;

export const BIZ_TYPES = [
  { id: "hotel", label: "酒店" },
  { id: "homestay", label: "民宿" },
  { id: "apartment", label: "公寓 / 长租" },
  { id: "chain", label: "连锁 / 多店" },
  { id: "other", label: "其他" },
] as const;

export const SCALE_OPTIONS = [
  { id: "1-20", label: "1–20 间" },
  { id: "21-50", label: "21–50 间" },
  { id: "51-100", label: "51–100 间" },
  { id: "101-200", label: "101–200 间" },
  { id: "200+", label: "200 间以上" },
] as const;

export const HARDWARE_OPTIONS = [
  { id: "lock", label: "智能门锁" },
  { id: "power", label: "取电 / 控电" },
  { id: "kiosk", label: "自助机 / Pad 刷脸" },
  { id: "idcard", label: "身份证读卡" },
  { id: "priceboard", label: "电子房价牌" },
  { id: "esports", label: "电竞硬件监测" },
  { id: "none", label: "暂不需要硬件" },
] as const;

export const TRUST = [
  { title: "持续研发投入", text: "自主创新，科技驱动酒店经营数字化。" },
  { title: "高续订口碑", text: "商家续订率超过 90%，长期陪伴门店成长。" },
  { title: "软硬一体", text: "PMS、渠道、自助入住与智能硬件同一套体系。" },
  { title: "顾问式交付", text: "方案与报价由顾问一对一沟通，不在线标价。" },
] as const;

/** 官网系统实景：只放可对外模块，子能力一次列出 */
export const SHOWCASE_MODULES = [
  {
    id: "room",
    label: "房态",
    title: "实时房态",
    desc: "空净、在住、预抵、脏房一目了然，前台点房即可办理业务。",
    image: "/images/old-plate1.png",
    children: [
      "实时房态图",
      "远期房态",
      "房间明细",
      "房价日历",
      "楼层 / 房型筛选",
    ],
  },
  {
    id: "order",
    label: "订单",
    title: "订单中心",
    desc: "全渠道订单进一个列表，预抵预离与待办不再漏。",
    image: "/images/old-plate2.png",
    children: ["全部订单", "今日预抵 / 预离", "待确认", "渠道订单", "综合查询"],
  },
  {
    id: "channel",
    label: "渠道",
    title: "渠道直连",
    desc: "美团、携程、飞猪、抖音等价库同步，少漏单、少乱价。",
    image: "/images/old-plate3.png",
    children: ["美团 / 携程 / 飞猪", "抖音 / 京东", "价库同步", "评论同步"],
  },
  {
    id: "member",
    label: "会员",
    title: "会员私域",
    desc: "微信订房沉淀自有客源，会员与分销提升复购。",
    image: "/images/old-plate4.png",
    children: ["微信订房", "会员等级", "储值积分", "分销码"],
  },
  {
    id: "self",
    label: "自助",
    title: "自助入住",
    desc: "扫码、刷脸、自助机三路径，前台人力更省。",
    image: "/images/old-self.png",
    children: ["手机扫码入住", "Pad 刷脸入住", "自助机发卡", "公安上传", "门锁开门"],
  },
] as const;
