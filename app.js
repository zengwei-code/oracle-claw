const STORAGE_KEY = "oracle-desk-demo-v2";

const sceneMeta = {
  game: {
    label: "一晚上的 AI 说书人",
    copy:
      "从一场没人愿意当 DM 的夜晚开始，神谕台以 OpenClaw 的产品角色接管身份分发、秘密提示、夜晚顺序与终局揭晓。",
    path: ["微信群远程触发", "OpenClaw Gateway", "私密身份投递", "记忆层保管", "现场主持与揭晓"],
    actions: ["assignRoles", "startNight", "buildEnding"],
    role: "AI 说书人",
  },
  week: {
    label: "一周现实剧本引擎",
    copy:
      "故事不会随着散场结束。神谕台把昨夜角色关系、支线任务与现实线索保存在同一世界里，让剧情跨天继续运行。",
    path: ["手机消息 / 网页入口", "OpenClaw Gateway", "支线任务路由", "现实设备联动", "跨天世界状态"],
    actions: ["pushBranch", "dropClue", "renderReplay"],
    role: "现实剧本引擎",
  },
  life: {
    label: "人生主线导演",
    copy:
      "当叙事从多人游戏扩展到个人生活，神谕台开始维护长期目标、关系网络与未完成承诺，让现实重新拥有章节。",
    path: ["Inbox / 日历 / 便签", "OpenClaw Gateway", "主线推断", "记忆与关系图谱", "今日回放与下一章"],
    actions: ["collectMainline", "repairPromise", "dailyRecap"],
    role: "人生主线导演",
  },
};

const storyBeats = [
  {
    title: "序章 / 没人愿意一直当上帝",
    note: "朋友想开局，但主持位空缺。神谕台检测到一个需要被长期托底的世界。",
  },
  {
    title: "第一章 / OpenClaw 接管今晚",
    note: "一台长期在线的 Gateway 开始分发身份、管理私密信息和主持流程。",
  },
  {
    title: "第二章 / 夜晚顺序写入记忆层",
    note: "它知道谁行动过、谁仍存活、谁在误导现场，并把这些状态持续保留。",
  },
  {
    title: "第三章 / 故事没有随着散场结束",
    note: "聚会散去之后，现实世界继续承接昨夜的因果与支线。",
  },
  {
    title: "第四章 / 线索开始跨天流动",
    note: "手机、网页和现实地点一起进入叙事系统，形成一周持续运行的剧本。",
  },
  {
    title: "第五章 / 神谕台进入人生主线",
    note: "论文、求职、关系与承诺开始被重新组织成主线、支线与可回放的章节。",
  },
  {
    title: "终章 / AI 第一次不像工具",
    note: "它不只是帮用户处理任务，而像一个一直在场、一直记得、一直能出手的角色。",
  },
];

const actionCatalog = {
  assignRoles: {
    scene: "game",
    label: "分发身份",
    hint: "向每位玩家投递私密角色、能力说明与夜晚规则。",
    tone: "amber",
  },
  startNight: {
    scene: "game",
    label: "进入夜晚",
    hint: "开启夜晚顺序与技能触发队列，开始记忆每个隐藏状态。",
    tone: "teal",
  },
  buildEnding: {
    scene: "game",
    label: "生成终局",
    hint: "整理整晚因果链，输出终局真相回放和多视角揭晓。",
    tone: "salmon",
  },
  pushBranch: {
    scene: "week",
    label: "推送支线",
    hint: "把昨夜角色关系翻译成第二天的现实任务与私密支线。",
    tone: "amber",
  },
  dropClue: {
    scene: "week",
    label: "投放线索",
    hint: "把网页、地点、语音和纸条投放成可追踪的现实道具。",
    tone: "teal",
  },
  renderReplay: {
    scene: "week",
    label: "生成回放",
    hint: "输出一周现实剧本的多视角终局、证据墙与真相回放。",
    tone: "salmon",
  },
  collectMainline: {
    scene: "life",
    label: "收束主线",
    hint: "把碎片化待办重新组织成一个能推进的人生主线章节。",
    tone: "amber",
  },
  repairPromise: {
    scene: "life",
    label: "修复支线",
    hint: "找回被拖延或中断的承诺，把关系支线重新接回主线。",
    tone: "teal",
  },
  dailyRecap: {
    scene: "life",
    label: "生成日回放",
    hint: "给今天一个结尾、给明天一个开场，维持叙事连续性。",
    tone: "salmon",
  },
};

