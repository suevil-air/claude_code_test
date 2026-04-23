// 事件数据加载器
// 从 events_data.json 加载预生成的事件，按年龄随机抽取

const fs = require('fs');
const path = require('path');

// 加载预生成的事件数据
const dataPath = path.join(__dirname, 'events_data.json');
let eventsData = {};

try {
  eventsData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  let total = 0;
  for (const age in eventsData) {
    total += eventsData[age].length;
  }
  console.log(`[Events] Loaded ${total} events for ages ${Object.keys(eventsData).join(', ')}`);
} catch (err) {
  console.error('[Events] Failed to load events_data.json:', err.message);
  console.error('[Events] Run "node scripts/generate_events.js" first');
}

function getRandomLocalEvent(state) {
  const age = state.age;
  const pool = eventsData[age];

  if (pool && pool.length > 0) {
    const index = Math.floor(Math.random() * pool.length);
    return pool[index];
  }

  // fallback: 如果找不到该年龄的事件，返回一个兜底事件
  console.warn(`[Events] No events found for age ${age}, using fallback`);
  return {
    text: `孩子{age}岁了，今天平静地度过了一天，什么特别的事也没发生。`,
    choices: [
      { text: "抱了抱孩子，告诉TA你爱TA。", effects: [{ trait: "attachment", delta: 1 }, { trait: "sensitivity", delta: 1 }] },
      { text: "跟孩子聊了聊今天过得怎么样。", effects: [{ trait: "dominance", delta: 1 }, { trait: "independence", delta: 1 }] },
      { text: "各忙各的，度过了普通的一天。", effects: [{ trait: "independence", delta: 1 }, { trait: "sensitivity", delta: -1 }] }
    ]
  };
}

module.exports = { eventsData, getRandomLocalEvent };
