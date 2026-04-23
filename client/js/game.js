// 游戏核心逻辑（纯前端版）

const INITIAL_TRAITS = {
  sensitivity: 5,
  dominance: 5,
  attachment: 5,
  independence: 5
};

const BAR_DISPLAY_MAX = 20;
const TRAIT_KEYS = ['sensitivity', 'dominance', 'attachment', 'independence'];

// 游戏状态
let state = {
  age: 3,
  traits: { ...INITIAL_TRAITS },
  history: []
};

// DOM 元素
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const endingScreen = document.getElementById('ending-screen');
const ageValue = document.getElementById('age-value');
const ageProgress = document.getElementById('age-progress');
const eventText = document.getElementById('event-text');
const eventAgeTag = document.querySelector('.event-age-tag');
const choiceButtons = document.querySelectorAll('.choice-btn');

// ====== 工具函数 ======

function updateProgress() {
  const progress = ((state.age - 3) / (18 - 3)) * 100;
  ageProgress.style.width = Math.min(progress, 100) + '%';
}

function updateTraitsUI() {
  TRAIT_KEYS.forEach(key => {
    const value = state.traits[key];
    document.getElementById('trait-' + key).textContent = value;
    document.getElementById('trait-bar-' + key).style.width = Math.min((value / BAR_DISPLAY_MAX) * 100, 100) + '%';
  });
}

// ====== 事件系统 ======

function getRandomEvent() {
  const pool = EVENTS_DATA[state.age];
  if (pool && pool.length > 0) {
    return pool[Math.floor(Math.random() * pool.length)];
  }
  // 兜底
  return {
    text: `孩子${state.age}岁了，今天平静地度过了一天。`,
    choices: [
      { text: "抱了抱孩子，告诉TA你爱TA。", effects: [{ trait: "attachment", delta: 1 }, { trait: "sensitivity", delta: 1 }] },
      { text: "跟孩子聊了聊今天过得怎么样。", effects: [{ trait: "dominance", delta: 1 }, { trait: "independence", delta: 1 }] },
      { text: "各忙各的，度过了普通的一天。", effects: [{ trait: "independence", delta: 1 }, { trait: "sensitivity", delta: -1 }] }
    ]
  };
}

function renderEvent(event) {
  eventAgeTag.textContent = state.age + '岁的事件';
  eventText.textContent = event.text;
  eventText.style.opacity = '0';
  setTimeout(() => { eventText.style.opacity = '1'; }, 50);

  choiceButtons.forEach((btn, index) => {
    if (event.choices && event.choices[index]) {
      btn.textContent = event.choices[index].text;
      btn.dataset.effects = JSON.stringify(event.choices[index].effects || []);
      btn.classList.remove('selected');
    }
  });

  setChoicesDisabled(false);
}

function setChoicesDisabled(disabled) {
  choiceButtons.forEach(btn => { btn.disabled = disabled; });
}

// ====== 游戏流程 ======

function handleChoice(index) {
  const btn = choiceButtons[index];
  btn.classList.add('selected');
  setChoicesDisabled(true);

  // 应用效果
  const effects = JSON.parse(btn.dataset.effects || '[]');
  effects.forEach(effect => {
    if (effect.trait && state.traits[effect.trait] !== undefined) {
      state.traits[effect.trait] += effect.delta || 0;
    }
  });

  // 记录历史
  state.history.push({
    age: state.age,
    choiceIndex: index,
    effects: effects,
    traitsAfter: { ...state.traits }
  });

  // 年龄+1
  state.age++;

  // 更新UI
  ageValue.textContent = state.age;
  updateTraitsUI();
  updateProgress();

  // 判断是否结束
  if (state.age > 18) {
    showEnding();
    return;
  }

  // 下一个事件
  const nextEvent = getRandomEvent();
  renderEvent(nextEvent);
}

function showEnding() {
  gameScreen.classList.add('hidden');
  endingScreen.classList.remove('hidden');

  const t = state.traits;
  const flowerScore = t.sensitivity + t.attachment;
  const melonScore = t.dominance + t.independence;
  const isFlower = flowerScore > melonScore;

  const iconEl = document.getElementById('ending-icon');
  const titleEl = document.getElementById('ending-title');
  const subtitleEl = document.getElementById('ending-subtitle');

  if (isFlower) {
    iconEl.textContent = '🌸';
    titleEl.textContent = '花开结果';
    subtitleEl.textContent = '你的孩子是一朵温柔的花 🌸';
  } else {
    iconEl.textContent = '🍈';
    titleEl.textContent = '瓜熟蒂落';
    subtitleEl.textContent = '你的孩子是一颗坚实的瓜 🍈';
  }

  TRAIT_KEYS.forEach(key => {
    document.getElementById('end-' + key).textContent = t[key];
  });

  document.getElementById('ending-description').textContent = generateEndingDescription(t, isFlower);
}

function generateEndingDescription(t, isFlower) {
  const parts = [];
  if (t.sensitivity >= 14) parts.push('你的孩子心思细腻，能感知世界最微小的美好与哀伤。');
  else if (t.sensitivity <= 6) parts.push('你的孩子神经大条，天塌下来也能先吃完手里的饭。');
  if (t.dominance >= 14) parts.push('TA天生具有领导气质，走到哪里都是人群的焦点。');
  else if (t.dominance <= 6) parts.push('TA性格温和，从不与人争抢，是大家眼中最靠谱的伙伴。');
  if (t.attachment >= 14) parts.push('TA非常重视感情，和你之间的关系亲密无间。');
  else if (t.attachment <= 6) parts.push('TA独立自主，习惯于独自面对生活中的挑战。');
  if (t.independence >= 14) parts.push('TA有自己明确的想法和主见，从不随波逐流。');
  else if (t.independence <= 6) parts.push('TA喜欢依靠他人，相信团结就是力量。');
  if (isFlower) {
    parts.push('\nTA最终长成了一朵独特的花——美丽、敏感、充满爱。也许这个世界并不总是温柔，但TA的存在本身，就是一种温柔。');
  } else {
    parts.push('\nTA最终长成了一颗坚实的瓜——稳重、强大、值得依靠。经历风雨而不倒，是那种「看似平凡，实则不凡」的人。');
  }
  return parts.join('');
}

// ====== 初始化 ======

function initGame() {
  if (typeof EVENTS_DATA === 'undefined') {
    eventText.textContent = '错误：事件数据未加载，请检查网络连接后刷新页面。';
    return;
  }

  state = {
    age: 3,
    traits: { ...INITIAL_TRAITS },
    history: []
  };

  startScreen.classList.add('hidden');
  endingScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');

  ageValue.textContent = '3';
  updateTraitsUI();
  updateProgress();

  const firstEvent = getRandomEvent();
  renderEvent(firstEvent);
}

// ====== 绑定事件 ======

choiceButtons.forEach((btn, index) => {
  btn.addEventListener('click', () => handleChoice(index));
});

document.getElementById('start-btn').addEventListener('click', initGame);
document.getElementById('restart-btn').addEventListener('click', () => {
  endingScreen.classList.add('hidden');
  startScreen.classList.remove('hidden');
});
