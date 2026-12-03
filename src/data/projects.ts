export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectHighlight {
  code: string;
  title: string;
  summary: string;
}

export interface ProjectItem {
  slug: 'orbitspace' | 'kova' | 'dropdrop';
  index: string;
  categoryLabel: string;
  commitHash: string;
  name: string;
  subtitle: string;
  accent: string;
  role: string;
  formFactor: string;
  license: string;
  repoDisplay: string;
  repoUrl: string;
  stack: string[];
  shortTags: string[];
  homePitch: string;
  overview: string;
  metrics: ProjectMetric[];
  highlights: ProjectHighlight[];
  boundaries: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'orbitspace',
    index: '01',
    categoryLabel: '协同空间',
    commitHash: 'a4f9c21',
    name: 'OrbitSpace',
    subtitle: '团队代码进度与文档协同平台',
    accent: '#daff78',
    role: '后端核心 · 前端画布 · CLI',
    formFactor: '模块化单体 + 网页工作台 + CLI',
    license: 'Apache-2.0',
    repoDisplay: 'github.com/oneadto00/OrbitSpace',
    repoUrl: 'https://github.com/oneadto00/OrbitSpace',
    stack: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'Yjs', 'MySQL', 'Redis', 'MinIO', 'Python'],
    shortTags: ['即时撤权', 'SVG 轨道', '双序号群聊', '多人文档'],
    homePitch:
      '小团队聊未提交的代码改动，平时总靠截图发群里，过两天就找不着上下文。OrbitSpace 把本地快照、行级批注、群聊和协作文档收进同一个空间。',
    overview:
      '给使用 Git 的小研发团队用的协同工具。核心用 Java 21 模块化单体承接空间权限、群聊和快照，文档协同和耗时解析按需挂接独立服务。',
    metrics: [
      { label: '后端架构', value: 'Java 21 模块化单体 + Outbox / Redis Streams' },
      { label: '权限回收', value: '按成员授权周期撤权，接口、群聊与 CLI 同步失效' },
      { label: '轨道渲染', value: 'Web Worker 算布局 + SVG 视口虚拟化' },
      { label: '文档协同', value: 'TipTap + Yjs 增量落盘，支持无损恢复' },
    ],
    highlights: [
      {
        code: '01 · 移出即失效',
        title: '成员撤权走全路径校验',
        summary:
          '每个成员绑定一个授权周期号（membership_epoch）。移出空间时递增周期并通过 Outbox 与 Redis 广播，正在连着的 WebSocket、还没过期的 CLI 凭证和快照读取都会立刻失效，重新加回来也不会复活旧凭证。',
      },
      {
        code: '02 · 主动共享 WIP',
        title: '先扫敏感内容、确认后再上传',
        summary:
          'CLI 用 RFC 8628 设备流登录，不会在后台偷偷传代码。每次上报前先按 .orbitignore 和密钥规则扫一遍，锁定本次内容让本人确认后再发；前端画布会把「未共享」和「实际删除」标清楚，不混为一谈。',
      },
      {
        code: '03 · 群聊与异步任务',
        title: '断线不丢消息，迟到任务不盖旧账',
        summary:
          '发消息时在同一个数据库事务里加锁分双序号、写消息和 Outbox，提交后才回 ACK，断网回来靠双游标把缺口补齐；Python 解析任务在沙箱里走代理防 SSRF，结果写回前做四重校验，防止已取消的任务反过来覆盖新状态。',
      },
    ],
    boundaries: [
      '只按实际上传的级别（仅元信息 / 仅补丁 / 完整代码树）开放对应查看能力，不会凭空还原没传上来的文件。',
      '原始 Git 提交号和脱敏后的快照号分开存放，群聊卡片永远指向当时那一份不可变快照。',
    ],
  },
  {
    slug: 'kova',
    index: '02',
    categoryLabel: '控制平面',
    commitHash: 'ea02078',
    name: 'Kova',
    subtitle: '本地工程辅助控制平面与微内核',
    accent: '#22d3ee',
    role: '微内核 · 桌面端 · CLI · MCP',
    formFactor: '常驻守护进程 + Tauri 2 桌面端 / CLI / MCP',
    license: 'Apache-2.0',
    repoDisplay: 'github.com/oneadto00/Kova',
    repoUrl: 'https://github.com/oneadto00/Kova',
    stack: ['Rust', 'Tokio', 'Tauri 2', 'React 19', 'TypeScript', 'QuickJS', 'SQLite WAL', 'MCP', 'xterm.js'],
    shortTags: ['一核三端', '零领域内核', '安全门控', '动态 MCP'],
    homePitch:
      '写代码之外总要来回切窗口：管服务、看报错、开终端，还得防 AI 越权改数据。Kova 用常驻微内核配合桌面端、CLI 与 MCP 统一接管，所有具体领域能力按标准模块协议平等接入。',
    overview:
      '面向软件开发、数据科学、网络与云的本地常驻零领域逻辑微内核与工程辅助控制平面。采用「一核三端」与 6-Crate 依赖防火墙架构，专注自动化、管理与检修，绝不内置源码编辑器。',
    metrics: [
      { label: '一核三端', value: '常驻 kovad 守护进程 + Tauri 2 桌面端 / CLI / MCP 瘦客户端' },
      { label: '微内核边界', value: '6-Crate 单向依赖防火墙 + 6 大领域无关正交原语' },
      { label: '模块扩展', value: 'L1 向量模板 / L2 QuickJS / L3 并发 Sidecar + .kovapkg 校验' },
      { label: '安全门控', value: '四级环境锁 + 一次性防调包审批 + OS 钥匙串内存零化注入' },
    ],
    highlights: [
      {
        code: '01 · 零领域微内核',
        title: '6 大正交原语与零特权标准模块生态',
        summary:
          '主仓按 6 个 Crate 划清依赖防火墙，内核只做 DAG 执行、持久 PTY 与查询会话、工作区/内容路由、诊断修复、安全门控和三层模块宿主，绝不硬编码 Git、Docker 或数据库驱动；桌面端由契约与 Render IR 动态装配，像 kova-git 等领域能力全部走同一套 kova.module/v1 契约和一致性验收接入。',
      },
      {
        code: '02 · 安全与持久终端',
        title: '四级环境门控、防调包审批与无损 p10k 终端',
        summary:
          '连接与受控操作按本地/开发/预发/生产四级隔离，预发与生产默认锁定只读；高危审批采用一次性消费并绑定规范化入参摘要防调包，外部 MCP Agent 永远零自批权。终端由 kovad 维护带样式的权威 VT 网格快照，零侵入兼容 OMZ / Powerlevel10k，关窗重开不中断也不花屏。',
      },
      {
        code: '03 · 检修与动态 MCP',
        title: 'R1/R2/R3 三层修复交棒与懒发现元工具',
        summary:
          '服务、测试巡检、终端命令块与查询报错统一进诊断总线指纹去重，按受门控修复、确定性工具代跑与 IDE/AI 上下文交棒分层处理；MCP 适配器只暴露 6 个核心元工具外加 kova_tools_search / invoke 懒发现路由，带字节预算与全链路 [REDACTED] 密钥脱敏。',
      },
    ],
    boundaries: [
      '绝不内置源码或文档编辑器：文件预览与历史 Diff 严格只读且不污染工作树，合法写盘仅限受管产物目录、经审批的外部工具链修复及显式 VCS 变更。',
      '主仓纯净零预置领域模块，需按需安装 .kovapkg 扩展（如 kova-git）；L3 Sidecar 的 OS 级内核沙盒（Seatbelt / Landlock）与内核级 SSH 隧道仍在规划中，审批界面会如实标注权限强制等级。',
    ],
  },
  {
    slug: 'dropdrop',
    index: '03',
    categoryLabel: '局域网快传',
    commitHash: 'c91d04f',
    name: 'Dropdrop',
    subtitle: '局域网安全文件中转工具',
    accent: '#ff4d3d',
    role: 'CLI · 服务端 · 网页端',
    formFactor: '命令行服务 + 浏览器六位码收发',
    license: 'Apache-2.0',
    repoDisplay: 'github.com/oneadto00/Dropdrop',
    repoUrl: 'https://github.com/oneadto00/Dropdrop',
    stack: ['Node.js', 'TypeScript', 'Fastify', 'Vue 3', 'SQLite WAL', 'Playwright'],
    shortTags: ['自动挑网卡', '原子配额', '断点续传', '防写满磁盘'],
    homePitch:
      '同局域网跨设备传文件，不想装 App 也不想绕网盘。主机起一条命令就自动挑好物理网卡出二维码，手机电脑扫码输六位取件码直接收发，用完或过期自动清掉。',
    overview:
      '定位很单一的局域网临时文件中转工具。发送端传完可以关网页，接收端靠六位取件码按次数下载；重点聚焦于并发扣减、断点续传、磁盘余量和自动清理。',
    metrics: [
      { label: '文件传输', value: '流式读写落盘 + SHA-256 校验 + HTTP Range 续传' },
      { label: '次数控制', value: 'SQLite WAL 短事务原子占额，防并发超卖' },
      { label: '访问防护', value: 'HttpOnly Cookie + CSRF + HMAC 摘要 + Nonce 锁' },
      { label: '磁盘保护', value: '强制预留 1 GiB 空间防写满，过期或耗尽自动删' },
    ],
    highlights: [
      {
        code: '01 · 次数算得准',
        title: '同一会话续传不重复扣次数',
        summary:
          '光看文件列表不扣名额，同一浏览器在第一次真正拉文件时通过 SQLite WAL 短事务扣掉一个名额；后面下载同批次别的附件或断网续传都复用这次授权，多人同时点下载也不会超发。',
      },
      {
        code: '02 · 少踩局域网坑',
        title: '自动跳过虚拟网卡，补齐安全细节',
        summary:
          '启动时自动避开链路本地和代理虚拟网段，直接打出局域网可连的地址和二维码；服务端做好 Cookie、CSRF、取件码摘要和控制通道验签，避免局域网里被顺手乱扫。',
      },
      {
        code: '03 · 清理可控',
        title: '预留磁盘空间与可预演清理',
        summary:
          '支持单文件、单批次和总容量上限，并硬性预留 1 GiB 防止把主机磁盘撑爆；次数用光或到期自动清场，也提供 cleanup --dry-run 先预览再删，整套流程跑过 Playwright E2E 验证。',
      },
    ],
    boundaries: [
      '重启服务会让旧批次和会话直接失效，目前不做跨进程重启续传，也不自动帮多文件打 ZIP 包。',
      '删除只针对实例自己的暂存目录和数据库记录，无法抹除接收设备已经保存下来的副本。',
    ],
  },
];

export function getNextProject(slug: string): ProjectItem {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