const initialState = {
  activeScene: "game",
  beatIndex: 0,
  onlineSince: Date.now() - 1000 * 60 * 83,
  gateway: {
    nodeName: "Dorm Laptop Gateway",
    location: "Shanghai / Windows Host / Always On",
    memoryFragments: 128,
    activeAutomations: 3,
    linkedDevices: 4,
    liveChannels: 4,
    currentArtifact: {
      name: "房间就绪状态",
      detail: "检测到 6 名玩家已就位，等待说书人接管主持席。",
    },
    lastTrigger: "微信群远程消息：今晚还开吗",
    queuedActions: [
      {
        source: "微信群",
        label: "等待主持接管",
        detail: "6 名玩家已就位，但主持位为空。",
      },
      {
        source: "本机屏幕",
        label: "舞台就绪",
        detail: "桌面已切换到神谕台控制台，等待进入叙事模式。",
      },
    ],
    channels: [
      { name: "微信群", status: "live" },
      { name: "Telegram", status: "idle" },
      { name: "网页入口", status: "live" },
      { name: "本机屏幕", status: "live" },
    ],
  },
  game: {
    round: 1,
    phaseIndex: 0,
    rolesAssigned: false,
    secretsUnlocked: false,
    endingReady: false,
    players: [
      {
        seat: "01",
        name: "林岚",
        role: "预言者",
        status: "在线",
        suspicion: "低",
        secret: "今晚可查验 1 名玩家阵营，结果只会通过私密通道发给你。",
        color: "amber",
      },
      {
        seat: "02",
        name: "周洵",
        role: "守夜人",
        status: "在线",
        suspicion: "中",
        secret: "你可在夜晚保护 1 名玩家，系统会自动阻止致命事件。",
        color: "teal",
      },
      {
        seat: "03",
        name: "许栀",
        role: "潜伏者",
        status: "在线",
        suspicion: "高",
        secret: "你的目标是扰乱讨论，并隐藏真正的夜晚行动。",
        color: "salmon",
      },
      {
        seat: "04",
        name: "唐折",
        role: "记录者",
        status: "在线",
        suspicion: "低",
        secret: "你会收到回合摘要，但无法直接看到全部真相。",
        color: "amber",
      },
      {
        seat: "05",
        name: "沈微",
        role: "医师",
        status: "在线",
        suspicion: "中",
        secret: "你的技能会在夜晚第二阶段生效，系统将提醒触发窗口。",
        color: "teal",
      },
      {
        seat: "06",
        name: "顾言",
        role: "钟匠",
        status: "在线",
        suspicion: "低",
        secret: "终局回放中你将获得额外视角，可看到一段隐藏因果链。",
        color: "salmon",
      },
    ],
    phases: ["等待开局", "分发身份", "夜晚回合", "白天讨论", "投票结算", "终局回放"],
  },
  week: {
    dayIndex: 0,
    worldOpen: false,
    branchPushCount: 0,
    clueDrops: 0,
    replayReady: false,
    days: [
      {
        title: "周六 08:30",
        time: "昨晚的局已经结束，但世界状态仍在运行。",
        events: [
          "林岚收到一条私密任务：找回昨夜被忽略的录音片段。",
          "周洵的手机出现一条只读通知：你仍在故事中。",
          "神谕台把桌游角色关系翻译成第二天的现实支线。",
        ],
      },
      {
        title: "周日 14:00",
        time: "现实地点开始成为故事道具。",
        events: [
          "顾言在图书馆笔记里发现一张提前埋下的线索卡。",
          "沈微收到一段语音，内容与前一晚投票结果有关。",
          "系统根据昨夜选择重写关系图谱，推进不同分支。",
        ],
      },
      {
        title: "周三 21:40",
        time: "一周现实剧本进入收束阶段。",
        events: [
          "神谕台生成终局回放，梳理所有隐藏支线。",
          "每个人看到的真相略有不同，形成多视角结局。",
          "世界没有靠某一个人苦撑，而是由系统持续托底。",
        ],
      },
    ],
  },
  life: {
    focusIndex: 0,
    recapReady: false,
    arcs: [
      {
        title: "论文终章",
        hook: "距离提交还剩 12 天，碎片化任务需要被收束成一个能完成的章节结构。",
        chapters: ["重建结构", "补齐实验", "整理图表", "终章提交"],
        currentChapter: 0,
      },
      {
        title: "求职试炼",
        hook: "不是机械海投，而是阶段化推进的一条叙事路径。",
        chapters: ["梳理方向", "更新故事", "重点投递", "面试回放"],
        currentChapter: 1,
      },
      {
        title: "关系修复",
        hook: "把容易拖散的承诺重新接回主线，而不是继续沉没。",
        chapters: ["找回线索", "发出回应", "补做承诺", "重新稳定"],
        currentChapter: 0,
      },
    ],
    insights: [
      "本周最重要的主线不是更多待办，而是把论文重新收束成一个能交付的终章结构。",
      "系统判断：你与父母的对话已经连续中断 9 天，建议尽快恢复一条稳定支线。",
      "求职弧线真正的瓶颈不是数量，而是缺少一套可复用的自我叙事。",
    ],
  },
  logs: [
    { time: "19:42", text: "神谕台启动 OpenClaw Gateway，恢复上一段世界状态。" },
    { time: "19:43", text: "检测到 6 名玩家已就位，但主持角色为空缺。" },
  ],
  remoteEvents: [
    {
      scene: "game",
      time: "19:44",
      title: "房间建立",
      body: "微信群确认开局，现场已切换到说书人控制台。",
    },
    {
      scene: "game",
      time: "19:46",
      title: "主持位空缺",
      body: "系统判定无人愿意长期担任 DM，等待 Gateway 接管。",
    },
    {
      scene: "week",
      time: "08:32",
      title: "跨天入口待命",
      body: "现实世界分支未开启，等待昨夜状态继承。",
    },
    {
      scene: "life",
      time: "07:30",
      title: "主线导演待命",
      body: "人生主线模式尚未接管，等待长期目标收束信号。",
    },
  ],
};

