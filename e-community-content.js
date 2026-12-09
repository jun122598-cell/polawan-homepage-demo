const communityOfflinePosts = [
  {
    "id": "1dada3f9-4868-460b-8950-3db8b3d64ded",
    "board": "demand",
    "authorName": "统一登录有限公司",
    "createdAt": "2026-11-17T11:07:51.733718+08:00",
    "likes": 1,
    "comments": 1,
    "views": 32,
    "summary": "号生的第一条帖子"
  },
  {
    "id": "03019297-d954-4c90-8c10-65ba8d189799",
    "board": "demand",
    "authorName": "jagger",
    "createdAt": "2026-11-13T16:50:22.523564+08:00",
    "likes": 2,
    "comments": 1,
    "views": 18,
    "summary": "我想要再造一个英伟达"
  },
  {
    "id": "ee36d12b-007e-4296-b99e-84632f1b4f13",
    "board": "demand",
    "authorName": "zhangyan",
    "createdAt": "2026-11-12T16:29:03.373269+08:00",
    "likes": 1,
    "comments": 0,
    "views": 10,
    "summary": "发布一条视频"
  },
  {
    "id": "3f10bea6-a6ff-46c7-bf87-335a173292ca",
    "board": "demand",
    "authorName": "zhangyan",
    "createdAt": "2026-11-11T19:03:04.009465+08:00",
    "likes": 1,
    "comments": 0,
    "views": 9,
    "summary": "我帅吗"
  },
  {
    "id": "e463c803-09cb-47b9-9155-6c4593f88311",
    "board": "field",
    "authorName": "zhangyan",
    "createdAt": "2026-11-11T15:59:07.935925+08:00",
    "likes": 0,
    "comments": 0,
    "views": 2,
    "summary": "我分享一下我的经验吧"
  },
  {
    "id": "831afd9b-72c9-4229-9fc2-b2ecdc67aa42",
    "board": "field",
    "authorName": "zhangyan",
    "createdAt": "2026-11-11T15:19:31.036100+08:00",
    "likes": 0,
    "comments": 0,
    "views": 0,
    "summary": "我发布一条视频"
  }
];

const communityGuides = [
  {
    id: "brief", channel: "project", tags: ["企业需求", "项目实践"], cover: "brief",
    title: "怎样把业务问题写成一份可交付的需求？",
    summary: "从一张有差异的月结单开始，把业务场景、交付物和验收方式写清楚，方便团队判断能否承接。",
    sections: [
      ["先写清谁在什么时候遇到问题", "例如，每月底，财务要把运单、签收单和发票逐项核对。把输入来自哪里、目前怎样发现差异、谁有权确认差异分别写下。"],
      ["列出团队最后要交付的东西", "可以具体到一张差异表：每行包含单号、两侧金额、差额和待确认原因。需要接入已有系统时，把系统、可用字段和可提供的脱敏样本一并说明。"],
      ["把验收放在第一版需求里", "选择一个已人工核对的账期，用同一批数据比较结果。约定哪些差异必须检出，哪些情况需要人工判断，再补上负责人、交付时间和预算范围。"]
    ], cta: "前往需求广场", href: "e-demand-v3.html"
  },
  {
    id: "acceptance", channel: "project", tags: ["交付复盘", "项目实践"],
    title: "如何约定项目的验收标准？",
    summary: "用双方都能复查的样本、判断规则和交付记录，明确一个里程碑什么时候算完成。",
    sections: [
      ["共同选取样本", "把常见情况和容易出错的情况分开。验收前固定样本版本和预期结果，双方各留一份。"],
      ["逐项约定判断规则", "写明每项交付物由谁检查、怎样检查、需要提交哪份记录。对于有争议的结果，约定人工复核流程。"],
      ["留下交付记录", "把通过项、待修项和截止时间写进同一份清单。修订后重复执行受影响的检查，由双方确认本次里程碑。"]
    ], cta: "浏览企业需求", href: "e-demand-v3.html#projects"
  },
  {
    id: "employee", channel: "project", tags: ["数字员工", "项目实践"],
    title: "发布数字员工前要准备什么？",
    summary: "让需求方看懂数字员工接受哪些输入、输出什么，以及什么时候需要人来接手。",
    sections: [
      ["描述一项完整任务", "例如客服助手可以根据问题检索知识库并生成回复草稿。写下启动条件、适用渠道和必须依赖的数据。"],
      ["给出可核对的输入和输出", "准备一条脱敏问题和一份对应的回复，标出引用出处、可编辑字段以及管理员需要配置的权限。"],
      ["标明人工接管的边界", "遇到资料缺失、权限不足或高影响决策时，列明由谁接手。发布时填写版本、服务范围与联系渠道，方便需求方继续沟通。"]
    ], cta: "前往资源广场", href: "e-market.html"
  }
];
const communityReading = [
  {id:"digital-employees", channel:"technology", tags:["数字员工","任务规划"], author:"PolaWan · 资源广场", title:"在资源广场找到适合项目的数字员工", summary:"用需求拆解专家梳理业务目标，再用任务拆解专家明确分工、依赖和交付节点。查看每位数字员工的能力与适用场景。", cover:"assets/community/polawan-digital-employees.jpg", href:"e-market.html#market-directory"},
  {id:"agents", channel:"technology", tags:["智能体开发"], author:"千帆社区 · neo", title:"多智能体协同开发实践", summary:"查看在千帆平台上组织多个智能体、分配任务并协同执行的开发实践。", href:"https://qianfan.cloud.baidu.com/qianfandev/topic/686750"},
  {id:"notes", channel:"technology", tags:["智能体开发"], author:"千帆社区", title:"AI 视频笔记插件的技术原理与实践", summary:"了解视频内容如何转成可检索、可阅读的笔记。", href:"https://qianfan.cloud.baidu.com/qianfandev/topic/687014"}
];
