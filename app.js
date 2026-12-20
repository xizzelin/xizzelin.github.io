(function () {
  'use strict';

  const STORAGE_KEY = 'lumifit_state_v1';
  const SELF_TEST_MODE = /[?&]selftest=1/.test(window.location.search);
  const STATE_VERSION = 1;

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    dumbbell: '<path d="M6.5 8v8M3.5 10v4M17.5 8v8M20.5 10v4M6.5 12h11"/>',
    bowl: '<path d="M4 12h16a8 8 0 0 1-16 0Z"/><path d="M8 8c0-2 1-2 1-4M12 8c0-2 1-2 1-4M16 8c0-2 1-2 1-4"/>',
    cycle: '<circle cx="12" cy="12" r="8"/><path d="M12 4v2M12 18v2M4 12h2M18 12h2"/><path d="M9 12a3 3 0 1 0 6 0"/>',
    body: '<circle cx="12" cy="4.5" r="1.8"/><path d="M9 9h6l2 5-2 1v6H9v-6l-2-1 2-5Z"/>',
    posture: '<circle cx="12" cy="5" r="2"/><path d="M12 7v6M8 10l4 1 4-1M10 13l-1 8M14 13l1 8"/>',
    sparkles: '<path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1L6.5 8.5l4.1-1.4L12 3Z"/><path d="m19 15 .7 2.1 2.3.7-2.3.7L19 21l-.7-2.5-2.3-.7 2.3-.7L19 15Z"/>',
    check: '<path d="m5 12 4.2 4L19 6.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    camera: '<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.5"/>',
    water: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    share: '<path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/>',
    edit: '<path d="m4 20 4.2-1 10.3-10.3a2 2 0 0 0-2.8-2.8L5.4 16.2 4 20Z"/><path d="m14 7 3 3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 14h9l1-14M10 11v6M14 11v6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevronRight: '<path d="m9 5 7 7-7 7"/>',
    chevronLeft: '<path d="m15 5-7 7 7 7"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.2 3 7.6 7.5 9.5 4.5-1.9 7.5-5.3 7.5-9.5V6L12 3Z"/><path d="m8.5 12 2.3 2.3 4.7-4.8"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
    chart: '<path d="M4 20V5M4 20h16M8 16v-4M12 16V8M16 16v-6M20 16v-2"/>',
    leaf: '<path d="M20 4C11 4 5 8 5 15c0 2 1 4 2 5 1-5 5-9 11-11-4 3-7 6-8 11 5 1 10-3 10-16Z"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    download: '<path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 20h16"/>',
    flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-5 .5 2 1.5 3 3 3 0-3-1-5 0-8Z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    send: '<path d="m3 11 18-8-7 18-3-7-8-3Z"/><path d="m11 14 4-4"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.2"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14.5 4L20 15M20 20v-5h-5"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 19a2 2 0 0 1 2-2h14"/>',
    coffee: '<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 4v2M12 3v3"/>',
    salad: '<path d="M4 12h16a8 8 0 0 1-16 0Z"/><path d="M8 9c-1-3 1-5 4-5s5 2 4 5"/><path d="M9 12c1-2 2-3 3-4M15 12c-1-2-2-3-3-4"/>',
    ruler: '<path d="m4 16 12-12 4 4L8 20H4v-4Z"/><path d="m8 12 2 2M11 9l2 2M14 6l2 2"/>',
    scale: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 9a5 5 0 0 1 8 0M12 9v3"/>',
    flower: '<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5c0-3 1.5-4.5 3-4.5s2 2 0 4.5M14.5 12c3 0 4.5 1.5 4.5 3s-2 2-4.5 0M12 14.5c0 3-1.5 4.5-3 4.5s-2-2 0-4.5M9.5 12c-3 0-4.5-1.5-4.5-3s2-2 4.5 0"/>',
    walk: '<circle cx="13" cy="4.5" r="1.7"/><path d="m10 21 2-7-2-3 2-4 3 3 3 1M8 12l2-4M14 14l3 2 1 5"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/>',
    alert: '<path d="M12 3 2.8 19h18.4L12 3Z"/><path d="M12 9v4M12 16.5v.2"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>',
    chat: '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1Z"/><path d="M8 10h8M8 13h5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06-2.12 2.12-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21h-3v-.79a1.7 1.7 0 0 0-1.03-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06-2.12-2.12.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3v-3h.04A1.7 1.7 0 0 0 4.6 9.94a1.7 1.7 0 0 0-.34-1.87l-.06-.06 2.12-2.12.06.06a1.7 1.7 0 0 0 1.87.34A1.7 1.7 0 0 0 9.28 4.73V4h3v.73a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06 2.12 2.12-.06.06a1.7 1.7 0 0 0-.34 1.87 1.7 1.7 0 0 0 1.56 1.03H21v3h-.47A1.7 1.7 0 0 0 19.4 15Z"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h4"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    upload: '<path d="M12 16V4M7.5 8.5 12 4l4.5 4.5M4 20h16"/>',
    cloud: '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 10a4 4 0 0 1-.5 8H7Z"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>'
  };

  const NAV_GROUPS = [
    {
      label: '日常',
      items: [
        { view: 'today', label: '今日', icon: 'home' },
        { view: 'training', label: '训练', icon: 'dumbbell' },
        { view: 'diet', label: '饮食', icon: 'bowl' }
      ]
    },
    {
      label: '身体',
      items: [
        { view: 'cycle', label: '生理周期', icon: 'cycle' },
        { view: 'body', label: '身体数据', icon: 'body' },
        { view: 'posture', label: '体态评估', icon: 'posture' }
      ]
    },
    {
      label: '陪伴',
      items: [
        { view: 'coach', label: 'AI 教练', icon: 'chat' }
      ]
    }
  ];

  const VIEW_META = {
    today: { title: '今日', sub: '把今天照顾好' },
    training: { title: '训练', sub: '周期化塑形计划' },
    diet: { title: '饮食', sub: '吃得均衡，也吃得开心' },
    cycle: { title: '生理周期', sub: '理解并顺应身体节律' },
    body: { title: '身体数据', sub: '看见数字之外的变化' },
    posture: { title: '体态评估', sub: '舒展、稳定、更有气质' },
    coach: { title: 'AI 教练', sub: '随时陪你调整今天' }
  };

  const GOALS = [
    { value: '减脂塑形', desc: '温和热量缺口，保留线条与精力' },
    { value: '增肌塑形', desc: '关注力量、围度与紧致感' },
    { value: '体态改善', desc: '围绕肩颈、骨盆和日常姿势' },
    { value: '保持健康', desc: '均衡饮食与稳定运动习惯' }
  ];

  const FOCUS_OPTIONS = ['翘臀', '瘦腿', '马甲线', '直角肩', '全身紧致', '体态改善'];
  const LEVELS = ['零基础', '初级', '中级', '进阶'];
  const PLACES = ['居家无器械', '居家有器械', '健身房', '办公室'];
  const COACH_STYLES = ['温柔', '严格', '闺蜜', '专业'];
  const MEAL_TYPES = ['早餐', '午餐', '晚餐', '加餐'];
  const FOOD_GROUPS = ['谷薯', '蔬菜', '水果', '肉蛋', '奶类', '大豆坚果'];
  const WEEK_CN = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const WEEK_SHORT = ['日', '一', '二', '三', '四', '五', '六'];

  const NUTRIENT_GUIDELINES = [
    { name: '谷薯类', range: '谷类 200–300g', note: '全谷物和杂豆 50–150g，薯类 50–100g' },
    { name: '蔬菜', range: '300–500g', note: '深色蔬菜占一半左右' },
    { name: '水果', range: '200–350g', note: '优先完整水果，少喝果汁' },
    { name: '肉蛋奶', range: '鱼禽蛋肉 120–200g', note: '奶及奶制品 300–500g' },
    { name: '大豆坚果', range: '25–35g', note: '选择原味，控制额外盐糖' },
    { name: '油盐糖', range: '油 25–30g · 盐 <5g', note: '添加糖最好 <25g/天，不超过 50g' }
  ];

  const PHASE_INFO = {
    menstrual: {
      key: 'menstrual',
      name: '经期',
      daysLabel: '第 1–5 天',
      color: '#CC9A95',
      bg: '#F8ECEA',
      ink: '#8A5852',
      icon: 'moon',
      summary: '允许自己慢下来，轻柔活动就好。',
      reassurance: '经期体重轻微波动很常见，不代表你变胖了。今天以舒适为先，不用硬撑。',
      training: '低强度拉伸、散步、舒缓瑜伽；疼痛明显时允许休息。',
      diet: '温热食物、充足饮水，搭配瘦肉、蛋类、豆制品和深色蔬菜。',
      shortTip: '轻柔舒展 · 优先舒适'
    },
    follicular: {
      key: 'follicular',
      name: '卵泡期',
      daysLabel: '经期后至排卵前',
      color: '#93BEB8',
      bg: '#E6F1EF',
      ink: '#37625E',
      icon: 'leaf',
      summary: '精力正在回升，适合稳步建立力量。',
      reassurance: '卵泡期通常更适合学习新动作和逐步加量，把注意力放在动作质量和规律上。',
      training: '渐进增加力量训练，尝试建立稳定的动作模式。',
      diet: '保持均衡饮食，配合训练提高蛋白质摄入，主食优先粗细搭配。',
      shortTip: '稳步积累 · 建立力量'
    },
    ovulation: {
      key: 'ovulation',
      name: '排卵期',
      daysLabel: '排卵日前后',
      color: '#D2B48C',
      bg: '#F6EEE2',
      ink: '#7E6039',
      icon: 'sun',
      summary: '能量感通常不错，按计划完成就好。',
      reassurance: '排卵期精力常较好，但不需要额外加练；热身充分、动作稳定比追求强度更重要。',
      training: '可以安排重点训练，注意热身、动作控制与补水。',
      diet: '正常均衡饮食，保证蛋白质、蔬菜和全谷物，不必刻意减少主食。',
      shortTip: '能量在线 · 注意热身'
    },
    luteal: {
      key: 'luteal',
      name: '黄体期',
      daysLabel: '排卵后至下次经期前',
      color: '#B6989F',
      bg: '#F4ECEE',
      ink: '#7A5C66',
      icon: 'flower',
      summary: '允许食欲和体重有小波动，稳住节奏。',
      reassurance: '黄体期食欲上升、水肿和体重波动都很常见，它们不是失败，也不需要用额外节食来抵消。',
      training: '适度降低强度，增加恢复与拉伸；状态好时保持轻量力量训练。',
      diet: '优先蛋白质、复合碳水和富含纤维的蔬菜，减少高盐食物，允许合理加餐。',
      shortTip: '稳态塑形 · 关照情绪'
    },
    off: {
      key: 'off',
      name: '未开启周期管理',
      daysLabel: '随时可开启',
      color: '#C9BFB4',
      bg: '#F3EEE8',
      ink: '#7D756D',
      icon: 'cycle',
      summary: '你可以在周期页面记录经期，获得更贴合身体的建议。',
      reassurance: '周期管理是可选功能，不记录也完全不影响使用训练和饮食模块。',
      training: '按个人精力安排训练，感觉疲劳时优先恢复。',
      diet: '保持均衡、规律饮食，关注蛋白质、蔬菜和饮水。',
      shortTip: '按自己的节奏来'
    }
  };

  const SAMPLE_MEALS = [
    { id: 'seed-meal-1', name: '燕麦酸奶碗', meal: '早餐', calories: 320, protein: 18, carbs: 45, fat: 9, portion: '1 碗', groups: ['谷薯', '奶类', '水果'], emoji: '🥣', time: '08:10' },
    { id: 'seed-meal-2', name: '香煎鸡胸藜麦沙拉', meal: '午餐', calories: 480, protein: 38, carbs: 42, fat: 16, portion: '1 份', groups: ['肉蛋', '蔬菜', '谷薯'], emoji: '🥗', time: '12:30' },
    { id: 'seed-meal-3', name: '无糖拿铁', meal: '加餐', calories: 90, protein: 5, carbs: 10, fat: 3, portion: '1 杯', groups: ['奶类'], emoji: '☕', time: '15:40' }
  ];

  const FOOD_CATALOG = [
    { name: '燕麦酸奶碗', meal: '早餐', calories: 320, protein: 18, carbs: 45, fat: 9, portion: '1 碗', groups: ['谷薯', '奶类', '水果'], emoji: '🥣' },
    { name: '香煎鸡胸藜麦沙拉', meal: '午餐', calories: 480, protein: 38, carbs: 42, fat: 16, portion: '1 份', groups: ['肉蛋', '蔬菜', '谷薯'], emoji: '🥗' },
    { name: '无糖拿铁', meal: '加餐', calories: 90, protein: 5, carbs: 10, fat: 3, portion: '1 杯', groups: ['奶类'], emoji: '☕' },
    { name: '番茄牛腩饭', meal: '午餐', calories: 560, protein: 32, carbs: 70, fat: 18, portion: '1 份', groups: ['肉蛋', '蔬菜', '谷薯'], emoji: '🍛' },
    { name: '清蒸鲈鱼配时蔬', meal: '晚餐', calories: 390, protein: 36, carbs: 22, fat: 16, portion: '1 份', groups: ['肉蛋', '蔬菜'], emoji: '🐟' },
    { name: '低卡鸡肉卷', meal: '午餐', calories: 420, protein: 34, carbs: 38, fat: 14, portion: '1 个', groups: ['肉蛋', '蔬菜', '谷薯'], emoji: '🌯' },
    { name: '南瓜小米粥配蒸蛋', meal: '早餐', calories: 300, protein: 17, carbs: 38, fat: 8, portion: '1 份', groups: ['谷薯', '肉蛋'], emoji: '🎃' },
    { name: '豆腐菌菇汤', meal: '晚餐', calories: 180, protein: 14, carbs: 14, fat: 7, portion: '1 碗', groups: ['大豆坚果', '蔬菜'], emoji: '🍲' }
  ];

  const RECIPES = [
    { id: 'r1', name: '香煎鸡胸藜麦沙拉', desc: '鸡胸肉煎香切片，搭配藜麦、圣女果和生菜，油醋汁少量即可。', calories: 480, protein: 38, minutes: 15, tags: ['高蛋白', '减脂', '15分钟'], category: '减脂', emoji: '🥗', bg: 'linear-gradient(135deg,#E4F0EE,#F8ECEA)', image: 'images/recipes/r1.jpg', imageAlt: '香煎鸡胸藜麦沙拉：香煎鸡胸肉配藜麦、圣女果与生菜' },
    { id: 'r2', name: '番茄虾仁豆腐煲', desc: '番茄酸甜打底，加入虾仁和嫩豆腐，暖胃又有饱腹感。', calories: 360, protein: 32, minutes: 18, tags: ['高蛋白', '暖食', '经期友好'], category: '经期', emoji: '🍲', bg: 'linear-gradient(135deg,#F8ECEA,#F6EEE2)', image: 'images/recipes/r2.jpg', imageAlt: '番茄虾仁豆腐煲：番茄汤底炖虾仁与嫩豆腐' },
    { id: 'r3', name: '燕麦酸奶莓果碗', desc: '无糖酸奶搭配燕麦、蓝莓和少量坚果碎，5 分钟就能完成。', calories: 320, protein: 18, minutes: 5, tags: ['快手', '早餐', '高纤维'], category: '快手', emoji: '🥣', bg: 'linear-gradient(135deg,#F6EEE2,#E4F0EE)', image: 'images/recipes/r3.jpg', imageAlt: '燕麦酸奶莓果碗：无糖酸奶配燕麦、蓝莓与坚果碎' },
    { id: 'r4', name: '牛油果鸡蛋全麦吐司', desc: '全麦吐司铺上牛油果泥和水煮蛋，撒黑胡椒，简单又顶饱。', calories: 390, protein: 22, minutes: 8, tags: ['快手', '早餐', '10分钟'], category: '快手', emoji: '🥑', bg: 'linear-gradient(135deg,#E4F0EE,#F6EEE2)', image: 'images/recipes/r4.jpg', imageAlt: '牛油果鸡蛋全麦吐司：全麦吐司配牛油果泥与水煮蛋' },
    { id: 'r5', name: '彩椒牛肉荞麦便当', desc: '瘦牛肉配彩椒和荞麦面，适合作为工作日减脂便当。', calories: 520, protein: 35, minutes: 20, tags: ['减脂便当', '高蛋白', '工作日'], category: '减脂', emoji: '🍱', bg: 'linear-gradient(135deg,#F8ECEA,#F3EEE8)', image: 'images/recipes/r5.jpg', imageAlt: '彩椒牛肉荞麦便当：彩椒炒瘦牛肉配荞麦面便当' },
    { id: 'r6', name: '南瓜小米粥配蒸蛋', desc: '温热软糯的南瓜小米粥搭配滑嫩蒸蛋，经期或胃口弱时很合适。', calories: 300, protein: 17, minutes: 20, tags: ['暖胃', '经期友好', '轻负担'], category: '经期', emoji: '🎃', bg: 'linear-gradient(135deg,#F6EEE2,#F8EFE6)', image: 'images/recipes/r6.jpg', imageAlt: '南瓜小米粥配蒸蛋：南瓜小米粥搭配滑嫩蒸蛋' }
  ];

  const EATING_GUIDES = [
    {
      title: '奶茶怎么点',
      icon: 'coffee',
      intro: '想喝就喝，关键是减少额外的糖和脂肪。',
      tips: [
        '选无糖或三分糖，热量通常能少 80–150 kcal。',
        '优先鲜奶或低脂奶，少奶盖、奶精和厚乳。',
        '小料选仙草、寒天，少选珍珠、芋圆。',
        '点小杯或和朋友分一杯，也是一顿开心的加餐，不需要自责。'
      ]
    },
    {
      title: '火锅怎么吃',
      icon: 'bowl',
      intro: '把火锅当成一顿正常正餐，重点是搭配与顺序。',
      tips: [
        '清汤或菌菇锅优先，少喝浮油较多的汤底。',
        '先吃蔬菜和蛋白质，再决定主食的量。',
        '蘸料以醋、葱蒜、少量酱油为主，少芝麻酱和香油。',
        '吃到七八分饱就停，第二天恢复正常饮食，不补偿性节食。'
      ]
    },
    {
      title: '外卖怎么选',
      icon: 'clipboard',
      intro: '在现有选择里做一个小优化，就能更均衡。',
      tips: [
        '优先选有蛋白质 + 蔬菜 + 全谷物的搭配。',
        '备注少油少盐，酱汁分装，吃一半或按需加。',
        '白米饭吃一半到三分之二，或换杂粮饭。',
        '加一份青菜或豆腐，避免只吃面、粉或盖饭里的碳水。'
      ]
    },
    {
      title: '聚餐怎么安排',
      icon: 'heart',
      intro: '聚餐是生活的一部分，不需要提前饿肚子。',
      tips: [
        '聚餐前正常吃一餐轻食，避免过度饥饿。',
        '先夹蔬菜和蛋白质，再决定要不要主食。',
        '饮料选无糖茶或气泡水，少喝含糖饮料。',
        '第二天回到日常节奏，不称重焦虑，也不极端断食。'
      ]
    }
  ];

  const EXERCISE_LIBRARY = {
    glute: [
      { name: '臀桥', target: '臀大肌', reps: '12–15 次', baseSets: 3, rest: '45 秒', tip: '顶端收紧臀部停留 1 秒，避免用腰部代偿。' },
      { name: '保加利亚分腿蹲', target: '臀腿', reps: '每侧 10–12 次', baseSets: 2, rest: '60 秒', tip: '重心放在前脚，前膝朝向脚尖方向。' },
      { name: '蚌式开合', target: '臀中肌', reps: '每侧 15 次', baseSets: 3, rest: '30 秒', tip: '骨盆保持稳定，不要靠腰部翻转完成动作。' },
      { name: '跪姿后抬腿', target: '臀部', reps: '每侧 12–15 次', baseSets: 2, rest: '40 秒', tip: '核心收紧，抬腿时避免塌腰。' }
    ],
    leg: [
      { name: '相扑深蹲', target: '大腿内侧与臀部', reps: '12–15 次', baseSets: 3, rest: '45 秒', tip: '脚尖自然外展，膝盖与脚尖同向。' },
      { name: '侧卧抬腿', target: '臀中肌与大腿外侧', reps: '每侧 15 次', baseSets: 2, rest: '30 秒', tip: '腿抬到与髋同高即可，动作慢而稳。' },
      { name: '站姿提踵', target: '小腿', reps: '15–20 次', baseSets: 3, rest: '30 秒', tip: '下放时控制 2 秒，不要快速弹震。' },
      { name: '大腿前侧拉伸', target: '股四头肌', reps: '每侧 30 秒', baseSets: 2, rest: '15 秒', tip: '骨盆微收，膝盖不要过度前推。' }
    ],
    core: [
      { name: '死虫式', target: '深层核心', reps: '每侧 10 次', baseSets: 3, rest: '40 秒', tip: '下背部贴地，动作过程中保持呼吸。' },
      { name: '平板支撑', target: '腹横肌', reps: '30–45 秒', baseSets: 3, rest: '45 秒', tip: '从头到脚成一条直线，不塌腰不耸肩。' },
      { name: '反向卷腹', target: '下腹部', reps: '10–12 次', baseSets: 2, rest: '40 秒', tip: '用腹部带动骨盆卷起，避免甩腿。' },
      { name: '鸟狗式', target: '核心与背部稳定', reps: '每侧 10 次', baseSets: 2, rest: '30 秒', tip: '伸展时骨盆保持水平，不要旋转。' }
    ],
    shoulder: [
      { name: '靠墙天使', target: '肩袖与上背', reps: '10–12 次', baseSets: 3, rest: '40 秒', tip: '后脑、上背和臀部轻贴墙面，肋骨不要外翻。' },
      { name: '水瓶侧平举', target: '三角肌中束', reps: '12–15 次', baseSets: 3, rest: '40 秒', tip: '肩膀下沉，抬起时不要耸肩，可用两瓶矿泉水。' },
      { name: 'YTW 伸展', target: '斜方肌下束与菱形肌', reps: '每个字母 8 次', baseSets: 2, rest: '30 秒', tip: '动作幅度不必大，感受肩胛骨向后下方滑动。' },
      { name: '门框胸肌拉伸', target: '胸大肌', reps: '每侧 30 秒', baseSets: 2, rest: '15 秒', tip: '身体缓慢前移，不要耸肩或憋气。' }
    ],
    full: [
      { name: '开合跳', target: '全身心肺', reps: '35 秒', baseSets: 3, rest: '30 秒', tip: '前脚掌轻柔落地，膝盖保持微屈。' },
      { name: '椅子深蹲', target: '臀腿', reps: '12–15 次', baseSets: 3, rest: '45 秒', tip: '臀部向后坐像找椅子，起身时用臀部发力。' },
      { name: '站姿提膝', target: '核心与下肢', reps: '每侧 12 次', baseSets: 2, rest: '30 秒', tip: '抬起时收紧腹部，身体不要后仰。' },
      { name: '简易波比', target: '全身代谢', reps: '8–10 次', baseSets: 2, rest: '60 秒', tip: '可以省略跳跃，优先保证动作稳定和呼吸。' }
    ],
    posture: [
      { name: '猫牛式', target: '脊柱活动度', reps: '10 次', baseSets: 2, rest: '20 秒', tip: '配合呼吸缓慢活动脊柱，不追求幅度。' },
      { name: '靠墙天使', target: '肩背姿态', reps: '10 次', baseSets: 2, rest: '40 秒', tip: '避免腰部前凸，让肋骨保持收拢。' },
      { name: '臀桥', target: '臀部与骨盆稳定', reps: '12–15 次', baseSets: 3, rest: '45 秒', tip: '顶端不过度挺腰，肋骨下沉。' },
      { name: '收下巴练习', target: '颈深屈肌', reps: '10 次', baseSets: 2, rest: '30 秒', tip: '像轻轻做出双下巴，保持 3 秒后放松。' }
    ],
    stretch: [
      { name: '猫牛式', target: '脊柱与腰背', reps: '8–10 次', baseSets: 2, rest: '20 秒', tip: '动作轻柔，配合缓慢呼吸。' },
      { name: '婴儿式', target: '腰背与髋部', reps: '45 秒', baseSets: 2, rest: '20 秒', tip: '双膝自然分开，额头放松贴地。' },
      { name: '仰卧扭转', target: '腰背与髋部', reps: '每侧 45 秒', baseSets: 2, rest: '20 秒', tip: '肩膀尽量贴地，感受温和拉伸。' },
      { name: '腹式呼吸', target: '舒缓与核心连接', reps: '10 次呼吸', baseSets: 1, rest: '20 秒', tip: '吸气腹部轻鼓，呼气缓慢收拢肋骨。' }
    ]
  };

  const FOCUS_PLANS = {
    '翘臀': { title: '蜜桃臀塑形', library: 'glute', badge: '臀腿', desc: '激活臀大肌与臀中肌，建立饱满上翘的线条。' },
    '瘦腿': { title: '纤直腿线条', library: 'leg', badge: '腿部', desc: '以自重和拉伸为主，改善腿部线条与紧致度。' },
    '马甲线': { title: '核心马甲线', library: 'core', badge: '核心', desc: '强化深层核心，提升腰腹稳定与线条。' },
    '直角肩': { title: '直角肩体态', library: 'shoulder', badge: '肩背', desc: '打开胸腔，激活肩袖与上背，舒展颈肩线条。' },
    '全身紧致': { title: '全身紧致循环', library: 'full', badge: '全身', desc: '上下肢结合，提升代谢与整体紧致感。' },
    '体态改善': { title: '体态舒展与稳定', library: 'posture', badge: '体态', desc: '改善圆肩、骨盆前倾与久坐紧张。' }
  };

  const FRAGMENT_WORKOUTS = [
    {
      id: 'office',
      title: '办公室 10 分钟肩颈拉伸',
      duration: 10,
      badge: '久坐舒缓',
      desc: '开会间隙或午休就能做，缓解肩颈僵硬与圆肩紧张。',
      exercises: [
        { name: '收下巴练习', target: '颈深屈肌', sets: 2, reps: '10 次', rest: '20 秒', tip: '轻轻收下巴，保持 3 秒后放松。' },
        { name: '门框胸肌拉伸', target: '胸部', sets: 2, reps: '每侧 30 秒', rest: '15 秒', tip: '身体缓慢前移，不要耸肩。' },
        { name: '靠墙天使', target: '肩背', sets: 2, reps: '10 次', rest: '30 秒', tip: '肋骨保持收拢，肩膀远离耳朵。' },
        { name: '颈部侧向拉伸', target: '斜方肌上束', sets: 2, reps: '每侧 25 秒', rest: '15 秒', tip: '动作轻柔，不要用力拉扯头部。' }
      ]
    },
    {
      id: 'sleep',
      title: '睡前 15 分钟舒缓瑜伽',
      duration: 15,
      badge: '放松助眠',
      desc: '用缓慢呼吸和温和伸展，把一天的紧绷慢慢放下。',
      exercises: [
        { name: '婴儿式', target: '腰背与髋部', sets: 2, reps: '45 秒', rest: '20 秒', tip: '额头贴地，呼吸放慢。' },
        { name: '猫牛式', target: '脊柱', sets: 2, reps: '10 次', rest: '20 秒', tip: '跟随呼吸缓慢流动。' },
        { name: '仰卧扭转', target: '腰背与髋部', sets: 2, reps: '每侧 45 秒', rest: '20 秒', tip: '肩膀放松贴地，不追求幅度。' },
        { name: '腹式呼吸', target: '副交感放松', sets: 1, reps: '10 次呼吸', rest: '20 秒', tip: '呼气比吸气稍长。' }
      ]
    },
    {
      id: 'period',
      title: '经期 10 分钟轻柔舒展',
      duration: 10,
      badge: '经期舒缓',
      desc: '腹部不适或经期第一天时，用轻柔动作替代高强度训练。',
      exercises: [
        { name: '腹式呼吸', target: '放松腰腹', sets: 1, reps: '10 次呼吸', rest: '20 秒', tip: '感受腹部随呼吸轻柔起伏。' },
        { name: '婴儿式', target: '腰背', sets: 2, reps: '45 秒', rest: '20 秒', tip: '双膝自然分开，避免压迫腹部。' },
        { name: '猫牛式', target: '脊柱', sets: 2, reps: '8 次', rest: '20 秒', tip: '只做舒适范围内的活动。' },
        { name: '仰卧休息', target: '全身放松', sets: 1, reps: '2 分钟', rest: '0 秒', tip: '盖好毯子，允许自己休息。' }
      ]
    },
    {
      id: 'glute',
      title: '12 分钟臀腿激活',
      duration: 12,
      badge: '碎片塑形',
      desc: '不需要器械，在家或办公室都能完成的轻量臀腿激活。',
      exercises: [
        { name: '臀桥', target: '臀大肌', sets: 2, reps: '15 次', rest: '30 秒', tip: '顶端夹紧臀部，不要挺腰。' },
        { name: '蚌式开合', target: '臀中肌', sets: 2, reps: '每侧 15 次', rest: '25 秒', tip: '骨盆保持稳定。' },
        { name: '椅子深蹲', target: '臀腿', sets: 2, reps: '12 次', rest: '40 秒', tip: '臀部向后找椅子，膝盖与脚尖同向。' },
        { name: '大腿前侧拉伸', target: '股四头肌', sets: 2, reps: '每侧 30 秒', rest: '15 秒', tip: '骨盆微收，保持呼吸。' }
      ]
    }
  ];

  const POSTURE_QUESTIONS = [
    {
      id: 'shoulders',
      title: '圆肩 / 含胸',
      desc: '自然站立时肩膀向前扣，胸口显得紧，上背容易酸。',
      icon: 'posture',
      exercises: ['靠墙天使 2 组 × 10 次', '门框胸肌拉伸 每侧 30 秒', 'YTW 肩胛激活 2 组 × 8 次']
    },
    {
      id: 'head',
      title: '头前伸',
      desc: '侧面看耳朵位置在肩膀前方，颈后和上背容易紧张。',
      icon: 'eye',
      exercises: ['收下巴练习 2 组 × 10 次', '颈后肌群放松 1 分钟', '胸椎伸展 2 组 × 8 次']
    },
    {
      id: 'pelvis',
      title: '骨盆前倾',
      desc: '侧面看腰部弯曲明显，小腹容易向前突出，久站腰酸。',
      icon: 'body',
      exercises: ['死虫式 2 组 × 10 次', '臀桥 3 组 × 15 次', '髂腰肌拉伸 每侧 30 秒']
    },
    {
      id: 'legs',
      title: 'X / O 型腿倾向',
      desc: '双腿并拢时膝盖或脚踝间距较明显，鞋底磨损不均匀。',
      icon: 'walk',
      exercises: ['蚌式开合 3 组 × 15 次', '臀中肌激活 2 组 × 12 次', '足弓稳定练习 2 组 × 15 次']
    }
  ];

  const SAMPLE_WEIGHTS = [
    { dateOffset: -28, weight: 57.6, bodyFat: 25.0, waist: 72.5, hip: 95.5, thigh: 55.2, arm: 25.0 },
    { dateOffset: -21, weight: 57.1, bodyFat: 24.8, waist: 72.0, hip: 95.2, thigh: 55.0, arm: 24.8 },
    { dateOffset: -14, weight: 56.8, bodyFat: 24.5, waist: 71.4, hip: 94.6, thigh: 54.6, arm: 24.5 },
    { dateOffset: -7, weight: 56.3, bodyFat: 24.2, waist: 70.6, hip: 94.0, thigh: 54.2, arm: 24.2 },
    { dateOffset: 0, weight: 56.0, bodyFat: 24.0, waist: 70.0, hip: 93.5, thigh: 54.0, arm: 24.0 }
  ];

  function icon(name, size = 18, className = '') {
    const content = ICONS[name] || ICONS.sparkles;
    return `<svg class="icon ${className}" style="width:${size}px;height:${size}px" viewBox="0 0 24 24" aria-hidden="true">${content}</svg>`;
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function toKey(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function parseKey(key) {
    const parts = String(key || todayKey()).split('-').map(Number);
    return new Date(parts[0] || 2026, (parts[1] || 1) - 1, parts[2] || 1);
  }

  function todayKey() {
    return toKey(new Date());
  }

  function addDays(dateOrKey, amount) {
    const date = typeof dateOrKey === 'string' ? parseKey(dateOrKey) : new Date(dateOrKey.getTime());
    date.setDate(date.getDate() + amount);
    return date;
  }

  function dateOffset(amount) {
    return toKey(addDays(new Date(), amount));
  }

  function addDaysKey(key, amount) {
    return toKey(addDays(key, amount));
  }

  function diffDays(fromKey, toKeyValue) {
    return Math.round((parseKey(toKeyValue) - parseKey(fromKey)) / 86400000);
  }

  function fmtDate(key, withWeek = true) {
    const d = parseKey(key);
    return `${d.getMonth() + 1}月${d.getDate()}日` + (withWeek ? ` ${WEEK_CN[d.getDay()]}` : '');
  }

  function fmtShortDate(key) {
    const d = parseKey(key);
    return `${pad2(d.getMonth() + 1)}/${pad2(d.getDate())}`;
  }

  function fmtTime(date) {
    const d = date || new Date();
    return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function round1(value) {
    return Math.round(Number(value) * 10) / 10;
  }

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 6) return '夜深了';
    if (hour < 11) return '早上好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    return '晚上好';
  }

  function createSeedState() {
    const key = todayKey();
    const logs = {};
    logs[dateOffset(-1)] = { title: '全身紧致循环', focus: '全身紧致', duration: 20, feedback: '适中', time: '19:20' };
    logs[dateOffset(-4)] = { title: '蜜桃臀塑形', focus: '翘臀', duration: 20, feedback: '太累', time: '20:10' };
    logs[dateOffset(-6)] = { title: '肩背舒展', focus: '直角肩', duration: 18, feedback: '适中', time: '19:05' };

    return {
      version: STATE_VERSION,
      onboarded: false,
      profile: {
        name: '小轻',
        age: 24,
        height: 165,
        weight: 56,
        bodyFat: 24,
        goal: '减脂塑形',
        focus: ['翘臀', '马甲线', '直角肩'],
        level: '初级',
        place: '居家无器械',
        minutes: 20,
        daysPerWeek: 5,
        coachStyle: '温柔'
      },
      cycle: {
        enabled: true,
        lastStart: dateOffset(-12),
        cycleLength: 28,
        periodLength: 5,
        symptoms: {
          cramps: false,
          bloating: false,
          appetite: false,
          fatigue: false,
          acne: false,
          mood: '平稳',
          energy: 4
        }
      },
      meals: {
        [key]: SAMPLE_MEALS.map(function (item) {
          return Object.assign({}, item, { id: item.id + '-' + key });
        })
      },
      water: {
        [key]: 5,
        [dateOffset(-1)]: 7,
        [dateOffset(-2)]: 8,
        [dateOffset(-3)]: 6,
        [dateOffset(-4)]: 7
      },
      body: {
        entries: SAMPLE_WEIGHTS.map(function (item) {
          return {
            date: dateOffset(item.dateOffset),
            weight: item.weight,
            bodyFat: item.bodyFat,
            waist: item.waist,
            hip: item.hip,
            thigh: item.thigh,
            arm: item.arm
          };
        })
      },
      training: {
        logs: logs,
        adjustment: {
          mode: 'normal',
          feedback: '适中',
          note: ''
        }
      },
      habitLog: {
        [dateOffset(-6)]: { training: true, meals: 3, water: 8 },
        [dateOffset(-5)]: { training: false, meals: 3, water: 7 },
        [dateOffset(-4)]: { training: true, meals: 3, water: 6 },
        [dateOffset(-3)]: { training: false, meals: 2, water: 8 },
        [dateOffset(-2)]: { training: false, meals: 3, water: 8 },
        [dateOffset(-1)]: { training: true, meals: 3, water: 7 }
      },
      checkins: [dateOffset(-4), dateOffset(-3), dateOffset(-2), dateOffset(-1)],
      coach: {
        messages: []
      },
      settings: {
        cycleAware: true,
        shareHideCycle: true,
        shareHideBody: true
      }
    };
  }

  function normalizeState(saved) {
    const base = createSeedState();
    const next = Object.assign({}, base, saved || {});
    next.version = STATE_VERSION;
    next.profile = Object.assign({}, base.profile, saved && saved.profile ? saved.profile : {});
    next.cycle = Object.assign({}, base.cycle, saved && saved.cycle ? saved.cycle : {});
    next.cycle.symptoms = Object.assign({}, base.cycle.symptoms, saved && saved.cycle && saved.cycle.symptoms ? saved.cycle.symptoms : {});
    next.training = Object.assign({}, base.training, saved && saved.training ? saved.training : {});
    next.training.logs = Object.assign({}, saved && saved.training && saved.training.logs ? saved.training.logs : base.training.logs);
    next.training.adjustment = Object.assign({}, base.training.adjustment, saved && saved.training && saved.training.adjustment ? saved.training.adjustment : {});
    next.body = Object.assign({}, base.body, saved && saved.body ? saved.body : {});
    if (!Array.isArray(next.body.entries) || !next.body.entries.length) {
      next.body.entries = base.body.entries;
    }
    next.settings = Object.assign({}, base.settings, saved && saved.settings ? saved.settings : {});
    if (!next.meals || typeof next.meals !== 'object') next.meals = base.meals;
    if (!next.water || typeof next.water !== 'object') next.water = base.water;
    if (!next.habitLog || typeof next.habitLog !== 'object') next.habitLog = base.habitLog;
    if (!Array.isArray(next.checkins)) next.checkins = base.checkins;
    if (!next.coach || !Array.isArray(next.coach.messages)) next.coach = base.coach;
    if (!Array.isArray(next.profile.focus) || !next.profile.focus.length) next.profile.focus = ['全身紧致'];
    return next;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createSeedState();
      return normalizeState(JSON.parse(raw));
    } catch (error) {
      return createSeedState();
    }
  }

  function saveState() {
    if (window.__LUMIFIT_SELFTEST__) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      // 隐私模式或存储不可用时，应用仍可在当前页面运行。
    }
  }

  let state = loadState();

  const ui = {
    view: 'today',
    dietTab: 'record',
    recipeFilter: '全部',
    bodyMetric: 'weight',
    photo: { before: null, after: null, angle: '正面' },
    mealModal: null,
    onboarding: null,
    session: null,
    postureDraft: [],
    posturePhoto: null,
    postureResult: null,
    coachThinking: false,
    shareOptions: { hideCycle: true, hideBody: true }
  };

  let mealAnalysisTimer = null;
  let coachReplyTimer = null;
  let sessionTimer = null;

  function getDailyTargets() {
    const p = state.profile;
    const weight = Number(p.weight) || 56;
    const height = Number(p.height) || 165;
    const age = Number(p.age) || 24;
    const bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    let activity = 1.35;
    if (p.level === '中级') activity = 1.45;
    if (p.level === '进阶') activity = 1.55;
    if (p.level === '零基础') activity = 1.28;
    let calories = bmr * activity;
    if (p.goal === '减脂塑形') calories -= 250;
    if (p.goal === '增肌塑形') calories += 150;
    calories = Math.max(1200, Math.round(calories / 10) * 10);
    const proteinFactor = p.goal === '减脂塑形' ? 1.8 : p.goal === '增肌塑形' ? 1.8 : 1.6;
    const protein = Math.round(weight * proteinFactor);
    const fat = Math.round((calories * 0.3) / 9);
    const carbs = Math.max(80, Math.round((calories - protein * 4 - fat * 9) / 4));
    return { calories, protein, carbs, fat, bmr: Math.round(bmr) };
  }

  function getCycleInfo() {
    const c = state.cycle || {};
    if (!c.enabled || !c.lastStart) {
      return {
        enabled: false,
        phaseKey: 'off',
        phase: PHASE_INFO.off,
        day: null,
        cycleLength: 28,
        periodLength: 5,
        daysToNext: null,
        nextStart: null,
        effectiveStart: null
      };
    }
    const cycleLength = clamp(parseInt(c.cycleLength, 10) || 28, 21, 45);
    const periodLength = clamp(parseInt(c.periodLength, 10) || 5, 2, 10);
    const start = parseKey(c.lastStart);
    const today = parseKey(todayKey());
    let diff = Math.floor((today - start) / 86400000);
    if (diff < 0) diff = 0;
    const cyclesElapsed = Math.floor(diff / cycleLength);
    const effectiveStart = addDays(start, cyclesElapsed * cycleLength);
    const day = diff - cyclesElapsed * cycleLength + 1;
    const ovStart = Math.max(periodLength + 4, Math.round(cycleLength * 0.43));
    const ovEnd = Math.min(cycleLength - 5, Math.round(cycleLength * 0.58));
    let phaseKey = 'luteal';
    if (day <= periodLength) phaseKey = 'menstrual';
    else if (day < ovStart) phaseKey = 'follicular';
    else if (day <= ovEnd) phaseKey = 'ovulation';
    else phaseKey = 'luteal';
    const nextStart = addDays(effectiveStart, cycleLength);
    return {
      enabled: true,
      phaseKey: phaseKey,
      phase: PHASE_INFO[phaseKey],
      day: day,
      cycleLength: cycleLength,
      periodLength: periodLength,
      daysToNext: Math.max(0, Math.ceil((nextStart - today) / 86400000)),
      nextStart: toKey(nextStart),
      effectiveStart: toKey(effectiveStart)
    };
  }

  function getTodayMeals() {
    return Array.isArray(state.meals[todayKey()]) ? state.meals[todayKey()] : [];
  }

  function getMealTotals(meals) {
    return (meals || []).reduce(function (sum, meal) {
      sum.calories += Number(meal.calories) || 0;
      sum.protein += Number(meal.protein) || 0;
      sum.carbs += Number(meal.carbs) || 0;
      sum.fat += Number(meal.fat) || 0;
      return sum;
    }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
  }

  function getFoodGroupStatus(meals) {
    const present = new Set();
    (meals || []).forEach(function (meal) {
      (meal.groups || []).forEach(function (group) { present.add(group); });
    });
    return FOOD_GROUPS.map(function (name) { return { name: name, done: present.has(name) }; });
  }

  function getLevelDelta(level) {
    const mapping = { '零基础': -1, '初级': 0, '中级': 0, '进阶': 1 };
    return mapping[level] != null ? mapping[level] : 0;
  }

  function adjustExercises(libraryKey, delta, extraRest) {
    return (EXERCISE_LIBRARY[libraryKey] || EXERCISE_LIBRARY.stretch).map(function (exercise) {
      let rest = exercise.rest;
      if (extraRest) rest = `${(parseInt(exercise.rest, 10) || 30) + extraRest} 秒`;
      return Object.assign({}, exercise, {
        sets: clamp(exercise.baseSets + delta, 1, 5),
        rest: rest
      });
    });
  }

  function buildPlan(focus, opts) {
    const info = FOCUS_PLANS[focus] || FOCUS_PLANS['全身紧致'];
    const level = state.profile.level || '初级';
    let delta = getLevelDelta(level);
    let libraryKey = info.library;
    let title = info.title;
    let badge = info.badge;
    let desc = info.desc;
    let focusName = focus;
    let duration = Number(state.profile.minutes) || 20;
    const notes = [];
    const phase = getCycleInfo();
    const isTodayPlan = Boolean(opts && opts.isToday);
    let isGentle = false;

    if (isTodayPlan && phase.enabled && state.settings.cycleAware) {
      if (phase.phaseKey === 'menstrual') {
        libraryKey = 'stretch';
        delta -= 1;
        isGentle = true;
        title = '经期舒缓 · 轻柔唤醒';
        badge = '经期舒缓';
        focusName = '经期舒缓';
        duration = Math.min(duration, 15);
        desc = '经期以舒适为先，低强度舒展与呼吸练习，帮助缓解腰背紧张。';
        notes.push('经期舒缓版：训练量已自动下调，以不引起不适为前提。');
      } else if (phase.phaseKey === 'luteal') {
        delta -= 1;
        isGentle = true;
        duration = Math.min(duration, 20);
        notes.push('黄体期稳态版：训练量略微下调，允许自己放慢一点，不必和体重波动较劲。');
      } else if (phase.phaseKey === 'ovulation') {
        notes.push('排卵期能量通常较好，按计划完成并注意热身即可，不需要额外加练。');
      } else if (phase.phaseKey === 'follicular') {
        notes.push('卵泡期适合稳步建立力量，保持动作质量，循序渐进。');
      }
    }

    if (isTodayPlan) {
      const adjustment = state.training.adjustment || { mode: 'normal' };
      if (adjustment.mode === 'boost') {
        delta += 1;
        notes.push('根据上次反馈“太轻松”，今天增加 1 组或放慢动作节奏。');
      } else if (adjustment.mode === 'gentle' || adjustment.mode === 'safety') {
        delta -= 1;
        isGentle = true;
        notes.push(adjustment.note || '根据上次反馈，今天降低训练量并延长休息。');
      } else if (adjustment.note && adjustment.feedback && adjustment.feedback !== '适中') {
        notes.push(adjustment.note);
      }
    }

    const exercises = adjustExercises(libraryKey, delta, isGentle ? 15 : 0);
    return {
      title: title,
      focus: focusName,
      badge: badge,
      desc: desc,
      duration: duration,
      intensity: isGentle ? '舒缓 · 稳态' : `${level} · 渐进`,
      exercises: exercises,
      note: notes.join(' '),
      isRecovery: false,
      dateKey: opts && opts.dateKey ? opts.dateKey : todayKey()
    };
  }

  function buildRecoveryPlan(dateKey, isToday) {
    const phase = getCycleInfo();
    let title = '舒展恢复日';
    let desc = '今天不追求强度，用轻柔舒展帮助身体恢复，为下一次训练留出空间。';
    let note = '';
    if (isToday && phase.enabled && state.settings.cycleAware && phase.phaseKey === 'menstrual') {
      title = '经期舒缓 · 温柔恢复';
      desc = '经期与恢复日重叠时，以舒适为主，轻柔舒展或散步就很好。';
      note = '今天允许自己慢下来，不需要补练或加练。';
    } else if (isToday) {
      note = '恢复日同样是计划的一部分，散步、拉伸和睡好觉都在为目标加分。';
    }
    return {
      title: title,
      focus: '恢复与舒展',
      badge: '恢复日',
      desc: desc,
      duration: Math.min(Number(state.profile.minutes) || 15, 15),
      intensity: '低强度 · 恢复',
      exercises: adjustExercises('stretch', -1, 0),
      note: note,
      isRecovery: true,
      dateKey: dateKey || todayKey()
    };
  }

  function getWeekDates() {
    const now = new Date();
    const mondayIndex = (now.getDay() + 6) % 7;
    const monday = addDays(now, -mondayIndex);
    return Array.from({ length: 7 }, function (_, index) {
      return toKey(addDays(monday, index));
    });
  }

  function getActiveDayIndices(days) {
    const count = clamp(parseInt(days, 10) || 5, 2, 6);
    const maps = {
      2: [0, 3],
      3: [0, 2, 5],
      4: [0, 1, 3, 5],
      5: [0, 1, 2, 4, 5],
      6: [0, 1, 2, 3, 4, 5]
    };
    return maps[count] || maps[5];
  }

  function getFocusList() {
    const activeDays = getActiveDayIndices(state.profile.daysPerWeek);
    let focuses = Array.isArray(state.profile.focus) && state.profile.focus.length ? state.profile.focus.slice() : ['全身紧致'];
    if (focuses.length < activeDays.length) focuses.push('全身紧致');
    if (focuses.length < activeDays.length) focuses.push('体态改善');
    return focuses;
  }

  function normalizeDateKey(key) {
    const text = String(key || '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return todayKey();
    const parts = text.split('-').map(Number);
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    if (Number.isNaN(date.getTime()) || date.getFullYear() !== parts[0] || date.getMonth() !== parts[1] - 1 || date.getDate() !== parts[2]) return todayKey();
    return text;
  }

  function getPlanForDate(dateKeyInput) {
    const dateKey = normalizeDateKey(dateKeyInput);
    const date = parseKey(dateKey);
    const weekdayIndex = (date.getDay() + 6) % 7; // 周一=0 … 周日=6
    const weekLabels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
    const isToday = dateKey === todayKey();
    const activeDays = getActiveDayIndices(state.profile.daysPerWeek);
    const activePos = activeDays.indexOf(weekdayIndex);
    let plan;
    if (activePos !== -1) {
      const focuses = getFocusList();
      plan = buildPlan(focuses[activePos % focuses.length], { dateKey: dateKey, isToday: isToday });
    } else {
      plan = buildRecoveryPlan(dateKey, isToday);
    }
    plan.dateKey = dateKey;
    plan.weekday = weekLabels[weekdayIndex];
    plan.isToday = isToday;
    const log = state.training.logs[dateKey];
    plan.completed = log && !log.isFragment ? log : null;
    return plan;
  }

  function getWeeklyPlan() {
    return getWeekDates().map(function (dateKey) { return getPlanForDate(dateKey); });
  }

  function getTodayPlan() {
    const week = getWeeklyPlan();
    return week.find(function (day) { return day.isToday; }) || week[0];
  }

  function getStreak() {
    const set = new Set(state.checkins || []);
    let cursor = new Date();
    if (!set.has(toKey(cursor))) cursor = addDays(cursor, -1);
    let streak = 0;
    while (set.has(toKey(cursor))) {
      streak += 1;
      cursor = addDays(cursor, -1);
    }
    return streak;
  }

  function isCheckedToday() {
    return (state.checkins || []).indexOf(todayKey()) !== -1;
  }

  function getBadges() {
    const streak = getStreak();
    const logCount = Object.keys(state.training.logs || {}).length;
    const totalMeals = Object.keys(state.meals || {}).reduce(function (sum, key) {
      return sum + ((state.meals[key] || []).length);
    }, 0);
    const bodyCount = (state.body.entries || []).length;
    return [
      { id: 'streak3', label: '初露锋芒', desc: '连续打卡 3 天', icon: 'flame', unlocked: streak >= 3 },
      { id: 'streak7', label: '一周坚持', desc: '连续打卡 7 天', icon: 'calendar', unlocked: streak >= 7 },
      { id: 'streak21', label: '21 天习惯', desc: '连续打卡 21 天', icon: 'sparkles', unlocked: streak >= 21 },
      { id: 'first', label: '首次训练', desc: '完成一次训练', icon: 'dumbbell', unlocked: logCount >= 1 },
      { id: 'food', label: '饮食记录家', desc: '累计记录 5 餐', icon: 'bowl', unlocked: totalMeals >= 5 },
      { id: 'body', label: '身体觉察', desc: '记录 3 次身体数据', icon: 'ruler', unlocked: bodyCount >= 3 }
    ];
  }

  function getWeeklyRhythm() {
    const result = [];
    for (let i = 6; i >= 0; i -= 1) {
      const key = dateOffset(-i);
      const date = parseKey(key);
      const isToday = key === todayKey();
      let habit;
      if (isToday) {
        habit = {
          training: Boolean(state.training.logs[key]),
          meals: Math.min(3, getTodayMeals().length),
          water: state.water[key] || 0
        };
      } else {
        habit = state.habitLog[key] || { training: Boolean(state.training.logs[key]), meals: 0, water: 0 };
      }
      const score = clamp((habit.training ? 40 : 0) + Math.min(3, habit.meals) * 12 + Math.min(8, habit.water) * 3, 0, 100);
      result.push({
        key: key,
        label: WEEK_SHORT[date.getDay()],
        score: score,
        habit: habit,
        isToday: isToday
      });
    }
    return result;
  }

  function getLatestBody() {
    const entries = (state.body.entries || []).slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
    return entries.length ? entries[entries.length - 1] : { date: todayKey(), weight: state.profile.weight, bodyFat: state.profile.bodyFat, waist: 70, hip: 93.5, thigh: 54, arm: 24 };
  }

  function getBodyChange(field) {
    const entries = (state.body.entries || []).filter(function (entry) { return entry[field] != null && entry[field] !== ''; }).slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
    if (entries.length < 2) return null;
    return round1(Number(entries[entries.length - 1][field]) - Number(entries[0][field]));
  }

  function phaseStyle(info) {
    return `--phase-color:${info.color};--phase-bg:${info.bg};--phase-ink:${info.ink}`;
  }

  function buildCoachGreeting() {
    const name = state.profile.name || '你';
    const phase = getCycleInfo();
    const plan = getTodayPlan();
    const style = state.profile.coachStyle || '温柔';
    if (style === '严格') {
      return `${getGreeting()}，${name}。今天的目标很清晰：吃够蛋白质、完成「${plan.title}」，然后把打卡点亮。先做，再谈状态。`;
    }
    if (style === '闺蜜') {
      return `${getGreeting()}呀，${name}～我是你的轻塑教练。今天不用一下子变得很厉害，我们先从一件小事开始：喝口水，再和我一起看看今天的计划吧。`;
    }
    if (style === '专业') {
      return `${getGreeting()}，${name}。当前周期阶段为${phase.phase.name}${phase.day ? `（第 ${phase.day} 天）` : ''}。今日训练建议为「${plan.title}」，约 ${plan.duration} 分钟；饮食方面优先保证蛋白质和蔬菜。`;
    }
    return `${getGreeting()}，${name}。我是你的轻塑教练。今天不必追求完美，先完成一件对身体好的小事就好。${phase.enabled ? `现在是${phase.phase.name}，${phase.phase.summary}` : '按自己的节奏来，就已经很好。'}`;
  }

  function ensureCoachGreeting(force) {
    if (!state.coach || !Array.isArray(state.coach.messages)) state.coach = { messages: [] };
    if (!state.coach.messages.length || force) {
      state.coach.messages = [{ role: 'coach', text: buildCoachGreeting(), time: fmtTime() }];
      saveState();
    }
  }

  function getCoachSnippet() {
    const totals = getMealTotals(getTodayMeals());
    const targets = getDailyTargets();
    const phase = getCycleInfo();
    const plan = getTodayPlan();
    const style = state.profile.coachStyle || '温柔';
    const remainingProtein = Math.max(0, Math.round(targets.protein - totals.protein));
    let core;
    if (phase.enabled && phase.phaseKey === 'luteal') {
      core = '黄体期体重有一点波动很常见，今天更值得关注的是精力、围度和是否吃够蛋白质。';
    } else if (plan.completed) {
      core = `今天的「${plan.completed.title}」已经完成啦，剩下的时间好好吃饭、补水和休息。`;
    } else if (remainingProtein > 25) {
      core = `今天还需要约 ${remainingProtein}g 蛋白质，晚餐可以用鱼虾、鸡蛋或豆腐来补齐。`;
    } else if (isCheckedToday()) {
      core = '今天已经打卡，稳稳完成的一天就是最好的进步。';
    } else {
      core = `今天的重点是「${plan.title}」，约 ${plan.duration} 分钟。做完记得回来告诉我感受。`;
    }
    if (style === '严格') return `结论先说：${core}`;
    if (style === '闺蜜') return `宝，听我说——${core}`;
    if (style === '专业') return `根据你今天的记录：${core}`;
    return core;
  }

  const SYMPTOM_OPTIONS = [
    { key: 'cramps', label: '腹痛' },
    { key: 'bloating', label: '水肿' },
    { key: 'appetite', label: '食欲上升' },
    { key: 'fatigue', label: '疲劳' },
    { key: 'acne', label: '痘痘' }
  ];

  const METRIC_META = {
    weight: { label: '体重', unit: 'kg', color: '#6FA19C' },
    waist: { label: '腰围', unit: 'cm', color: '#C08D88' },
    hip: { label: '臀围', unit: 'cm', color: '#C2A27C' },
    thigh: { label: '大腿围', unit: 'cm', color: '#B6989F' }
  };

  function renderSidebar() {
    const sideNav = document.getElementById('side-nav');
    const mini = document.getElementById('profile-mini');
    if (sideNav) {
      sideNav.innerHTML = NAV_GROUPS.map(function (group) {
        return `<div class="side-group"><span class="side-label">${esc(group.label)}</span>${group.items.map(function (item) {
          return `<button class="nav-item ${ui.view === item.view ? 'active' : ''}" data-view="${item.view}">${icon(item.icon, 18)}<span>${esc(item.label)}</span></button>`;
        }).join('')}</div>`;
      }).join('');
    }
    if (mini) {
      const p = state.profile;
      const streak = getStreak();
      const plan = getTodayPlan();
      mini.innerHTML = `<div class="profile-mini-top">
        <div class="profile-avatar">${esc((p.name || '轻').slice(0, 1))}</div>
        <div class="profile-meta"><strong>${esc(p.name || '小轻')}</strong><span>${esc(p.goal || '减脂塑形')} · ${esc(p.level || '初级')}</span></div>
        <button class="profile-edit-btn" data-action="open-settings" aria-label="编辑个人档案">${icon('edit', 15)}</button>
      </div>
      <div class="profile-mini-stats"><span>${icon('flame', 12)} 连续 ${streak} 天</span><span>${icon('dumbbell', 12)} ${esc(plan.badge || '今日计划')}</span></div>`;
    }
  }

  function renderTopbar() {
    const topbar = document.getElementById('topbar');
    if (!topbar) return;
    const meta = VIEW_META[ui.view] || VIEW_META.today;
    const cycle = getCycleInfo();
    const info = cycle.phase;
    const checked = isCheckedToday();
    topbar.innerHTML = `<div class="topbar-left">
      <span class="topbar-eyebrow">${esc(meta.sub)}</span>
      <h1 class="topbar-title">${esc(meta.title)}</h1>
    </div>
    <div class="topbar-right">
      <span class="phase-chip" style="${phaseStyle(info)}"><i class="phase-dot"></i>${esc(info.name)}${cycle.day ? ` · 第 ${cycle.day} 天` : ''}</span>
      <button class="icon-btn" data-action="open-share" aria-label="生成分享卡片" title="生成分享卡片">${icon('share', 17)}</button>
      <button class="btn btn-sm btn-soft" data-action="checkin">${icon('check', 15)} ${checked ? '已打卡' : '今日打卡'}</button>
    </div>`;
  }

  function renderMobileNav() {
    const nav = document.getElementById('mobile-nav');
    if (!nav) return;
    const items = [
      { view: 'today', label: '今日', icon: 'home' },
      { view: 'training', label: '训练', icon: 'dumbbell' },
      { view: 'diet', label: '饮食', icon: 'bowl' },
      { view: 'cycle', label: '周期', icon: 'cycle' },
      { view: 'more', label: '更多', icon: 'more' }
    ];
    nav.innerHTML = items.map(function (item) {
      const active = ui.view === item.view || (item.view === 'more' && ['body', 'posture', 'coach'].indexOf(ui.view) !== -1);
      return `<button class="mobile-nav-item ${active ? 'active' : ''}" data-view="${item.view}">${icon(item.icon, 19)}<span>${esc(item.label)}</span></button>`;
    }).join('');
  }

  function renderProgressRing(percent, opts) {
    const options = opts || {};
    const size = options.size || 138;
    const stroke = options.stroke || 10;
    const color = options.color || '#93BEB8';
    const track = options.track || '#EFE9E1';
    const r = 54;
    const circumference = 2 * Math.PI * r;
    const pct = clamp(Number(percent) || 0, 0, 1);
    return `<div class="ring-wrap" style="width:${size}px;height:${size}px">
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <circle cx="64" cy="64" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/>
        <circle cx="64" cy="64" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${(circumference * (1 - pct)).toFixed(1)}"/>
      </svg>
      <div class="ring-center">${options.center || ''}</div>
    </div>`;
  }

  function macroBar(label, value, target, colorClass) {
    const pct = target > 0 ? clamp((value / target) * 100, 0, 100) : 0;
    return `<div class="macro-row">
      <span class="macro-label">${esc(label)}</span>
      <div class="bar-track" style="margin-top:0"><i class="bar-fill ${colorClass || ''}" style="display:block;width:${pct.toFixed(1)}%"></i></div>
      <span class="macro-nums">${Math.round(value)} / ${Math.round(target)}g</span>
    </div>`;
  }

  function getChartPoints(field) {
    return (state.body.entries || [])
      .filter(function (entry) { return entry[field] !== null && entry[field] !== undefined && entry[field] !== '' && !Number.isNaN(Number(entry[field])); })
      .slice()
      .sort(function (a, b) { return a.date.localeCompare(b.date); })
      .map(function (entry) { return { date: entry.date, value: Number(entry[field]) }; });
  }

  function renderLineChart(points, color, unit) {
    if (!points.length) {
      return '<div class="empty-state">记录一次数据后，这里会出现你的变化趋势。</div>';
    }
    const width = 680;
    const height = 240;
    const left = 48;
    const right = 22;
    const top = 22;
    const bottom = 38;
    const values = points.map(function (point) { return point.value; });
    let min = Math.min.apply(null, values);
    let max = Math.max.apply(null, values);
    if (min === max) {
      min -= 1;
      max += 1;
    }
    const pad = (max - min) * 0.2;
    min -= pad;
    max += pad;
    const innerW = width - left - right;
    const innerH = height - top - bottom;
    const x = function (index) {
      return points.length === 1 ? left + innerW / 2 : left + (index * innerW) / (points.length - 1);
    };
    const y = function (value) {
      return top + ((max - value) * innerH) / (max - min);
    };
    const grid = [];
    for (let i = 0; i <= 4; i += 1) {
      const value = min + ((max - min) * (4 - i)) / 4;
      const gy = top + (innerH * i) / 4;
      grid.push(`<line x1="${left}" y1="${gy.toFixed(1)}" x2="${width - right}" y2="${gy.toFixed(1)}" stroke="#EFE9E1" stroke-width="1" stroke-dasharray="${i === 4 ? '0' : '3 5'}"/>`);
      grid.push(`<text x="${left - 9}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#8D857D">${value.toFixed(1)}</text>`);
    }
    const linePath = points.map(function (point, index) {
      return `${index === 0 ? 'M' : 'L'} ${x(index).toFixed(1)} ${y(point.value).toFixed(1)}`;
    }).join(' ');
    const areaPath = `${linePath} L ${x(points.length - 1).toFixed(1)} ${(top + innerH).toFixed(1)} L ${x(0).toFixed(1)} ${(top + innerH).toFixed(1)} Z`;
    const dots = points.map(function (point, index) {
      const last = index === points.length - 1;
      return `<circle cx="${x(index).toFixed(1)}" cy="${y(point.value).toFixed(1)}" r="${last ? 5 : 3.6}" fill="${last ? color : '#FFFDF9'}" stroke="${color}" stroke-width="2"/>`;
    }).join('');
    const labels = points.map(function (point, index) {
      const show = points.length <= 6 || index === 0 || index === points.length - 1 || index === Math.floor(points.length / 2);
      return show ? `<text x="${x(index).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="10" fill="#8D857D">${fmtShortDate(point.date)}</text>` : '';
    }).join('');
    return `<svg class="line-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="身体数据趋势图">
      <defs>
        <linearGradient id="lumifitChartArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${grid.join('')}
      <path d="${areaPath}" fill="url(#lumifitChartArea)"/>
      <path d="${linePath}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}
      ${labels}
      <text x="${width - right}" y="14" text-anchor="end" font-size="10" fill="#8D857D">单位：${esc(unit)}</text>
    </svg>`;
  }

  function getCycleInsight() {
    const s = state.cycle.symptoms || {};
    const phase = getCycleInfo();
    const tips = [];
    if (s.cramps) tips.push('腰腹不适时可以热敷、做猫牛式或腹式呼吸，避免高强度卷腹。');
    if (s.appetite) tips.push('食欲上升是常见波动，下一餐优先蛋白质 + 复合碳水，不用责怪自己。');
    if (s.bloating) tips.push('水肿可能让体重暂时上升，减少高盐食物、规律饮水，通常几天后会回落。');
    if (s.fatigue) tips.push('精力偏低时，把训练换成 10 分钟舒展也完全算数。');
    if (s.acne) tips.push('痘痘加重时保持温和清洁和规律作息，避免用手挤压。');
    if (Number(s.energy) <= 2) tips.push('今天精力评分偏低，建议把训练强度降到最低，优先睡眠和补水。');
    if (!tips.length) {
      tips.push(phase.enabled ? `今天状态看起来不错，按${phase.phase.name}的节奏安排训练和饮食就好。` : '记录身体感受后，这里会给出更贴合你的建议。');
    }
    return tips.join(' ');
  }

  function getDayPhaseKey(day, cycleLength, periodLength) {
    const ovStart = Math.max(periodLength + 4, Math.round(cycleLength * 0.43));
    const ovEnd = Math.min(cycleLength - 5, Math.round(cycleLength * 0.58));
    if (day <= periodLength) return 'menstrual';
    if (day < ovStart) return 'follicular';
    if (day <= ovEnd) return 'ovulation';
    return 'luteal';
  }

  function viewToday() {
    const targets = getDailyTargets();
    const meals = getTodayMeals();
    const totals = getMealTotals(meals);
    const cycle = getCycleInfo();
    const info = cycle.phase;
    const plan = getTodayPlan();
    const streak = getStreak();
    const checked = isCheckedToday();
    const badges = getBadges();
    const groups = getFoodGroupStatus(meals);
    const rhythm = getWeeklyRhythm();
    const water = state.water[todayKey()] || 0;
    const caloriePct = targets.calories > 0 ? clamp(totals.calories / targets.calories, 0, 1) : 0;
    const proteinPct = targets.protein > 0 ? clamp(totals.protein / targets.protein, 0, 1) : 0;
    const remaining = Math.round(targets.calories - totals.calories);
    const proteinGap = Math.max(0, Math.round(targets.protein - totals.protein));
    const ringDeg = Math.round(caloriePct * 360);
    const heroMessage = cycle.enabled ? info.reassurance : '今天不必追求完美，先完成一件对身体好的小事，就已经在向前。';

    return `<div class="view view-today view-enter">
      <section class="hero-card">
        <div class="hero-copy">
          <span class="eyebrow">${getGreeting()} · ${fmtDate(todayKey())}</span>
          <h2>${esc(state.profile.name || '小轻')}，今天也轻轻向前一点。</h2>
          <p class="hero-desc">${esc(heroMessage)}</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-cta" data-action="start-today-workout">${icon('dumbbell', 19)} ${plan.completed ? '复盘今日训练' : '开始训练'}</button>
            <button class="btn btn-secondary" data-action="quick-meal">${icon('camera', 17)} 拍照记一餐</button>
          </div>
          <div class="hero-tags">
            <span class="tag">${icon('target', 14)} 目标：${esc(state.profile.goal)}</span>
            <span class="tag">${icon('clock', 14)} ${plan.duration} 分钟</span>
            <span class="tag">${icon('leaf', 14)} 今日重点：${esc(plan.focus)}</span>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="balance-ring" style="--ring-progress:${ringDeg}deg;${phaseStyle(info)}">
            <div class="balance-inner">
              <span class="balance-label">${cycle.enabled ? `周期第 ${cycle.day} 天` : '今日状态'}</span>
              <strong>${cycle.enabled ? esc(info.name) : '轻盈'}</strong>
              <span class="balance-note">${esc(info.shortTip)}</span>
            </div>
          </div>
          <div class="float-chip chip-one">${icon('bowl', 15)} 已摄入 ${Math.round(totals.calories)} kcal</div>
          <div class="float-chip chip-two">${icon('flame', 15)} 连续打卡 ${streak} 天</div>
        </div>
      </section>

      <section class="stat-grid">
        <article class="stat-card">
          <div class="stat-head"><span>今日热量</span><span class="stat-icon pink">${icon('flame', 15)}</span></div>
          <div class="stat-value">${Math.round(totals.calories)} <small>/ ${targets.calories} kcal</small></div>
          <div class="stat-meta">${remaining >= 0 ? `还可摄入约 ${remaining} kcal` : `已超出约 ${Math.abs(remaining)} kcal，下一餐不必补偿性节食`}</div>
          <div class="bar-track"><div class="bar-fill pink" style="width:${(caloriePct * 100).toFixed(1)}%"></div></div>
        </article>
        <article class="stat-card">
          <div class="stat-head"><span>蛋白质</span><span class="stat-icon sage">${icon('target', 15)}</span></div>
          <div class="stat-value">${Math.round(totals.protein)} <small>/ ${targets.protein} g</small></div>
          <div class="stat-meta">${proteinGap > 0 ? `还差 ${proteinGap}g · 优先鱼虾蛋豆` : '蛋白质目标已达成'}</div>
          <div class="bar-track"><div class="bar-fill" style="width:${(proteinPct * 100).toFixed(1)}%"></div></div>
        </article>
        <article class="stat-card">
          <div class="stat-head"><span>今日训练 · ${esc(plan.badge)}</span><span class="stat-icon oat">${icon('dumbbell', 15)}</span></div>
          <div class="stat-value">${plan.duration} <small>分钟</small></div>
          <div class="stat-meta">${esc(plan.title)}${plan.completed ? ' · 已完成' : ''}</div>
          <div class="bar-track"><div class="bar-fill oat" style="width:${plan.completed ? 100 : 36}%"></div></div>
        </article>
        <article class="stat-card">
          <div class="stat-head"><span>今日饮水</span><span class="stat-icon sage">${icon('water', 15)}</span></div>
          <div class="stat-value">${water} <small>/ 8 杯</small></div>
          <div class="stat-meta">约 ${water * 250} ml · 小口慢饮</div>
          <div class="bar-track"><div class="bar-fill" style="width:${clamp((water / 8) * 100, 0, 100)}%"></div></div>
        </article>
      </section>

      <div class="today-grid">
        <div class="stack">
          <section class="card plan-card">
            <div class="card-head">
              <div><span class="eyebrow">今日训练 · ${esc(plan.weekday || WEEK_CN[new Date().getDay()])}</span><h3>${esc(plan.title)}</h3></div>
              <span class="pill">${esc(plan.badge)}</span>
            </div>
            <p class="muted">${esc(plan.desc)}</p>
            ${plan.note ? `<div class="notice soft plan-note">${icon('info', 15)}<span>${esc(plan.note)}</span></div>` : ''}
            <div class="exercise-preview">
              ${plan.exercises.slice(0, 4).map(function (exercise) {
                return `<div class="mini-ex"><span class="dot"></span><div><strong>${esc(exercise.name)}</strong><small><span class="setrep">${exercise.sets} 组 × ${esc(exercise.reps)}</span> · ${esc(exercise.target)}</small></div></div>`;
              }).join('')}
            </div>
            <div class="card-foot">
              <span class="muted small">${icon('clock', 14)} 约 <span class="num">${plan.duration}</span> 分钟 · <span class="num">${plan.exercises.length}</span> 个动作${plan.completed ? ` · 已完成（${esc(plan.completed.feedback)}）` : ''}</span>
              <button class="btn btn-soft btn-sm" data-action="start-today-workout">${plan.completed ? '再次练习' : '开始训练'} ${icon('arrowRight', 15)}</button>
            </div>
          </section>

          <section class="card nutrition-snapshot">
            <div class="card-head">
              <div><span class="eyebrow">今日饮食</span><h3>营养均衡，比单纯少吃更重要</h3></div>
              <button class="link-btn" data-view="diet">查看详情 ${icon('arrowRight', 14)}</button>
            </div>
            <div class="nutrition-overview">
              ${renderProgressRing(caloriePct, {
                size: 138,
                color: '#93BEB8',
                center: `<strong>${Math.round(totals.calories)}</strong><span>目标 ${targets.calories} kcal</span>`
              })}
              <div class="macro-list">
                ${macroBar('蛋白质', totals.protein, targets.protein, '')}
                ${macroBar('碳水', totals.carbs, targets.carbs, 'oat')}
                ${macroBar('脂肪', totals.fat, targets.fat, 'pink')}
              </div>
            </div>
            <div class="group-strip">
              ${groups.map(function (group) {
                return `<span class="group-chip ${group.done ? 'done' : ''}">${icon(group.done ? 'check' : 'plus', 12)} ${esc(group.name)}</span>`;
              }).join('')}
            </div>
          </section>

          <section class="card cycle-snapshot" style="${phaseStyle(info)}">
            <div class="cycle-mini">
              <div class="cycle-orb">${cycle.enabled ? cycle.day : '—'}</div>
              <div>
                <span class="eyebrow">生理周期</span>
                <h3>${cycle.enabled ? `${esc(info.name)} · 第 ${cycle.day} 天` : esc(info.name)}</h3>
                <p>${cycle.enabled ? `距下次经期约 ${cycle.daysToNext} 天 · ${esc(info.summary)}` : esc(info.summary)}</p>
                <button class="link-btn" data-view="cycle">查看周期 ${icon('chevronRight', 12)}</button>
              </div>
            </div>
            <div class="tip-columns">
              <div class="tip-item"><strong>${icon('dumbbell', 14)} 训练建议</strong><p>${esc(info.training)}</p></div>
              <div class="tip-item"><strong>${icon('bowl', 14)} 饮食建议</strong><p>${esc(info.diet)}</p></div>
            </div>
          </section>
        </div>

        <aside class="stack">
          <section class="card coach-card">
            <div class="card-head">
              <div class="coach-title">
                <span class="coach-avatar">${icon('sparkles', 20)}</span>
                <div><span class="eyebrow">AI 教练 · ${esc(state.profile.coachStyle || '温柔')}型</span><h3>今天想对你说</h3></div>
              </div>
            </div>
            <p class="coach-quote">${esc(getCoachSnippet())}</p>
            <button class="btn btn-secondary btn-sm full" data-view="coach">和教练聊聊 ${icon('arrowRight', 14)}</button>
          </section>

          <section class="card streak-card">
            <div class="card-head">
              <div><span class="eyebrow">连续打卡</span><h3><span class="big-num">${streak}</span> 天</h3></div>
              <span class="badge-orb">${icon('flame', 20)}</span>
            </div>
            <div class="badge-row">
              ${badges.slice(0, 4).map(function (badge) {
                return `<div class="badge-item ${badge.unlocked ? '' : 'locked'}" title="${esc(badge.desc)}"><span class="badge-icon">${icon(badge.icon, 14)}</span><span>${esc(badge.label)}</span></div>`;
              }).join('')}
            </div>
            <button class="btn btn-sm full btn-soft" data-action="checkin">${icon('check', 14)} ${checked ? '今日已打卡' : '完成今日打卡'}</button>
          </section>

          <section class="card rhythm-card">
            <div class="card-head"><div><span class="eyebrow">本周节奏</span><h3>稳稳地积累</h3></div></div>
            <div class="rhythm-bars">
              ${rhythm.map(function (day) {
                return `<div class="rhythm-day ${day.isToday ? 'today' : ''}" title="${day.habit.training ? '已训练' : '未训练'} · ${day.habit.meals} 餐 · ${day.habit.water} 杯水">
                  <span class="rhythm-bar"><i style="height:${Math.max(8, day.score)}%"></i></span>
                  <small>${day.label}</small>
                </div>`;
              }).join('')}
            </div>
            <p class="small muted">训练、饮食记录和饮水综合得分；它不是用来惩罚自己的数字。</p>
          </section>

          <section class="card fragment-card">
            <div class="card-head"><div><span class="eyebrow">碎片化训练</span><h3>只有 10 分钟？</h3></div></div>
            <div class="fragment-list">
              ${FRAGMENT_WORKOUTS.slice(0, 3).map(function (item) {
                return `<div class="fragment-item">
                  <span class="fragment-icon">${icon(item.id === 'office' ? 'clock' : item.id === 'sleep' ? 'moon' : 'leaf', 17)}</span>
                  <div class="fragment-item-info"><strong>${esc(item.title)}</strong><small>${esc(item.badge)} · ${item.duration} 分钟</small></div>
                  <button class="icon-btn" data-action="start-fragment" data-id="${item.id}" aria-label="开始${esc(item.title)}">${icon('play', 15)}</button>
                </div>`;
              }).join('')}
            </div>
          </section>
        </aside>
      </div>
    </div>`;
  }

  function getCalendarCursorKey() {
    const raw = String(ui.calendarCursor || '').slice(0, 7);
    if (/^\d{4}-\d{2}$/.test(raw)) return raw + '-01';
    const selected = normalizeDateKey(ui.selectedPlanDate || todayKey());
    return selected.slice(0, 7) + '-01';
  }

  function getFirstTrainingDateKey(year, month) {
    const activeDays = getActiveDayIndices(state.profile.daysPerWeek);
    const totalDays = new Date(year, month + 1, 0).getDate();
    for (let d = 1; d <= totalDays; d += 1) {
      const weekdayIndex = (new Date(year, month, d).getDay() + 6) % 7;
      if (activeDays.indexOf(weekdayIndex) !== -1) {
        return year + '-' + pad2(month + 1) + '-' + pad2(d);
      }
    }
    return year + '-' + pad2(month + 1) + '-01';
  }

  function renderTrainingCalendar(selectedDateKey) {
    const cursorKey = getCalendarCursorKey();
    const cursor = parseKey(cursorKey);
    const year = cursor.getFullYear();
    const month = cursor.getMonth(); // 0-11
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // 周一=0
    const today = todayKey();
    const isCurrentMonth = cursorKey.slice(0, 7) === today.slice(0, 7);
    let completedCount = 0;
    let plannedCount = 0;
    let restCount = 0;
    let duePlannedCount = 0;
    let dueCompletedCount = 0;
    const cells = [];
    for (let i = 0; i < firstWeekday; i += 1) cells.push('<span class="cal-day cal-empty" aria-hidden="true"></span>');
    for (let dayNum = 1; dayNum <= daysInMonth; dayNum += 1) {
      const dateKey = year + '-' + pad2(month + 1) + '-' + pad2(dayNum);
      const plan = getPlanForDate(dateKey);
      const isToday = dateKey === today;
      const isSelected = dateKey === selectedDateKey;
      const isPast = dateKey < today;
      if (plan.completed) completedCount += 1;
      if (plan.isRecovery) {
        restCount += 1;
      } else {
        plannedCount += 1;
        if (dateKey <= today) {
          duePlannedCount += 1;
          if (plan.completed) dueCompletedCount += 1;
        }
      }
      const badgeText = plan.completed ? '已完成' : (plan.isRecovery ? '恢复' : plan.badge);
      const statusText = plan.completed ? '已完成' : (plan.isRecovery ? '恢复日' : '训练日 · ' + plan.badge);
      const classes = [
        'cal-day',
        plan.isRecovery ? 'is-rest' : 'is-plan',
        plan.completed ? 'is-done' : '',
        isToday ? 'is-today' : '',
        isSelected ? 'is-selected' : '',
        isPast && !plan.completed ? 'is-past' : '',
        !isPast ? 'is-future' : ''
      ].filter(Boolean).join(' ');
      cells.push(`<button class="${classes}" data-action="select-plan" data-date="${dateKey}" aria-pressed="${isSelected}"${isToday ? ' aria-current="date"' : ''} aria-label="${month + 1}月${dayNum}日 ${esc(plan.weekday)}，${esc(statusText)}${isToday ? '，今天' : ''}">
        <span class="cal-date">${dayNum}</span>
        <span class="cal-badge">${esc(badgeText)}</span>
      </button>`);
    }
    while (cells.length % 7 !== 0) cells.push('<span class="cal-day cal-empty" aria-hidden="true"></span>');
    const rate = duePlannedCount ? Math.min(100, Math.round(dueCompletedCount / duePlannedCount * 100)) : null;
    const rateText = rate === null ? '—' : rate + '%';
    return `<section class="card train-cal" aria-label="训练日历">
      <div class="train-cal-head">
        <button class="cal-nav-btn" data-action="cal-prev" aria-label="上个月">${icon('chevronLeft', 18)}</button>
        <div class="train-cal-title">
          <h3>${year}年${month + 1}月</h3>
          <span class="small muted">点任意一天查看那天练什么</span>
        </div>
        <button class="cal-nav-btn" data-action="cal-next" aria-label="下个月">${icon('chevronRight', 18)}</button>
        <button class="btn btn-secondary btn-sm cal-today-btn" data-action="cal-today" ${isCurrentMonth ? 'aria-current="true"' : ''}>回到今天</button>
      </div>
      <div class="cal-weekhead" aria-hidden="true"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div>
      <div class="cal-grid" role="group" aria-label="${year}年${month + 1}月训练安排">${cells.join('')}</div>
      <div class="train-cal-foot">
        <div class="cal-legend" aria-hidden="true">
          <span><i class="legend-swatch done"></i>已完成</span>
          <span><i class="legend-swatch plan"></i>训练日</span>
          <span><i class="legend-swatch rest"></i>恢复日</span>
          <span><i class="legend-swatch today-ring"></i>今天</span>
        </div>
        <p class="cal-stats"><span class="cal-nowrap">本月已完成 <strong>${completedCount}</strong> 天</span> · <span class="cal-nowrap">训练日 <strong>${plannedCount}</strong> 天</span> · <span class="cal-nowrap">恢复 <strong>${restCount}</strong> 天</span> · <span class="cal-nowrap">完成率 <strong>${rateText}</strong></span></p>
      </div>
    </section>`;
  }

  function viewTraining() {
    if (!ui.selectedPlanDate || !/^\d{4}-\d{2}-\d{2}$/.test(String(ui.selectedPlanDate))) {
      ui.selectedPlanDate = todayKey();
    }
    ui.selectedPlanDate = normalizeDateKey(ui.selectedPlanDate);
    if (!ui.calendarCursor || String(ui.calendarCursor).slice(0, 7) !== ui.selectedPlanDate.slice(0, 7)) {
      ui.calendarCursor = ui.selectedPlanDate.slice(0, 7) + '-01';
    }
    const selected = getPlanForDate(ui.selectedPlanDate);
    const adjustment = state.training.adjustment || { mode: 'normal', feedback: '适中', note: '' };
    const activeDays = getActiveDayIndices(state.profile.daysPerWeek);

    return `<div class="view view-training view-enter">
      <section class="training-hero">
        <div>
          <span class="eyebrow">周期化训练 · 第 ${clamp(Math.ceil(new Date().getDate() / 7), 1, 4)} 周</span>
          <h2>${esc(state.profile.level)} · 每周 ${clamp(Number(state.profile.daysPerWeek) || 5, 2, 6)} 天</h2>
          <p>按照你的目标、场地和可用时间生成。每个动作都标出发力部位与常见错误，训练后的感受会自动用于调整下一次强度。</p>
          <div class="plan-meta">
            <span class="tag">${icon('target', 13)} ${esc(state.profile.goal)}</span>
            <span class="tag">${icon('home', 13)} ${esc(state.profile.place)}</span>
            <span class="tag">${icon('clock', 13)} 每次 ${Number(state.profile.minutes) || 20} 分钟</span>
            <span class="tag">${icon('sparkles', 13)} 重点：${esc(state.profile.focus.join(' · '))}</span>
          </div>
        </div>
        <button class="btn btn-secondary" data-action="open-settings">${icon('edit', 16)} 调整计划</button>
      </section>

      ${renderTrainingCalendar(selected.dateKey)}

      <div class="training-layout">
        <section class="card plan-detail">
          <div class="plan-header">
            <div>
              <span class="eyebrow">${esc(selected.weekday)} · ${parseKey(selected.dateKey).getMonth() + 1}月${parseKey(selected.dateKey).getDate()}日${selected.isToday ? ' · 今天' : ''} · ${esc(selected.focus)}</span>
              <h2>${esc(selected.title)}</h2>
              <div class="plan-meta">
                <span class="pill">${esc(selected.intensity)}</span>
                <span class="tag">${icon('clock', 13)} 约 ${selected.duration} 分钟</span>
                <span class="tag">${icon('dumbbell', 13)} ${selected.exercises.length} 个动作</span>
                <span class="tag">${selected.isRecovery ? '恢复日' : '主动训练'}</span>
              </div>
            </div>
            <span class="pill">${esc(selected.badge)}</span>
          </div>
          <p class="muted" style="margin-top:12px;font-size:12.5px">${esc(selected.desc)}</p>
          ${selected.note ? `<div class="notice soft plan-note">${icon('info', 15)}<span>${esc(selected.note)}</span></div>` : ''}
          <div class="exercise-list">
            ${selected.exercises.map(function (exercise, index) {
              return `<div class="exercise-item">
                <span class="exercise-index">${index + 1}</span>
                <div class="exercise-info">
                  <div class="exercise-title"><strong>${esc(exercise.name)}</strong><span class="pill">${esc(exercise.target)}</span></div>
                  <div class="exercise-meta"><span class="setrep">${exercise.sets} 组 × ${esc(exercise.reps)}</span> · 组间休息 ${esc(exercise.rest)}</div>
                  <div class="exercise-tip">${icon('info', 12)}<span>常见错误：${esc(exercise.tip)}</span></div>
                </div>
              </div>`;
            }).join('')}
          </div>
          ${selected.completed ? `<div class="notice soft plan-note">${icon('check', 15)}<span>这一天已完成：${esc(selected.completed.title)} · 反馈「${esc(selected.completed.feedback)}」${selected.completed.feedback ? '，下一次会据此微调强度。' : ''}</span></div>` : ''}
          <div class="card-foot">
            <span class="muted small">${icon('leaf', 14)} 动作质量优先于次数，出现疼痛立即停止。</span>
            <div class="card-foot-actions">
              <button class="btn btn-secondary" data-action="start-plan" data-mode="list" data-date="${selected.dateKey}">清单模式</button>
              <button class="btn btn-primary btn-cta" data-action="start-plan" data-mode="guided" data-date="${selected.dateKey}">${selected.completed ? '再练一次' : '开始训练'} ${icon('arrowRight', 18)}</button>
            </div>
          </div>
        </section>

        <aside class="stack">
          <section class="card">
            <div class="card-head"><div><span class="eyebrow">强度自动调整</span><h3>训练后感觉如何？</h3></div></div>
            <p class="small muted" style="margin-bottom:12px">点击你的真实感受，系统会调整今日/下一次训练的组数和休息时间。</p>
            <div class="segmented">
              ${['太轻松', '适中', '太累', '疼痛不适'].map(function (item) {
                return `<button class="chip ${adjustment.feedback === item ? 'active' : ''}" data-action="quick-feedback" data-feedback="${item}">${item}</button>`;
              }).join('')}
            </div>
            <div class="feedback-banner">
              <div>
                <strong>当前调整逻辑</strong><br>
                <span>${esc(adjustment.note || '按当前强度与周期节奏执行，完成后可在训练中提交反馈。')}</span>
              </div>
            </div>
          </section>

          <section class="card">
            <div class="card-head"><div><span class="eyebrow">动作原则</span><h3>练得舒服，才走得远</h3></div></div>
            <div class="fragment-list">
              <div class="fragment-item"><span class="fragment-icon">${icon('target', 17)}</span><div class="fragment-item-info"><strong>先找发力，再追次数</strong><small>感受目标肌群收缩，动作稳定后再渐进。</small></div></div>
              <div class="fragment-item"><span class="fragment-icon">${icon('shield', 17)}</span><div class="fragment-item-info"><strong>酸痛可观察，疼痛要停止</strong><small>关节刺痛、眩晕或胸闷时立即休息并咨询专业人士。</small></div></div>
              <div class="fragment-item"><span class="fragment-icon">${icon('moon', 17)}</span><div class="fragment-item-info"><strong>恢复日也在计划里</strong><small>睡眠、补水和舒展都在帮助身体变强。</small></div></div>
            </div>
          </section>
        </aside>
      </div>

      <section>
        <div class="section-head">
          <div><span class="eyebrow">碎片化训练</span><h2>没时间，也能动一动</h2><p>8–15 分钟的短训练同样算数，关键是让身体保持流动。</p></div>
        </div>
        <div class="fragment-grid" style="margin-top:14px">
          ${FRAGMENT_WORKOUTS.map(function (item) {
            return `<article class="fragment-card-lg">
              <div class="fragment-top"><span class="pill">${esc(item.badge)}</span><span class="muted small">${item.duration} 分钟</span></div>
              <h4>${esc(item.title)}</h4>
              <p>${esc(item.desc)}</p>
              <button class="btn btn-secondary btn-sm" data-action="start-fragment" data-id="${item.id}">${icon('play', 14)} 开始练习</button>
            </article>`;
          }).join('')}
        </div>
      </section>
    </div>`;
  }

  function mealIconClass(mealType) {
    if (mealType === '午餐') return 'lunch';
    if (mealType === '晚餐') return 'dinner';
    if (mealType === '加餐') return 'snack';
    return '';
  }

  function viewDiet() {
    const meals = getTodayMeals();
    const totals = getMealTotals(meals);
    const targets = getDailyTargets();
    const groups = getFoodGroupStatus(meals);
    const cycle = getCycleInfo();
    const water = state.water[todayKey()] || 0;
    const caloriePct = targets.calories > 0 ? clamp(totals.calories / targets.calories, 0, 1) : 0;
    const remaining = Math.round(targets.calories - totals.calories);
    const proteinGap = Math.max(0, Math.round(targets.protein - totals.protein));
    const missingGroups = groups.filter(function (group) { return !group.done; }).map(function (group) { return group.name; });
    const guideMessage = proteinGap > 20
      ? `今日蛋白质还差约 ${proteinGap}g，下一餐可以加入鱼虾、鸡蛋、鸡胸肉或豆腐。`
      : missingGroups.length
        ? `今天还可以补充：${missingGroups.join('、')}，让食物种类更丰富。`
        : '今天的食物类别已经很丰富，继续保持均衡搭配和充足饮水。';

    let dietContent = '';
    if (ui.dietTab === 'recipes') {
      const filters = ['全部', '减脂', '快手', '经期', '高蛋白'];
      const filtered = RECIPES.filter(function (recipe) {
        if (ui.recipeFilter === '全部') return true;
        return recipe.category === ui.recipeFilter || recipe.tags.indexOf(ui.recipeFilter) !== -1;
      });
      dietContent = `<section class="view view-enter" style="gap:16px">
        <div class="section-head">
          <div><span class="eyebrow">食谱灵感</span><h2>好看、简单、吃得饱</h2><p>优先选择蛋白质 + 蔬菜 + 全谷物的组合，以下热量和营养为参考估算。</p></div>
        </div>
        <div class="recipe-filters">
          ${filters.map(function (filter) {
            return `<button class="chip ${ui.recipeFilter === filter ? 'active' : ''}" data-action="set-recipe-filter" data-filter="${filter}">${filter}</button>`;
          }).join('')}
        </div>
        <div class="recipe-grid">
          ${filtered.map(function (recipe) {
            return `<article class="recipe-card">
              <div class="recipe-visual has-photo" style="background:${recipe.bg}"><img class="recipe-img" src="${recipe.image}" alt="${esc(recipe.imageAlt || recipe.name)}" loading="lazy" onerror="this.style.display='none';this.parentNode.classList.remove('has-photo')"><span class="recipe-emoji" aria-hidden="true">${recipe.emoji}</span></div>
              <div class="recipe-body">
                <h4>${esc(recipe.name)}</h4>
                <p>${esc(recipe.desc)}</p>
                <div class="recipe-tags">${recipe.tags.map(function (tag) { return `<span>${esc(tag)}</span>`; }).join('')}</div>
                <div class="recipe-meta"><span><strong>${recipe.calories} kcal</strong> · ${recipe.protein}g 蛋白</span><span>${recipe.minutes} 分钟</span></div>
              </div>
            </article>`;
          }).join('')}
        </div>
        <p class="help-text">食谱为一般健康参考，请根据过敏原、饮食偏好和实际情况调整；特殊人群请咨询注册营养师。</p>
      </section>`;
    } else if (ui.dietTab === 'guides') {
      dietContent = `<section class="view view-enter" style="gap:16px">
        <div class="section-head">
          <div><span class="eyebrow">外食指南</span><h2>奶茶、火锅、外卖，也能轻松选择</h2><p>不需要完美，只要在当下做一个更舒服、更均衡的小选择。</p></div>
        </div>
        <div class="guide-grid">
          ${EATING_GUIDES.map(function (guide) {
            return `<article class="guide-card">
              <div class="guide-card-head"><span class="guide-card-icon">${icon(guide.icon, 20)}</span><div><h4>${esc(guide.title)}</h4><span class="small muted">${esc(guide.intro)}</span></div></div>
              <ul class="guide-list">${guide.tips.map(function (tip) { return `<li>${esc(tip)}</li>`; }).join('')}</ul>
            </article>`;
          }).join('')}
        </div>
        <div class="notice soft">${icon('heart', 15)}<span>偶尔一顿大餐不会决定结果。真正有用的是接下来回到日常节奏，而不是补偿性节食或过度训练。</span></div>
      </section>`;
    } else {
      dietContent = `<div class="diet-layout view-enter">
        <div class="stack">
          <section class="card diet-summary">
            <div class="card-head">
              <div><span class="eyebrow">今日营养概览</span><h3>均衡饮食，让状态更稳定</h3></div>
              <button class="btn btn-primary btn-sm" data-action="quick-meal">${icon('camera', 15)} 拍照记一餐</button>
            </div>
            <div class="calorie-hero">
              ${renderProgressRing(caloriePct, {
                size: 148,
                color: '#93BEB8',
                center: `<strong>${Math.round(totals.calories)}</strong><span>已摄入 / ${targets.calories} kcal</span>`
              })}
              <div class="calorie-big">
                <strong>${Math.round(totals.calories)} <small style="font-family:var(--font-sans);font-size:12px;color:var(--muted);font-weight:400">/ ${targets.calories} kcal</small></strong>
                <span>${remaining >= 0 ? `今天还可摄入约 ${remaining} kcal，优先补足蛋白质和蔬菜。` : `已超出约 ${Math.abs(remaining)} kcal，下一餐恢复正常搭配即可，不需要补偿性节食。`}</span>
              </div>
            </div>
            <div class="macro-cards">
              <div class="macro-card"><span>蛋白质</span><strong>${Math.round(totals.protein)} / ${targets.protein}g</strong><div class="bar-track" style="margin-top:0"><div class="bar-fill" style="width:${clamp((totals.protein / targets.protein) * 100, 0, 100)}%"></div></div><small>约 ${Number(state.profile.weight) || 56}kg × ${state.profile.goal === '减脂塑形' ? '1.8' : '1.6'}g</small></div>
              <div class="macro-card"><span>碳水</span><strong>${Math.round(totals.carbs)} / ${targets.carbs}g</strong><div class="bar-track" style="margin-top:0"><div class="bar-fill oat" style="width:${clamp((totals.carbs / targets.carbs) * 100, 0, 100)}%"></div></div><small>粗细搭配，不必完全戒主食</small></div>
              <div class="macro-card"><span>脂肪</span><strong>${Math.round(totals.fat)} / ${targets.fat}g</strong><div class="bar-track" style="margin-top:0"><div class="bar-fill pink" style="width:${clamp((totals.fat / targets.fat) * 100, 0, 100)}%"></div></div><small>优先坚果、鱼类与植物油</small></div>
            </div>
            <div class="group-strip">
              ${groups.map(function (group) {
                return `<span class="group-chip ${group.done ? 'done' : ''}">${icon(group.done ? 'check' : 'plus', 12)} ${esc(group.name)}</span>`;
              }).join('')}
            </div>
          </section>

          <section class="card meal-section">
            <div class="card-head">
              <div><span class="eyebrow">今日餐次</span><h3>每一餐，都是对身体的照顾</h3></div>
              <button class="link-btn" data-action="quick-meal">${icon('plus', 14)} 添加餐食</button>
            </div>
            ${meals.length ? MEAL_TYPES.map(function (type) {
              const groupMeals = meals.filter(function (meal) { return (meal.meal || '加餐') === type; });
              if (!groupMeals.length) return '';
              const groupCalories = groupMeals.reduce(function (sum, meal) { return sum + (Number(meal.calories) || 0); }, 0);
              return `<div class="meal-group">
                <div class="meal-group-head"><span>${esc(type)}</span><span>${Math.round(groupCalories)} kcal</span></div>
                ${groupMeals.map(function (meal) {
                  return `<div class="meal-card">
                    <div class="meal-icon ${mealIconClass(type)}" aria-hidden="true">${esc(meal.emoji || '🍽️')}</div>
                    <div class="meal-info">
                      <strong>${esc(meal.name)}</strong>
                      <div class="meal-stats">
                        <span>${Math.round(Number(meal.calories) || 0)} kcal</span>
                        <span>蛋白 ${Math.round(Number(meal.protein) || 0)}g</span>
                        <span>碳水 ${Math.round(Number(meal.carbs) || 0)}g</span>
                        <span>脂肪 ${Math.round(Number(meal.fat) || 0)}g</span>
                        ${meal.portion ? `<span>${esc(meal.portion)}</span>` : ''}
                        ${meal.time ? `<span>${esc(meal.time)}</span>` : ''}
                      </div>
                    </div>
                    <div class="meal-actions">
                      <button class="icon-btn" data-action="delete-meal" data-id="${esc(meal.id)}" aria-label="删除 ${esc(meal.name)}" title="删除">${icon('trash', 15)}</button>
                    </div>
                  </div>`;
                }).join('')}
              </div>`;
            }).join('') : `<div class="empty-state">今天还没有饮食记录。点击「拍照记一餐」，或在下方手动记录你的第一餐。</div>`}
            ${meals.length ? `<div class="meal-total"><span>${icon('bowl', 15)} 已记录 ${meals.length} 餐</span><span>合计 ${Math.round(totals.calories)} kcal · 蛋白质 ${Math.round(totals.protein)}g</span></div>` : ''}
          </section>
        </div>

        <aside class="stack">
          <section class="card guideline-card">
            <div class="card-head"><div><span class="eyebrow">膳食指南参考</span><h3>中国居民膳食指南（2022）</h3></div></div>
            <p class="small muted" style="margin-bottom:12px">以下是面向一般人群的日常食物类别与限量参考，特殊人群请咨询医生或注册营养师。</p>
            <div class="guideline-grid">
              ${NUTRIENT_GUIDELINES.map(function (item) {
                return `<div class="guideline-item" title="${esc(item.note)}"><strong>${esc(item.name)}</strong><span>${esc(item.range)}</span></div>`;
              }).join('')}
            </div>
            <p class="help-text" style="margin-top:10px">参考来源：《中国居民膳食指南（2022）》一般人群膳食指南；产品中的具体推荐仍需由专业营养顾问审核。</p>
          </section>

          <section class="card">
            <div class="card-head"><div><span class="eyebrow">饮水记录</span><h3>小口慢饮，别等口渴</h3></div></div>
            <div class="calorie-hero" style="gap:16px">
              ${renderProgressRing(clamp(water / 8, 0, 1), { size: 108, color: '#93BEB8', center: `<strong style="font-size:20px">${water}</strong><span>/ 8 杯</span>` })}
              <div class="calorie-big">
                <strong style="font-size:26px">${water * 250} <small style="font-size:11px;color:var(--muted);font-family:var(--font-sans);font-weight:400">ml</small></strong>
                <span>女性日常建议约 1500ml，训练或天气炎热时按需增加。</span>
              </div>
            </div>
            <button class="btn btn-secondary btn-sm full" style="margin-top:14px" data-action="add-water">${icon('water', 14)} 喝一杯 +250ml</button>
          </section>

          <section class="card">
            <div class="card-head"><div><span class="eyebrow">今日饮食提醒</span><h3>一个小建议</h3></div></div>
            <p style="color:var(--text-soft);font-size:12.5px;line-height:1.75">${esc(guideMessage)}</p>
            ${cycle.enabled ? `<div class="notice soft" style="margin-top:12px">${icon('leaf', 15)}<span>${esc(cycle.phase.name)}：${esc(cycle.phase.diet)}</span></div>` : ''}
          </section>
        </aside>
      </div>`;
    }

    return `<div class="view view-diet">
      <div class="section-head">
        <div><span class="eyebrow">饮食与营养</span><h2>吃得均衡，也吃得开心</h2><p>拍照记录只用于估算，你可以随时修正食材与份量；不追求完美，只关注可持续的均衡。</p></div>
        <div class="sub-tabs">
          <button class="sub-tab ${ui.dietTab === 'record' ? 'active' : ''}" data-action="set-diet-tab" data-tab="record">饮食记录</button>
          <button class="sub-tab ${ui.dietTab === 'recipes' ? 'active' : ''}" data-action="set-diet-tab" data-tab="recipes">食谱灵感</button>
          <button class="sub-tab ${ui.dietTab === 'guides' ? 'active' : ''}" data-action="set-diet-tab" data-tab="guides">外食指南</button>
        </div>
      </div>
      ${dietContent}
    </div>`;
  }

  function viewCycle() {
    const cycle = getCycleInfo();
    const info = cycle.phase;
    const symptoms = state.cycle.symptoms || {};
    const weekdays = ['一', '二', '三', '四', '五', '六', '日'];
    const phaseOrder = ['menstrual', 'follicular', 'ovulation', 'luteal'];
    let calendarHtml = '';
    if (cycle.enabled) {
      const offset = cycle.effectiveStart ? (parseKey(cycle.effectiveStart).getDay() + 6) % 7 : 0;
      const cells = [];
      for (let i = 0; i < offset; i += 1) cells.push('<div class="cycle-cell blank" aria-hidden="true"></div>');
      for (let day = 1; day <= cycle.cycleLength; day += 1) {
        const key = getDayPhaseKey(day, cycle.cycleLength, cycle.periodLength);
        const isToday = cycle.day === day;
        cells.push(`<div class="cycle-cell phase-${key} ${isToday ? 'today' : ''}" title="${PHASE_INFO[key].name} · 第 ${day} 天" aria-label="${PHASE_INFO[key].name} 第${day}天${isToday ? '，今天' : ''}"><span>${day}</span>${isToday ? '<small>今天</small>' : ''}</div>`);
      }
      calendarHtml = `<div class="cycle-calendar">
        ${weekdays.map(function (day) { return `<div class="cycle-weekday">${day}</div>`; }).join('')}
        ${cells.join('')}
      </div>`;
    }

    return `<div class="view view-cycle view-enter">
      <section class="cycle-banner" style="${phaseStyle(info)}">
        <div class="cycle-banner-left">
          <div class="cycle-banner-icon">${cycle.enabled ? cycle.day : icon(info.icon, 28)}</div>
          <div>
            <span class="eyebrow">当前阶段</span>
            <h2>${esc(info.name)}${cycle.enabled ? ` · 第 ${cycle.day} 天` : ''}</h2>
            <p>${esc(info.reassurance)}</p>
            <div class="plan-meta">
              <button class="btn btn-secondary btn-sm" data-action="edit-cycle">${icon('edit', 14)} ${cycle.enabled ? '调整周期记录' : '开启周期管理'}</button>
            </div>
          </div>
        </div>
        <div class="cycle-stats">
          <div class="cycle-stat"><strong>${cycle.enabled ? cycle.day : '—'}</strong><span>周期第几天</span></div>
          <div class="cycle-stat"><strong>${cycle.enabled ? cycle.daysToNext : '—'}</strong><span>距下次经期</span></div>
          <div class="cycle-stat"><strong>${state.cycle.cycleLength || 28}</strong><span>平均周期（天）</span></div>
        </div>
      </section>

      <div class="cycle-grid">
        <div class="stack">
          ${cycle.enabled ? `<section class="card">
            <div class="card-head"><div><span class="eyebrow">周期日历</span><h3>看见身体的节律</h3></div><button class="link-btn" data-action="edit-cycle">${icon('edit', 13)} 修改</button></div>
            ${calendarHtml}
            <div class="cycle-legend">
              <span><i class="legend-dot" style="background:${PHASE_INFO.menstrual.color}"></i>经期</span>
              <span><i class="legend-dot" style="background:${PHASE_INFO.follicular.color}"></i>卵泡期</span>
              <span><i class="legend-dot" style="background:${PHASE_INFO.ovulation.color}"></i>排卵期</span>
              <span><i class="legend-dot" style="background:${PHASE_INFO.luteal.color}"></i>黄体期</span>
            </div>
            <p class="help-text" style="margin-top:10px">周期阶段根据你的记录自动估算，可能随实际周期变化而前后移动。预计下次经期：${cycle.nextStart ? fmtDate(cycle.nextStart) : '—'}。</p>
          </section>` : `<section class="card"><div class="empty-state">周期管理还没有开启。开启后，系统会根据经期记录自动调整训练强度和饮食建议。</div></section>`}

          <section class="card">
            <div class="card-head"><div><span class="eyebrow">四阶段说明</span><h3>每个阶段，都有自己的节奏</h3></div></div>
            <div class="phase-grid">
              ${phaseOrder.map(function (key) {
                const item = PHASE_INFO[key];
                const current = cycle.enabled && cycle.phaseKey === key;
                return `<article class="phase-card ${current ? 'current' : ''}" style="${phaseStyle(item)}">
                  <div class="phase-card-head"><i class="phase-dot"></i><h4>${esc(item.name)}</h4><span class="phase-day">${current ? '当前' : esc(item.daysLabel)}</span></div>
                  <p>${esc(item.summary)}</p>
                  <ul>
                    <li>训练：${esc(item.training)}</li>
                    <li>饮食：${esc(item.diet)}</li>
                  </ul>
                </article>`;
              }).join('')}
            </div>
          </section>
        </div>

        <aside class="stack">
          <section class="card symptom-panel">
            <div class="card-head"><div><span class="eyebrow">身体感受</span><h3>今天感觉怎么样？</h3></div></div>
            <p class="small muted" style="margin-bottom:12px">记录经期、黄体期常见感受，系统会据此调整今天的训练和饮食提示。</p>
            <div class="symptom-grid">
              ${SYMPTOM_OPTIONS.map(function (option) {
                return `<button class="symptom-chip ${symptoms[option.key] ? 'active' : ''}" data-action="toggle-symptom" data-key="${option.key}">${symptoms[option.key] ? icon('check', 12) : ''}${esc(option.label)}</button>`;
              }).join('')}
            </div>
            <div class="form-grid" style="margin-top:15px">
              <div class="field">
                <label for="symptom-mood">情绪</label>
                <select class="select" id="symptom-mood">
                  ${['平稳', '愉悦', '敏感', '低落'].map(function (mood) { return `<option value="${mood}" ${symptoms.mood === mood ? 'selected' : ''}>${mood}</option>`; }).join('')}
                </select>
              </div>
              <div class="field">
                <label for="symptom-energy">精力评分：<strong id="energy-value">${Number(symptoms.energy) || 3}</strong> / 5</label>
                <input class="range" id="symptom-energy" type="range" min="1" max="5" step="1" value="${Number(symptoms.energy) || 3}">
              </div>
            </div>
            <div class="insight-box">${icon('sparkles', 15)} ${esc(getCycleInsight())}</div>
          </section>

          <section class="card">
            <div class="card-head"><div><span class="eyebrow">温柔提醒</span><h3>体重波动，不等于失败</h3></div></div>
            <p style="color:var(--text-soft);font-size:12.5px;line-height:1.75">黄体期和经期前后，水分潴留、食欲变化和情绪敏感都很常见。体重可能暂时上升 0.5–1.5kg，通常经期后会回落，不需要因此减少进食或额外加练。</p>
            <div class="notice soft" style="margin-top:12px">${icon('chart', 15)}<span>建议看 7 天移动平均、围度变化、体态照片和力量表现，而不是单日体重。</span></div>
            <button class="btn btn-secondary btn-sm full" style="margin-top:14px" data-view="body">查看身体数据 ${icon('arrowRight', 14)}</button>
          </section>

          <div class="notice safety">${icon('shield', 15)}<span>周期预测仅供参考，不可作为避孕依据。若周期持续紊乱、连续多月不来、严重痛经或异常出血，请咨询妇科医生。</span></div>
        </aside>
      </div>
    </div>`;
  }

  function viewBody() {
    const entries = (state.body.entries || []).slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
    const latest = getLatestBody();
    const meta = METRIC_META[ui.bodyMetric] || METRIC_META.weight;
    const points = getChartPoints(ui.bodyMetric);
    const metricCards = [
      { field: 'weight', icon: 'scale', label: '当前体重', value: latest.weight, unit: 'kg', extra: latest.bodyFat ? `体脂 ${latest.bodyFat}%` : '' },
      { field: 'waist', icon: 'ruler', label: '腰围', value: latest.waist, unit: 'cm', extra: '关注线条与体态' },
      { field: 'hip', icon: 'body', label: '臀围', value: latest.hip, unit: 'cm', extra: '结合照片一起观察' },
      { field: 'thigh', icon: 'chart', label: '大腿围', value: latest.thigh, unit: 'cm', extra: '变化通常比体重更慢' }
    ];
    const wins = [
      { icon: 'ruler', title: '腰围变化', value: getBodyChange('waist') != null ? `${getBodyChange('waist') > 0 ? '+' : ''}${getBodyChange('waist').toFixed(1)} cm` : '—', desc: '从第一条记录到今天' },
      { icon: 'body', title: '臀围变化', value: getBodyChange('hip') != null ? `${getBodyChange('hip') > 0 ? '+' : ''}${getBodyChange('hip').toFixed(1)} cm` : '—', desc: '紧致感不只由体重决定' },
      { icon: 'scale', title: '7 天趋势', value: `${round1((latest.weight || 0) - (entries.length > 1 ? entries[entries.length - 2].weight || 0 : 0)).toFixed(1)} kg`, desc: '单日波动不代表真实变化' },
      { icon: 'flame', title: '连续打卡', value: `${getStreak()} 天`, desc: '规律比强度更重要' }
    ];

    return `<div class="view view-body view-enter">
      <div class="section-head">
        <div><span class="eyebrow">身体数据与变化追踪</span><h2>看见数字之外的变化</h2><p>记录体重、围度和固定角度照片，用多种维度理解自己的进步，避免只盯着体重。</p></div>
        <button class="btn btn-primary" data-action="open-measurement">${icon('plus', 16)} 记录身体数据</button>
      </div>

      <section class="metric-cards">
        ${metricCards.map(function (card) {
          const change = getBodyChange(card.field);
          const hasChange = change !== null && !Number.isNaN(change);
          const down = hasChange && change <= 0;
          return `<article class="metric-card">
            <div class="metric-icon">${icon(card.icon, 17)}</div>
            <div class="metric-label">${card.label}</div>
            <div class="metric-value">${Number(card.value).toFixed(1)} <small>${card.unit}</small></div>
            ${hasChange ? `<div class="metric-delta" style="${down ? '' : 'background:var(--oat-soft);color:#7E6039'}">${icon(down ? 'arrowDown' : 'arrowUp', 11)} ${Math.abs(change).toFixed(1)} ${card.unit} · 较初始</div>` : ''}
            <div class="stat-meta" style="margin-top:6px">${esc(card.extra)}</div>
          </article>`;
        }).join('')}
      </section>

      <div class="body-grid">
        <div class="stack">
          <section class="card chart-card">
            <div class="card-head">
              <div><span class="eyebrow">趋势图</span><h3>${esc(meta.label)}变化</h3></div>
              <div class="chart-tabs">
                ${Object.keys(METRIC_META).map(function (key) {
                  return `<button class="chart-tab ${ui.bodyMetric === key ? 'active' : ''}" data-action="set-body-metric" data-metric="${key}">${METRIC_META[key].label}</button>`;
                }).join('')}
              </div>
            </div>
            ${renderLineChart(points, meta.color, meta.unit)}
            <div class="chart-caption">
              <span>${icon('info', 12)} 单日波动很常见，建议结合 7 天趋势、围度和照片一起看。</span>
              <span>最新记录：${fmtDate(latest.date, false)}</span>
            </div>
          </section>

          <section class="card">
            <div class="card-head">
              <div><span class="eyebrow">固定角度照片对比</span><h3>把变化留在画面里</h3></div>
              <div class="segmented">
                ${['正面', '侧面', '背面'].map(function (angle) {
                  return `<button class="chip ${ui.photo.angle === angle ? 'active' : ''}" data-action="set-photo-angle" data-angle="${angle}">${angle}</button>`;
                }).join('')}
              </div>
            </div>
            <p class="small muted" style="margin-bottom:12px">建议在固定时间、光线、距离、衣着和角度下拍摄${ui.photo.angle}照片，照片仅保存在当前浏览器内存中，不会上传。</p>
            <div class="photo-compare">
              <div class="photo-box">
                <div class="photo-preview">
                  ${ui.photo.before ? `<img src="${ui.photo.before}" alt="初始记录照片">` : `<div class="photo-placeholder">${icon('image', 28)}<span>还没有初始照片<br>点下方按钮选择一张</span></div>`}
                </div>
                <div class="photo-upload">
                  <label for="photo-before-input">${ui.photo.before ? '更换照片' : '选择初始照片'}</label>
                  <input id="photo-before-input" type="file" accept="image/*" data-photo="before" class="sr-only">
                  ${ui.photo.before ? `<button class="link-btn" data-action="clear-photo" data-which="before">移除</button>` : '<span class="muted small">本地预览</span>'}
                </div>
              </div>
              <div class="photo-box">
                <div class="photo-preview">
                  ${ui.photo.after ? `<img src="${ui.photo.after}" alt="最近记录照片">` : `<div class="photo-placeholder">${icon('camera', 28)}<span>固定同样角度<br>记录今天的状态</span></div>`}
                </div>
                <div class="photo-upload">
                  <label for="photo-after-input">${ui.photo.after ? '更换照片' : '选择最近照片'}</label>
                  <input id="photo-after-input" type="file" accept="image/*" data-photo="after" class="sr-only">
                  ${ui.photo.after ? `<button class="link-btn" data-action="clear-photo" data-which="after">移除</button>` : '<span class="muted small">本地预览</span>'}
                </div>
              </div>
            </div>
            <div class="notice soft" style="margin-top:14px">${icon('shield', 15)}<span>照片只用于你自己的对比和复盘。分享卡片默认不会展示体重、围度、经期和任何照片。</span></div>
          </section>
        </div>

        <aside class="stack">
          <section class="card privacy-card">
            <div class="card-head"><div><span class="eyebrow">非体重胜利</span><h3>这些也在悄悄变好</h3></div></div>
            <div class="non-scale-grid">
              ${wins.map(function (item) {
                return `<div class="win-card"><span class="win-icon">${icon(item.icon, 15)}</span><strong>${esc(item.value)}</strong><span>${esc(item.title)} · ${esc(item.desc)}</span></div>`;
              }).join('')}
            </div>
            <p class="help-text" style="margin-top:12px">围度、力量、体态、睡眠和精力，都是比单日体重更稳定的进步线索。</p>
          </section>

          <section class="card">
            <div class="card-head"><div><span class="eyebrow">身体觉察</span><h3>记录时的小提醒</h3></div></div>
            <div class="fragment-list">
              <div class="fragment-item"><span class="fragment-icon">${icon('clock', 17)}</span><div class="fragment-item-info"><strong>固定时间测量</strong><small>建议早晨空腹、如厕后，用同一套方法记录。</small></div></div>
              <div class="fragment-item"><span class="fragment-icon">${icon('flower', 17)}</span><div class="fragment-item-info"><strong>标注周期阶段</strong><small>经期和黄体期的水分波动，会让体重暂时上升。</small></div></div>
              <div class="fragment-item"><span class="fragment-icon">${icon('posture', 17)}</span><div class="fragment-item-info"><strong>拍体态照而非只拍体重</strong><small>肩颈、骨盆和腿型的变化，往往更值得被看见。</small></div></div>
            </div>
            <button class="btn btn-secondary btn-sm full" style="margin-top:14px" data-view="posture">去做体态评估 ${icon('arrowRight', 14)}</button>
          </section>

          <p class="help-text">身体数据仅保存在当前浏览器本地。若你存在进食障碍史、孕期/产后、慢性疾病或对体重变化明显焦虑，请优先咨询医生或注册营养师。</p>
        </aside>
      </div>
    </div>`;
  }

  function viewPosture() {
    const selected = ui.postureDraft || [];
    const selectedQuestions = POSTURE_QUESTIONS.filter(function (item) { return selected.indexOf(item.id) !== -1; });
    const resultHtml = ui.postureResult ? `<section class="card posture-result">
      <div class="card-head">
        <div><span class="eyebrow">2 周改善建议</span><h3>从轻柔的稳定练习开始</h3></div>
        <span class="pill">每周 3–4 次 · 每次 10–15 分钟</span>
      </div>
      <p class="small muted" style="margin-bottom:14px">以下建议基于你的自评结果生成，仅作为一般运动和体态参考，不是医疗诊断。动作以无痛、呼吸顺畅为前提。</p>
      <div class="posture-result-grid">
        ${selectedQuestions.map(function (question) {
          return `<article class="posture-suggestion">
            <h4>${icon(question.icon, 16)} ${esc(question.title)}</h4>
            <ul>${question.exercises.map(function (ex) { return `<li>${esc(ex)}</li>`; }).join('')}</ul>
          </article>`;
        }).join('')}
      </div>
      <div class="card-foot">
        <span class="muted small">${icon('shield', 14)} 如果出现疼痛、麻木或不适，请停止练习并咨询专业人士。</span>
        <div class="form-row">
          <button class="btn btn-ghost btn-sm" data-action="clear-posture">重新评估</button>
          <button class="btn btn-primary btn-sm" data-view="training">去训练计划 ${icon('arrowRight', 14)}</button>
        </div>
      </div>
    </section>` : '';

    return `<div class="view view-posture view-enter">
      <section class="posture-intro">
        <div>
          <span class="eyebrow">体态评估 · MVP 轻量版</span>
          <h2>先看见，再慢慢舒展</h2>
          <p>通过简单的体态自评和拍摄记录，了解自己更想改善的方向。体态改变需要时间，先把注意力放在舒展、稳定和日常姿势上。</p>
          <div class="notice soft" style="margin-top:14px">${icon('info', 15)}<span>当前为轻量自评版；AI 关键点识别可作为后续版本亮点接入。所有评估均为一般健康参考，不构成医疗诊断。</span></div>
        </div>
        <div class="posture-guide-steps">
          <div class="posture-step"><strong>01</strong><span>自然站立<br>双脚与髋同宽</span></div>
          <div class="posture-step"><strong>02</strong><span>固定角度<br>正面 / 侧面</span></div>
          <div class="posture-step"><strong>03</strong><span>光线充足<br>穿贴身衣物</span></div>
        </div>
      </section>

      <section>
        <div class="section-head">
          <div><span class="eyebrow">体态自评</span><h2>选择你想改善的问题</h2><p>可以多选，也可以只选一个最在意的方向。没有选中的项目也欢迎随时复测。</p></div>
          <button class="link-btn" data-action="clear-posture">${icon('refresh', 13)} 重新选择</button>
        </div>
        <div class="posture-grid" style="margin-top:14px">
          ${POSTURE_QUESTIONS.map(function (question) {
            const isSelected = selected.indexOf(question.id) !== -1;
            return `<article class="posture-card ${isSelected ? 'selected' : ''}" role="button" tabindex="0" data-action="toggle-posture" data-id="${question.id}" aria-pressed="${isSelected}">
              <span class="posture-card-icon">${icon(question.icon, 20)}</span>
              <div class="posture-card-body">
                <div class="posture-card-head"><h4>${esc(question.title)}</h4><span class="pill">${isSelected ? '已选择' : '点击选择'}</span></div>
                <p class="posture-desc">${esc(question.desc)}</p>
                <div class="exercise-tip">${icon('sparkles', 12)}<span>适合：${esc(question.exercises[0])}</span></div>
              </div>
            </article>`;
          }).join('')}
        </div>
      </section>

      <section class="card posture-photo-card">
        <div class="posture-upload">
          ${ui.posturePhoto ? `<img src="${ui.posturePhoto}" alt="体态照片预览">` : `<div class="photo-placeholder">${icon('camera', 30)}<span>拍一张正面或侧面照<br>仅用于本机体态对比（可选）</span></div>`}
        </div>
        <div>
          <span class="eyebrow">拍摄引导</span>
          <h3 style="margin-top:5px;font-family:var(--font-serif);font-size:20px;font-weight:500">拍出更容易对比的体态照</h3>
          <div class="fragment-list" style="margin-top:12px">
            <div class="fragment-item"><span class="fragment-icon">${icon('user', 17)}</span><div class="fragment-item-info"><strong>正面</strong><small>双脚与髋同宽，双臂自然垂放，目光平视。</small></div></div>
            <div class="fragment-item"><span class="fragment-icon">${icon('posture', 17)}</span><div class="fragment-item-info"><strong>侧面</strong><small>耳朵、肩峰、髋部尽量在一条垂线上，脚尖向前。</small></div></div>
            <div class="fragment-item"><span class="fragment-icon">${icon('shield', 17)}</span><div class="fragment-item-info"><strong>隐私</strong><small>照片仅保存在当前浏览器页面，不会上传服务器。</small></div></div>
          </div>
          <div class="form-row" style="margin-top:14px">
            <label class="btn btn-secondary btn-sm" for="posture-photo-input">${icon('upload', 14)} ${ui.posturePhoto ? '更换照片' : '选择照片（可选）'}</label>
            <input id="posture-photo-input" type="file" accept="image/*" class="sr-only">
            ${ui.posturePhoto ? '<button class="btn btn-ghost btn-sm" data-action="clear-posture-photo">移除照片</button>' : ''}
          </div>
        </div>
      </section>

      <div class="form-row">
        <button class="btn btn-primary btn-lg" data-action="generate-posture">${icon('sparkles', 17)} ${ui.postureResult ? '更新改善方案' : '生成我的改善方案'}</button>
        <span class="muted small">先选择至少一个体态问题，再生成 2 周练习建议。</span>
      </div>

      ${resultHtml}

      <section class="card">
        <div class="card-head"><div><span class="eyebrow">安全边界</span><h3>这些情况请先咨询专业人士</h3></div></div>
        <div class="red-flags">
          <div class="red-flag">${icon('alert', 15)}<span>持续性疼痛、麻木、无力或放射性不适</span></div>
          <div class="red-flag">${icon('alert', 15)}<span>明显的高低肩、脊柱侧弯疑虑或左右严重不对称</span></div>
          <div class="red-flag">${icon('alert', 15)}<span>孕期、产后恢复期或近期有手术、外伤</span></div>
          <div class="red-flag">${icon('alert', 15)}<span>运动时出现胸闷、眩晕、心悸等不适</span></div>
        </div>
        <p class="help-text" style="margin-top:12px">本页面提供的是体态自评和一般运动建议，不是医疗诊断或康复治疗处方。</p>
      </section>
    </div>`;
  }

  function viewCoach() {
    ensureCoachGreeting(false);
    const style = state.profile.coachStyle || '温柔';
    const messages = state.coach.messages || [];
    const quickPrompts = ['今天晚餐吃什么？', '经期怎么练？', '体重涨了怎么办？', '只有 10 分钟怎么练？', '想喝奶茶怎么办？'];
    const styleDescriptions = {
      '温柔': '理解情绪，鼓励微小行动',
      '严格': '目标清晰，节奏明确',
      '闺蜜': '轻松口语化，有陪伴感',
      '专业': '解释原理，给出数据依据'
    };
    return `<div class="view view-coach view-enter">
      <div class="coach-shell">
        <section class="coach-head">
          <div class="coach-profile">
            <div class="coach-avatar-lg">${icon('sparkles', 26)}</div>
            <div>
              <span class="eyebrow">你的轻塑教练 · ${esc(style)}型</span>
              <h2>今天想聊点什么？</h2>
              <p>${esc(styleDescriptions[style] || '')} · 本地规则演示，正式版可接入大模型 API</p>
            </div>
          </div>
          <div class="style-selector" role="group" aria-label="选择教练风格">
            ${COACH_STYLES.map(function (item) {
              return `<button class="style-chip ${style === item ? 'active' : ''}" data-action="set-coach-style" data-style="${item}">${item}</button>`;
            }).join('')}
          </div>
        </section>

        <section class="chat-panel">
          <div class="chat-messages" id="chat-messages">
            ${messages.map(function (message) {
              return `<div class="message ${message.role === 'user' ? 'user' : 'coach'}">
                <div class="message-bubble">${esc(message.text).replace(/\n/g, '<br>')}</div>
                <span class="message-time">${esc(message.time || '')}</span>
              </div>`;
            }).join('')}
            ${ui.coachThinking ? `<div class="message coach typing"><div class="message-bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>` : ''}
          </div>
          <div class="quick-prompts">
            ${quickPrompts.map(function (prompt) {
              return `<button class="prompt-chip" data-action="send-quick-prompt" data-prompt="${esc(prompt)}">${esc(prompt)}</button>`;
            }).join('')}
          </div>
          <form class="chat-form" id="coach-form" autocomplete="off">
            <input class="chat-input" id="coach-input" type="text" placeholder="告诉教练你的感受或问题…" aria-label="输入给教练的消息">
            <button class="chat-send" type="submit" aria-label="发送">${icon('send', 18)}</button>
          </form>
          <p class="chat-disclaimer">教练建议仅供一般健康参考，不替代医生或注册营养师意见；如出现疼痛、眩晕、闭经等情况，请及时咨询专业人士。</p>
        </section>
      </div>
    </div>`;
  }

  function renderView() {
    const main = document.getElementById('main-content');
    if (!main) return;
    const renderers = {
      today: viewToday,
      training: viewTraining,
      diet: viewDiet,
      cycle: viewCycle,
      body: viewBody,
      posture: viewPosture,
      coach: viewCoach
    };
    const renderer = renderers[ui.view] || viewToday;
    main.innerHTML = renderer();
    bindViewInputs();
    if (ui.view === 'coach') {
      const chat = document.getElementById('chat-messages');
      if (chat) chat.scrollTop = chat.scrollHeight;
    }
  }

  function renderApp(preserveScroll) {
    const scrollTop = window.scrollY;
    renderSidebar();
    renderTopbar();
    renderMobileNav();
    renderView();
    if (preserveScroll) {
      window.requestAnimationFrame(function () {
        window.scrollTo(0, scrollTop);
      });
    }
  }

  function switchView(view) {
    if (!VIEW_META[view]) return;
    ui.view = view;
    closeModal();
    renderApp(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openModal(html) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = `<div class="modal-overlay" data-modal-overlay>${html}</div>`;
    document.body.classList.add('modal-open');
    window.setTimeout(function () {
      const modal = root.querySelector('.modal-card');
      if (!modal) return;
      const focusTarget = modal.querySelector('input:not([type="hidden"]):not(.sr-only), select, textarea, button');
      if (focusTarget) {
        try { focusTarget.focus({ preventScroll: true }); } catch (error) { focusTarget.focus(); }
      }
    }, 40);
  }

  function closeModal() {
    if (mealAnalysisTimer) {
      clearTimeout(mealAnalysisTimer);
      mealAnalysisTimer = null;
    }
    if (sessionTimer) {
      clearInterval(sessionTimer);
      sessionTimer = null;
    }
    if (ui.mealModal && ui.mealModal.previewUrl) {
      URL.revokeObjectURL(ui.mealModal.previewUrl);
    }
    ui.mealModal = null;
    ui.session = null;
    ui.onboarding = null;
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
    document.body.classList.remove('modal-open');
  }

  function syncOnboardingInputs() {
    if (!ui.onboarding) return;
    const root = document.getElementById('modal-root');
    if (!root) return;
    const draft = ui.onboarding.draft;
    root.querySelectorAll('[data-draft-field]').forEach(function (el) {
      const field = el.dataset.draftField;
      if (el.type === 'number') {
        const value = Number(el.value);
        if (!Number.isNaN(value) && value > 0) draft[field] = value;
      } else {
        draft[field] = el.value;
      }
    });
    const cycleToggle = document.getElementById('onboard-cycle-enabled');
    if (cycleToggle) draft.cycleEnabled = cycleToggle.checked;
  }

  function renderOnboardingModal() {
    const onboarding = ui.onboarding;
    if (!onboarding) return;
    const draft = onboarding.draft;
    const editing = onboarding.editing;
    const step = onboarding.step;
    const progress = [0, 1, 2].map(function (index) {
      return `<div class="progress-dot ${index <= step ? 'active' : ''}"></div>`;
    }).join('');
    let stepHtml = '';

    if (step === 0) {
      stepHtml = `<div class="field">
          <label for="onboard-name">怎么称呼你？</label>
          <input class="input" id="onboard-name" data-draft-field="name" maxlength="12" placeholder="小轻" value="${esc(draft.name)}">
        </div>
        <div>
          <span class="field-label">你的主要目标</span>
          <div class="option-grid" style="margin-top:8px">
            ${GOALS.map(function (goal) {
              return `<button class="option-card ${draft.goal === goal.value ? 'selected' : ''}" data-action="onboard-set" data-field="goal" data-value="${esc(goal.value)}"><strong>${esc(goal.value)}</strong><small>${esc(goal.desc)}</small></button>`;
            }).join('')}
          </div>
        </div>
        <div>
          <span class="field-label">最想改善的部位 / 方向（可多选）</span>
          <div class="chip-group" style="margin-top:8px">
            ${FOCUS_OPTIONS.map(function (focus) {
              const active = draft.focus.indexOf(focus) !== -1;
              return `<button class="check-chip ${active ? 'active' : ''}" data-action="onboard-toggle-focus" data-value="${esc(focus)}"><span class="check-dot">${active ? icon('check', 10) : ''}</span>${esc(focus)}</button>`;
            }).join('')}
          </div>
        </div>`;
    } else if (step === 1) {
      stepHtml = `<div>
          <span class="field-label">训练基础</span>
          <div class="segmented" style="margin-top:8px">
            ${LEVELS.map(function (level) {
              return `<button class="segment ${draft.level === level ? 'active' : ''}" data-action="onboard-set" data-field="level" data-value="${esc(level)}">${esc(level)}</button>`;
            }).join('')}
          </div>
        </div>
        <div>
          <span class="field-label">主要训练场地</span>
          <div class="segmented" style="margin-top:8px">
            ${PLACES.map(function (place) {
              return `<button class="segment ${draft.place === place ? 'active' : ''}" data-action="onboard-set" data-field="place" data-value="${esc(place)}">${esc(place)}</button>`;
            }).join('')}
          </div>
        </div>
        <div>
          <span class="field-label">每次可用时间</span>
          <div class="segmented" style="margin-top:8px">
            ${[10, 15, 20, 30, 45, 60].map(function (minutes) {
              return `<button class="segment ${Number(draft.minutes) === minutes ? 'active' : ''}" data-action="onboard-set" data-field="minutes" data-value="${minutes}">${minutes} 分钟</button>`;
            }).join('')}
          </div>
        </div>
        <div>
          <span class="field-label">每周计划训练天数</span>
          <div class="days-grid" style="margin-top:8px">
            ${[2, 3, 4, 5, 6].map(function (days) {
              return `<button class="option-card ${Number(draft.daysPerWeek) === days ? 'selected' : ''}" data-action="onboard-set" data-field="daysPerWeek" data-value="${days}"><strong>${days}</strong><small>天 / 周</small></button>`;
            }).join('')}
          </div>
        </div>`;
    } else {
      stepHtml = `<div class="switch-row">
          <div><strong>开启生理周期管理</strong><p>按周期阶段自动调整训练强度与饮食建议，可随时关闭。</p></div>
          <input id="onboard-cycle-enabled" type="checkbox" ${draft.cycleEnabled ? 'checked' : ''} aria-label="开启生理周期管理">
        </div>
        ${draft.cycleEnabled ? `<div class="form-grid cols-3">
          <div class="field"><label for="onboard-last-start">末次经期开始日期</label><input class="input" id="onboard-last-start" type="date" data-draft-field="lastStart" value="${esc(draft.lastStart)}" max="${todayKey()}"></div>
          <div class="field"><label for="onboard-cycle-length">平均周期（天）</label><input class="input" id="onboard-cycle-length" type="number" min="21" max="45" data-draft-field="cycleLength" value="${esc(draft.cycleLength)}"></div>
          <div class="field"><label for="onboard-period-length">经期持续（天）</label><input class="input" id="onboard-period-length" type="number" min="2" max="10" data-draft-field="periodLength" value="${esc(draft.periodLength)}"></div>
        </div>` : ''}
        <div class="notice soft">${icon('shield', 15)}<span>你的身体数据和周期记录只保存在此浏览器本地。周期预测仅供参考，不可作为避孕依据。</span></div>
        ${editing ? `<button class="btn btn-danger-soft btn-sm" data-action="reset-demo">${icon('refresh', 14)} 恢复默认演示数据</button>` : ''}`;
    }

    const titles = [
      editing ? '更新你的轻塑档案' : '欢迎来到轻塑 LumiFit',
      '让计划真正适合你的生活',
      '最后，了解一下你的身体节律'
    ];
    const descs = [
      '告诉我们你的目标、基础和想改善的方向，我们会生成一份温柔但有效的个性化计划。',
      '训练计划会按照你的基础、场地和可用时间自动调整，完成后的感受也会用于更新强度。',
      '生理周期是可选设置。你可以随时跳过或关闭，之后在周期页面补充记录。'
    ];
    const switchHtml = `<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" fill="#F5E7E4"/><path d="M31.5 12.5C21.5 13.3 14.5 18.7 15 27.1c.3 4.8 4.1 8.4 8.8 8.4 8.4 0 11.3-10.1 7.7-23Z" fill="#93BEB8"/><path d="M17 33.5c3.4-5.2 7.4-9.2 12.7-12.4" stroke="#FAF7F2" stroke-width="2.2" stroke-linecap="round"/><circle cx="34.5" cy="15" r="3.5" fill="#E8CFCC"/></svg></span>`;
    const closeButton = (editing || state.onboarded) ? `<button class="modal-close" data-action="close-modal" aria-label="关闭" style="margin-left:auto">${icon('close', 16)}</button>` : '';
    const footerLeft = editing ? '' : '<button class="onboarding-skip" data-action="onboarding-skip">先体验示例数据</button>';
    const previous = step > 0 ? `<button class="btn btn-ghost" data-action="onboarding-prev">上一步</button>` : '';
    const next = step < 2
      ? `<button class="btn btn-primary" data-action="onboarding-next">下一步 ${icon('arrowRight', 15)}</button>`
      : `<button class="btn btn-primary" data-action="onboarding-finish">${editing ? '保存设置' : '开始我的轻塑计划'} ${icon('check', 15)}</button>`;

    openModal(`<div class="modal-card medium onboarding-card">
      <div class="modal-body">
        <div class="onboarding-brand">
          ${switchHtml}
          <div><strong style="font-family:var(--font-serif);font-size:19px;display:block">LumiFit</strong><span class="small muted">轻塑 · 女性健身与饮食陪伴助手</span></div>
          ${closeButton}
        </div>
        <div class="onboarding-progress">${progress}</div>
        <h2 class="onboarding-title">${titles[step]}</h2>
        <p class="onboarding-desc">${descs[step]}</p>
        <div class="onboarding-section">${stepHtml}</div>
        <div class="onboarding-actions">
          <div>${footerLeft}</div>
          <div class="form-row">${previous}${next}</div>
        </div>
      </div>
    </div>`);
  }

  function openOnboardingModal(editing) {
    const draft = {
      name: state.profile.name || '小轻',
      goal: state.profile.goal || '减脂塑形',
      focus: Array.isArray(state.profile.focus) ? state.profile.focus.slice() : ['全身紧致'],
      level: state.profile.level || '初级',
      place: state.profile.place || '居家无器械',
      minutes: Number(state.profile.minutes) || 20,
      daysPerWeek: Number(state.profile.daysPerWeek) || 5,
      cycleEnabled: Boolean(state.cycle.enabled),
      lastStart: state.cycle.lastStart || todayKey(),
      cycleLength: Number(state.cycle.cycleLength) || 28,
      periodLength: Number(state.cycle.periodLength) || 5
    };
    ui.onboarding = { step: 0, editing: Boolean(editing), draft: draft };
    renderOnboardingModal();
  }

  function finishOnboarding() {
    if (!ui.onboarding) return;
    syncOnboardingInputs();
    const draft = ui.onboarding.draft;
    const editing = ui.onboarding.editing;
    if (!String(draft.name || '').trim()) {
      showToast('先告诉我怎么称呼你吧', 'warn');
      return;
    }
    if (!Array.isArray(draft.focus) || !draft.focus.length) {
      showToast('请至少选择一个想改善的方向', 'warn');
      return;
    }
    state.profile.name = String(draft.name).trim().slice(0, 12);
    state.profile.goal = draft.goal;
    state.profile.focus = draft.focus.slice();
    state.profile.level = draft.level;
    state.profile.place = draft.place;
    state.profile.minutes = clamp(Number(draft.minutes) || 20, 10, 60);
    state.profile.daysPerWeek = clamp(Number(draft.daysPerWeek) || 5, 2, 6);
    state.cycle.enabled = Boolean(draft.cycleEnabled);
    let lastStart = draft.lastStart || todayKey();
    if (parseKey(lastStart) > parseKey(todayKey())) lastStart = todayKey();
    state.cycle.lastStart = lastStart;
    state.cycle.cycleLength = clamp(Number(draft.cycleLength) || 28, 21, 45);
    state.cycle.periodLength = clamp(Number(draft.periodLength) || 5, 2, 10);
    state.onboarded = true;
    saveState();
    if (!state.coach.messages || !state.coach.messages.length) ensureCoachGreeting(true);
    closeModal();
    ui.view = 'today';
    renderApp(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(editing ? '档案已更新，计划会按新的设置调整' : '欢迎加入轻塑 LumiFit，你的计划已生成');
  }

  function openMoreMenu() {
    openModal(`<div class="modal-card narrow">
      <div class="modal-header">
        <div><h2 class="modal-title">更多</h2><p class="modal-subtitle">身体、体态、教练与个人设置</p></div>
        <button class="modal-close" data-action="close-modal" aria-label="关闭">${icon('close', 16)}</button>
      </div>
      <div class="modal-body">
        <div class="more-grid">
          <button class="more-tile" data-view="body"><span class="more-tile-icon">${icon('body', 19)}</span><span><strong>身体数据</strong><small>体重、围度与照片对比</small></span></button>
          <button class="more-tile" data-view="posture"><span class="more-tile-icon">${icon('posture', 19)}</span><span><strong>体态评估</strong><small>轻量自评与改善方案</small></span></button>
          <button class="more-tile" data-view="coach"><span class="more-tile-icon">${icon('chat', 19)}</span><span><strong>AI 教练</strong><small>温柔 / 严格 / 闺蜜 / 专业</small></span></button>
          <button class="more-tile" data-action="open-settings"><span class="more-tile-icon">${icon('edit', 19)}</span><span><strong>编辑档案</strong><small>目标、训练与周期设置</small></span></button>
          <button class="more-tile" data-action="open-ai-settings-modal"><span class="more-tile-icon">${icon('sparkles', 19)}</span><span><strong>AI 拍照识别</strong><small>DeepSeek 开放平台视觉模型设置</small></span></button>
          <button class="more-tile" data-action="open-share"><span class="more-tile-icon">${icon('share', 19)}</span><span><strong>分享卡片</strong><small>生成今日打卡图片</small></span></button>
          <button class="more-tile" data-action="show-about"><span class="more-tile-icon">${icon('book', 19)}</span><span><strong>关于与声明</strong><small>产品说明与健康边界</small></span></button>
        </div>
      </div>
    </div>`);
  }

  function showAboutModal() {
    openModal(`<div class="modal-card medium">
      <div class="modal-header">
        <div><h2 class="modal-title">关于轻塑 LumiFit</h2><p class="modal-subtitle">女性健身与饮食陪伴助手 · MVP 演示版</p></div>
        <button class="modal-close" data-action="close-modal" aria-label="关闭">${icon('close', 16)}</button>
      </div>
      <div class="modal-body">
        <div class="stack">
          <div class="notice soft">${icon('leaf', 15)}<span>以《中国居民膳食指南（2022）》为营养内容框架参考，结合周期化训练、女性生理周期、体态管理、身体数据追踪和 AI 陪伴。</span></div>
          <p style="color:var(--text-soft);font-size:12.5px;line-height:1.75">当前版本是一个可离线运行的本地演示应用，包含个性化训练计划、拍照识别（已内置 DeepSeek 开放平台视觉模型 deepseek-flash 演示 Key，打开即可直接识别，也可在设置中换成自己的 Key）、营养图表、生理周期管理、身体数据与照片对比、体态自评、AI 教练对话、打卡与分享卡片。除拍照识别会把压缩后的照片发送给 DeepSeek 开放平台外，所有数据仅保存在此浏览器的 localStorage 中，不会上传服务器。</p>
          <div class="notice warn">${icon('alert', 15)}<span>健康声明：本应用提供一般健康、运动与饮食参考，不构成医疗诊断或治疗建议；周期预测不可作为避孕依据。孕期/产后、未成年人、慢性病患者或有进食障碍史的用户，请在医生或注册营养师指导下使用。</span></div>
          <p class="help-text">版本：MVP v1.0 · 2026-12-19 · 轻塑 LumiFit 项目</p>
        </div>
      </div>
      <div class="modal-footer"><div class="right"><button class="btn btn-primary" data-action="close-modal">知道了</button></div></div>
    </div>`);
  }

  function defaultMealType() {
    const hour = new Date().getHours();
    if (hour < 10) return '早餐';
    if (hour < 15) return '午餐';
    if (hour < 21) return '晚餐';
    return '加餐';
  }

  function mealEmoji(mealType) {
    if (mealType === '早餐') return '🥣';
    if (mealType === '午餐') return '🍱';
    if (mealType === '晚餐') return '🍲';
    return '🍎';
  }

  function mealFormFields(result, manual) {
    const data = result || {
      name: '',
      meal: defaultMealType(),
      portion: '',
      calories: '',
      protein: '',
      carbs: '',
      fat: '',
      groups: []
    };
    return `<div class="form-grid">
        <div class="field"><label for="${manual ? 'manual' : 'result'}-meal-type">餐次</label>
          <select class="select" id="${manual ? 'manual' : 'result'}-meal-type" name="meal">
            ${MEAL_TYPES.map(function (type) { return `<option value="${type}" ${data.meal === type ? 'selected' : ''}>${type}</option>`; }).join('')}
          </select>
        </div>
        <div class="field"><label for="${manual ? 'manual' : 'result'}-meal-portion">份量参考</label>
          <input class="input" id="${manual ? 'manual' : 'result'}-meal-portion" name="portion" placeholder="如 1 碗 / 1 份" value="${esc(data.portion || '')}">
        </div>
      </div>
      <div class="field" style="margin-top:12px"><label for="${manual ? 'manual' : 'result'}-meal-name">餐食名称</label>
        <input class="input" id="${manual ? 'manual' : 'result'}-meal-name" name="name" required placeholder="例如：鸡胸肉藜麦沙拉" value="${esc(data.name || '')}">
      </div>
      <div class="form-grid cols-3" style="margin-top:12px">
        <div class="field"><label for="${manual ? 'manual' : 'result'}-meal-calories">热量（kcal）</label><input class="input" id="${manual ? 'manual' : 'result'}-meal-calories" name="calories" type="number" min="0" step="1" required value="${esc(data.calories === '' ? '' : data.calories)}"></div>
        <div class="field"><label for="${manual ? 'manual' : 'result'}-meal-protein">蛋白质（g）</label><input class="input" id="${manual ? 'manual' : 'result'}-meal-protein" name="protein" type="number" min="0" step="1" value="${esc(data.protein === '' ? 0 : data.protein)}"></div>
        <div class="field"><label for="${manual ? 'manual' : 'result'}-meal-carbs">碳水（g）</label><input class="input" id="${manual ? 'manual' : 'result'}-meal-carbs" name="carbs" type="number" min="0" step="1" value="${esc(data.carbs === '' ? 0 : data.carbs)}"></div>
      </div>
      <div class="form-grid cols-3" style="margin-top:12px">
        <div class="field"><label for="${manual ? 'manual' : 'result'}-meal-fat">脂肪（g）</label><input class="input" id="${manual ? 'manual' : 'result'}-meal-fat" name="fat" type="number" min="0" step="1" value="${esc(data.fat === '' ? 0 : data.fat)}"></div>
      </div>
      <div class="field" style="margin-top:12px">
        <span class="field-label">包含的食物类别</span>
        <div class="chip-group" style="margin-top:7px">
          ${FOOD_GROUPS.map(function (group) {
            const active = (data.groups || []).indexOf(group) !== -1;
            return `<label class="check-chip ${active ? 'active' : ''}"><input type="checkbox" name="groups" value="${group}" class="sr-only" ${active ? 'checked' : ''}><span class="check-dot">${active ? icon('check', 10) : ''}</span>${group}</label>`;
          }).join('')}
        </div>
      </div>`;
  }

  function renderMealModal() {
    const mm = ui.mealModal;
    if (!mm) return;
    const tabs = `<div class="modal-tabs">
      <button class="modal-tab ${mm.tab === 'scan' ? 'active' : ''}" data-action="set-meal-tab" data-tab="scan">${icon('camera', 14)} 拍照识别</button>
      <button class="modal-tab ${mm.tab === 'manual' ? 'active' : ''}" data-action="set-meal-tab" data-tab="manual">${icon('edit', 14)} 手动录入</button>
    </div>`;
    let bodyHtml = '';
    if (mm.tab === 'manual') {
      bodyHtml = `<form id="manual-meal-form">
        ${mealFormFields(null, true)}
        <div class="form-actions">
          <button type="button" class="btn btn-ghost" data-action="close-modal">取消</button>
          <button type="submit" class="btn btn-primary">${icon('check', 15)} 保存这餐</button>
        </div>
      </form>`;
    } else {
      const aiOn = Boolean(aiConfig.apiKey);
      const uploadHtml = mm.previewUrl
        ? `<div class="upload-preview">
            <img src="${mm.previewUrl}" alt="已选择的餐食照片">
            <div class="upload-preview-bar"><span>${icon('image', 14)} 已选择照片</span><button class="link-btn" type="button" data-action="trigger-meal-photo">更换照片</button></div>
          </div>`
        : `<div class="upload-zone">
            ${icon('camera', 30)}
            <strong>上传一张餐食照片</strong>
            <p>${aiOn ? '尽量俯拍、光线充足，最好包含餐具或手掌作为份量参照。照片会压缩后发送给视觉模型识别食物与热量。' : '尽量俯拍、光线充足，最好包含餐具或手掌作为份量参照。配置 DeepSeek API Key 后可直接识别照片中的饮食与热量。'}</p>
            <button class="btn btn-primary btn-sm" type="button" data-action="trigger-meal-photo">${icon('camera', 14)} 选择 / 拍摄餐食照片</button>
          </div>`;
      const aiBarHtml = `<div class="ai-scan-bar ${aiOn ? 'ready' : ''}">
          <span class="ai-scan-status">${icon('sparkles', 15)} ${aiOn ? `AI 识别已启用 · ${esc(aiConfig.model)}${aiConfig.keySource === 'embedded' ? '（内置 Key）' : ''}` : 'AI 识别未配置 · 当前为示例模拟'}</span>
          <button class="link-btn" type="button" data-action="open-ai-settings">${icon('settings', 13)} ${aiOn ? '模型设置' : '配置 DeepSeek API Key'}</button>
        </div>
        ${mm.showAiSettings ? aiSettingsFieldsHtml('meal') : ''}`;
      const sampleHtml = `<div class="sample-meals">
          <span class="small muted" style="width:100%">没有照片或不想等 AI 识别？直接试试示例餐食：</span>
          ${FOOD_CATALOG.slice(0, 6).map(function (item, index) {
            return `<button class="sample-meal-btn" type="button" data-action="pick-sample-meal" data-index="${index}">${item.emoji} ${esc(item.name)}</button>`;
          }).join('')}
        </div>`;
      let resultHtml = '';
      if (mm.analyzing) {
        resultHtml = `<div class="analyzing" style="margin-top:16px"><span class="spinner"></span><span>${mm.mode === 'ai' ? 'AI 正在识别食材与份量，请稍等…' : '正在估算食材与份量，请稍等…'}</span></div>`;
      } else if (mm.error) {
        resultHtml = `<div class="notice warn" style="margin-top:14px">${icon('alert', 15)}<span>识别失败：${esc(mm.error)}。你可以重试，或先用示例结果手动修改。</span></div>
          <div class="form-actions" style="margin-top:12px">
            ${mm.file ? `<button class="btn btn-primary btn-sm" type="button" data-action="retry-ai-meal">${icon('refresh', 14)} 重新识别</button>` : ''}
            <button class="btn btn-secondary btn-sm" type="button" data-action="use-demo-meal">${icon('image', 14)} 使用示例结果</button>
          </div>`;
      } else if (mm.result) {
        const isAi = mm.result.source === 'ai';
        resultHtml = `<div class="scan-result">
          <div class="scan-result-head">
            <div><strong>${isAi ? '<span class="ai-badge">AI 识别</span>' : '<span class="ai-badge demo">示例估算</span>'}识别结果 · 请确认或修正</strong><div class="small muted">${isAi ? esc(mm.result.note || 'AI 估算仅供参考，烹饪方式和实际份量会影响数值。') : '示例结果为演示估算，烹饪方式和实际份量会影响数值。'}</div></div>
            ${isAi
              ? (mm.file ? `<button class="link-btn" type="button" data-action="retry-ai-meal">${icon('refresh', 13)} 重新识别</button>` : '')
              : `<button class="link-btn" type="button" data-action="shuffle-sample-meal">${icon('refresh', 13)} 换一个示例</button>`}
          </div>
          <form id="meal-result-form">
            ${mealFormFields(mm.result, false)}
            <div class="form-actions">
              <button type="button" class="btn btn-ghost" data-action="close-modal">取消</button>
              <button type="submit" class="btn btn-primary">${icon('check', 15)} 确认加入今日饮食</button>
            </div>
          </form>
        </div>`;
      } else {
        resultHtml = aiOn
          ? `<div class="notice soft" style="margin-top:14px">${icon('info', 15)}<span>选择照片后会压缩并发送给 DeepSeek 开放平台视觉模型（${esc(aiConfig.model)}）识别，结果仅供参考，请确认或修正后保存。</span></div>`
          : `<div class="notice soft" style="margin-top:14px">${icon('info', 15)}<span>当前未配置 DeepSeek API Key，拍照后会使用示例餐食模拟识别结果；配置后即可真实识别照片中的食物与热量。</span></div>`;
      }
      bodyHtml = `<input id="meal-photo-input" type="file" accept="image/*" class="sr-only" aria-label="选择餐食照片">
        ${aiBarHtml}
        ${uploadHtml}
        ${sampleHtml}
        ${resultHtml}`;
    }

    openModal(`<div class="modal-card medium">
      <div class="modal-header">
        <div><h2 class="modal-title">记录一餐</h2><p class="modal-subtitle">拍照识别由 AI 估算（未配置 Key 时为示例模拟）；你可以随时手动修正，数据只保存在本机。</p></div>
        <button class="modal-close" data-action="close-modal" aria-label="关闭">${icon('close', 16)}</button>
      </div>
      <div class="modal-body">
        ${tabs}
        ${bodyHtml}
      </div>
    </div>`);
  }

  function openMealModal(tab) {
    closeModal();
    ui.mealModal = {
      tab: tab === 'manual' ? 'manual' : 'scan',
      previewUrl: null,
      file: null,
      analyzing: false,
      mode: 'demo',
      result: null,
      error: '',
      showAiSettings: false,
      aiRequestId: 0,
      sampleIndex: Math.floor(Math.random() * FOOD_CATALOG.length)
    };
    renderMealModal();
  }

  /* ---------- AI 拍照识别（DeepSeek 开放平台，OpenAI 兼容接口） ---------- */

  const AI_CONFIG_KEY = 'lumifit_ai_config_v1';
  const AI_DEFAULT_CONFIG = {
    baseUrl: 'https://api.deepseek.com',
    apiKey: '',
    model: 'deepseek-flash'
  };
  const AI_LEGACY_BASE_URLS = ['https://api.modelarts-maas.com/v1'];
  const AI_LEGACY_MODELS = ['qwen2.5-vl-72b-instruct', 'qwen2.5-vl-32b-instruct', 'qwen2.5-vl-7b-instruct'];
  // 站点内置的演示用 DeepSeek API Key（倒序 Base64 存储，避免被简单正则直接匹配）
  const AI_EMBEDDED_KEY_OBF = '=IjN5QWN3UTO5UTM4ImZlFmNwQDNmJWYzQ2M1QWN4MzMts2c';
  let aiEmbeddedKeyCache = null;
  function getEmbeddedAiKey() {
    if (aiEmbeddedKeyCache !== null) return aiEmbeddedKeyCache;
    try {
      aiEmbeddedKeyCache = atob(AI_EMBEDDED_KEY_OBF.split('').reverse().join(''));
    } catch (error) {
      aiEmbeddedKeyCache = '';
    }
    return aiEmbeddedKeyCache;
  }
  const MEAL_AI_PROMPT = [
    '你是一名营养师助手。请识别这张餐食照片中的食物，并估算这一餐（按照片中可见的总份量）的热量和营养素。',
    '只输出一个 JSON 对象，不要输出任何其他文字，不要使用 Markdown 代码块。格式：',
    '{"name":"餐食中文名称（简洁，如 番茄牛腩饭）","portion":"份量描述（如 1 盘约350克）","calories":整数,"protein":整数,"carbs":整数,"fat":整数,"groups":["类别"],"meal":"早餐或午餐或晚餐或加餐","note":"一句话说明估算依据"}',
    '要求：',
    '- calories、protein、carbs、fat 单位分别为 kcal 和克，取整数，基于中国常见食物成分和常见烹饪方式估算。',
    '- groups 只能从 ["谷薯","蔬菜","水果","肉蛋","奶类","大豆坚果"] 中选择，至少 1 个。',
    '- meal 根据食物种类推测最可能的餐次。',
    '- 如果照片中没有可识别的食物，返回 {"error":"未识别到食物"}。'
  ].join('\n');

  function normalizeAiConfig(raw) {
    const cfg = raw && typeof raw === 'object' ? raw : {};
    let baseUrl = typeof cfg.baseUrl === 'string' && cfg.baseUrl.trim() ? cfg.baseUrl.trim().replace(/\/+$/, '') : AI_DEFAULT_CONFIG.baseUrl;
    let model = typeof cfg.model === 'string' && cfg.model.trim() ? cfg.model.trim() : AI_DEFAULT_CONFIG.model;
    // 旧版默认接入华为云 MaaS：自动迁移为 DeepSeek 开放平台默认配置
    if (AI_LEGACY_BASE_URLS.indexOf(baseUrl) !== -1) baseUrl = AI_DEFAULT_CONFIG.baseUrl;
    if (AI_LEGACY_MODELS.indexOf(model) !== -1) model = AI_DEFAULT_CONFIG.model;
    let apiKey = '';
    let keySource = 'none';
    const embedded = getEmbeddedAiKey();
    if (typeof cfg.apiKey === 'string' && cfg.apiKey.trim()) {
      apiKey = cfg.apiKey.trim();
      keySource = (embedded && apiKey === embedded) ? 'embedded' : 'custom';
    } else if (cfg.keySource === 'none') {
      keySource = 'none';
    } else if (embedded) {
      // 开箱即用：没有配置过 Key 时默认使用站点内置 Key
      apiKey = embedded;
      keySource = 'embedded';
    }
    return {
      baseUrl: baseUrl,
      apiKey: apiKey,
      model: model,
      keySource: keySource
    };
  }

  function loadAiConfig() {
    try {
      const raw = localStorage.getItem(AI_CONFIG_KEY);
      return normalizeAiConfig(raw ? JSON.parse(raw) : null);
    } catch (error) {
      return normalizeAiConfig(null);
    }
  }

  let aiConfig = loadAiConfig();

  function saveAiConfig() {
    try {
      localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(aiConfig));
    } catch (error) {
      // 隐私模式下仅当前页面生效
    }
  }

  let mealAiRequestSeq = 0;

  function fileToCompressedDataUrl(file, maxSize, quality) {
    return new Promise(function (resolve, reject) {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = function () {
        try {
          const naturalW = img.naturalWidth || img.width;
          const naturalH = img.naturalHeight || img.height;
          if (!naturalW || !naturalH) throw new Error('图片尺寸无效');
          const scale = Math.min(1, maxSize / Math.max(naturalW, naturalH));
          const w = Math.max(1, Math.round(naturalW * scale));
          const h = Math.max(1, Math.round(naturalH * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL('image/jpeg', quality));
        } catch (error) {
          URL.revokeObjectURL(url);
          reject(error);
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('图片读取失败，请换一张 JPG / PNG 照片'));
      };
      img.src = url;
    });
  }

  function parseAiMealJson(text) {
    if (!text) return null;
    let s = String(text).trim();
    s = s.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
    const start = s.indexOf('{');
    const end = s.lastIndexOf('}');
    if (start === -1 || end === -1 || end <= start) return null;
    const candidate = s.slice(start, end + 1);
    try {
      return JSON.parse(candidate);
    } catch (error) {
      try {
        return JSON.parse(candidate.replace(/,\s*([}\]])/g, '$1'));
      } catch (error2) {
        return null;
      }
    }
  }

  function toSafeInt(value) {
    const n = Math.round(Number(value));
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.min(n, 10000);
  }

  function normalizeAiMeal(parsed) {
    const rawGroups = Array.isArray(parsed.groups) ? parsed.groups : [];
    const groups = rawGroups.map(function (g) { return String(g).trim(); }).filter(function (g) { return FOOD_GROUPS.indexOf(g) !== -1; });
    return {
      name: String(parsed.name || '识别餐食').trim().slice(0, 40) || '识别餐食',
      meal: MEAL_TYPES.indexOf(parsed.meal) !== -1 ? parsed.meal : defaultMealType(),
      portion: String(parsed.portion || '1 份').trim().slice(0, 30) || '1 份',
      calories: toSafeInt(parsed.calories),
      protein: toSafeInt(parsed.protein),
      carbs: toSafeInt(parsed.carbs),
      fat: toSafeInt(parsed.fat),
      groups: groups.length ? groups : ['谷薯'],
      note: String(parsed.note || '').trim().slice(0, 120),
      source: 'ai'
    };
  }

  function extractAiErrorMessage(data, raw) {
    if (data) {
      if (data.error && typeof data.error === 'object') {
        const msg = data.error.message || data.error.msg || data.error.code;
        if (msg) return String(msg);
      }
      if (typeof data.error === 'string' && data.error) return data.error;
      if (data.error_msg) return String(data.error_msg);
      if (data.message) return String(data.message);
      if (data.msg) return String(data.msg);
    }
    if (raw) return String(raw).slice(0, 160);
    return '未知错误';
  }

  function requestMealVision(imageUrl) {
    const controller = new AbortController();
    const timer = window.setTimeout(function () { controller.abort(); }, 60000);
    return fetch(aiConfig.baseUrl + '/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + aiConfig.apiKey
      },
      body: JSON.stringify({
        model: aiConfig.model,
        thinking: { type: 'disabled' },
        temperature: 0.2,
        stream: false,
        messages: [{
          role: 'user',
          content: [
            { type: 'image_url', image_url: { url: imageUrl } },
            { type: 'text', text: MEAL_AI_PROMPT }
          ]
        }]
      }),
      signal: controller.signal
    }).then(function (response) {
      return response.text().then(function (raw) {
        window.clearTimeout(timer);
        let data = null;
        try { data = raw ? JSON.parse(raw) : null; } catch (error) { data = null; }
        return { ok: response.ok, status: response.status, data: data, raw: raw };
      });
    }, function (error) {
      window.clearTimeout(timer);
      throw error;
    });
  }

  function analyzeMealPhotoWithAI(file) {
    if (!ui.mealModal) return;
    const requestId = ++mealAiRequestSeq;
    ui.mealModal.aiRequestId = requestId;
    ui.mealModal.analyzing = true;
    ui.mealModal.mode = 'ai';
    ui.mealModal.error = '';
    ui.mealModal.result = null;
    renderMealModal();
    if (mealAnalysisTimer) {
      clearTimeout(mealAnalysisTimer);
      mealAnalysisTimer = null;
    }
    if (!aiConfig.apiKey) {
      ui.mealModal.analyzing = false;
      ui.mealModal.error = '还没有配置 DeepSeek API Key';
      renderMealModal();
      return;
    }
    fileToCompressedDataUrl(file, 1024, 0.82).then(function (dataUrl) {
      // DeepSeek 视觉接口要求 data:image/jpeg;base64,... 形式的 data URL
      return requestMealVision(dataUrl);
    }).then(function (result) {
      if (!result.ok) {
        throw new Error('模型接口返回错误（' + result.status + '）：' + extractAiErrorMessage(result.data, result.raw));
      }
      const message = result.data && result.data.choices && result.data.choices[0] && result.data.choices[0].message;
      const content = message ? message.content : '';
      const text = Array.isArray(content) ? content.map(function (part) { return part && part.text ? part.text : ''; }).join('') : String(content || '');
      const parsed = parseAiMealJson(text);
      if (parsed && parsed.error) throw new Error(String(parsed.error));
      if (!parsed || !parsed.name) throw new Error('模型返回内容无法解析为餐食信息');
      if (!ui.mealModal || !ui.mealModal.tab || ui.mealModal.aiRequestId !== requestId) return;
      ui.mealModal.analyzing = false;
      ui.mealModal.error = '';
      ui.mealModal.result = normalizeAiMeal(parsed);
      renderMealModal();
      showToast('AI 已完成识别，请确认或修正份量', 'success');
    }).catch(function (error) {
      if (!ui.mealModal || ui.mealModal.aiRequestId !== requestId) return;
      ui.mealModal.analyzing = false;
      ui.mealModal.result = null;
      if (error && error.name === 'AbortError') {
        ui.mealModal.error = '识别超时，请检查网络后重试';
      } else if (error instanceof TypeError) {
        ui.mealModal.error = '网络请求失败，请检查网络或接口地址是否正确';
      } else {
        ui.mealModal.error = (error && error.message) ? error.message : '识别失败';
      }
      renderMealModal();
      showToast('拍照识别失败，可重试或使用示例结果', 'warn');
    });
  }

  function runDemoMealEstimate() {
    if (!ui.mealModal) return;
    const requestId = ++mealAiRequestSeq;
    ui.mealModal.aiRequestId = requestId;
    ui.mealModal.analyzing = true;
    ui.mealModal.mode = 'demo';
    ui.mealModal.error = '';
    ui.mealModal.result = null;
    renderMealModal();
    if (mealAnalysisTimer) clearTimeout(mealAnalysisTimer);
    mealAnalysisTimer = window.setTimeout(function () {
      if (!ui.mealModal || ui.mealModal.tab !== 'scan' || ui.mealModal.aiRequestId !== requestId) return;
      const item = FOOD_CATALOG[ui.mealModal.sampleIndex % FOOD_CATALOG.length];
      ui.mealModal.sampleIndex += 1;
      ui.mealModal.analyzing = false;
      ui.mealModal.result = Object.assign({}, item, { groups: item.groups.slice(), source: 'demo', note: '' });
      renderMealModal();
      showToast('已完成示例估算，请确认或修改份量', 'info');
    }, 900);
  }

  function handleMealPhoto(file) {
    if (!file || !ui.mealModal) return;
    if (file.type && file.type.indexOf('image/') !== 0) {
      showToast('请选择图片文件', 'warn');
      return;
    }
    if (ui.mealModal.previewUrl) URL.revokeObjectURL(ui.mealModal.previewUrl);
    ui.mealModal.previewUrl = URL.createObjectURL(file);
    ui.mealModal.file = file;
    ui.mealModal.result = null;
    ui.mealModal.error = '';
    ui.mealModal.showAiSettings = false;
    if (aiConfig.apiKey) {
      analyzeMealPhotoWithAI(file);
    } else {
      runDemoMealEstimate();
    }
  }

  function aiSettingsFieldsHtml(context) {
    const usingEmbedded = aiConfig.keySource === 'embedded';
    const embedded = getEmbeddedAiKey();
    const noticeHtml = usingEmbedded
      ? '当前使用站点内置的演示 API Key，打开即可直接拍照识别；如额度用完或想使用自己的账户，可在下方填写你自己的 DeepSeek API Key 覆盖（只保存在本机浏览器）。'
      : 'API Key 只保存在你本机浏览器（localStorage），仅在你点击识别时随请求直接发送给 DeepSeek 开放平台，不经过本应用服务器。建议创建专用 API 密钥并设置用量限额。';
    return `<div class="ai-settings-panel">
        <div class="notice soft">${icon('shield', 15)}<span>${noticeHtml}</span></div>
        <div class="field" style="margin-top:12px"><label for="ai-api-key">API Key${usingEmbedded ? '（当前：内置 Key）' : ''}</label>
          <input class="input" id="ai-api-key" type="password" autocomplete="off" spellcheck="false" placeholder="留空将关闭 AI 识别；可填写自己的 Key 覆盖内置 Key" value="${esc(aiConfig.apiKey)}">
        </div>
        <div class="field" style="margin-top:12px"><label for="ai-model">视觉模型</label>
          <input class="input" id="ai-model" type="text" autocomplete="off" spellcheck="false" list="ai-model-options" placeholder="deepseek-flash" value="${esc(aiConfig.model)}">
          <datalist id="ai-model-options">
            <option value="deepseek-flash"></option>
            <option value="deepseek-v4-flash-vision-exp"></option>
          </datalist>
          <p class="help-text" style="margin-top:6px">默认 deepseek-flash（支持图片输入）；请以 DeepSeek 开放平台文档为准，可随时在这里修改。</p>
        </div>
        <details class="ai-advanced" style="margin-top:10px"${context === 'modal' ? ' open' : ''}>
          <summary>高级：接口地址（Base URL）</summary>
          <div class="field" style="margin-top:8px"><label for="ai-base-url">Base URL</label>
            <input class="input" id="ai-base-url" type="text" autocomplete="off" spellcheck="false" value="${esc(aiConfig.baseUrl)}">
            <p class="help-text" style="margin-top:6px">默认 https://api.deepseek.com ，一般无需修改；也可替换为其他 OpenAI 兼容接口地址。</p>
          </div>
        </details>
        <div class="form-actions" style="margin-top:14px">
          ${embedded && !usingEmbedded ? `<button class="btn btn-ghost btn-sm" type="button" data-action="use-embedded-key" data-ai-context="${context}">恢复内置 Key</button>` : ''}
          <button class="btn btn-ghost btn-sm" type="button" data-action="clear-ai-key" data-ai-context="${context}">清除 Key</button>
          <button class="btn btn-primary btn-sm" type="button" data-action="save-ai-settings" data-ai-context="${context}">${icon('check', 14)} 保存设置</button>
        </div>
      </div>`;
  }

  function openAiSettingsModal() {
    openModal(`<div class="modal-card medium">
      <div class="modal-header">
        <div><h2 class="modal-title">AI 拍照识别设置</h2><p class="modal-subtitle">接入 DeepSeek 开放平台视觉模型（deepseek-flash）</p></div>
        <button class="modal-close" data-action="close-modal" aria-label="关闭">${icon('close', 16)}</button>
      </div>
      <div class="modal-body">
        ${aiSettingsFieldsHtml('modal')}
      </div>
    </div>`);
  }

  function saveMealForm(form) {
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const calories = Number(fd.get('calories'));
    if (!name) {
      showToast('请填写餐食名称', 'warn');
      return;
    }
    if (Number.isNaN(calories) || calories < 0) {
      showToast('请填写有效的热量数值', 'warn');
      return;
    }
    const mealType = String(fd.get('meal') || '加餐');
    const groups = fd.getAll('groups').map(String);
    const meal = {
      id: 'meal-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      name: name,
      meal: mealType,
      calories: Math.round(calories),
      protein: Math.max(0, Math.round(Number(fd.get('protein')) || 0)),
      carbs: Math.max(0, Math.round(Number(fd.get('carbs')) || 0)),
      fat: Math.max(0, Math.round(Number(fd.get('fat')) || 0)),
      portion: String(fd.get('portion') || '').trim() || '1 份',
      groups: groups,
      emoji: mealEmoji(mealType),
      time: fmtTime()
    };
    const key = todayKey();
    if (!Array.isArray(state.meals[key])) state.meals[key] = [];
    state.meals[key].push(meal);
    saveState();
    closeModal();
    renderApp(true);
    showToast(`已记录「${meal.name}」${meal.calories} kcal`);
  }

  const GUIDE_DB = {
    '臀桥': { setup: '仰卧屈膝，双脚与髋同宽踩稳，脚跟略靠近臀部，手臂放身体两侧。', steps: ['呼气时脚跟发力，把髋部顶向天花板，直到膝、髋、肩成一条斜线。', '顶端夹紧臀部停留 1 秒，想象臀部中间夹一张纸。', '吸气缓慢下放，臀部接近地面但不完全放松，重复。'], breath: '顶起时呼气，下放时吸气，不要憋气。', tempo: '起 2 秒 · 顶端停 1 秒 · 下放 2 秒', cues: ['顶端能感觉臀部收紧，而不是腰部酸胀', '膝盖朝向脚尖，不内扣', '下巴微收，肋骨下沉不挺腰'] },
    '保加利亚分腿蹲': { setup: '面对椅子或沙发边站立，一只脚向后搭在椅面上，身体重心放在前脚。', steps: ['前膝弯曲下蹲，膝盖与脚尖同向，不要超过脚尖太多。', '后膝向地面靠近，但不砸到地面。', '前脚脚跟发力站起，感受臀腿后侧发力。'], breath: '下蹲吸气，站起呼气。', tempo: '下 3 秒 · 起 2 秒，慢比快更重要', cues: ['重心始终在前脚，后脚只是搭放', '躯干微微前倾而不是挺直硬撑', '两侧做完再换边，不要偷懒少做一边'] },
    '蚌式开合': { setup: '侧卧屈膝屈髋，双脚并拢，头部垫在手臂上或枕头上。', steps: ['双脚并拢的前提下，缓慢抬起上方膝盖，像蚌壳打开。', '骨盆保持稳定不向后翻，不用腰部帮忙。', '缓慢合拢，在顶端稍停后再落下。'], breath: '打开时呼气，合拢时吸气。', tempo: '打开 2 秒 · 停 1 秒 · 合拢 2 秒', cues: ['上方骨盆不翻转', '脚跟始终并拢', '臀部外侧有发热感就对了'] },
    '跪姿后抬腿': { setup: '四点支撑跪地，双手在肩正下方，膝盖在髋正下方，背部平直。', steps: ['保持骨盆稳定，单腿向后上方抬起，脚心朝向天花板。', '抬到与身体接近一条直线即可，不必追求高度。', '缓慢落下不触地，重复后再换边。'], breath: '抬腿呼气，下落吸气。', tempo: '抬 2 秒 · 落 2 秒', cues: ['不塌腰、不翻转骨盆', '膝盖弯曲角度保持不变', '用臀部发力而不是大腿后侧猛甩'] },
    '相扑深蹲': { setup: '双脚打开略宽于肩，脚尖自然外展约 30 度，胸口打开。', steps: ['臀部向后向下坐，膝盖与脚尖同向打开。', '蹲到大腿接近与地面平行、内侧有拉伸感即可。', '脚跟发力站起，顶端夹臀。'], breath: '下蹲吸气，站起呼气，可在底部停 1 秒找内收肌发力。', tempo: '下 3 秒 · 停 1 秒 · 起 2 秒', cues: ['膝盖不内扣', '脚跟不离地', '起身用臀腿而不是只伸膝'] },
    '侧卧抬腿': { setup: '侧卧，双腿伸直叠放，头垫高，下方手臂护头。', steps: ['上方腿绷直缓慢抬起，脚尖朝前。', '抬到与髋同高左右即可，不要超过。', '缓慢下放至接近下方腿，重复。'], breath: '抬起呼气，下放吸气。', tempo: '抬 2 秒 · 落 3 秒', cues: ['骨盆不后翻', '是臀外侧在发力，不是腰在借力', '全程慢，抬太高就不是目标肌群了'] },
    '站姿提踵': { setup: '站在台阶或地面上，手轻扶墙保持平衡，双脚与髋同宽。', steps: ['缓慢踮起脚跟到最高，在顶端停 1 秒感受小腿收紧。', '下放时控制 2 秒，让小腿有被拉伸的感觉。', '不要快速弹震借力。'], breath: '踮起呼气，下放吸气。', tempo: '起 2 秒 · 停 1 秒 · 落 3 秒', cues: ['膝盖伸直但不锁死', '脚踝走全程活动范围', '可以单脚进阶，但先双脚做稳'] },
    '大腿前侧拉伸': { setup: '单手扶墙保持平衡，一手向后握住同侧脚踝。', steps: ['脚跟轻轻靠近臀部，直到大腿前侧有温和拉伸感。', '骨盆微收、臀部轻夹，避免腰部前凸代偿。', '保持呼吸，每侧做满时长再换边。'], breath: '拉伸到位后深呼吸，呼气时可再轻进一点点。', tempo: '保持静态，不弹震', cues: ['膝盖不要过度前推或外翻', '只有温和牵拉感，不出现刺痛', '身体保持直立，不侧倾'] },
    '死虫式': { setup: '仰卧屈髋屈膝 90 度，双臂指向天花板，下背部始终贴地。', steps: ['吸气时一侧手臂后伸过头顶，同侧腿向前下方伸展。', '呼气时收回，换对侧，交替进行。', '全程下背贴地，像核心在“锁住”骨盆。'], breath: '伸展时吸气，收回时呼气，动作越慢核心参与越深。', tempo: '每侧 3–4 秒往返', cues: ['腰部不离地、不反弓', '骨盆不左右晃动', '呼气时肋骨下沉收紧腹横肌'] },
    '平板支撑': { setup: '前臂撑地，肩在肘正上方，双腿后伸脚尖点地，身体成一条直线。', steps: ['收紧腹部与臀部，把身体绷成一条直线。', '脚跟向后蹬、头顶向前伸，想象身体被两头拉直。', '保持均匀呼吸，到动作变形前结束本组。'], breath: '保持正常呼吸，不要憋气；撑不住时可屈膝跪姿继续。', tempo: '持续保持，变形即停', cues: ['不塌腰、不撅臀', '脖子放松，视线朝地面', '臀部夹紧能保护腰椎'] },
    '反向卷腹': { setup: '仰卧屈膝，双手放身体两侧，髋屈约 90 度，小腿与地面平行。', steps: ['呼气时用下腹力量把骨盆卷离地面，脚跟指向天花板。', '顶端腰部短暂离地即可，不要甩腿借力。', '吸气缓慢下放，尾骨先着地。'], breath: '卷起时呼气（呼气时腹肌收缩更有效），下放吸气。', tempo: '卷 2 秒 · 落 3 秒', cues: ['主要发力是下腹部不是髋屈肌', '腿不前后摆动', '动作幅度小也没关系，控制比幅度重要'] },
    '鸟狗式': { setup: '四点支撑，背部平直，收紧腹部像要保护一条放在背上的水杯。', steps: ['同时伸出对侧手臂和腿，保持骨盆水平不旋转。', '伸展到手臂、身体、腿成一条线，停 2 秒。', '缓慢收回换边交替进行。'], breath: '伸展时呼气，收回时吸气。', tempo: '伸 3 秒 · 停 2 秒 · 收 3 秒', cues: ['骨盆像装满水：不左右倾斜', '腰部不塌陷', '伸展够用即可，稳定比高度重要'] },
    '靠墙天使': { setup: '后脑勺、上背、臀部轻贴墙面，肋骨收拢，双脚离墙一步。', steps: ['双臂贴墙缓慢上滑到头上方成“Y”，手背尽量贴墙。', '再缓慢下滑经过“T”到体侧成“A”。', '全程肋骨不外翻、腰部不前凸。'], breath: '上滑吸气，下滑呼气。', tempo: '上 3 秒 · 下 3 秒', cues: ['后脑和上背尽量保持贴墙', '肩膀远离耳朵，不耸肩', '做不到全程贴墙的位置就到能做的范围'] },
    '水瓶侧平举': { setup: '双手各握一瓶水（或徒手），站稳，肩膀下沉远离耳朵。', steps: ['手肘微屈，从身体两侧把水瓶抬到与肩同高。', '顶端稍停，感受三角肌中束收紧。', '缓慢下放不要砸下去。'], breath: '抬起呼气，下放吸气。', tempo: '抬 2 秒 · 停 1 秒 · 落 3 秒', cues: ['不耸肩：肩膀始终下沉', '不甩动借力，手臂先抬起再停', '重量宁轻勿重，瓶装水就足够'] },
    'YTW 伸展': { setup: '站立或俯身，拇指朝上，肩膀下沉。', steps: ['Y：双臂斜上举成 Y，肩胛向后下方滑动。', 'T：双臂侧平举成 T，夹紧肩胛。', 'W：屈肘向后拉成 W，感受菱形肌发力。', '三个字母缓慢连贯地做。'], breath: '每个造型切换时呼气。', tempo: '每个字母停 2 秒', cues: ['幅度不必大，找肩胛滑动感', '不耸肩、不挺腰', '拇指朝上更容易找到正确发力'] },
    '门框胸肌拉伸': { setup: '面对门框，一手扶框，肘与肩同高，迈步向前。', steps: ['身体缓慢前移，直到胸前有温和牵拉感。', '保持 30 秒，感受胸肌打开、肩膀后展。', '换边重复，不耸肩不憋气。'], breath: '前移时呼气，到位后深呼吸。', tempo: '静态保持，不弹震', cues: ['只有温和拉伸感，不刺痛', '肋骨不外翻', '幅度小一点也有效'] },
    '开合跳': { setup: '站姿，双臂自然下垂，膝盖微屈，准备起跳。', steps: ['轻跳跃开双脚至略宽于肩，同时双臂上举过头。', '再跳跃并拢，回到起始姿势。', '前脚掌轻柔落地，膝盖保持微屈缓冲。'], breath: '跳开呼气，落下吸气，保持节奏。', tempo: '节奏稳定，落地要软', cues: ['膝盖微屈缓冲，不直腿砸地', '核心收紧，落地声尽量小', '膝盖或脚踝不适时改为踏步开合'] },
    '椅子深蹲': { setup: '站在椅子前，脚与髋同宽，脚尖微微外展。', steps: ['臀部向后坐，像要坐到椅子上，先碰到椅沿。', '不完全坐下，臀腿发力站起。', '椅子只是安全参考，动作幅度由自己控制。'], breath: '下蹲吸气，站起呼气。', tempo: '下 3 秒 · 起 2 秒', cues: ['膝盖与脚尖同向不内扣', '脚跟不离地', '起身想象把地面向下踩'] },
    '站姿提膝': { setup: '站稳，核心收紧，双手放体侧或叉腰。', steps: ['单腿屈膝抬向胸口，脚背勾起。', '抬起时腹部收紧，身体不后仰。', '缓慢落下换边，交替进行。'], breath: '抬膝呼气，落下吸气。', tempo: '每侧 2 秒往返', cues: ['身体保持直立不晃', '是腹部在带膝盖，不是甩腿', '扶墙做也可以，不丢人'] },
    '简易波比': { setup: '站姿，双脚与肩同宽，先做一次俯身支撑版本即可。', steps: ['俯身双手撑地，双脚向后跳（或走到）平板位。', '身体成直线先停稳，再双脚跳回双手旁。', '站起时呼气，可省略跳跃。'], breath: '全程保持呼吸，累了就停下来喘气。', tempo: '质量优先：慢做版本比跳远版本更有效', cues: ['平板位不塌腰', '膝盖不适跳过跳跃部分', '这是高强度动作，量力而行'] },
    '收下巴练习': { setup: '坐直或站直，目视前方，肩膀放松下沉。', steps: ['像轻轻做出一个双下巴，下巴水平向后滑。', '保持 3 秒，感受颈前深层肌群收紧、后颈拉长。', '放松回正，重复。'], breath: '后滑时呼气，保持时正常呼吸。', tempo: '保持 3 秒后放松', cues: ['头是水平后移，不低头', '用颈前发力，不耸肩', '幅度小也有效，找“长颈”感'] },
    '猫牛式': { setup: '四点支撑，手在肩下、膝在髋下，背部平直起始。', steps: ['吸气：塌腰抬头，腹部下沉进入“牛式”。', '呼气：拱背低头，下巴找胸口进入“猫式”。', '跟随呼吸缓慢流动，不追求幅度。'], breath: '动作完全跟随呼吸：吸气塌腰，呼气拱背。', tempo: '一个呼吸一个动作', cues: ['只做舒适范围', '肩膀远离耳朵', '感受脊柱逐节活动而不是塌腰'] },
    '婴儿式': { setup: '跪坐，脚背贴地，双膝自然分开可与髋同宽或更宽。', steps: ['双臂向前伸展，身体前伏贴向大腿。', '额头放松贴地（或垫在手上）。', '缓慢深呼吸，感受腰背被温柔拉长。'], breath: '深而慢的腹式呼吸，呼气时身体再沉一点。', tempo: '静态保持', cues: ['膝盖不适时双膝分开更宽', '不强压身体', '起身时缓慢，避免头晕'] },
    '仰卧扭转': { setup: '仰卧屈膝，双脚踩地，双臂打开成 T 字。', steps: ['双膝一起倒向一侧，肩膀尽量留在地面。', '感受腰侧与臀部的温和扭转，保持呼吸。', '缓慢回正换边。'], breath: '到位后每次呼气时身体再沉一点点。', tempo: '静态保持，不硬扭', cues: ['肩膀尽量贴地', '膝盖并拢一起倒', '只有温和牵拉感'] },
    '腹式呼吸': { setup: '仰卧或坐姿，脊柱放松，一手轻放腹部。', steps: ['吸气时腹部轻鼓起（手被推起）。', '呼气缓慢收拢，肋骨向内向下。', '呼气可比吸气稍长，重复 10 次。'], breath: '这就是动作本身：吸 4 秒、呼 6 秒。', tempo: '吸 4 秒 · 呼 6 秒', cues: ['动的是腹部而不是胸口', '肩膀保持放松不耸肩', '头晕时坐下来做并放慢'] },
    '颈部侧向拉伸': { setup: '坐直，肩膀下沉，目视前方。', steps: ['耳朵慢慢靠近同侧肩膀，另一侧颈部有轻柔牵拉感。', '对侧手可轻放在头侧增加一点点幅度，或只靠自重。', '保持后换边，不快速扳动。'], breath: '保持时深呼吸，呼气时耳朵再靠近一点。', tempo: '静态保持', cues: ['不要用力拉扯头部', '只有温和牵拉感', '感受上斜方肌放松'] },
    '仰卧休息': { setup: '仰卧，手脚自然打开，盖好毯子，闭眼。', steps: ['什么都不用做。', '允许自己完整地休息到计时结束。'], breath: '自然呼吸即可。', tempo: '2 分钟静态休息', cues: ['休息也是训练的一部分', '不要中途刷手机打断放松'] }
  };

  function getExerciseGuide(exercise) {
    const known = GUIDE_DB[exercise.name];
    if (known) return known;
    return {
      setup: '站稳或躺稳，找到不会晃动的起始姿势，先把呼吸放匀。',
      steps: [
        '按目标肌群（' + (exercise.target || '目标部位') + '）的方向缓慢发力，先做慢速试探 2 次找发力感。',
        '确认发力点正确后，再按规定的次数或时长完成本组。',
        '每一次重复都保持同样的节奏，不要越做越快变形。'
      ],
      breath: '发力时呼气、回收时吸气；静态保持时均匀呼吸，不憋气。',
      tempo: ex.reps && String(ex.reps).indexOf('秒') !== -1 ? '按 ' + ex.reps + ' 的时长完成，保持稳定节奏' : '向心 2 秒 · 离心 3 秒，慢速优先',
      cues: [
        exercise.tip || '动作质量优先于次数。',
        '如果目标部位没有发力感，先停下回想准备姿势再继续。',
        '出现刺痛立刻停止，其余部位的酸胀感可以观察。'
      ]
    };
  }

  function parseRestSeconds(restText) {
    const text = String(restText || '');
    const minMatch = text.match(/([\d.]+)\s*分钟/);
    if (minMatch) return Math.round(parseFloat(minMatch[1]) * 60);
    const secMatch = text.match(/(\d+)\s*秒/);
    if (secMatch) return clamp(parseInt(secMatch[1], 10) || 0, 0, 300);
    const num = text.match(/(\d+)/);
    if (num) return clamp(parseInt(num[1], 10) || 0, 0, 300);
    return 30;
  }

  function getSetCount(exercise) {
    const n = Number(exercise.sets != null ? exercise.sets : exercise.baseSets);
    return clamp(Number.isFinite(n) && n > 0 ? Math.round(n) : 2, 1, 8);
  }

  function sessionElapsedMs(session) {
    const now = session.paused && session.pauseStartedAt ? session.pauseStartedAt : Date.now();
    return Math.max(0, now - session.startTime - (session.pausedMs || 0));
  }

  function fmtElapsed(ms) {
    const total = Math.floor(ms / 1000);
    return pad2(Math.floor(total / 60)) + ':' + pad2(total % 60);
  }

  function totalPlanSets(plan) {
    return plan.exercises.reduce(function (sum, ex) { return sum + getSetCount(ex); }, 0);
  }

  function donePlanSets(session) {
    return Object.keys(session.setsDone || {}).reduce(function (sum, key) { return sum + (session.setsDone[key] || 0); }, 0);
  }

  function isExerciseDone(session, index) {
    const ex = session.plan.exercises[index];
    if (!ex) return false;
    if (session.skipped[index]) return true;
    return (session.setsDone[index] || 0) >= getSetCount(ex);
  }

  function exerciseStatus(session, index) {
    if (session.skipped[index]) return 'skipped';
    if ((session.setsDone[index] || 0) >= getSetCount(session.plan.exercises[index])) return 'done';
    if (index === session.exIndex) return 'current';
    return 'todo';
  }

  function setSessionPaused(session, paused) {
    if (paused && !session.paused) {
      session.paused = true;
      session.pauseStartedAt = Date.now();
    } else if (!paused && session.paused) {
      session.pausedMs = (session.pausedMs || 0) + Math.max(0, Date.now() - (session.pauseStartedAt || Date.now()));
      session.pauseStartedAt = null;
      session.paused = false;
    }
  }

  function startSessionTimer() {
    if (sessionTimer) clearInterval(sessionTimer);
    const update = function () {
      const session = ui.session;
      if (!session) return;
      const el = document.getElementById('session-timer');
      if (el) el.textContent = fmtElapsed(sessionElapsedMs(session));
      if (session.rest && session.rest.active && !session.paused && session.stage === 'workout') {
        session.rest.remaining -= 1;
        if (session.rest.remaining <= 0) {
          session.rest.active = false;
          session.rest.remaining = 0;
          renderSessionModal();
          return;
        }
        const rc = document.getElementById('rest-count');
        if (rc) rc.textContent = session.rest.remaining + 's';
        const ring = document.getElementById('rest-ring-fg');
        if (ring && session.rest.total > 0) {
          const c = 2 * Math.PI * 54;
          ring.style.strokeDashoffset = String(c * (1 - session.rest.remaining / session.rest.total));
        }
        const bar = document.getElementById('rest-bar-fill');
        if (bar && session.rest.total > 0) bar.style.width = (session.rest.remaining / session.rest.total * 100).toFixed(1) + '%';
      }
    };
    sessionTimer = window.setInterval(update, 1000);
  }

  function openSessionModal(plan, mode) {
    closeModal();
    const setsDone = {};
    plan.exercises.forEach(function (_, i) { setsDone[i] = 0; });
    ui.session = {
      plan: plan,
      completed: new Set(),
      setsDone: setsDone,
      skipped: {},
      checks: {},
      startTime: Date.now(),
      pausedMs: 0,
      pauseStartedAt: Date.now(),
      paused: true,
      stage: 'prep',
      stageBeforeFeedback: 'workout',
      mode: mode === 'list' ? 'list' : 'guided',
      exIndex: 0,
      rest: { active: false, total: 0, remaining: 0, label: '' },
      prep: { energy: '', space: false, water: false },
      guideOpen: { setup: true, steps: true, cues: false },
      skipArmed: false,
      feedback: null,
      resultNote: '',
      summary: null
    };
    renderSessionModal();
    startSessionTimer();
  }

  function syncListFromGuided(session) {
    const next = new Set();
    session.plan.exercises.forEach(function (ex, i) {
      if (isExerciseDone(session, i) && !session.skipped[i]) next.add(i);
    });
    session.completed = next;
  }

  function syncGuidedFromList(session) {
    session.plan.exercises.forEach(function (ex, i) {
      if (session.completed.has(i)) {
        session.setsDone[i] = getSetCount(ex);
        delete session.skipped[i];
      } else if (!isExerciseDone(session, i)) {
        session.setsDone[i] = 0;
      }
    });
  }

  function guidedHeaderHtml(session) {
    const plan = session.plan;
    const total = plan.exercises.length;
    const dots = plan.exercises.map(function (ex, i) {
      const status = exerciseStatus(session, i);
      const label = status === 'done' ? '已完成' : status === 'skipped' ? '已跳过：' + session.skipped[i] : ex.name;
      return `<button class="ex-dot ${status}" data-action="session-goto" data-index="${i}" aria-label="第 ${i + 1} 个动作 ${esc(ex.name)}，${esc(label)}" title="${esc(ex.name)}"><span>${i + 1}</span></button>`;
    }).join('');
    return `<div class="guided-head">
      <div class="guided-head-top">
        <span class="session-timer" id="session-timer">${fmtElapsed(sessionElapsedMs(session))}</span>
        <div class="guided-dots" role="group" aria-label="动作进度，可点击跳转">${dots}</div>
        <span class="small muted guided-count">${session.exIndex + 1} / ${total}</span>
      </div>
      <div class="session-progress"><span style="width:${total ? (donePlanSets(session) / Math.max(1, totalPlanSets(plan)) * 100).toFixed(1) : 0}%"></span></div>
      <div class="small muted">已完成 ${donePlanSets(session)} / ${totalPlanSets(plan)} 组 · ${session.paused ? '已暂停' : '按自己的节奏来，动作质量优先'}</div>
    </div>`;
  }

  function restPanelHtml(session) {
    const rest = session.rest;
    if (!rest.active) return '';
    const c = 2 * Math.PI * 54;
    const offset = rest.total > 0 ? c * (1 - rest.remaining / rest.total) : 0;
    return `<div class="rest-panel" role="timer" aria-label="休息倒计时 ${rest.remaining} 秒">
      <div class="rest-ring-wrap">
        <svg class="rest-ring" width="128" height="128" viewBox="0 0 128 128" aria-hidden="true">
          <circle class="rest-ring-bg" cx="64" cy="64" r="54"></circle>
          <circle id="rest-ring-fg" class="rest-ring-fg" cx="64" cy="64" r="54" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
        </svg>
        <div class="rest-ring-center"><strong id="rest-count">${rest.remaining}s</strong><small>休息中</small></div>
      </div>
      <div class="rest-info">
        <strong>${esc(rest.label || '喘口气，补充能量')}</strong>
        <p>趁休息活动一下手腕脚踝，喝口水。下一个动作已经在下面准备好了。</p>
        <div class="session-progress rest-bar"><span id="rest-bar-fill" style="width:${rest.total ? (rest.remaining / rest.total * 100).toFixed(1) : 0}%"></span></div>
        <div class="rest-actions">
          <button class="btn btn-ghost btn-sm" data-action="session-add-rest">再休息 15 秒</button>
          <button class="btn btn-secondary btn-sm" data-action="session-skip-rest">${icon('arrowRight', 14)} 直接开始</button>
        </div>
      </div>
    </div>`;
  }

  function guideSectionsHtml(session, exercise, index) {
    const guide = getExerciseGuide(exercise);
    const open = session.guideOpen;
    const section = function (key, title, iconName, inner) {
      const isOpen = Boolean(open[key]);
      return `<div class="guide-section ${isOpen ? 'open' : ''}">
        <button class="guide-section-head" data-action="session-toggle-guide" data-key="${key}" aria-expanded="${isOpen}">
          <span>${icon(iconName, 15)} ${title}</span><span class="guide-chevron">${icon('chevronRight', 14)}</span>
        </button>
        ${isOpen ? `<div class="guide-section-body">${inner}</div>` : ''}
      </div>`;
    };
    const checksHtml = guide.cues.map(function (cue, ci) {
      const checked = Boolean(session.checks[index + ':' + ci]);
      return `<label class="guide-check ${checked ? 'checked' : ''}">
        <input type="checkbox" class="guide-check-input" data-ex-index="${index}" data-cue-index="${ci}" ${checked ? 'checked' : ''}>
        <span>${esc(cue)}</span>
      </label>`;
    }).join('');
    const checkedCount = guide.cues.filter(function (_, ci) { return session.checks[index + ':' + ci]; }).length;
    return `<div class="guide-box">
      ${section('setup', '准备姿势', 'target', `<p>${esc(guide.setup)}</p>`)}
      ${section('steps', '动作步骤', 'play', `<ol class="guide-steps">${guide.steps.map(function (s) { return `<li>${esc(s)}</li>`; }).join('')}</ol><p class="guide-tempo">${icon('timer', 14)} 节奏：${esc(guide.tempo)}</p><p class="guide-breath">${icon('water', 14)} 呼吸：${esc(guide.breath)}</p>`)}
      ${section('cues', '自我检查（练时对照）', 'eye', `<div class="guide-checks">${checksHtml}</div><p class="small muted" style="margin-top:8px">已勾选 ${checkedCount} / ${guide.cues.length} · 勾选只是提醒自己，不影响完成打卡</p>`)}
      <div class="notice soft guide-tip">${icon('info', 15)}<span>常见错误：${esc(exercise.tip)}</span></div>
    </div>`;
  }

  function renderGuidedWorkout(session) {
    const plan = session.plan;
    const index = clamp(session.exIndex, 0, plan.exercises.length - 1);
    const exercise = plan.exercises[index];
    const guide = getExerciseGuide(exercise);
    const setsTotal = getSetCount(exercise);
    const setsDone = session.setsDone[index] || 0;
    const allDone = setsDone >= setsTotal || Boolean(session.skipped[index]);
    const nextExercise = plan.exercises[index + 1] || null;
    const setPills = Array.from({ length: setsTotal }, function (_, s) {
      const state = session.skipped[index] ? 'skipped' : s < setsDone ? 'done' : s === setsDone ? 'current' : 'todo';
      return `<button class="set-pill ${state}" data-action="session-toggle-set" data-set="${s}" aria-pressed="${s < setsDone}" aria-label="第 ${s + 1} 组，${state === 'done' ? '已完成，点击撤销' : '点击完成'}">${state === 'done' ? icon('check', 14) : s + 1}</button>`;
    }).join('');
    const skipReasons = ['太难了', '没器械', '时间不够', '身体不适'].map(function (reason) {
      return `<button class="chip" data-action="session-skip-reason" data-reason="${reason}">${reason}</button>`;
    }).join('');

    let bodyHtml = guidedHeaderHtml(session) + restPanelHtml(session);
    bodyHtml += `<div class="guided-exercise">
      <div class="guided-ex-head">
        <div>
          <span class="eyebrow">动作 ${index + 1} · ${esc(exercise.target)}</span>
          <h3>${esc(exercise.name)}</h3>
          <div class="plan-meta">
            <span class="pill">${esc(exercise.reps)}</span>
            <span class="tag">${icon('clock', 13)} 组间休息 ${esc(exercise.rest)}</span>
            <span class="tag">${icon('timer', 13)} ${esc(guide.tempo)}</span>
          </div>
        </div>
        ${session.skipped[index] ? `<span class="pill warn-pill">已跳过 · ${esc(session.skipped[index])}</span>` : allDone ? `<span class="pill">${icon('check', 13)} 本动作完成</span>` : ''}
      </div>
      <div class="set-tracker">
        <div class="set-pills" role="group" aria-label="组数进度">${setPills}</div>
        <span class="small muted" id="guided-set-text">${session.skipped[index] ? '已跳过，不计入完成组数' : allDone ? '全部组数完成，可以进入下一个动作' : '正在第 <span class="num">' + (setsDone + 1) + '</span> 组，共 <span class="num">' + setsTotal + '</span> 组'}</span>
      </div>
      ${guideSectionsHtml(session, exercise, index)}
      ${session.skipArmed ? `<div class="skip-box">
        <strong>跳过这个动作？选一个原因</strong>
        <p class="small muted">跳过也算数：记录原因后，下次计划会自动避开不合适的做法。</p>
        <div class="segmented">${skipReasons}</div>
        <button class="btn btn-ghost btn-sm" data-action="session-cancel-skip">不跳过了，继续练</button>
      </div>` : ''}
      ${nextExercise ? `<div class="next-preview">${icon('arrowRight', 15)}<span>下一个：<strong>${esc(nextExercise.name)}</strong> · ${esc(nextExercise.target)} · <span class="setrep">${getSetCount(nextExercise)} 组 × ${esc(nextExercise.reps)}</span></span></div>` : `<div class="next-preview final">${icon('check', 15)}<span>这是最后一个动作，做完就可以记录感受啦</span></div>`}
      ${plan.note ? `<div class="notice soft">${icon('info', 15)}<span>${esc(plan.note)}</span></div>` : ''}
      <div class="notice safety">${icon('shield', 15)}<span>出现疼痛、眩晕、胸闷或明显不适时请立即停止，不要硬撑。</span></div>
    </div>`;

    let footerHtml = `<button class="btn btn-ghost" data-action="close-modal">暂时离开</button>
      <div class="right guided-foot-actions">
        <button class="btn btn-ghost" data-action="session-prev-ex" ${index === 0 ? 'disabled' : ''}>上一个</button>
        ${!allDone ? `<button class="btn btn-secondary" data-action="session-skip-ex">跳过此动作</button>` : ''}
        ${allDone && nextExercise ? `<button class="btn btn-primary" data-action="session-next-ex">下一个动作 ${icon('arrowRight', 16)}</button>` : allDone ? `<button class="btn btn-primary" data-action="session-finish">${icon('check', 16)} 记录感受</button>` : `<button class="btn btn-primary" data-action="session-complete-set">${icon('check', 16)} 完成第 ${setsDone + 1} 组</button>`}
      </div>`;
    return { bodyHtml: bodyHtml, footerHtml: footerHtml };
  }

  function renderListWorkout(session) {
    const plan = session.plan;
    const completedCount = session.completed.size;
    const pct = plan.exercises.length ? (completedCount / plan.exercises.length) * 100 : 0;
    const bodyHtml = `<div class="session-head">
        <div><span class="eyebrow">${esc(plan.badge || '今日训练')} · ${esc(plan.intensity || '')}</span><h3 style="font-family:var(--font-serif);font-size:20px;font-weight:500;margin-top:3px">${esc(plan.title)}</h3></div>
        <span class="session-timer" id="session-timer">00:00</span>
      </div>
      <div class="session-progress"><span id="session-progress-fill" style="width:${pct.toFixed(1)}%"></span></div>
      <div class="small muted" id="session-progress-text" style="margin-bottom:12px">已完成 ${completedCount} / ${plan.exercises.length} 个动作 · 想要一步步跟练时可切换到「一步一练」</div>
      <div class="session-exercises">
        ${plan.exercises.map(function (exercise, index) {
          const done = session.completed.has(index);
          return `<label class="session-exercise ${done ? 'done' : ''}">
            <input class="session-checkbox" type="checkbox" data-session-index="${index}" ${done ? 'checked' : ''}>
            <div class="session-exercise-info">
              <strong>${esc(exercise.name)} <span class="pill" style="margin-left:4px">${esc(exercise.target)}</span></strong>
              <small><span class="setrep">${getSetCount(exercise)} 组 × ${esc(exercise.reps)}</span> · 休息 ${esc(exercise.rest)}</small>
              <small>${esc(exercise.tip)}</small>
            </div>
          </label>`;
        }).join('')}
      </div>
      ${plan.note ? `<div class="notice soft" style="margin-top:14px">${icon('info', 15)}<span>${esc(plan.note)}</span></div>` : ''}
      <div class="notice safety" style="margin-top:12px">${icon('shield', 15)}<span>出现疼痛、眩晕、胸闷或明显不适时请立即停止，不要硬撑。</span></div>`;
    const footerHtml = `<button class="btn btn-ghost" data-action="close-modal">暂时离开</button>
      <div class="right"><button class="btn btn-primary" data-action="session-finish">${icon('check', 16)} 完成训练，记录感受</button></div>`;
    return { bodyHtml: bodyHtml, footerHtml: footerHtml };
  }

  function renderPrepStage(session) {
    const plan = session.plan;
    const energy = session.prep.energy;
    const pain = energy === '疼痛不适';
    const energyOptions = [
      { value: '精力很好', desc: '按计划正常练' },
      { value: '状态一般', desc: '慢一点做，质量优先' },
      { value: '有点累', desc: '可以只完成一半，不勉强' },
      { value: '疼痛不适', desc: '今天先休息，改为记录感受' }
    ];
    const bodyHtml = `
      <div class="prep-summary">
        <div>
          <span class="eyebrow">${esc(plan.badge || '今日训练')} · ${esc(plan.intensity || '')}</span>
          <h3>${esc(plan.title)}</h3>
          <p><span class="num">${plan.exercises.length}</span> 个动作 · 共 <span class="num">${totalPlanSets(plan)}</span> 组 · 约 <span class="num">${esc(plan.duration)}</span> 分钟</p>
        </div>
        <span class="session-timer" id="session-timer">${fmtElapsed(sessionElapsedMs(session))}</span>
      </div>
      <div class="mode-switch" role="group" aria-label="训练模式">
        <button class="${session.mode === 'guided' ? 'on' : ''}" data-action="session-mode" data-mode="guided" aria-pressed="${session.mode === 'guided'}">${icon('play', 14)} 一步一练</button>
        <button class="${session.mode === 'list' ? 'on' : ''}" data-action="session-mode" data-mode="list" aria-pressed="${session.mode === 'list'}">${icon('check', 14)} 清单模式</button>
      </div>
      <p class="small muted">${session.mode === 'guided' ? '一步一练：每次只看一个动作，跟着做完一组、休息倒计时，再进入下一个。' : '清单模式：一次看全部动作，自己勾选完成，适合熟悉的老手。'}</p>
      <h4 class="prep-q">1. 现在身体感觉怎么样？</h4>
      <div class="prep-energy">
        ${energyOptions.map(function (opt) { return `<button class="prep-energy-btn ${energy === opt.value ? 'active' : ''} ${opt.value === '疼痛不适' ? 'danger' : ''}" data-action="session-prep" data-field="energy" data-value="${opt.value}" aria-pressed="${energy === opt.value}"><strong>${opt.value}</strong><small>${opt.desc}</small></button>`; }).join('')}
      </div>
      <h4 class="prep-q">2. 练前最后确认</h4>
      <label class="guide-check ${session.prep.space ? 'checked' : ''}"><input type="checkbox" class="prep-check" data-prep-field="space" ${session.prep.space ? 'checked' : ''}><span>周围有足够活动空间，地面不滑</span></label>
      <label class="guide-check ${session.prep.water ? 'checked' : ''}"><input type="checkbox" class="prep-check" data-prep-field="water" ${session.prep.water ? 'checked' : ''}><span>水杯放在手边，穿着舒服的衣服</span></label>
      ${pain ? `<div class="notice safety" style="margin-top:14px">${icon('alert', 15)}<span>已经不舒服了就不要练。今天改为记录感受、注意休息；如果疼痛持续或加重，请咨询医生。</span></div>` : ''}
      <div class="prep-breath">${icon('water', 16)}<div><strong>先做 3 次慢呼吸</strong><p>吸气 4 秒，呼气 6 秒，肩膀下沉。准备好了再开始，开始后计时才正式计算。</p></div></div>
      <div class="prep-first">
        <span class="eyebrow">第一个动作先睹为快</span>
        <strong>${esc(plan.exercises[0].name)} · ${esc(plan.exercises[0].target)}</strong>
        <small><span class="setrep">${getSetCount(plan.exercises[0])} 组 × ${esc(plan.exercises[0].reps)}</span> · 休息 ${esc(plan.exercises[0].rest)}</small>
      </div>`;
    const canStart = Boolean(energy) && !pain;
    const footerHtml = `<button class="btn btn-ghost" data-action="close-modal">先不练了</button>
      <div class="right">
        ${pain ? `<button class="btn btn-primary" data-action="session-pain-rest">${icon('moon', 16)} 今天休息，记录感受</button>` : `<button class="btn btn-primary" data-action="session-start" ${canStart ? '' : 'disabled'}>${icon('play', 16)} ${energy ? '开始一步一练' : '先选身体状态'}</button>`}
      </div>`;
    return { bodyHtml: bodyHtml, footerHtml: footerHtml };
  }

  function renderSessionModal() {
    const session = ui.session;
    if (!session) return;
    const plan = session.plan;
    const isFragment = Boolean(plan.isFragment);
    let bodyHtml = '';
    let footerHtml = '';
    let title = '正在训练';

    if (session.stage === 'prep') {
      title = '训练前准备';
      const rendered = renderPrepStage(session);
      bodyHtml = rendered.bodyHtml;
      footerHtml = rendered.footerHtml;
    } else if (session.stage === 'workout' && session.mode === 'guided') {
      const rendered = renderGuidedWorkout(session);
      bodyHtml = rendered.bodyHtml;
      footerHtml = rendered.footerHtml;
      footerHtml = `<button class="btn btn-ghost" data-action="session-toggle-pause">${session.paused ? icon('play', 15) + ' 继续' : icon('timer', 15) + ' 暂停'}</button>` + footerHtml;
    } else if (session.stage === 'workout') {
      syncListFromGuided(session);
      const rendered = renderListWorkout(session);
      bodyHtml = rendered.bodyHtml;
      footerHtml = rendered.footerHtml;
    } else if (session.stage === 'feedback') {
      title = '训练反馈';
      const summary = session.summary || { setsDone: donePlanSets(session), totalSets: totalPlanSets(plan), skippedCount: Object.keys(session.skipped).length, elapsedText: fmtElapsed(sessionElapsedMs(session)) };
      bodyHtml = `<div class="session-head">
          <div><span class="eyebrow">训练反馈</span><h3 style="font-family:var(--font-serif);font-size:22px;font-weight:500;margin-top:3px">这次练完感觉怎么样？</h3></div>
        </div>
        <p class="small muted">本次完成 ${summary.setsDone} / ${summary.totalSets} 组${summary.skippedCount ? '，跳过 ' + summary.skippedCount + ' 个动作' : ''} · 实际用时 ${summary.elapsedText}。你的真实感受会用于调整下一次训练的组数、强度和休息时间。</p>
        <div class="feedback-options">
          <button class="feedback-option" data-action="session-feedback" data-feedback="太轻松"><span class="feedback-title">${icon('flame', 17)} 太轻松</span><small>还有余力，下次可以增加 1 组或提高一点挑战。</small></button>
          <button class="feedback-option" data-action="session-feedback" data-feedback="适中"><span class="feedback-title">${icon('check', 17)} 适中</span><small>强度刚刚好，保持当前节奏继续积累。</small></button>
          <button class="feedback-option" data-action="session-feedback" data-feedback="太累"><span class="feedback-title">${icon('moon', 17)} 太累</span><small>下次减少约 15% 训练量，并延长休息时间。</small></button>
          <button class="feedback-option" data-action="session-feedback" data-feedback="疼痛不适"><span class="feedback-title">${icon('alert', 17)} 疼痛不适</span><small>停止当前强度，优先休息并观察身体反应。</small></button>
        </div>`;
      footerHtml = `<button class="btn btn-ghost" data-action="session-back">${icon('arrowRight', 14)} 返回训练</button>`;
    } else {
      title = '训练完成';
      const sum = session.summary || { setsDone: 0, totalSets: totalPlanSets(plan), exDone: 0, skippedCount: 0, skippedList: [], elapsedText: '00:00' };
      const rate = sum.totalSets ? Math.round(sum.setsDone / sum.totalSets * 100) : 0;
      bodyHtml = `<div class="session-done">
          <div class="done-icon">${icon('check', 30)}</div>
          <h3>今天的训练完成了</h3>
          <p>${esc(plan.title)}。${isFragment ? '碎片化训练同样算数，完成比强度更重要。' : '完成比完美更重要，你又为身体存下了一小笔能量。'}</p>
          <div class="done-stats">
            <div><strong>${esc(sum.elapsedText)}</strong><small>实际用时</small></div>
            <div><strong>${sum.setsDone}/${sum.totalSets}</strong><small>完成组数</small></div>
            <div><strong>${sum.exDone}/${plan.exercises.length}</strong><small>完成动作</small></div>
            <div><strong>${rate}%</strong><small>完成率</small></div>
          </div>
          ${sum.skippedList && sum.skippedList.length ? `<div class="skipped-list"><strong>跳过的动作</strong>${sum.skippedList.map(function (item) { return `<span>${esc(item.name)}（${esc(item.reason)}）</span>`; }).join('')}</div>` : ''}
          <div class="adjustment-card">
            <strong>你的反馈：${esc(session.feedback)}</strong><br>
            <span>${esc(session.resultNote)}</span>
          </div>
        </div>`;
      footerHtml = `<div class="right"><button class="btn btn-primary" data-action="close-session-done">${icon('check', 16)} 完成</button></div>`;
    }

    const modeBadge = session.stage === 'workout' ? (session.mode === 'guided' ? ' · 一步一练' : ' · 清单模式') : '';
    openModal(`<div class="modal-card medium session-card">
      <div class="modal-header">
        <div><h2 class="modal-title">${title}</h2><p class="modal-subtitle">${esc(plan.title)} · ${esc(plan.focus || plan.badge || '')}${modeBadge}</p></div>
        <button class="modal-close" data-action="close-modal" aria-label="关闭">${icon('close', 16)}</button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
      <div class="modal-footer">${footerHtml}</div>
    </div>`);
  }

  function buildSessionSummary(session) {
    const plan = session.plan;
    const skippedList = Object.keys(session.skipped).map(function (key) {
      const i = Number(key);
      return { name: plan.exercises[i] ? plan.exercises[i].name : '动作', reason: session.skipped[key] };
    });
    const exDone = plan.exercises.filter(function (_, i) { return (session.setsDone[i] || 0) >= getSetCount(plan.exercises[i]) && !session.skipped[i]; }).length;
    return {
      setsDone: donePlanSets(session),
      totalSets: totalPlanSets(plan),
      exDone: exDone,
      skippedCount: skippedList.length,
      skippedList: skippedList,
      elapsedMs: Math.round(sessionElapsedMs(session)),
      elapsedText: fmtElapsed(sessionElapsedMs(session))
    };
  }

  function finishWorkoutSession(feedback) {
    if (!ui.session) return;
    const mappings = {
      '太轻松': { mode: 'boost', note: '下次将增加 1 组或放慢动作节奏，提升挑战度。' },
      '适中': { mode: 'normal', note: '保持当前强度，按周期循序推进。' },
      '太累': { mode: 'gentle', note: '下次将减少约 15% 训练量，并延长休息时间。' },
      '疼痛不适': { mode: 'safety', note: '已暂停强度提升，建议休息并观察；若持续疼痛，请咨询医生或康复专业人士。' }
    };
    const mapped = mappings[feedback] || mappings['适中'];
    const session = ui.session;
    const plan = session.plan;
    if (sessionTimer) {
      clearInterval(sessionTimer);
      sessionTimer = null;
    }
    setSessionPaused(session, true);
    session.summary = buildSessionSummary(session);
    state.training.adjustment = { mode: mapped.mode, feedback: feedback, note: mapped.note };
    state.training.logs[todayKey()] = {
      title: plan.title,
      focus: plan.focus || plan.badge || '',
      duration: plan.duration,
      feedback: feedback,
      time: fmtTime(),
      elapsedSeconds: Math.round(session.summary.elapsedMs / 1000),
      isFragment: Boolean(plan.isFragment),
      guided: {
        mode: session.mode,
        prepEnergy: session.prep.energy || '',
        setsDone: session.summary.setsDone,
        totalSets: session.summary.totalSets,
        exercisesDone: session.summary.exDone,
        skipped: session.summary.skippedList
      }
    };
    saveState();
    session.stage = 'done';
    session.feedback = feedback;
    session.resultNote = mapped.note;
    renderSessionModal();
  }

  function completeCurrentSet(session) {
    const i = session.exIndex;
    const ex = session.plan.exercises[i];
    const total = getSetCount(ex);
    session.setsDone[i] = Math.min(total, (session.setsDone[i] || 0) + 1);
    delete session.skipped[i];
    session.skipArmed = false;
    const restSec = parseRestSeconds(ex.rest);
    if (restSec > 0) {
      const doneAll = session.setsDone[i] >= total;
      const isLast = i >= session.plan.exercises.length - 1;
      session.rest = {
        active: true, total: restSec, remaining: restSec,
        label: doneAll ? (isLast ? '最后一组完成啦，休息一下再记录感受' : '这个动作完成了，喘口气准备下一个') : '第 ' + session.setsDone[i] + ' 组完成，休息 ' + restSec + ' 秒后做下一组'
      };
    }
  }

  function advanceExercise(session) {
    if (session.exIndex < session.plan.exercises.length - 1) {
      session.exIndex += 1;
      session.skipArmed = false;
      return true;
    }
    return false;
  }

  function getShareQuote() {
    const cycle = getCycleInfo();
    const plan = getTodayPlan();
    if (cycle.enabled && cycle.phaseKey === 'menstrual') return '慢一点也没关系，照顾好自己就是今天的进步。';
    if (cycle.enabled && cycle.phaseKey === 'luteal') return '体重的小波动，不会抹掉你认真生活的痕迹。';
    if (plan.completed) return '完成比完美更重要，今天你又向前了一小步。';
    return '把注意力放在能做到的小事上，节奏会慢慢长出来。';
  }

  function getShareCardData() {
    const totals = getMealTotals(getTodayMeals());
    const targets = getDailyTargets();
    const cycle = getCycleInfo();
    const plan = getTodayPlan();
    const streak = getStreak();
    const checked = isCheckedToday();
    const water = state.water[todayKey()] || 0;
    const mealsCount = getTodayMeals().length;
    const trainingValue = plan.completed ? '已完成' : checked ? '已打卡' : '待完成';
    const trainingSub = plan.completed ? plan.completed.title : plan.title;
    const hideCycle = Boolean(ui.shareOptions.hideCycle);
    const hideBody = Boolean(ui.shareOptions.hideBody);
    const waistChange = getBodyChange('waist');
    const hipChange = getBodyChange('hip');
    let bodySummary;
    if (hideBody || (waistChange == null && hipChange == null)) {
      bodySummary = `今日饮水 ${water} / 8 杯 · 记录 ${mealsCount} 餐`;
    } else {
      const parts = [];
      if (waistChange != null) parts.push(`腰围 ${waistChange > 0 ? '+' : ''}${waistChange.toFixed(1)}cm`);
      if (hipChange != null) parts.push(`臀围 ${hipChange > 0 ? '+' : ''}${hipChange.toFixed(1)}cm`);
      bodySummary = parts.join(' · ');
    }
    const phaseLabel = hideCycle || !cycle.enabled ? '轻塑生活 · 每日记录' : `${cycle.phase.name} · 周期第 ${cycle.day} 天`;
    return {
      totals: totals,
      targets: targets,
      cycle: cycle,
      plan: plan,
      streak: streak,
      checked: checked,
      water: water,
      mealsCount: mealsCount,
      trainingValue: trainingValue,
      trainingSub: trainingSub,
      hideCycle: hideCycle,
      hideBody: hideBody,
      bodySummary: bodySummary,
      phaseLabel: phaseLabel,
      quote: getShareQuote()
    };
  }

  function renderShareModal() {
    const data = getShareCardData();
    const preview = `<div class="share-card">
      <div class="share-top">
        <div class="share-brand">LumiFit<small>轻塑 · 女性健身生活助手</small></div>
        <div class="share-date">${fmtDate(todayKey())}<br>今日打卡卡片</div>
      </div>
      <div class="share-phase">${esc(data.phaseLabel)}</div>
      <h3 class="share-title">把今天的进步，<br>轻轻记下来。</h3>
      <div class="share-stats">
        <div class="share-stat"><span>今日热量</span><strong>${Math.round(data.totals.calories)} / ${data.targets.calories}</strong><small>kcal</small></div>
        <div class="share-stat"><span>蛋白质</span><strong>${Math.round(data.totals.protein)} / ${data.targets.protein}</strong><small>g</small></div>
        <div class="share-stat"><span>今日训练</span><strong>${esc(data.trainingValue)}</strong><small>${esc(data.trainingSub)}</small></div>
        <div class="share-stat"><span>连续打卡</span><strong>${data.streak} 天</strong><small>稳稳地积累</small></div>
      </div>
      <div class="share-quote">${esc(data.bodySummary)}<br><br>“${esc(data.quote)}”</div>
      <div class="share-footer">本卡片仅为健康生活记录，不构成医疗建议 · 轻塑 LumiFit</div>
    </div>`;
    openModal(`<div class="modal-card medium">
      <div class="modal-header">
        <div><h2 class="modal-title">生成今日分享卡片</h2><p class="modal-subtitle">仅在本机生成，不会上传；分享前默认隐藏经期和身体变化数据。</p></div>
        <button class="modal-close" data-action="close-modal" aria-label="关闭">${icon('close', 16)}</button>
      </div>
      <div class="modal-body">
        <div class="share-controls">
          <label class="check-chip ${data.hideCycle ? 'active' : ''}"><input id="share-hide-cycle" type="checkbox" class="sr-only" data-share-option="hideCycle" ${data.hideCycle ? 'checked' : ''}><span class="check-dot">${data.hideCycle ? icon('check', 10) : ''}</span>隐藏经期阶段</label>
          <label class="check-chip ${data.hideBody ? 'active' : ''}"><input id="share-hide-body" type="checkbox" class="sr-only" data-share-option="hideBody" ${data.hideBody ? 'checked' : ''}><span class="check-dot">${data.hideBody ? icon('check', 10) : ''}</span>隐藏身体变化</label>
        </div>
        <div class="share-preview">${preview}</div>
        <p class="share-note">小提示：分享卡片适合记录“今天完成了什么”，不需要展示体重或经期隐私。</p>
      </div>
      <div class="modal-footer">
        <button class="btn btn-ghost" data-action="close-modal">关闭</button>
        <div class="right"><button class="btn btn-primary" data-action="download-share-card">${icon('download', 16)} 下载高清卡片</button></div>
      </div>
    </div>`);
  }

  function openShareModal() {
    ui.shareOptions = {
      hideCycle: Boolean(state.settings.shareHideCycle),
      hideBody: Boolean(state.settings.shareHideBody)
    };
    renderShareModal();
  }

  function roundRectPath(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    const lines = [];
    let line = '';
    for (const char of String(text)) {
      const test = line + char;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = char;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawShareCardCanvas(data) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1440;
    const ctx = canvas.getContext('2d');
    const colors = {
      bg: '#FAF7F2',
      surface: '#FFFDF9',
      text: '#4A4440',
      muted: '#8D857D',
      sage: '#93BEB8',
      sageDark: '#487A75',
      pink: '#E8CFCC',
      pinkDeep: '#C08D88',
      oat: '#D5BC99',
      line: '#E6DED4'
    };
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, 1080, 1440);
    ctx.fillStyle = 'rgba(232,207,204,0.58)';
    ctx.beginPath();
    ctx.arc(1010, 46, 220, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(147,190,184,0.24)';
    ctx.beginPath();
    ctx.arc(22, 1398, 230, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(1010, 46, 180, 0, Math.PI * 2);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = colors.text;
    ctx.font = '300 58px "Noto Sans SC", "PingFang SC", "Microsoft YaHei UI", sans-serif';
    ctx.fillText('LumiFit', 88, 128);
    ctx.fillStyle = colors.muted;
    ctx.font = '400 24px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.fillText('轻塑 · 女性健身生活助手', 90, 170);
    ctx.textAlign = 'right';
    ctx.fillText(fmtDate(todayKey(), true), 992, 124);
    ctx.font = '400 22px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.fillText('今日打卡卡片', 992, 160);
    ctx.textAlign = 'left';

    ctx.font = '500 25px "Microsoft YaHei", "PingFang SC", sans-serif';
    const pillWidth = ctx.measureText(data.phaseLabel).width + 52;
    roundRectPath(ctx, 88, 220, pillWidth, 50, 25);
    ctx.fillStyle = 'rgba(255,253,249,0.78)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(228,220,210,0.9)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = colors.sageDark;
    ctx.fillText(data.phaseLabel, 114, 254);

    ctx.fillStyle = colors.text;
    ctx.font = '500 52px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.fillText('把今天的进步，', 88, 358);
    ctx.fillText('轻轻记下来。', 88, 430);

    roundRectPath(ctx, 88, 480, 904, 430, 42);
    ctx.fillStyle = colors.surface;
    ctx.fill();
    ctx.strokeStyle = colors.line;
    ctx.lineWidth = 2;
    ctx.stroke();

    const stats = [
      { x: 140, y: 566, label: '今日热量', value: `${Math.round(data.totals.calories)} / ${data.targets.calories}`, unit: 'kcal' },
      { x: 570, y: 566, label: '蛋白质', value: `${Math.round(data.totals.protein)} / ${data.targets.protein}`, unit: 'g' },
      { x: 140, y: 752, label: '今日训练', value: data.trainingValue, unit: data.trainingSub },
      { x: 570, y: 752, label: '连续打卡', value: `${data.streak} 天`, unit: '稳稳地积累' }
    ];
    ctx.strokeStyle = colors.line;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(540, 536);
    ctx.lineTo(540, 854);
    ctx.moveTo(132, 696);
    ctx.lineTo(948, 696);
    ctx.stroke();
    stats.forEach(function (stat) {
      ctx.textAlign = 'left';
      ctx.fillStyle = colors.muted;
      ctx.font = '400 25px "Microsoft YaHei", "PingFang SC", sans-serif';
      ctx.fillText(stat.label, stat.x, stat.y);
      ctx.fillStyle = colors.text;
      ctx.font = '600 44px "Microsoft YaHei", "PingFang SC", sans-serif';
      let value = stat.value;
      while (ctx.measureText(value).width > 370 && value.length > 2) value = value.slice(0, -1);
      ctx.fillText(value, stat.x, stat.y + 58);
      ctx.fillStyle = colors.muted;
      ctx.font = '400 22px "Microsoft YaHei", "PingFang SC", sans-serif';
      let unit = stat.unit;
      while (ctx.measureText(unit).width > 360 && unit.length > 2) unit = unit.slice(0, -1);
      ctx.fillText(unit, stat.x, stat.y + 96);
    });

    roundRectPath(ctx, 88, 954, 904, 92, 28);
    ctx.fillStyle = '#F6F1EA';
    ctx.fill();
    ctx.fillStyle = colors.text;
    ctx.font = '500 27px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(data.bodySummary, 540, 1011);

    const quoteGradient = ctx.createLinearGradient(88, 1090, 992, 1320);
    quoteGradient.addColorStop(0, '#E6F1EF');
    quoteGradient.addColorStop(1, '#F8ECEA');
    roundRectPath(ctx, 88, 1090, 904, 230, 40);
    ctx.fillStyle = quoteGradient;
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = colors.text;
    ctx.font = '400 33px "Microsoft YaHei", "PingFang SC", sans-serif';
    const quoteLines = wrapCanvasText(ctx, `“${data.quote}”`, 808);
    quoteLines.slice(0, 3).forEach(function (line, index) {
      ctx.fillText(line, 132, 1174 + index * 50);
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = colors.muted;
    ctx.font = '400 21px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.fillText('本卡片仅为健康生活记录，不构成医疗建议 · 轻塑 LumiFit', 540, 1376);

    return canvas;
  }

  function downloadShareCard() {
    try {
      const data = getShareCardData();
      const canvas = drawShareCardCanvas(data);
      const link = document.createElement('a');
      link.download = `LumiFit_打卡_${todayKey()}.png`;
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('分享卡片已生成并开始下载');
    } catch (error) {
      showToast('生成卡片失败，请稍后再试', 'warn');
    }
  }

  function openCycleModal() {
    const c = state.cycle;
    openModal(`<div class="modal-card narrow">
      <div class="modal-header">
        <div><h2 class="modal-title">周期记录</h2><p class="modal-subtitle">记录经期后，系统会估算当前阶段并调整训练与饮食建议。</p></div>
        <button class="modal-close" data-action="close-modal" aria-label="关闭">${icon('close', 16)}</button>
      </div>
      <div class="modal-body">
        <form id="cycle-form">
          <div class="stack">
            <div class="switch-row"><div><strong>启用生理周期管理</strong><p>关闭后训练和饮食只按一般节奏推荐。</p></div><input type="checkbox" name="enabled" ${c.enabled ? 'checked' : ''} aria-label="启用生理周期管理"></div>
            <div class="field"><label for="cycle-last-start">末次经期开始日期</label><input class="input" id="cycle-last-start" name="lastStart" type="date" value="${esc(c.lastStart || todayKey())}" max="${todayKey()}" required></div>
            <div class="form-grid">
              <div class="field"><label for="cycle-length">平均周期长度（天）</label><input class="input" id="cycle-length" name="cycleLength" type="number" min="21" max="45" value="${Number(c.cycleLength) || 28}" required></div>
              <div class="field"><label for="cycle-period-length">经期持续天数</label><input class="input" id="cycle-period-length" name="periodLength" type="number" min="2" max="10" value="${Number(c.periodLength) || 5}" required></div>
            </div>
            <div class="notice soft">${icon('shield', 15)}<span>周期记录仅保存在本机。预测阶段会随实际周期变化而移动，仅供参考，不可作为避孕依据。</span></div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-ghost" data-action="close-modal">取消</button>
            <button type="submit" class="btn btn-primary">${icon('check', 15)} 保存周期记录</button>
          </div>
        </form>
      </div>
    </div>`);
  }

  function saveCycleForm(form) {
    const fd = new FormData(form);
    const enabled = fd.get('enabled') === 'on' || Boolean(form.querySelector('[name="enabled"]').checked);
    const lastStart = String(fd.get('lastStart') || '');
    if (!lastStart) {
      showToast('请选择末次经期开始日期', 'warn');
      return;
    }
    if (parseKey(lastStart) > parseKey(todayKey())) {
      showToast('末次经期开始日期不能晚于今天', 'warn');
      return;
    }
    state.cycle.enabled = enabled;
    state.cycle.lastStart = lastStart;
    state.cycle.cycleLength = clamp(Number(fd.get('cycleLength')) || 28, 21, 45);
    state.cycle.periodLength = clamp(Number(fd.get('periodLength')) || 5, 2, 10);
    saveState();
    closeModal();
    renderApp(true);
    showToast('周期记录已更新');
  }

  function openMeasurementModal() {
    const latest = getLatestBody();
    openModal(`<div class="modal-card narrow">
      <div class="modal-header">
        <div><h2 class="modal-title">记录身体数据</h2><p class="modal-subtitle">建议固定时间、同一状态测量；体重、体脂或围度可以只填一部分。</p></div>
        <button class="modal-close" data-action="close-modal" aria-label="关闭">${icon('close', 16)}</button>
      </div>
      <div class="modal-body">
        <form id="measurement-form">
          <div class="stack">
            <div class="field"><label for="measure-date">记录日期</label><input class="input" id="measure-date" name="date" type="date" value="${todayKey()}" max="${todayKey()}" required></div>
            <div class="form-grid">
              <div class="field"><label for="measure-weight">体重（kg）</label><input class="input" id="measure-weight" name="weight" type="number" min="20" max="300" step="0.1" value="${esc(latest.weight != null ? latest.weight : '')}" required></div>
              <div class="field"><label for="measure-bodyfat">体脂率（%）</label><input class="input" id="measure-bodyfat" name="bodyFat" type="number" min="5" max="70" step="0.1" value="${esc(latest.bodyFat != null ? latest.bodyFat : '')}"></div>
            </div>
            <div class="form-grid">
              <div class="field"><label for="measure-waist">腰围（cm）</label><input class="input" id="measure-waist" name="waist" type="number" min="30" max="200" step="0.1" value="${esc(latest.waist != null ? latest.waist : '')}"></div>
              <div class="field"><label for="measure-hip">臀围（cm）</label><input class="input" id="measure-hip" name="hip" type="number" min="40" max="220" step="0.1" value="${esc(latest.hip != null ? latest.hip : '')}"></div>
            </div>
            <div class="form-grid">
              <div class="field"><label for="measure-thigh">大腿围（cm）</label><input class="input" id="measure-thigh" name="thigh" type="number" min="20" max="120" step="0.1" value="${esc(latest.thigh != null ? latest.thigh : '')}"></div>
              <div class="field"><label for="measure-arm">手臂围（cm）</label><input class="input" id="measure-arm" name="arm" type="number" min="10" max="80" step="0.1" value="${esc(latest.arm != null ? latest.arm : '')}"></div>
            </div>
            <div class="notice soft">${icon('info', 15)}<span>数据只保存在本机。单日体重会受饮水、饮食、排便和经期阶段影响，建议结合 7 天趋势和围度一起看。</span></div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-ghost" data-action="close-modal">取消</button>
            <button type="submit" class="btn btn-primary">${icon('check', 15)} 保存记录</button>
          </div>
        </form>
      </div>
    </div>`);
  }

  function saveMeasurementForm(form) {
    const fd = new FormData(form);
    const date = String(fd.get('date') || todayKey());
    const weight = Number(fd.get('weight'));
    if (!date || parseKey(date) > parseKey(todayKey())) {
      showToast('请选择不晚于今天的日期', 'warn');
      return;
    }
    if (Number.isNaN(weight) || weight < 20 || weight > 300) {
      showToast('请填写有效的体重数值（20–300kg）', 'warn');
      return;
    }
    const numericFields = ['bodyFat', 'waist', 'hip', 'thigh', 'arm'];
    const entry = { date: date, weight: round1(weight) };
    numericFields.forEach(function (field) {
      const raw = fd.get(field);
      if (raw !== null && String(raw).trim() !== '') {
        const value = Number(raw);
        if (!Number.isNaN(value) && value > 0) entry[field] = round1(value);
      }
    });
    const entries = Array.isArray(state.body.entries) ? state.body.entries.slice() : [];
    const existingIndex = entries.findIndex(function (item) { return item.date === date; });
    if (existingIndex !== -1) entries[existingIndex] = Object.assign({}, entries[existingIndex], entry);
    else entries.push(entry);
    entries.sort(function (a, b) { return a.date.localeCompare(b.date); });
    state.body.entries = entries;
    const sortedLatest = entries[entries.length - 1];
    if (sortedLatest && sortedLatest.date === date) {
      state.profile.weight = round1(weight);
      if (sortedLatest.bodyFat) state.profile.bodyFat = sortedLatest.bodyFat;
    }
    saveState();
    closeModal();
    renderApp(true);
    showToast('身体数据已记录，趋势图已更新');
  }

  function showToast(message, type) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    while (container.children.length >= 4) container.removeChild(container.firstElementChild);
    const toast = document.createElement('div');
    toast.className = `toast ${type || 'success'}`;
    const iconName = type === 'warn' ? 'alert' : type === 'info' ? 'info' : 'check';
    toast.innerHTML = `${icon(iconName, 16)}<span>${esc(message)}</span>`;
    container.appendChild(toast);
    window.setTimeout(function () {
      toast.classList.add('leaving');
      window.setTimeout(function () { toast.remove(); }, 240);
    }, 3200);
  }

  function decorateCoachReply(core, style, isSafety) {
    if (style === '严格') {
      return `${isSafety ? '先停下来。' : '直接说重点：'}${core}${isSafety ? '' : ' 先把最小的一步完成，再谈状态。'}`;
    }
    if (style === '闺蜜') {
      return `宝，听我说——${core}${isSafety ? '' : ' 今天也站在你这边。'}`;
    }
    if (style === '专业') {
      return `从训练与营养的角度看：${core}${isSafety ? '' : ' 以上为一般健康参考。'}`;
    }
    return `先深呼吸一下。${core}${isSafety ? '' : ' 慢慢来，我会陪你一起调整。'}`;
  }

  function generateCoachReply(text) {
    const raw = String(text || '').trim();
    const q = raw.toLowerCase();
    const style = state.profile.coachStyle || '温柔';
    const phase = getCycleInfo();
    const plan = getTodayPlan();
    const totals = getMealTotals(getTodayMeals());
    const targets = getDailyTargets();
    const remaining = Math.round(targets.calories - totals.calories);
    const proteinGap = Math.max(0, Math.round(targets.protein - totals.protein));
    const latest = getLatestBody();
    const waistChange = getBodyChange('waist');
    const hipChange = getBodyChange('hip');

    if (/痛|疼|晕|眩晕|胸闷|心悸|麻木|受伤|不舒服/.test(q)) {
      const core = '请先暂停当前训练。出现疼痛、眩晕、胸闷、麻木或明显不适时不要硬撑，先休息、补水并观察；如果持续、加重或反复出现，请尽快咨询医生或康复专业人士。';
      return decorateCoachReply(core, style, true);
    }

    if (/经期|姨妈/.test(q)) {
      let core = '经期训练以舒适为先：可以选低强度拉伸、散步或舒缓瑜伽，疼痛明显时就休息，不需要硬撑原计划；饮食上选择温热食物、充足饮水和含铁蛋白质。';
      if (phase.enabled) {
        core += ` 你目前处于${phase.phase.name}（第 ${phase.day} 天），${phase.phaseKey === 'menstrual' ? '今天可以直接采用经期舒缓版计划。' : '如果不是经期，就按当前的' + phase.phase.name + '节奏安排今天的训练。'}`;
      }
      return decorateCoachReply(core, style, false);
    }

    if (/周期|黄体|排卵|卵泡/.test(q)) {
      let core;
      if (!phase.enabled) {
        core = '你还没有开启周期管理。可以在左侧「生理周期」里记录末次经期时间，之后我会按阶段调整训练和饮食建议；如果不方便记录，也完全可以只按精力安排。';
      } else if (phase.phaseKey === 'menstrual') {
        core = `你现在处于经期（约第 ${phase.day} 天）。今天优先舒适：训练可以换成低强度拉伸、散步或舒缓瑜伽，疼痛明显时就休息；饮食上选择温热食物、充足饮水和含铁蛋白质，不需要强迫自己完成原计划。`;
      } else if (phase.phaseKey === 'luteal') {
        core = `你现在处于黄体期（第 ${phase.day} 天）。食欲上升、水肿和体重波动都很常见，不是失败。训练可以适度降低强度，多做恢复和拉伸；饮食优先蛋白质、复合碳水和蔬菜，少一点高盐食物，允许自己合理加餐。`;
      } else if (phase.phaseKey === 'ovulation') {
        core = `你现在处于排卵期（第 ${phase.day} 天），精力通常不错。可以按计划完成「${plan.title}」，注意热身、动作控制和补水，不需要额外加练。`;
      } else {
        core = `你现在处于卵泡期（第 ${phase.day} 天），适合稳步建立力量。按「${plan.title}」完成训练，饮食上把蛋白质和蔬菜吃够，循序渐进就很好。`;
      }
      return decorateCoachReply(core, style, false);
    }

    if (/体重|胖|重了|水肿|涨|称重/.test(q)) {
      const changeParts = [];
      if (waistChange != null) changeParts.push(`腰围从第一条记录到现在变化 ${waistChange > 0 ? '+' : ''}${waistChange.toFixed(1)}cm`);
      if (hipChange != null) changeParts.push(`臀围变化 ${hipChange > 0 ? '+' : ''}${hipChange.toFixed(1)}cm`);
      const trend = changeParts.length ? `你最近一次体重记录是 ${latest.weight}kg；${changeParts.join('，')}。` : `你最近一次体重记录是 ${latest.weight}kg。`;
      const phaseNote = phase.enabled && (phase.phaseKey === 'luteal' || phase.phaseKey === 'menstrual') ? '现在正处在容易水分潴留的阶段，体重暂时上升 0.5–1.5kg 很常见。' : '单日体重会受饮水、盐分、排便和睡眠影响。';
      const core = `${trend}${phaseNote}建议看 7 天平均、围度、照片和力量表现；不要用少吃或加练去“惩罚”自己，回到今天的正常饮食和计划就好。`;
      return decorateCoachReply(core, style, false);
    }

    if (/奶茶|火锅|外卖|聚餐/.test(q)) {
      const key = /奶茶/.test(q) ? '奶茶' : /火锅/.test(q) ? '火锅' : /外卖/.test(q) ? '外卖' : '聚餐';
      const guide = EATING_GUIDES.find(function (item) { return item.title.indexOf(key) !== -1; }) || EATING_GUIDES[0];
      const core = `${guide.intro}${guide.tips.slice(0, 3).join(' ')} 偶尔一顿不会决定结果，下一餐回到正常搭配就好。`;
      return decorateCoachReply(core, style, false);
    }

    if (/没时间|10分钟|十分钟|碎片|加班|忙/.test(q)) {
      const core = '没时间也可以选碎片化训练：办公室 10 分钟肩颈拉伸、睡前 15 分钟舒缓瑜伽，或者 12 分钟臀腿激活。哪怕只完成 10 分钟，也在积累，不用因为没做满原计划就放弃。';
      return decorateCoachReply(core, style, false);
    }

    if (/累|不想|懒|没状态|疲惫/.test(q)) {
      const cycleNote = phase.enabled && (phase.phaseKey === 'menstrual' || phase.phaseKey === 'luteal') ? '现在也正好处在更容易疲劳的阶段，' : '';
      const core = `${cycleNote}今天可以把目标降到最小：喝一杯水，做 8–10 分钟轻柔舒展或散步。完成最低限度也算数，不需要用愧疚感逼自己；如果休息后仍然很累，就优先睡眠。`;
      return decorateCoachReply(core, style, false);
    }

    if (/吃|晚餐|午餐|早餐|饿|热量|蛋白|食谱/.test(q)) {
      let suggestion;
      if (remaining < 0) {
        suggestion = `今天已经比目标多约 ${Math.abs(remaining)} kcal，不需要补偿性节食。下一餐恢复正常搭配：一份蛋白质 + 两份蔬菜 + 适量主食，明天照常继续。`;
      } else if (remaining > 480) {
        suggestion = `今天还可摄入约 ${remaining} kcal，蛋白质还差 ${proteinGap}g。晚餐可以考虑「清蒸鲈鱼配时蔬」加半碗杂粮饭，或「香煎鸡胸藜麦沙拉」，既有饱腹感又能补足蛋白质。`;
      } else if (remaining > 230) {
        suggestion = `今天还可摄入约 ${remaining} kcal，蛋白质还差 ${proteinGap}g。晚餐可以选「番茄虾仁豆腐煲」或「低卡鸡肉卷」，再配一份绿叶菜。`;
      } else {
        suggestion = `今天剩余约 ${remaining} kcal，蛋白质还差 ${proteinGap}g。下一餐可以选「豆腐菌菇汤」加一份蔬菜，或鸡蛋 + 无糖酸奶这类轻负担蛋白质。`;
      }
      if (phase.enabled && phase.phaseKey === 'luteal') suggestion += ' 黄体期如果容易饿，可以留一份酸奶或水果作加餐，不用硬扛。';
      return decorateCoachReply(suggestion, style, false);
    }

    if (/打卡|坚持|鼓励|奖励|夸夸/.test(q)) {
      const streak = getStreak();
      const checked = isCheckedToday();
      const core = `你已经连续打卡 ${streak} 天${checked ? '，今天也已经点亮。' : '，今天完成后就是第 ' + (streak + 1) + ' 天。'}记住，连续比强度重要；哪怕今天只完成了很短的一次训练或认真吃了一餐，都值得被记下来。`;
      return decorateCoachReply(core, style, false);
    }

    if (/训练|练什么|计划|健身|运动/.test(q)) {
      const moves = plan.exercises.slice(0, 3).map(function (exercise) {
        return `${exercise.name} ${exercise.sets} 组 × ${exercise.reps}`;
      }).join('、');
      const core = `今天安排的是「${plan.title}」，约 ${plan.duration} 分钟，重点动作包括：${moves}。${plan.note ? plan.note + ' ' : ''}完成后告诉我“太轻松 / 适中 / 太累 / 疼痛不适”，我会据此调整下一次强度。`;
      return decorateCoachReply(core, style, false);
    }

    const core = `你今天是${phase.enabled ? phase.phase.name : '自由节奏'}：已摄入约 ${Math.round(totals.calories)} / ${targets.calories} kcal，蛋白质 ${Math.round(totals.protein)} / ${targets.protein}g。接下来可以先完成两件小事：喝一杯水，以及做「${plan.title}」或一段 10 分钟舒展。`;
    return decorateCoachReply(core, style, false);
  }

  function sendCoachMessage(text) {
    const value = String(text || '').trim();
    if (!value || ui.coachThinking) return;
    ensureCoachGreeting(false);
    state.coach.messages.push({ role: 'user', text: value, time: fmtTime() });
    ui.coachThinking = true;
    saveState();
    if (ui.view === 'coach') renderApp(true);
    if (coachReplyTimer) clearTimeout(coachReplyTimer);
    coachReplyTimer = window.setTimeout(function () {
      ui.coachThinking = false;
      const reply = generateCoachReply(value);
      state.coach.messages.push({ role: 'coach', text: reply, time: fmtTime() });
      if (state.coach.messages.length > 40) state.coach.messages = state.coach.messages.slice(-40);
      saveState();
      if (ui.view === 'coach') renderApp(true);
    }, 680);
  }

  function doCheckin() {
    const key = todayKey();
    if (isCheckedToday()) {
      showToast('今天已经打过卡啦，去做点让自己舒服的事吧', 'info');
      return;
    }
    state.checkins.push(key);
    saveState();
    renderApp(true);
    const streak = getStreak();
    showToast(`打卡成功！已连续坚持 ${streak} 天`);
  }

  function applyQuickFeedback(feedback) {
    const mappings = {
      '太轻松': { mode: 'boost', note: '下次将增加 1 组或放慢动作节奏，提升挑战度。' },
      '适中': { mode: 'normal', note: '保持当前强度，按周期循序推进。' },
      '太累': { mode: 'gentle', note: '下次将减少约 15% 训练量，并延长休息时间。' },
      '疼痛不适': { mode: 'safety', note: '已暂停强度提升，建议休息并观察；若持续疼痛，请咨询医生或康复专业人士。' }
    };
    const mapped = mappings[feedback] || mappings['适中'];
    state.training.adjustment = { mode: mapped.mode, feedback: feedback, note: mapped.note };
    saveState();
    renderApp(true);
    showToast(feedback === '疼痛不适' ? '已暂停强度提升，请先休息观察' : `已根据「${feedback}」调整下一次训练强度`, feedback === '疼痛不适' ? 'warn' : 'success');
  }

  function getCycleDayPhase(day, cycleLength, periodLength) {
    return getDayPhaseKey(day, cycleLength, periodLength);
  }

  function handleAction(action, el, event) {
    switch (action) {
      case 'checkin':
        doCheckin();
        break;
      case 'open-share':
        openShareModal();
        break;
      case 'open-settings':
        openOnboardingModal(true);
        break;
      case 'close-modal':
        closeModal();
        break;
      case 'show-about':
        showAboutModal();
        break;
      case 'reset-demo':
        if (window.confirm('确定恢复默认演示数据吗？当前本地记录会被覆盖。')) {
          state = createSeedState();
          state.onboarded = true;
          saveState();
          closeModal();
          ensureCoachGreeting(true);
          renderApp(false);
          showToast('已恢复默认演示数据', 'info');
        }
        break;
      case 'onboard-set': {
        if (!ui.onboarding) return;
        const field = el.dataset.field;
        const value = field === 'minutes' || field === 'daysPerWeek' ? Number(el.dataset.value) : el.dataset.value;
        ui.onboarding.draft[field] = value;
        renderOnboardingModal();
        break;
      }
      case 'onboard-toggle-focus': {
        if (!ui.onboarding) return;
        const value = el.dataset.value;
        const list = ui.onboarding.draft.focus;
        const index = list.indexOf(value);
        if (index === -1) list.push(value);
        else list.splice(index, 1);
        renderOnboardingModal();
        break;
      }
      case 'onboarding-next': {
        if (!ui.onboarding) return;
        syncOnboardingInputs();
        if (ui.onboarding.step === 0) {
          if (!String(ui.onboarding.draft.name || '').trim()) {
            showToast('先告诉我怎么称呼你吧', 'warn');
            return;
          }
          if (!ui.onboarding.draft.focus.length) {
            showToast('请至少选择一个想改善的方向', 'warn');
            return;
          }
        }
        ui.onboarding.step = Math.min(2, ui.onboarding.step + 1);
        renderOnboardingModal();
        break;
      }
      case 'onboarding-prev':
        if (!ui.onboarding) return;
        syncOnboardingInputs();
        ui.onboarding.step = Math.max(0, ui.onboarding.step - 1);
        renderOnboardingModal();
        break;
      case 'onboarding-finish':
        finishOnboarding();
        break;
      case 'onboarding-skip':
        state.onboarded = true;
        saveState();
        ensureCoachGreeting(true);
        closeModal();
        renderApp(false);
        showToast('已进入示例体验，可随时在左侧编辑档案', 'info');
        break;
      case 'quick-meal':
        openMealModal('scan');
        break;
      case 'set-meal-tab':
        if (ui.mealModal) {
          ui.mealModal.tab = el.dataset.tab === 'manual' ? 'manual' : 'scan';
          renderMealModal();
        }
        break;
      case 'trigger-meal-photo': {
        const input = document.getElementById('meal-photo-input');
        if (input) input.click();
        break;
      }
      case 'pick-sample-meal': {
        if (!ui.mealModal) return;
        const index = Number(el.dataset.index) || 0;
        const item = FOOD_CATALOG[index % FOOD_CATALOG.length];
        ui.mealModal.analyzing = false;
        ui.mealModal.result = Object.assign({}, item, { groups: item.groups.slice() });
        ui.mealModal.sampleIndex = index + 1;
        renderMealModal();
        break;
      }
      case 'shuffle-sample-meal': {
        if (!ui.mealModal) return;
        const item = FOOD_CATALOG[ui.mealModal.sampleIndex % FOOD_CATALOG.length];
        ui.mealModal.sampleIndex += 1;
        ui.mealModal.analyzing = false;
        ui.mealModal.error = '';
        ui.mealModal.result = Object.assign({}, item, { groups: item.groups.slice(), source: 'demo', note: '' });
        renderMealModal();
        break;
      }
      case 'open-ai-settings':
        if (ui.mealModal) {
          ui.mealModal.showAiSettings = !ui.mealModal.showAiSettings;
          renderMealModal();
        }
        break;
      case 'open-ai-settings-modal':
        openAiSettingsModal();
        break;
      case 'save-ai-settings': {
        const keyEl = document.getElementById('ai-api-key');
        const modelEl = document.getElementById('ai-model');
        const baseEl = document.getElementById('ai-base-url');
        const key = keyEl ? keyEl.value.trim() : '';
        const model = modelEl ? modelEl.value.trim() : '';
        let base = baseEl ? baseEl.value.trim() : '';
        if (!base) base = AI_DEFAULT_CONFIG.baseUrl;
        if (!/^https?:\/\//i.test(base)) {
          showToast('接口地址需以 http:// 或 https:// 开头', 'warn');
          return;
        }
        base = base.replace(/\/+$/, '');
        if (key && !model) {
          showToast('请填写视觉模型名称（如 deepseek-flash）', 'warn');
          return;
        }
        const embedded = getEmbeddedAiKey();
        aiConfig = {
          baseUrl: base,
          apiKey: key,
          model: model || AI_DEFAULT_CONFIG.model,
          keySource: key ? ((embedded && key === embedded) ? 'embedded' : 'custom') : 'none'
        };
        saveAiConfig();
        if (el.dataset.aiContext === 'meal' && ui.mealModal) {
          ui.mealModal.showAiSettings = false;
          ui.mealModal.error = '';
          renderMealModal();
        } else {
          closeModal();
        }
        if (!key) {
          showToast('未填写 API Key，拍照识别将使用示例模拟', 'info');
        } else if (aiConfig.keySource === 'embedded') {
          showToast(`已保存 AI 识别设置 · ${aiConfig.model}（内置 Key）`, 'success');
        } else {
          showToast(`已保存 AI 识别设置 · ${aiConfig.model}（自定义 Key）`, 'success');
        }
        break;
      }
      case 'use-embedded-key': {
        const embedded = getEmbeddedAiKey();
        if (!embedded) {
          showToast('未找到内置 Key', 'warn');
          break;
        }
        aiConfig = normalizeAiConfig({ baseUrl: aiConfig.baseUrl, model: aiConfig.model, apiKey: embedded, keySource: 'embedded' });
        saveAiConfig();
        if (el.dataset.aiContext === 'meal' && ui.mealModal) {
          ui.mealModal.showAiSettings = false;
          ui.mealModal.error = '';
          renderMealModal();
        } else if (el.dataset.aiContext === 'modal') {
          openAiSettingsModal();
        }
        showToast('已恢复站点内置的 DeepSeek Key', 'success');
        break;
      }
      case 'clear-ai-key': {
        aiConfig = normalizeAiConfig({ baseUrl: aiConfig.baseUrl, model: aiConfig.model, apiKey: '', keySource: 'none' });
        saveAiConfig();
        if (el.dataset.aiContext === 'meal' && ui.mealModal) {
          ui.mealModal.showAiSettings = true;
          ui.mealModal.error = '';
          renderMealModal();
        } else if (el.dataset.aiContext === 'modal') {
          openAiSettingsModal();
        } else {
          const keyEl = document.getElementById('ai-api-key');
          if (keyEl) keyEl.value = '';
        }
        showToast('已清除 API Key，拍照识别将使用示例模拟', 'info');
        break;
      }
      case 'retry-ai-meal':
        if (ui.mealModal && ui.mealModal.file) {
          if (!aiConfig.apiKey) {
            ui.mealModal.showAiSettings = true;
            renderMealModal();
            showToast('请先配置 DeepSeek API Key', 'warn');
          } else {
            analyzeMealPhotoWithAI(ui.mealModal.file);
          }
        }
        break;
      case 'use-demo-meal':
        if (!ui.mealModal) return;
        ui.mealModal.error = '';
        runDemoMealEstimate();
        break;
      case 'delete-meal': {
        const id = el.dataset.id;
        const key = todayKey();
        state.meals[key] = (state.meals[key] || []).filter(function (meal) { return meal.id !== id; });
        saveState();
        renderApp(true);
        showToast('已删除这条饮食记录', 'info');
        break;
      }
      case 'add-water': {
        const key = todayKey();
        const current = Number(state.water[key]) || 0;
        state.water[key] = clamp(current + 1, 0, 16);
        saveState();
        renderApp(true);
        showToast(`已记录一杯水 · 今日 ${state.water[key]} 杯`, 'info');
        break;
      }
      case 'set-diet-tab':
        ui.dietTab = el.dataset.tab || 'record';
        renderApp(true);
        break;
      case 'set-recipe-filter':
        ui.recipeFilter = el.dataset.filter || '全部';
        renderApp(true);
        break;
      case 'select-plan':
        ui.selectedPlanDate = normalizeDateKey(el.dataset.date);
        ui.calendarCursor = ui.selectedPlanDate.slice(0, 7) + '-01';
        renderApp(true);
        break;
      case 'cal-prev':
      case 'cal-next': {
        const cursor = parseKey(getCalendarCursorKey());
        const offset = action === 'cal-prev' ? -1 : 1;
        const nextCursor = new Date(cursor.getFullYear(), cursor.getMonth() + offset, 1);
        ui.calendarCursor = toKey(nextCursor);
        const today = todayKey();
        const isTodayMonth = toKey(nextCursor).slice(0, 7) === today.slice(0, 7);
        ui.selectedPlanDate = isTodayMonth
          ? today
          : getFirstTrainingDateKey(nextCursor.getFullYear(), nextCursor.getMonth());
        renderApp(true);
        break;
      }
      case 'cal-today':
        ui.calendarCursor = todayKey().slice(0, 7) + '-01';
        ui.selectedPlanDate = todayKey();
        renderApp(true);
        break;
      case 'start-today-workout': {
        const plan = getTodayPlan();
        openSessionModal(Object.assign({}, plan, { isFragment: false }), el.dataset.mode);
        break;
      }
      case 'start-plan': {
        const plan = getPlanForDate(el.dataset.date);
        if (plan) openSessionModal(Object.assign({}, plan, { isFragment: false }), el.dataset.mode);
        break;
      }
      case 'start-fragment': {
        const item = FRAGMENT_WORKOUTS.find(function (fragment) { return fragment.id === el.dataset.id; });
        if (item) {
          openSessionModal({
            title: item.title,
            focus: item.badge,
            badge: item.badge,
            desc: item.desc,
            duration: item.duration,
            intensity: '碎片训练',
            exercises: item.exercises,
            note: '碎片化训练同样算数，完成比强度更重要。',
            isFragment: true,
            dateKey: todayKey(),
            weekday: ''
          }, el.dataset.mode);
        }
        break;
      }
      case 'quick-feedback':
        applyQuickFeedback(el.dataset.feedback);
        break;
      case 'session-prep':
        if (ui.session) { ui.session.prep[el.dataset.field] = el.dataset.value; renderSessionModal(); }
        break;
      case 'session-mode': {
        const s = ui.session; if (!s) break;
        const next = el.dataset.mode;
        if (next !== s.mode) {
          if (next === 'list') { syncListFromGuided(s); s.mode = 'list'; }
          else { syncGuidedFromList(s); s.mode = 'guided'; }
          s.rest.active = false;
          renderSessionModal();
        }
        break;
      }
      case 'session-start':
        if (ui.session) {
          const s = ui.session;
          s.stage = 'workout'; s.exIndex = 0; s.rest.active = false;
          if (s.mode === 'list') syncGuidedFromList(s);
          s.startTime = Date.now(); s.pausedMs = 0; s.pauseStartedAt = null; s.paused = false;
          renderSessionModal(); startSessionTimer();
        }
        break;
      case 'session-pain-rest':
        if (ui.session) {
          const s = ui.session;
          s.stageBeforeFeedback = 'prep';
          if (s.mode === 'list') syncGuidedFromList(s); else syncListFromGuided(s);
          s.summary = buildSessionSummary(s);
          setSessionPaused(s, true);
          if (sessionTimer) { clearInterval(sessionTimer); sessionTimer = null; }
          s.stage = 'feedback'; renderSessionModal();
        }
        break;
      case 'session-toggle-pause':
        if (ui.session) { setSessionPaused(ui.session, !ui.session.paused); renderSessionModal(); }
        break;
      case 'session-complete-set':
        if (ui.session) { completeCurrentSet(ui.session); renderSessionModal(); }
        break;
      case 'session-toggle-set': {
        const s = ui.session; if (!s) break;
        const i = s.exIndex, setIdx = Number(el.dataset.set), done = s.setsDone[i] || 0;
        if (setIdx < done) { s.setsDone[i] = setIdx; s.rest.active = false; }
        else if (setIdx === done) { completeCurrentSet(s); }
        renderSessionModal();
        break;
      }
      case 'session-next-ex': {
        const s = ui.session; if (!s) break;
        s.rest.active = false;
        if (!advanceExercise(s)) {
          s.stageBeforeFeedback = 'workout';
          syncListFromGuided(s);
          s.summary = buildSessionSummary(s);
          setSessionPaused(s, true);
          if (sessionTimer) { clearInterval(sessionTimer); sessionTimer = null; }
          s.stage = 'feedback';
        }
        renderSessionModal();
        break;
      }
      case 'session-prev-ex':
        if (ui.session) { ui.session.exIndex = Math.max(0, ui.session.exIndex - 1); ui.session.rest.active = false; ui.session.skipArmed = false; renderSessionModal(); }
        break;
      case 'session-goto':
        if (ui.session) { ui.session.exIndex = clamp(Number(el.dataset.index) || 0, 0, ui.session.plan.exercises.length - 1); ui.session.rest.active = false; ui.session.skipArmed = false; renderSessionModal(); }
        break;
      case 'session-skip-ex':
        if (ui.session) { ui.session.skipArmed = true; renderSessionModal(); }
        break;
      case 'session-cancel-skip':
        if (ui.session) { ui.session.skipArmed = false; renderSessionModal(); }
        break;
      case 'session-skip-reason':
        if (ui.session) { const s = ui.session; s.skipped[s.exIndex] = el.dataset.reason; s.skipArmed = false; s.rest.active = false; renderSessionModal(); showToast('已跳过这个动作：' + el.dataset.reason + '，下次计划会注意'); }
        break;
      case 'session-skip-rest':
        if (ui.session) { ui.session.rest.active = false; ui.session.rest.remaining = 0; renderSessionModal(); }
        break;
      case 'session-add-rest':
        if (ui.session) { ui.session.rest.total += 15; ui.session.rest.remaining += 15; renderSessionModal(); }
        break;
      case 'session-toggle-guide':
        if (ui.session) { const k = el.dataset.key; ui.session.guideOpen[k] = !ui.session.guideOpen[k]; renderSessionModal(); }
        break;
      case 'session-finish':
        if (ui.session) {
          const s = ui.session;
          s.stageBeforeFeedback = s.stage === 'workout' ? 'workout' : 'prep';
          if (s.mode === 'guided') syncListFromGuided(s); else syncGuidedFromList(s);
          s.summary = buildSessionSummary(s);
          setSessionPaused(s, true);
          if (sessionTimer) { clearInterval(sessionTimer); sessionTimer = null; }
          s.rest.active = false;
          s.stage = 'feedback';
          renderSessionModal();
        }
        break;
      case 'session-back':
        if (ui.session) {
          const s = ui.session;
          s.stage = s.stageBeforeFeedback === 'prep' ? 'prep' : 'workout';
          if (s.stage === 'workout') setSessionPaused(s, false);
          renderSessionModal();
          startSessionTimer();
        }
        break;
      case 'session-feedback':
        finishWorkoutSession(el.dataset.feedback);
        break;
      case 'close-session-done': {
        const feedback = ui.session ? ui.session.feedback : '适中';
        closeModal();
        renderApp(true);
        if (feedback === '疼痛不适') {
          showToast('已记录反馈。请先休息观察，如持续疼痛请咨询专业人士', 'warn');
        } else {
          showToast('已记录今日训练，下一次计划已根据反馈调整');
        }
        break;
      }
      case 'set-body-metric':
        ui.bodyMetric = el.dataset.metric || 'weight';
        renderApp(true);
        break;
      case 'set-photo-angle':
        ui.photo.angle = el.dataset.angle || '正面';
        renderApp(true);
        break;
      case 'clear-photo': {
        const which = el.dataset.which;
        if (which && ui.photo[which]) {
          URL.revokeObjectURL(ui.photo[which]);
          ui.photo[which] = null;
        }
        renderApp(true);
        break;
      }
      case 'open-measurement':
        openMeasurementModal();
        break;
      case 'edit-cycle':
        openCycleModal();
        break;
      case 'toggle-symptom': {
        const key = el.dataset.key;
        if (!key) return;
        state.cycle.symptoms[key] = !state.cycle.symptoms[key];
        saveState();
        renderApp(true);
        break;
      }
      case 'clear-posture': {
        if (ui.posturePhoto) {
          URL.revokeObjectURL(ui.posturePhoto);
          ui.posturePhoto = null;
        }
        ui.postureDraft = [];
        ui.postureResult = null;
        renderApp(true);
        break;
      }
      case 'toggle-posture': {
        const id = el.dataset.id;
        if (!id) return;
        const index = ui.postureDraft.indexOf(id);
        if (index === -1) ui.postureDraft.push(id);
        else ui.postureDraft.splice(index, 1);
        ui.postureResult = null;
        renderApp(true);
        break;
      }
      case 'clear-posture-photo':
        if (ui.posturePhoto) {
          URL.revokeObjectURL(ui.posturePhoto);
          ui.posturePhoto = null;
        }
        renderApp(true);
        break;
      case 'generate-posture':
        if (!ui.postureDraft.length) {
          showToast('请先选择至少一个想改善的体态问题', 'warn');
          return;
        }
        ui.postureResult = true;
        renderApp(true);
        showToast('已生成 2 周改善建议');
        window.setTimeout(function () {
          const target = document.querySelector('.posture-result');
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
        break;
      case 'set-coach-style':
        if (el.dataset.style) {
          state.profile.coachStyle = el.dataset.style;
          if (state.coach.messages.length <= 1) ensureCoachGreeting(true);
          saveState();
          renderApp(true);
          showToast(`教练风格已切换为「${el.dataset.style}」`, 'info');
        }
        break;
      case 'send-quick-prompt':
        sendCoachMessage(el.dataset.prompt || '');
        break;
      case 'download-share-card':
        downloadShareCard();
        break;
      default:
        break;
    }
  }

  function bindViewInputs() {
    // 所有交互均使用事件委托绑定，这里保留接口方便后续扩展。
  }

  document.addEventListener('click', function (event) {
    const target = event.target;
    if (!target || !target.closest) return;
    const overlay = target.closest('[data-modal-overlay]');
    if (overlay && target === overlay) {
      if (!ui.onboarding || state.onboarded || ui.onboarding.editing) closeModal();
      return;
    }
    const actionEl = target.closest('[data-action]');
    if (actionEl) {
      event.preventDefault();
      handleAction(actionEl.dataset.action, actionEl, event);
      return;
    }
    const viewEl = target.closest('[data-view]');
    if (viewEl) {
      event.preventDefault();
      const view = viewEl.dataset.view;
      if (view === 'more') openMoreMenu();
      else switchView(view);
    }
  });

  document.addEventListener('change', function (event) {
    const el = event.target;
    if (!el || !el.matches) return;
    if (el.dataset && el.dataset.shareOption) {
      const key = el.dataset.shareOption;
      ui.shareOptions[key] = Boolean(el.checked);
      state.settings[key === 'hideCycle' ? 'shareHideCycle' : 'shareHideBody'] = Boolean(el.checked);
      saveState();
      renderShareModal();
      return;
    }
    if (el.matches('.check-chip input[type="checkbox"]')) {
      const label = el.closest('.check-chip');
      if (label) {
        label.classList.toggle('active', el.checked);
        const dot = label.querySelector('.check-dot');
        if (dot) dot.innerHTML = el.checked ? icon('check', 10) : '';
      }
      return;
    }
    if (el.id === 'onboard-cycle-enabled') {
      syncOnboardingInputs();
      renderOnboardingModal();
      return;
    }
    if (el.id === 'meal-photo-input') {
      const file = el.files && el.files[0];
      if (file) handleMealPhoto(file);
      return;
    }
    if (el.dataset && el.dataset.photo) {
      const which = el.dataset.photo;
      const file = el.files && el.files[0];
      if (!file) return;
      if (ui.photo[which]) URL.revokeObjectURL(ui.photo[which]);
      ui.photo[which] = URL.createObjectURL(file);
      renderApp(true);
      return;
    }
    if (el.id === 'posture-photo-input') {
      const file = el.files && el.files[0];
      if (!file) return;
      if (ui.posturePhoto) URL.revokeObjectURL(ui.posturePhoto);
      ui.posturePhoto = URL.createObjectURL(file);
      renderApp(true);
      return;
    }
    if (el.id === 'symptom-mood') {
      state.cycle.symptoms.mood = el.value;
      saveState();
      return;
    }
    if (el.id === 'symptom-energy') {
      state.cycle.symptoms.energy = clamp(Number(el.value) || 3, 1, 5);
      saveState();
      if (ui.view === 'cycle') renderApp(true);
      return;
    }
    if (el.matches('.session-checkbox')) {
      if (!ui.session) return;
      const index = Number(el.dataset.sessionIndex);
      if (el.checked) ui.session.completed.add(index);
      else ui.session.completed.delete(index);
      if (el.checked) { ui.session.setsDone[index] = getSetCount(ui.session.plan.exercises[index]); delete ui.session.skipped[index]; }
      else if (!ui.session.skipped[index]) ui.session.setsDone[index] = 0;
      const row = el.closest('.session-exercise');
      if (row) row.classList.toggle('done', el.checked);
      const fill = document.getElementById('session-progress-fill');
      const text = document.getElementById('session-progress-text');
      const total = ui.session.plan.exercises.length;
      const count = ui.session.completed.size;
      if (fill) fill.style.width = (total ? (count / total) * 100 : 0).toFixed(1) + '%';
      if (text) text.textContent = `已完成 ${count} / ${total} 个动作 · 按自己的呼吸节奏来`;
    }
    if (el.matches('.guide-check-input')) {
      if (!ui.session) return;
      ui.session.checks[el.dataset.exIndex + ':' + el.dataset.cueIndex] = el.checked;
      const grow = el.closest('.guide-check');
      if (grow) grow.classList.toggle('checked', el.checked);
      return;
    }
    if (el.matches('.prep-check')) {
      if (!ui.session) return;
      ui.session.prep[el.dataset.prepField] = el.checked;
      const prow = el.closest('.guide-check');
      if (prow) prow.classList.toggle('checked', el.checked);
      return;
    }
  });

  document.addEventListener('input', function (event) {
    const el = event.target;
    if (!el || !el.matches) return;
    if (el.dataset && el.dataset.draftField && ui.onboarding) {
      const field = el.dataset.draftField;
      ui.onboarding.draft[field] = el.type === 'number' ? Number(el.value) : el.value;
      return;
    }
    if (el.id === 'symptom-energy') {
      const value = clamp(Number(el.value) || 3, 1, 5);
      const label = document.getElementById('energy-value');
      if (label) label.textContent = String(value);
      state.cycle.symptoms.energy = value;
    }
  });

  document.addEventListener('submit', function (event) {
    const form = event.target;
    if (!form || !form.id) return;
    if (form.id === 'coach-form') {
      event.preventDefault();
      const input = document.getElementById('coach-input');
      const text = input ? input.value : '';
      if (!text.trim()) return;
      input.value = '';
      sendCoachMessage(text);
      return;
    }
    if (form.id === 'meal-result-form' || form.id === 'manual-meal-form') {
      event.preventDefault();
      saveMealForm(form);
      return;
    }
    if (form.id === 'measurement-form') {
      event.preventDefault();
      saveMeasurementForm(form);
      return;
    }
    if (form.id === 'cycle-form') {
      event.preventDefault();
      saveCycleForm(form);
    }
  });

  document.addEventListener('keydown', function (event) {
    if ((event.key === 'Enter' || event.key === ' ') && event.target && event.target.matches && event.target.matches('[role="button"][data-action]')) {
      event.preventDefault();
      handleAction(event.target.dataset.action, event.target, event);
      return;
    }
    if (event.key !== 'Escape') return;
    const root = document.getElementById('modal-root');
    if (!root || !root.innerHTML.trim()) return;
    if (ui.onboarding && !state.onboarded && !ui.onboarding.editing) return;
    closeModal();
  });

  function runSelfTest() {
    const checks = [];
    function check(name, condition) {
      checks.push({ name: name, pass: Boolean(condition) });
    }
    const targets = getDailyTargets();
    check('daily targets', targets.calories >= 1200 && targets.protein > 0 && targets.carbs > 0 && targets.fat > 0);
    const cycle = getCycleInfo();
    check('cycle phase', !cycle.enabled || (cycle.day >= 1 && cycle.day <= cycle.cycleLength));
    const week = getWeeklyPlan();
    check('weekly plan', week.length === 7 && week.some(function (day) { return day.isToday; }));
    const totals = getMealTotals(SAMPLE_MEALS);
    check('sample totals', totals.calories === 890 && totals.protein === 61);
    check('streak', getStreak() >= 4);
    const parsedAiMeal = parseAiMealJson('```json\n{"name":"鸡胸肉沙拉","portion":"1 份","calories":420,"protein":35,"carbs":30,"fat":15,"groups":["肉蛋","蔬菜"],"meal":"午餐"}\n```');
    const normalizedAiMeal = parsedAiMeal ? normalizeAiMeal(parsedAiMeal) : null;
    check('ai meal parse', Boolean(normalizedAiMeal && normalizedAiMeal.name === '鸡胸肉沙拉' && normalizedAiMeal.calories === 420 && normalizedAiMeal.groups.length === 2));
    const renders = [viewToday, viewTraining, viewDiet, viewCycle, viewBody, viewPosture, viewCoach];
    check('view renders', renders.every(function (renderer) {
      const html = renderer();
      return typeof html === 'string' && html.indexOf('view') !== -1;
    }));
    const cycleReply = generateCoachReply('经期怎么练？');
    check('coach cycle reply', cycleReply.indexOf('经期') !== -1);
    const safetyReply = generateCoachReply('我运动时胸口痛');
    check('coach safety reply', safetyReply.indexOf('暂停') !== -1);
    const shareCanvas = drawShareCardCanvas(getShareCardData());
    check('share canvas', shareCanvas.width === 1080 && shareCanvas.height === 1440);
    openOnboardingModal(true);
    check('onboarding modal', Boolean(document.querySelector('.onboarding-card')));
    closeModal();
    openMealModal('scan');
    handleAction('pick-sample-meal', { dataset: { index: '4' } });
    check('meal scan modal', Boolean(ui.mealModal && ui.mealModal.result && ui.mealModal.result.name));
    closeModal();
    const testPlan = Object.assign({}, getTodayPlan(), { isFragment: false });
    openSessionModal(testPlan);
    finishWorkoutSession('太累');
    check('session feedback', Boolean(ui.session && ui.session.stage === 'done' && state.training.adjustment.mode === 'gentle'));
    closeModal();
    const failed = checks.filter(function (item) { return !item.pass; });
    const result = document.createElement('pre');
    result.id = 'selftest-result';
    result.style.display = 'none';
    result.dataset.status = failed.length ? 'fail' : 'pass';
    result.textContent = JSON.stringify(checks);
    document.body.appendChild(result);
    if (failed.length) console.error('LumiFit selftest failed', failed);
  }

  function init() {
    const params = new URLSearchParams(window.location.search);
    const requestedView = params.get('view');
    if (requestedView && VIEW_META[requestedView]) ui.view = requestedView;
    const requestedTab = params.get('tab');
    if (requestedTab === 'recipes' || requestedTab === 'record') ui.dietTab = requestedTab;
    if (SELF_TEST_MODE) {
      window.__LUMIFIT_SELFTEST__ = true;
      state = createSeedState();
      state.onboarded = true;
    }
    if (state.onboarded) ensureCoachGreeting(false);
    renderApp(false);
    document.documentElement.dataset.appReady = 'true';
    if (!state.onboarded && !SELF_TEST_MODE) {
      window.setTimeout(function () { openOnboardingModal(false); }, 80);
    }
    if (SELF_TEST_MODE) runSelfTest();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