let state = loadState();
let autoplay = null;

const sceneNav = document.getElementById("scene-nav");
const sceneTitle = document.getElementById("scene-title");
const sceneCopy = document.getElementById("scene-copy");
const sceneActions = document.getElementById("scene-actions");
const systemPath = document.getElementById("system-path");
const sceneStage = document.getElementById("scene-stage");
const outputStrip = document.getElementById("output-strip");
const consoleLog = document.getElementById("console-log");
const gatewayPanel = document.getElementById("gateway-panel");
const beatList = document.getElementById("beat-list");
const remoteFeed = document.getElementById("remote-feed");
const uptimeText = document.getElementById("uptime-text");
const beatText = document.getElementById("beat-text");
const onlineStatus = document.getElementById("online-status");
const runButton = document.getElementById("run-demo");

document.getElementById("run-demo").addEventListener("click", runAutoplay);
document.getElementById("next-beat").addEventListener("click", nextBeat);
document.getElementById("reset-state").addEventListener("click", resetState);

render();
setInterval(updateUptime, 1000);

function cloneInitialState() {
  return JSON.parse(JSON.stringify(initialState));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : cloneInitialState();
  } catch {
    return cloneInitialState();
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatTime() {
  return new Date().toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function updateUptime() {
  const minutes = Math.max(1, Math.floor((Date.now() - state.onlineSince) / 60000));
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const padded = mins.toString().padStart(2, "0");
  uptimeText.textContent = `${hours}h ${padded}m`;
  onlineStatus.textContent = `Gateway Online / ${hours}h ${padded}m`;
}

function addLog(text) {
  state.logs.unshift({ time: formatTime(), text });
  state.logs = state.logs.slice(0, 12);
}

function addRemoteEvent(scene, title, body) {
  state.remoteEvents.unshift({
    scene,
    time: formatTime(),
    title,
    body,
  });
  state.remoteEvents = state.remoteEvents.slice(0, 16);
}

function pushQueue(source, label, detail) {
  state.gateway.queuedActions.unshift({ source, label, detail });
  state.gateway.queuedActions = state.gateway.queuedActions.slice(0, 5);
}

function touchGateway({ memory = 0, artifactName, artifactDetail, lastTrigger }) {
  state.gateway.memoryFragments += memory;
  if (artifactName) {
    state.gateway.currentArtifact = {
      name: artifactName,
      detail: artifactDetail,
    };
  }
  if (lastTrigger) {
    state.gateway.lastTrigger = lastTrigger;
  }
}

function setScene(scene) {
  state.activeScene = scene;
  addLog(`切换到 ${sceneMeta[scene].label}。`);
  persist();
  render();
}

function activateRoles() {
  if (state.game.rolesAssigned) return false;
  state.game.rolesAssigned = true;
  state.game.phaseIndex = Math.max(state.game.phaseIndex, 1);
  touchGateway({
    memory: 6,
    artifactName: "角色私信卡包",
    artifactDetail: "6 份身份与能力说明已按私密通道投递。",
    lastTrigger: "微信群远程触发：开始分发身份",
  });
  pushQueue("微信群", "身份私发完成", "所有角色说明已通过私密通道送达。");
  addRemoteEvent("game", "身份已投递", "6 份角色卡经私密通道发出，现场无需人工主持。");
  return true;
}

function advanceToNight() {
  if (!state.game.rolesAssigned) activateRoles();
  if (state.game.secretsUnlocked) return false;
  state.game.secretsUnlocked = true;
  state.game.phaseIndex = Math.max(state.game.phaseIndex, 2);
  touchGateway({
    memory: 11,
    artifactName: "夜晚触发队列",
    artifactDetail: "夜晚顺序、技能触发和隐藏状态开始写入统一记忆层。",
    lastTrigger: "本机控制台：进入夜晚流程",
  });
  pushQueue("本机屏幕", "夜晚顺序已锁定", "技能窗口、行动顺序和存活状态开始持续记录。");
  addRemoteEvent("game", "夜晚回合开始", "系统进入保密模式，开始维护隐藏状态与技能顺序。");
  return true;
}

function finalizeGame() {
  if (state.game.endingReady) return false;
  if (!state.game.secretsUnlocked) advanceToNight();
  state.game.phaseIndex = 5;
  state.game.endingReady = true;
  touchGateway({
    memory: 9,
    artifactName: "终局真相回放",
    artifactDetail: "系统已整理整晚因果链，可输出多视角揭晓。",
    lastTrigger: "终局指令：生成真相回放",
  });
  pushQueue("网页入口", "终局回放可导出", "多视角结局与真相回放准备完成。");
  addRemoteEvent("game", "终局揭晓就绪", "整晚记录已被整理成一份可回放的真相时间线。");
  return true;
}

function openWeekWorld() {
  state.activeScene = "week";
  if (state.week.worldOpen) return false;
  state.week.worldOpen = true;
  state.week.dayIndex = 0;
  touchGateway({
    memory: 14,
    artifactName: "散场后世界状态",
    artifactDetail: "昨夜角色关系、投票结果与隐藏因果被完整继承到第二天。",
    lastTrigger: "散场切换：进入跨天剧本模式",
  });
  pushQueue("Gateway", "转入跨天世界", "桌游世界状态已被保留，不会随着散场清零。");
  addRemoteEvent("week", "跨天接管", "聚会结束后，故事没有关机，而是进入现实剧本引擎。");
  return true;
}

function pushWeekQuest() {
  if (!state.week.worldOpen) openWeekWorld();
  state.week.dayIndex = Math.max(state.week.dayIndex, 1);
  state.week.branchPushCount += 1;
  touchGateway({
    memory: 8,
    artifactName: "支线任务批次",
    artifactDetail: "系统已根据昨夜关系图生成第二天的私密支线与目标。",
    lastTrigger: "手机消息：推送跨天支线",
  });
  pushQueue("微信群", "支线已派发", "第二天的现实任务与角色支线开始流动。");
  addRemoteEvent("week", "支线任务推送", "昨夜的角色关系被翻译成第二天的私密任务。");
  return true;
}

function dropRealityClue() {
  if (!state.week.worldOpen) openWeekWorld();
  state.week.dayIndex = Math.max(state.week.dayIndex, 1);
  state.week.clueDrops += 1;
  touchGateway({
    memory: 6,
    artifactName: "现实线索投放",
    artifactDetail: "网页、纸条、地点和语音被编入同一条现实因果链。",
    lastTrigger: "网页入口：投放现实线索",
  });
  pushQueue("网页入口", "线索已投放", "现实空间成为故事道具，等待玩家触发。");
  addRemoteEvent("week", "现实线索开启", "图书馆、语音和纸条成为可追踪的剧情道具。");
  return true;
}

function renderWeekReplayArtifact() {
  if (!state.week.worldOpen) openWeekWorld();
  state.week.dayIndex = 2;
  state.week.replayReady = true;
  touchGateway({
    memory: 9,
    artifactName: "一周终局回放",
    artifactDetail: "系统已输出多视角结局、证据墙和现实支线回放。",
    lastTrigger: "回放指令：导出一周结局",
  });
  pushQueue("本机屏幕", "一周回放可展示", "证据墙与终局揭晓准备完成。");
  addRemoteEvent("week", "现实剧本收束", "一周现实剧本已生成多视角终局与证据墙。");
  return true;
}

function collectMainline() {
  state.activeScene = "life";
  state.life.focusIndex = 0;
  const arc = state.life.arcs[0];
  if (arc.currentChapter < arc.chapters.length - 1) {
    arc.currentChapter += 1;
  }
  touchGateway({
    memory: 7,
    artifactName: "主线收束清单",
    artifactDetail: "碎片化待办被重新组织为一个可以推进的主线章节。",
    lastTrigger: "主线推断：收束论文终章",
  });
  pushQueue("Inbox", "主线已收束", "论文相关碎片任务被折叠成一条可执行主线。");
  addRemoteEvent("life", "主线收束", "神谕台开始把长期目标组织成真正可推进的章节。");
  return true;
}

function repairRelationship() {
  state.activeScene = "life";
  state.life.focusIndex = 2;
  const arc = state.life.arcs[2];
  if (arc.currentChapter < arc.chapters.length - 1) {
    arc.currentChapter += 1;
  }
  touchGateway({
    memory: 5,
    artifactName: "关系修复支线",
    artifactDetail: "被拖延的承诺重新被接回主线，系统生成补救动作。",
    lastTrigger: "关系支线：修复中断承诺",
  });
  pushQueue("Telegram", "关系支线恢复", "一条中断已久的承诺被重新接回主线。");
  addRemoteEvent("life", "关系支线恢复", "系统发现拖延承诺，并给出最小修复动作。");
  return true;
}

function generateDailyRecap() {
  state.activeScene = "life";
  state.life.focusIndex = 1;
  state.life.recapReady = true;
  const arc = state.life.arcs[1];
  if (arc.currentChapter < arc.chapters.length - 1) {
    arc.currentChapter += 1;
  }
  touchGateway({
    memory: 6,
    artifactName: "今日主线回放",
    artifactDetail: "系统给今天一个结尾，并为明天自动生成下一章入口。",
    lastTrigger: "日回放：生成主线摘要",
  });
  pushQueue("本机屏幕", "今日回放已生成", "主线摘要、未完成因果与明日入口已输出。");
  addRemoteEvent("life", "日回放完成", "今天的章节被收束，明天的开场已写好。");
  return true;
}

function runAction(actionId) {
  let changed = false;

  switch (actionId) {
    case "assignRoles":
      changed = activateRoles();
      addLog(changed ? "神谕台开始分发角色身份，主持位由 OpenClaw 正式接管。" : "角色身份已分发，无需重复投递。");
      break;
    case "startNight":
      changed = advanceToNight();
      addLog(changed ? "夜晚顺序开启，神谕台开始记录技能与隐藏状态。" : "夜晚回合已经开始，系统仍在持续记忆。");
      break;
    case "buildEnding":
      changed = finalizeGame();
      addLog(changed ? "终局真相回放生成完成，可直接录屏展示揭晓过程。" : "终局回放已经准备完成。");
      break;
    case "pushBranch":
      changed = pushWeekQuest();
      addLog(changed ? "第二天的支线任务已被推送到现实世界。" : "跨天支线已存在，系统继续维护运行。");
      break;
    case "dropClue":
      changed = dropRealityClue();
      addLog(changed ? "现实线索已投放，图书馆、网页与语音成为剧情道具。" : "现实线索已投放，可直接展示现有证据链。");
      break;
    case "renderReplay":
      changed = renderWeekReplayArtifact();
      addLog(changed ? "一周现实剧本的证据墙与多视角终局已生成。" : "一周终局回放已经准备完成。");
      break;
    case "collectMainline":
      changed = collectMainline();
      addLog(changed ? "主线收束完成，碎片任务被折叠成一个可推进的章节。" : "当前主线已经在收束状态。");
      break;
    case "repairPromise":
      changed = repairRelationship();
      addLog(changed ? "关系支线重新接回主线，系统生成了承诺修复动作。" : "关系支线已经处于修复流程中。");
      break;
    case "dailyRecap":
      changed = generateDailyRecap();
      addLog(changed ? "今日主线回放已生成，明天的开场入口同时建立。" : "今日回放已经存在。");
      break;
    default:
      break;
  }

  persist();
  render();
}

function nextBeat() {
  if (state.beatIndex >= storyBeats.length - 1) {
    addLog("已经到达终章，神谕台保持在线，等待下一次现实触发。");
    persist();
    render();
    return;
  }

  switch (state.beatIndex) {
    case 0:
      activateRoles();
      state.activeScene = "game";
      addLog("今晚没有人愿意一直当 DM，神谕台接管了主持席。");
      break;
    case 1:
      advanceToNight();
      state.activeScene = "game";
      addLog("夜晚顺序、存活状态和隐秘行动开始写入统一记忆层。");
      break;
    case 2:
      finalizeGame();
      openWeekWorld();
      addLog("聚会散场后，故事没有结束，而是转入跨天运行的现实剧本。");
      break;
    case 3:
      pushWeekQuest();
      dropRealityClue();
      state.activeScene = "week";
      addLog("第二天开始，手机消息、网页入口和现实地点被纳入同一世界。");
      break;
    case 4:
      collectMainline();
      state.activeScene = "life";
      addLog("神谕台不再只主持游戏，而是开始导演一个人的现实主线。");
      break;
    case 5:
      repairRelationship();
      generateDailyRecap();
      state.activeScene = "life";
      addLog("AI 第一次不像工具，而像一个一直在场、一直记得、一直能出手的角色。");
      break;
    default:
      break;
  }

  state.beatIndex += 1;
  persist();
  render();
}

function runAutoplay() {
  if (autoplay) {
    clearInterval(autoplay);
    autoplay = null;
    addLog("自动演示已停止。");
    persist();
    render();
    return;
  }

  addLog("自动演示已启动。");
  persist();
  render();

  autoplay = setInterval(() => {
    if (state.beatIndex >= storyBeats.length - 1) {
      clearInterval(autoplay);
      autoplay = null;
      addLog("自动演示已到达终章。");
      persist();
      render();
      return;
    }

    nextBeat();
  }, 2600);
}

function resetState() {
  if (autoplay) {
    clearInterval(autoplay);
    autoplay = null;
  }
  state = cloneInitialState();
  persist();
  render();
}

function render() {
  renderNav();
  renderSceneActions();
  renderSystemPath();
  renderScene();
  renderOutputs();
  renderGatewayPanel();
  renderBeatList();
  renderConsole();
  renderRemote();
  beatText.textContent = storyBeats[state.beatIndex].title;
  runButton.textContent = autoplay ? "停止自动演示" : "自动演示";
  updateUptime();
}

function renderNav() {
  sceneNav.innerHTML = "";
  Object.entries(sceneMeta).forEach(([key, meta]) => {
    const tab = document.createElement("button");
    tab.className = `scene-tab${state.activeScene === key ? " active" : ""}`;
    tab.innerHTML = `<strong>${meta.label}</strong><span>${meta.copy}</span>`;
    tab.addEventListener("click", () => setScene(key));
    sceneNav.appendChild(tab);
  });
}

function renderSceneActions() {
  sceneActions.innerHTML = "";
  sceneMeta[state.activeScene].actions.forEach((actionId) => {
    const action = actionCatalog[actionId];
    const button = document.createElement("button");
    button.className = `scene-action ${action.tone}`;
    button.innerHTML = `<strong>${action.label}</strong><span>${action.hint}</span>`;
    button.addEventListener("click", () => runAction(actionId));
    sceneActions.appendChild(button);
  });
}

function renderSystemPath() {
  systemPath.innerHTML = "";
  const path = sceneMeta[state.activeScene].path;

  path.forEach((label, index) => {
    const chip = document.createElement("div");
    chip.className = "path-chip";
    chip.textContent = label;
    systemPath.appendChild(chip);

    if (index < path.length - 1) {
      const connector = document.createElement("div");
      connector.className = "path-chip connector";
      connector.textContent = "→";
      systemPath.appendChild(connector);
    }
  });
}

function renderScene() {
  const meta = sceneMeta[state.activeScene];
  sceneTitle.textContent = meta.label;
  sceneCopy.textContent = meta.copy;

  if (state.activeScene === "game") {
    renderGameScene();
  } else if (state.activeScene === "week") {
    renderWeekScene();
  } else {
    renderLifeScene();
  }
}

function renderGameScene() {
  const game = state.game;

  const players = game.players
    .map((player) => {
      const role = game.rolesAssigned ? player.role : "身份待分发";
      const secret = game.secretsUnlocked
        ? player.secret
        : "神谕台将在身份确认后，通过私密通道投递能力说明与隐藏目标。";
      return `
        <article class="player-card ${player.color}">
          <div class="seat-tag">SEAT ${player.seat}</div>
          <strong class="player-name">${player.name}</strong>
          <div class="player-role">${role}</div>
          <div class="player-secret">${secret}</div>
          <div class="player-meta">
            <span class="chip ${player.color}">${player.status}</span>
            <span class="chip">怀疑度 ${player.suspicion}</span>
          </div>
        </article>
      `;
    })
    .join("");

  const phases = game.phases
    .map(
      (phase, index) => `
        <div class="phase-step ${index === game.phaseIndex ? "active" : ""}">
          <div class="beat-index">${String(index + 1).padStart(2, "0")}</div>
          <div>
            <strong>${phase}</strong>
            <span class="phase-copy">${phaseCopy(index, game.phaseIndex)}</span>
          </div>
        </div>
      `
    )
    .join("");

  sceneStage.innerHTML = `
    <div class="scene-grid">
      <section class="scene-callout accent-amber">
        <div class="section-label">ONE NIGHT</div>
        <h3>一场游戏，不再需要有人牺牲自己一直当上帝</h3>
        <p>
          这里的关键不是“AI 帮忙主持一局桌游”，而是 OpenClaw 让说书人第一次获得长期在线、远程可触发、
          可记忆秘密状态、可回放整晚因果的真实产品形态。
        </p>
      </section>

      <div class="game-layout">
        <section class="panel">
          <div class="section-label">PHASE TRACK</div>
          <h3>今夜的叙事由系统托底</h3>
          <div class="phase-rail">${phases}</div>
        </section>

        <section class="panel">
          <div class="section-label">WORLD SNAPSHOT</div>
          <h3>OpenClaw 正在做什么</h3>
          <div class="metric-stack">
            <div class="metric-row">
              <span>私密身份投递</span>
              <strong>${game.rolesAssigned ? "6 / 6 已完成" : "等待开局指令"}</strong>
            </div>
            <div class="metric-row">
              <span>夜晚状态记忆</span>
              <strong>${game.secretsUnlocked ? "持续记录中" : "尚未开始"}</strong>
            </div>
            <div class="metric-row">
              <span>终局真相回放</span>
              <strong>${game.endingReady ? "已生成" : "等待揭晓"}</strong>
            </div>
            <div class="metric-row">
              <span>主持人是否缺席</span>
              <strong>${game.rolesAssigned ? "已由神谕台接管" : "仍为空缺"}</strong>
            </div>
          </div>
          <div class="insight-card">
            <strong>为什么这里必须是 OpenClaw</strong>
            <p>它不是一次性生成文案，而是在整晚持续保管秘密、控制时机、同步设备，并保证说书人一直在线。</p>
          </div>
        </section>
      </div>

      <section class="panel">
        <div class="section-label">PLAYERS</div>
        <h3>角色、秘密与怀疑关系</h3>
        <div class="player-grid">${players}</div>
      </section>
    </div>
  `;
}

function renderWeekScene() {
  const cards = state.week.days
    .map(
      (day, index) => `
        <article class="day-card ${index === state.week.dayIndex ? "active" : ""}">
          <strong class="day-title">${day.title}</strong>
          <div class="day-time">${day.time}</div>
          <div class="event-list">${day.events.map((event) => `<div class="event-item">${event}</div>`).join("")}</div>
        </article>
      `
    )
    .join("");

  sceneStage.innerHTML = `
    <div class="scene-grid">
      <section class="scene-callout accent-teal">
        <div class="section-label">ONE WEEK</div>
        <h3>聚会结束以后，故事仍在现实里继续运行</h3>
        <p>
          神谕台把“说书人”从一个晚上的桌边角色，扩展成一个跨天的现实世界引擎。手机、网页、地点、语音与纸条
          都可以成为同一剧情里的道具和入口。
        </p>
      </section>

      <div class="week-layout">
        <section class="panel">
          <div class="section-label">DAY MAP</div>
          <h3>现实空间成为剧情道具</h3>
          <div class="storyboard">${cards}</div>
        </section>

        <section class="panel">
          <div class="section-label">WORLD STATE</div>
          <h3>跨天、远程、持续</h3>
          <div class="signal-board">
            <article class="signal-card">
              <span class="chip amber">持续记忆</span>
              <p>昨夜投票、夜晚技能与关系强弱被完整保留，不会因聚会结束而清零。</p>
            </article>
            <article class="signal-card">
              <span class="chip teal">远程触达</span>
              <p>玩家不必回到桌边，系统可以在第二天白天继续推送支线任务与线索。</p>
            </article>
            <article class="signal-card">
              <span class="chip salmon">设备联动</span>
              <p>手机、电脑、网页、语音与文件都可以接入同一个持续运行的叙事世界。</p>
            </article>
            <article class="signal-card">
              <span class="chip">结局回放</span>
              <p>到了终局，系统输出证据墙、多视角回放与因果链，让隐藏剧情再次被看见。</p>
            </article>
          </div>
        </section>
      </div>
    </div>
  `;
}

function renderLifeScene() {
  const arcs = state.life.arcs
    .map(
      (arc, index) => `
        <article class="arc-card ${index === state.life.focusIndex ? "active" : ""}">
          <strong class="arc-title">${arc.title}</strong>
          <div class="arc-hook">${arc.hook}</div>
          <div class="chapter-list">
            ${arc.chapters
              .map((chapter, chapterIndex) => `<div class="chapter-item ${chapterIndex === arc.currentChapter ? "current" : ""}">${chapter}</div>`)
              .join("")}
          </div>
        </article>
      `
    )
    .join("");

  const insights = state.life.insights
    .map((item) => `<div class="insight-item">${item}</div>`)
    .join("");

  sceneStage.innerHTML = `
    <div class="scene-grid">
      <section class="scene-callout accent-salmon">
        <div class="section-label">ONE ARC</div>
        <h3>不是把人生积分化，而是让现实重新拥有章节</h3>
        <p>
          神谕台并不把生活压扁成打卡和徽章。它做的是把论文、求职、关系、承诺和拖延重新组织成主线、支线、
          阶段章节和每日回放，让人生第一次拥有被持续主持的叙事结构。
        </p>
      </section>

      <div class="life-layout">
        <section class="panel">
          <div class="section-label">NARRATIVE ARCS</div>
          <h3>长期目标的结构化视图</h3>
          <div class="storyboard">${arcs}</div>
        </section>

        <section class="panel">
          <div class="section-label">ORACLE INSIGHTS</div>
          <h3>系统如何维护现实连续性</h3>
          <div class="insight-list">${insights}</div>
        </section>
      </div>
    </div>
  `;
}

function renderOutputs() {
  outputStrip.innerHTML = "";
  getSceneOutputs().forEach((output) => {
    const card = document.createElement("article");
    card.className = "output-card";
    card.innerHTML = `
      <strong>${output.title}</strong>
      <p>${output.detail}</p>
      <div class="output-badge">${output.badge}</div>
    `;
    outputStrip.appendChild(card);
  });
}

function renderGatewayPanel() {
  const gateway = state.gateway;
  const meta = sceneMeta[state.activeScene];

  gatewayPanel.innerHTML = `
    <div class="gateway-top">
      <div>
        <div class="mini-label">CURRENT PRODUCT ROLE</div>
        <span class="gateway-node">${meta.role}</span>
        <p class="gateway-note">
          这不是一个一次性对话框，而是一台持续在线、可远程触发、会保存世界状态的 OpenClaw Gateway。
        </p>
      </div>
      <span class="chip teal">ONLINE</span>
    </div>

    <div>
      <div class="mini-label">NODE</div>
      <div class="gateway-node">${gateway.nodeName}</div>
      <p class="gateway-note">${gateway.location}</p>
    </div>

    <div class="channel-row">
      ${gateway.channels.map((channel) => `<span class="channel-chip ${channel.status}">${channel.name}</span>`).join("")}
    </div>

    <div class="gateway-grid">
      <article class="stat-card">
        <span>记忆碎片</span>
        <strong>${gateway.memoryFragments}</strong>
      </article>
      <article class="stat-card">
        <span>激活自动流</span>
        <strong>${gateway.activeAutomations}</strong>
      </article>
      <article class="stat-card">
        <span>联动设备</span>
        <strong>${gateway.linkedDevices}</strong>
      </article>
      <article class="stat-card">
        <span>在线通道</span>
        <strong>${gateway.liveChannels}</strong>
      </article>
    </div>

    <div>
      <div class="mini-label">ACTIVE QUEUE</div>
      <div class="queue-list">
        ${gateway.queuedActions
          .map(
            (item) => `
              <article class="queue-item">
                <strong>${item.label}</strong>
                <p>${item.source} / ${item.detail}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </div>

    <div>
      <div class="mini-label">CURRENT ARTIFACT</div>
      <article class="signal-card">
        <span class="chip amber">${gateway.currentArtifact.name}</span>
        <p>${gateway.currentArtifact.detail}</p>
      </article>
    </div>

    <div>
      <div class="mini-label">LAST TRIGGER</div>
      <article class="signal-card">
        <span class="chip salmon">REMOTE</span>
        <p>${gateway.lastTrigger}</p>
      </article>
    </div>
  `;
}

function renderBeatList() {
  beatList.innerHTML = "";
  storyBeats.forEach((beat, index) => {
    const item = document.createElement("li");
    if (index === state.beatIndex) item.classList.add("active");
    item.innerHTML = `<div class="beat-index">${String(index + 1).padStart(2, "0")}</div><div><strong>${beat.title}</strong><div>${beat.note}</div></div>`;
    beatList.appendChild(item);
  });
}

function renderConsole() {
  consoleLog.innerHTML = "";
  state.logs.forEach((entry) => {
    const item = document.createElement("article");
    item.className = "log-item";
    item.innerHTML = `<div class="log-time">${entry.time}</div><div class="log-text">${entry.text}</div>`;
    consoleLog.appendChild(item);
  });
}

function renderRemote() {
  remoteFeed.innerHTML = "";
  const entries = state.remoteEvents.filter((event) => event.scene === state.activeScene).slice(0, 4);

  entries.forEach((event) => {
    const item = document.createElement("article");
    item.className = "remote-card";
    item.innerHTML = `<time>${event.time}</time><strong>${event.title}</strong><p>${event.body}</p>`;
    remoteFeed.appendChild(item);
  });
}

function getSceneOutputs() {
  if (state.activeScene === "game") {
    return [
      {
        title: "角色私信卡包",
        detail: state.game.rolesAssigned ? "身份、能力与保密规则已按私密渠道发出。" : "等待神谕台正式接管主持席。",
        badge: state.game.rolesAssigned ? "READY" : "PENDING",
      },
      {
        title: "夜晚触发队列",
        detail: state.game.secretsUnlocked ? "夜晚顺序与技能窗口已被系统锁定并持续记录。" : "尚未进入夜晚回合。",
        badge: state.game.secretsUnlocked ? "LIVE" : "PENDING",
      },
      {
        title: "终局真相回放",
        detail: state.game.endingReady ? "多视角揭晓与因果链已经可以展示。" : "等待终局收束与证据整理。",
        badge: state.game.endingReady ? "EXPORTABLE" : "PENDING",
      },
    ];
  }

  if (state.activeScene === "week") {
    return [
      {
        title: "跨天支线任务",
        detail: state.week.branchPushCount > 0 ? "第二天的支线目标已被推送到现实世界。" : "等待从桌游世界继承角色关系。",
        badge: state.week.branchPushCount > 0 ? "DISPATCHED" : "PENDING",
      },
      {
        title: "现实线索投放",
        detail: state.week.clueDrops > 0 ? "网页、语音和地点线索已经开始流动。" : "现实道具尚未激活。",
        badge: state.week.clueDrops > 0 ? "LIVE" : "PENDING",
      },
      {
        title: "一周终局回放",
        detail: state.week.replayReady ? "证据墙、多视角结局与回放文件已经生成。" : "等待系统收束一周现实剧本。",
        badge: state.week.replayReady ? "EXPORTABLE" : "PENDING",
      },
    ];
  }

  return [
    {
      title: "主线收束清单",
      detail: state.life.arcs[0].currentChapter > 0 ? "论文等长期目标已被组织成一个可推进的主线章节。" : "尚未启动主线收束。",
      badge: state.life.arcs[0].currentChapter > 0 ? "READY" : "PENDING",
    },
    {
      title: "关系修复动作",
      detail: state.life.arcs[2].currentChapter > 0 ? "拖延已久的承诺被系统重新接回主线。" : "等待系统发现并修复中断支线。",
      badge: state.life.arcs[2].currentChapter > 0 ? "RECOVERING" : "PENDING",
    },
    {
      title: "今日主线回放",
      detail: state.life.recapReady ? "今天的章节结尾与明天的入口已经同时建立。" : "等待系统生成日回放。",
      badge: state.life.recapReady ? "EXPORTABLE" : "PENDING",
    },
  ];
}

function phaseCopy(index, currentIndex) {
  if (index < currentIndex) return "已完成";
  if (index === currentIndex) return "当前阶段";
  return "等待推进";
}
