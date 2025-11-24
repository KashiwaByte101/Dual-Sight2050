
import { CharacterType, Level, StoryData } from '../types';
import { getOptionImage, getQuestionImage, Videos } from '../assets';

const MALE_STORY: Level[] = [
  {
    id: 1,
    title: "第 1 关：底层区突围",
    introVideo: Videos.MALE_LEVEL_1,
    introText: "你回到家，发现家中一片狼藉。妹妹艾拉不见了踪影，空气中残留着智人特有的消毒水味。那是共生体的猎手——莉娜。远处，共生体的无人机群正在蜂拥而至...",
    outroText: "虽然暂时摆脱了包围，但你知道，这才刚刚开始。妹妹的气息指向了更危险的区域...",
    questions: [
      {
        id: "M1-Q1",
        title: "突围方式",
        description: "莉娜挟持着艾拉正准备撤离，前方是重兵把守的出口。",
        imageUrl: getQuestionImage('M', 1, 1),
        options: [
          { id: "A", type: 'A', text: "激活突变链（手掌吸附）", description: "攀爬管道绕后突袭", imageUrl: getOptionImage('M', 1, 1, 'A'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "激活抗性链（污染抗性）", description: "引爆废弃生物罐制造烟雾", imageUrl: getOptionImage('M', 1, 1, 'B'), effect: { energyCost: 10, healthCost: 10, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "激活代偿链（减速换伤害）", description: "正面拦截莉娜", imageUrl: getOptionImage('M', 1, 1, 'C'), effect: { energyCost: 30, healthCost: 20, cooperationScore: 0 } },
        ]
      },
      {
        id: "M1-Q2",
        title: "应对无人机",
        description: "天空传来嗡嗡声，三架战斗无人机锁定了你的位置。",
        imageUrl: getQuestionImage('M', 1, 2),
        options: [
          { id: "A", type: 'A', text: "驯服引路鼠", description: "干扰无人机信号", imageUrl: getOptionImage('M', 1, 2, 'A'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 1 } },
          { id: "B", type: 'B', text: "提取植物毒素", description: "投掷破坏传感器", imageUrl: getOptionImage('M', 1, 2, 'B'), effect: { energyCost: 10, healthCost: 5, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "基因共鸣", description: "呼唤原生人牵制", imageUrl: getOptionImage('M', 1, 2, 'C'), effect: { energyCost: 25, healthCost: 0, cooperationScore: 2 } },
        ]
      },
      {
        id: "M1-Q3",
        title: "艾拉的选择",
        description: "你短暂接触到了艾拉，但莉娜的增援即将赶到。",
        imageUrl: getQuestionImage('M', 1, 3),
        options: [
          { id: "A", type: 'A', text: "让艾拉藏进安全屋", description: "后续需二次营救", imageUrl: getOptionImage('M', 1, 3, 'A'), effect: { energyCost: 0, healthCost: 0, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "带艾拉往污染区逃跑", description: "莉娜难以跟进", imageUrl: getOptionImage('M', 1, 3, 'B'), effect: { energyCost: 20, healthCost: 10, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "说服艾拉假装顺从", description: "寻找时机共同反击", imageUrl: getOptionImage('M', 1, 3, 'C'), effect: { energyCost: 0, healthCost: 0, cooperationScore: 3 } },
        ]
      }
    ]
  },
  {
    id: 2,
    title: "第 2 关：污染区追踪",
    introVideo: Videos.MALE_LEVEL_2,
    introText: "为了避开追踪，莉娜带着艾拉进入了低污染区。这里的辐射对智人是致命的，但对你来说，却是主场...",
    outroText: "通过污染区的痕迹，你逐渐缩短了距离。",
    questions: [
      {
        id: "M2-Q1",
        title: "追踪策略",
        description: "污染区的地形复杂，视野极差。",
        imageUrl: getQuestionImage('M', 2, 1),
        options: [
          { id: "A", type: 'A', text: "激活听觉放大", description: "监听莉娜的 AI 通讯", imageUrl: getOptionImage('M', 2, 1, 'A'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 1 } },
          { id: "B", type: 'B', text: "与原生生物共鸣", description: "让其带路追踪", imageUrl: getOptionImage('M', 2, 1, 'B'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 2 } },
          { id: "C", type: 'C', text: "提取生物信号", description: "通过基因能量定位", imageUrl: getOptionImage('M', 2, 1, 'C'), effect: { energyCost: 10, healthCost: 5, cooperationScore: 0 } },
        ]
      },
      {
        id: "M2-Q2",
        title: "遭遇变异生物",
        description: "一只被实验废料污染的巨型蜥蜴挡住了去路。",
        imageUrl: getQuestionImage('M', 2, 2),
        options: [
          { id: "A", type: 'A', text: "毒素免疫", description: "绕过生物直接追踪", imageUrl: getOptionImage('M', 2, 2, 'A'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "伤口愈合", description: "正面击杀获取能量", imageUrl: getOptionImage('M', 2, 2, 'B'), effect: { energyCost: 30, healthCost: 20, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "代偿链：伪装", description: "降低移速规避攻击", imageUrl: getOptionImage('M', 2, 2, 'C'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 0 } },
        ]
      },
      {
        id: "M2-Q3",
        title: "莉娜的陷阱",
        description: "莉娜利用逻辑推演，在必经之路上设下了电磁陷阱。",
        imageUrl: getQuestionImage('M', 2, 3),
        options: [
          { id: "A", type: 'A', text: "基因适应", description: "强行突破（受伤）", imageUrl: getOptionImage('M', 2, 3, 'A'), effect: { energyCost: 10, healthCost: 30, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "利用植物汁液", description: "破坏陷阱触发装置", imageUrl: getOptionImage('M', 2, 3, 'B'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 2 } },
          { id: "C", type: 'C', text: "反向利用", description: "设下埋伏", imageUrl: getOptionImage('M', 2, 3, 'C'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 0 } },
        ]
      }
    ]
  },
  {
    id: 3,
    title: "第 3 关：上层区潜入",
    introVideo: Videos.MALE_LEVEL_3,
    introText: "莉娜已经进入了上层区，那里是智人的堡垒，洁净、无菌，但对你来说如同沙漠。",
    outroText: "情报到手，艾拉被关押在核心实验区。",
    questions: [
      {
        id: "M3-Q1",
        title: "潜入方式",
        description: "上层区戒备森严，到处是生物扫描仪。",
        imageUrl: getQuestionImage('M', 3, 1),
        options: [
          { id: "A", type: 'A', text: "洁净区适应", description: "伪装成劳工混入", imageUrl: getOptionImage('M', 3, 1, 'A'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 1 } },
          { id: "B", type: 'B', text: "吸附攀爬", description: "从外壁潜入", imageUrl: getOptionImage('M', 3, 1, 'B'), effect: { energyCost: 25, healthCost: 10, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "原生人暗号", description: "联系内应", imageUrl: getOptionImage('M', 3, 1, 'C'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 3 } },
        ]
      },
      {
        id: "M3-Q2",
        title: "应对巡逻队",
        description: "一支精英智人小队正在巡逻。",
        imageUrl: getQuestionImage('M', 3, 2),
        options: [
          { id: "A", type: 'A', text: "病毒反噬", description: "感染巡逻队", imageUrl: getOptionImage('M', 3, 2, 'A'), effect: { energyCost: 40, healthCost: 10, cooperationScore: -1 } },
          { id: "B", type: 'B', text: "躲入据点", description: "等待离开", imageUrl: getOptionImage('M', 3, 2, 'B'), effect: { energyCost: 5, healthCost: 0, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "驯服逃逸生物", description: "吸引注意力", imageUrl: getOptionImage('M', 3, 2, 'C'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 1 } },
        ]
      },
      {
        id: "M3-Q3",
        title: "获取情报",
        description: "你需要知道艾拉的确切位置。",
        imageUrl: getQuestionImage('M', 3, 3),
        options: [
          { id: "A", type: 'A', text: "破解终端", description: "承受辐射获取数据", imageUrl: getOptionImage('M', 3, 3, 'A'), effect: { energyCost: 10, healthCost: 20, cooperationScore: 1 } },
          { id: "B", type: 'B', text: "基因共鸣", description: "读取记忆碎片", imageUrl: getOptionImage('M', 3, 3, 'B'), effect: { energyCost: 30, healthCost: 0, cooperationScore: 2 } },
          { id: "C", type: 'C', text: "挟持智人", description: "逼问地点", imageUrl: getOptionImage('M', 3, 3, 'C'), effect: { energyCost: 10, healthCost: 0, cooperationScore: -2 } },
        ]
      }
    ]
  },
  {
    id: 4,
    title: "第 4 关：实验区揭秘",
    introVideo: Videos.MALE_LEVEL_4,
    introText: "实验区深处，你看到了令人震惊的一幕。共生体并非在寻找解药，而是在制造更强的枯萎病。",
    outroText: "真相大白。现在，不仅是为了救艾拉，也是为了所有人。",
    questions: [
      {
        id: "M4-Q1",
        title: "突破防线",
        description: "实验区充满神经毒气。",
        imageUrl: getQuestionImage('M', 4, 1),
        options: [
          { id: "A", type: 'A', text: "视觉隐蔽", description: "避开监控", imageUrl: getOptionImage('M', 4, 1, 'A'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "神经毒素免疫", description: "穿过毒雾", imageUrl: getOptionImage('M', 4, 1, 'B'), effect: { energyCost: 25, healthCost: 5, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "代偿突进", description: "快速突破", imageUrl: getOptionImage('M', 4, 1, 'C'), effect: { energyCost: 30, healthCost: 20, cooperationScore: 0 } },
        ]
      },
      {
        id: "M4-Q2",
        title: "实验记录",
        description: "你发现了一份关于‘零号样本’的核心文件。",
        imageUrl: getQuestionImage('M', 4, 2),
        options: [
          { id: "A", type: 'A', text: "提取数据", description: "作为证据", imageUrl: getOptionImage('M', 4, 2, 'A'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 3 } },
          { id: "B", type: 'B', text: "摧毁设备", description: "阻止伤害", imageUrl: getOptionImage('M', 4, 2, 'B'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "基因共鸣", description: "解读意识", imageUrl: getOptionImage('M', 4, 2, 'C'), effect: { energyCost: 25, healthCost: 0, cooperationScore: 1 } },
        ]
      },
      {
        id: "M4-Q3",
        title: "莉娜的拦截",
        description: "莉娜挡在了面前，但她的眼神中充满了动摇。",
        imageUrl: getQuestionImage('M', 4, 3),
        options: [
          { id: "A", type: 'A', text: "病毒反噬", description: "造成持续伤害", imageUrl: getOptionImage('M', 4, 3, 'A'), effect: { energyCost: 40, healthCost: 0, cooperationScore: -5 } },
          { id: "B", type: 'B', text: "展示证据", description: "说服莉娜", imageUrl: getOptionImage('M', 4, 3, 'B'), effect: { energyCost: 10, healthCost: 10, cooperationScore: 5 } },
          { id: "C", type: 'C', text: "利用污染", description: "逼退对方", imageUrl: getOptionImage('M', 4, 3, 'C'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 0 } },
        ]
      }
    ]
  },
  {
    id: 5,
    title: "第 5 关：对抗主脑核心",
    introVideo: Videos.MALE_LEVEL_5,
    introText: "在巨大的主脑核心前，你和莉娜并肩而立。最终决战时刻到了。",
    outroText: "命运的齿轮停止了转动。",
    questions: [
      {
        id: "M5-Q1",
        title: "协同策略",
        description: "主脑释放了高浓度的辐射。",
        imageUrl: getQuestionImage('M', 5, 1),
        options: [
          { id: "A", type: 'A', text: "激活抗性链", description: "为莉娜提供防护", imageUrl: getOptionImage('M', 5, 1, 'A'), effect: { energyCost: 30, healthCost: 10, cooperationScore: 3 } },
          { id: "B", type: 'B', text: "伤口愈合", description: "承担前排伤害", imageUrl: getOptionImage('M', 5, 1, 'B'), effect: { energyCost: 20, healthCost: 20, cooperationScore: 2 } },
          { id: "C", type: 'C', text: "极限输出", description: "配合攻击", imageUrl: getOptionImage('M', 5, 1, 'C'), effect: { energyCost: 40, healthCost: 0, cooperationScore: 2 } },
        ]
      },
      {
        id: "M5-Q2",
        title: "应对干扰",
        description: "主脑试图侵入你们的神经系统。",
        imageUrl: getQuestionImage('M', 5, 2),
        options: [
          { id: "A", type: 'A', text: "基因共鸣", description: "干扰主脑信号", imageUrl: getOptionImage('M', 5, 2, 'A'), effect: { energyCost: 30, healthCost: 10, cooperationScore: 3 } },
          { id: "B", type: 'B', text: "寻找抗体", description: "中和毒素", imageUrl: getOptionImage('M', 5, 2, 'B'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 1 } },
          { id: "C", type: 'C', text: "请求优化", description: "让莉娜制造屏蔽场", imageUrl: getOptionImage('M', 5, 2, 'C'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 4 } },
        ]
      },
      {
        id: "M5-Q3",
        title: "最终抉择",
        description: "核心即将自毁，艾拉还在囚笼中。",
        imageUrl: getQuestionImage('M', 5, 3),
        options: [
          { id: "A", type: 'A', text: "优先摧毁核心", description: "艾拉可能牺牲", imageUrl: getOptionImage('M', 5, 3, 'A'), effect: { energyCost: 50, healthCost: 30, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "优先救出艾拉", description: "主脑可能幸存", imageUrl: getOptionImage('M', 5, 3, 'B'), effect: { energyCost: 30, healthCost: 20, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "协同配合", description: "同时救妹+破核心", imageUrl: getOptionImage('M', 5, 3, 'C'), effect: { energyCost: 60, healthCost: 40, cooperationScore: 10 } },
        ]
      }
    ]
  }
];

const FEMALE_STORY: Level[] = [
  {
    id: 1,
    title: "第 1 关：底层区抓捕",
    introVideo: Videos.FEMALE_LEVEL_1,
    introText: "指令确认：抓捕‘零号样本’艾拉。为了拯救患病的弟弟，你必须完成这个任务。底层区的混乱让你感到不适。",
    outroText: "目标已捕获，但那个原生人男子（凯伦）的抵抗比预期更顽强。",
    questions: [
      {
        id: "F1-Q1",
        title: "抓捕策略",
        description: "目标就在前方。",
        imageUrl: getQuestionImage('F', 1, 1),
        options: [
          { id: "A", type: 'A', text: "目标锁定", description: "精准限制行动", imageUrl: getOptionImage('F', 1, 1, 'A'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "环境分析", description: "规划撤离路线", imageUrl: getOptionImage('F', 1, 1, 'B'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "道具优化", description: "升级麻醉枪", imageUrl: getOptionImage('F', 1, 1, 'C'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 1 } },
        ]
      },
      {
        id: "F1-Q2",
        title: "应对凯伦",
        description: "凯伦试图阻拦你的撤离。",
        imageUrl: getQuestionImage('F', 1, 2),
        options: [
          { id: "A", type: 'A', text: "弱点识别", description: "锁定基因紊乱期", imageUrl: getOptionImage('F', 1, 2, 'A'), effect: { energyCost: 15, healthCost: 0, cooperationScore: -2 } },
          { id: "B", type: 'B', text: "优化EMP", description: "瘫痪能量吸收", imageUrl: getOptionImage('F', 1, 2, 'B'), effect: { energyCost: 20, healthCost: 0, cooperationScore: -1 } },
          { id: "C", type: 'C', text: "逻辑说服", description: "谎称‘能治愈’", imageUrl: getOptionImage('F', 1, 2, 'C'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 3 } },
        ]
      },
      {
        id: "F1-Q3",
        title: "无人机支援",
        description: "共生体无人机已就位。",
        imageUrl: getQuestionImage('F', 1, 3),
        options: [
          { id: "A", type: 'A', text: "连接网络", description: "协助围堵", imageUrl: getOptionImage('F', 1, 3, 'A'), effect: { energyCost: 15, healthCost: 0, cooperationScore: -2 } },
          { id: "B", type: 'B', text: "关闭AI", description: "避免暴露位置", imageUrl: getOptionImage('F', 1, 3, 'B'), effect: { energyCost: 0, healthCost: 10, cooperationScore: 1 } },
          { id: "C", type: 'C', text: "优化功能", description: "发射麻醉弹", imageUrl: getOptionImage('F', 1, 3, 'C'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 0 } },
        ]
      }
    ]
  },
  {
    id: 2,
    title: "第 2 关：污染区护送",
    introVideo: Videos.FEMALE_LEVEL_2,
    introText: "为了躲避原生人暴动，你不得不穿越低污染区。你的免疫系统正在报警。",
    outroText: "虽然艰难，但你保住了样本。",
    questions: [
      {
        id: "F2-Q1",
        title: "路线规划",
        description: "污染指数正在上升。",
        imageUrl: getQuestionImage('F', 2, 1),
        options: [
          { id: "A", type: 'A', text: "环境分析", description: "走低污染路线", imageUrl: getOptionImage('F', 2, 1, 'A'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "道具优化", description: "升级防护衣", imageUrl: getOptionImage('F', 2, 1, 'B'), effect: { energyCost: 25, healthCost: 0, cooperationScore: 1 } },
          { id: "C", type: 'C', text: "战术规划", description: "多撤离点", imageUrl: getOptionImage('F', 2, 1, 'C'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 0 } },
        ]
      },
      {
        id: "F2-Q2",
        title: "遭遇变异生物",
        description: "前方出现不明生物反应。",
        imageUrl: getQuestionImage('F', 2, 2),
        options: [
          { id: "A", type: 'A', text: "目标锁定", description: "快速击杀", imageUrl: getOptionImage('F', 2, 2, 'A'), effect: { energyCost: 20, healthCost: 5, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "优化陷阱", description: "电磁牵制", imageUrl: getOptionImage('F', 2, 2, 'B'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 1 } },
          { id: "C", type: 'C', text: "逻辑分析", description: "绕开活动区", imageUrl: getOptionImage('F', 2, 2, 'C'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 2 } },
        ]
      },
      {
        id: "F2-Q3",
        title: "应对追踪",
        description: "凯伦紧追不舍。",
        imageUrl: getQuestionImage('F', 2, 3),
        options: [
          { id: "A", type: 'A', text: "AI监测", description: "预判路线", imageUrl: getOptionImage('F', 2, 3, 'A'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "呼叫增援", description: "彻底摆脱", imageUrl: getOptionImage('F', 2, 3, 'B'), effect: { energyCost: 10, healthCost: 0, cooperationScore: -2 } },
          { id: "C", type: 'C', text: "制造假线索", description: "误导方向", imageUrl: getOptionImage('F', 2, 3, 'C'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 1 } },
        ]
      }
    ]
  },
  {
    id: 3,
    title: "第 3 关：上层区交接",
    introVideo: Videos.FEMALE_LEVEL_3,
    introText: "回到上层区，但气氛有些不对劲。弟弟的治疗申请迟迟未批。",
    outroText: "怀疑的种子已经种下。",
    questions: [
      {
        id: "F3-Q1",
        title: "交接方式",
        description: "守卫要求立即移交艾拉。",
        imageUrl: getQuestionImage('F', 3, 1),
        options: [
          { id: "A", type: 'A', text: "严格执行", description: "移交样本", imageUrl: getOptionImage('F', 3, 1, 'A'), effect: { energyCost: 0, healthCost: 0, cooperationScore: -1 } },
          { id: "B", type: 'B', text: "数据查询", description: "核实弟弟情况", imageUrl: getOptionImage('F', 3, 1, 'B'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 1 } },
          { id: "C", type: 'C', text: "优化录音", description: "保留证据", imageUrl: getOptionImage('F', 3, 1, 'C'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 2 } },
        ]
      },
      {
        id: "F3-Q2",
        title: "守卫的质疑",
        description: "守卫对你的迟疑感到不满。",
        imageUrl: getQuestionImage('F', 3, 2),
        options: [
          { id: "A", type: 'A', text: "逻辑说服", description: "强调优先级", imageUrl: getOptionImage('F', 3, 2, 'A'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "连接数据库", description: "展示授权", imageUrl: getOptionImage('F', 3, 2, 'B'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "优化威慑", description: "暗示武力", imageUrl: getOptionImage('F', 3, 2, 'C'), effect: { energyCost: 20, healthCost: 0, cooperationScore: -1 } },
        ]
      },
      {
        id: "F3-Q3",
        title: "发现异常",
        description: "你在等待期间接入了内部网络。",
        imageUrl: getQuestionImage('F', 3, 3),
        options: [
          { id: "A", type: 'A', text: "环境分析", description: "检测实验残留", imageUrl: getOptionImage('F', 3, 3, 'A'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 2 } },
          { id: "B", type: 'B', text: "查询记录", description: "发现治疗谎言", imageUrl: getOptionImage('F', 3, 3, 'B'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 3 } },
          { id: "C", type: 'C', text: "监听通讯", description: "‘样本无需保留’", imageUrl: getOptionImage('F', 3, 3, 'C'), effect: { energyCost: 25, healthCost: 0, cooperationScore: 3 } },
        ]
      }
    ]
  },
  {
    id: 4,
    title: "第 4 关：实验区调查",
    introVideo: Videos.FEMALE_LEVEL_4,
    introText: "共生体骗了你。弟弟根本没有在接受治疗。你决定潜入实验区。",
    outroText: "事实摆在眼前，你必须做出选择。",
    questions: [
      {
        id: "F4-Q1",
        title: "潜入方式",
        description: "你需要权限进入核心区。",
        imageUrl: getQuestionImage('F', 4, 1),
        options: [
          { id: "A", type: 'A', text: "逻辑伪装", description: "伪装身份", imageUrl: getOptionImage('F', 4, 1, 'A'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "优化黑客", description: "破解门禁", imageUrl: getOptionImage('F', 4, 1, 'B'), effect: { energyCost: 25, healthCost: 0, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "环境分析", description: "通风管潜入", imageUrl: getOptionImage('F', 4, 1, 'C'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 0 } },
        ]
      },
      {
        id: "F4-Q2",
        title: "获取证据",
        description: "大量数据流在你眼前闪过。",
        imageUrl: getQuestionImage('F', 4, 2),
        options: [
          { id: "A", type: 'A', text: "破解数据库", description: "下载计划书", imageUrl: getOptionImage('F', 4, 2, 'A'), effect: { energyCost: 30, healthCost: 0, cooperationScore: 2 } },
          { id: "B", type: 'B', text: "优化拍摄", description: "记录过程", imageUrl: getOptionImage('F', 4, 2, 'B'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 1 } },
          { id: "C", type: 'C', text: "逻辑推导", description: "推导起源", imageUrl: getOptionImage('F', 4, 2, 'C'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 1 } },
        ]
      },
      {
        id: "F4-Q3",
        title: "遭遇凯伦",
        description: "凯伦也在这里，满腔怒火。",
        imageUrl: getQuestionImage('F', 4, 3),
        options: [
          { id: "A", type: 'A', text: "弱点识别", description: "准备抓捕", imageUrl: getOptionImage('F', 4, 3, 'A'), effect: { energyCost: 15, healthCost: 0, cooperationScore: -5 } },
          { id: "B", type: 'B', text: "展示证据", description: "临时合作", imageUrl: getOptionImage('F', 4, 3, 'B'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 5 } },
          { id: "C", type: 'C', text: "故意放水", description: "暗中跟随", imageUrl: getOptionImage('F', 4, 3, 'C'), effect: { energyCost: 5, healthCost: 0, cooperationScore: 3 } },
        ]
      }
    ]
  },
  {
    id: 5,
    title: "第 5 关：对抗主脑核心",
    introVideo: Videos.FEMALE_LEVEL_5,
    introText: "你背叛了共生体，为了弟弟，也为了真相。你与凯伦站在了同一阵线。",
    outroText: "一切都结束了。",
    questions: [
      {
        id: "F5-Q1",
        title: "协同策略",
        description: "Boss的弱点在不断变化。",
        imageUrl: getQuestionImage('F', 5, 1),
        options: [
          { id: "A", type: 'A', text: "战术规划", description: "指引凯伦攻击", imageUrl: getOptionImage('F', 5, 1, 'A'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 3 } },
          { id: "B", type: 'B', text: "道具优化", description: "增幅凯伦能量", imageUrl: getOptionImage('F', 5, 1, 'B'), effect: { energyCost: 30, healthCost: 10, cooperationScore: 3 } },
          { id: "C", type: 'C', text: "环境分析", description: "标记毒素范围", imageUrl: getOptionImage('F', 5, 1, 'C'), effect: { energyCost: 15, healthCost: 0, cooperationScore: 2 } },
        ]
      },
      {
        id: "F5-Q2",
        title: "逻辑陷阱",
        description: "主脑试图用逻辑悖论烧毁你的芯片。",
        imageUrl: getQuestionImage('F', 5, 2),
        options: [
          { id: "A", type: 'A', text: "全力运算", description: "破解幻境（过载）", imageUrl: getOptionImage('F', 5, 2, 'A'), effect: { energyCost: 50, healthCost: 20, cooperationScore: 2 } },
          { id: "B", type: 'B', text: "优化EMP", description: "瘫痪逻辑模块", imageUrl: getOptionImage('F', 5, 2, 'B'), effect: { energyCost: 30, healthCost: 0, cooperationScore: 2 } },
          { id: "C", type: 'C', text: "引导凯伦", description: "能量干扰", imageUrl: getOptionImage('F', 5, 2, 'C'), effect: { energyCost: 10, healthCost: 0, cooperationScore: 4 } },
        ]
      },
      {
        id: "F5-Q3",
        title: "最终选择",
        description: "抗体公式就在眼前，但核心必须摧毁。",
        imageUrl: getQuestionImage('F', 5, 3),
        options: [
          { id: "A", type: 'A', text: "优先提取抗体", description: "救弟弟", imageUrl: getOptionImage('F', 5, 3, 'A'), effect: { energyCost: 20, healthCost: 0, cooperationScore: 0 } },
          { id: "B", type: 'B', text: "协助摧毁主脑", description: "打破统治", imageUrl: getOptionImage('F', 5, 3, 'B'), effect: { energyCost: 30, healthCost: 20, cooperationScore: 0 } },
          { id: "C", type: 'C', text: "优化公式", description: "量产抗体+破局", imageUrl: getOptionImage('F', 5, 3, 'C'), effect: { energyCost: 60, healthCost: 30, cooperationScore: 10 } },
        ]
      }
    ]
  }
];

export const STORY_DATA: StoryData = {
  [CharacterType.MALE]: MALE_STORY,
  [CharacterType.FEMALE]: FEMALE_STORY,
};
