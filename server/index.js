const express = require('express');
const path = require('path');
const { getRandomLocalEvent } = require('./events');
const { getAIEvent } = require('./ai');

const app = express();
const PORT = process.env.PORT || 3000;
const USE_AI = process.env.USE_AI === 'true';

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'client')));

// 【核心接口】POST /api/event
app.post('/api/event', async (req, res) => {
  try {
    const state = req.body;

    if (!state || typeof state.age !== 'number' || !state.traits) {
      return res.status(400).json({ error: 'Invalid game state' });
    }

    let result;

    if (USE_AI) {
      result = await getAIEvent(state);
    } else {
      result = { source: 'local', event: getRandomLocalEvent(state) };
    }

    res.json(result);
  } catch (err) {
    console.error('[Server] Error:', err.message);
    // 降级：返回本地事件
    const fallback = getRandomLocalEvent(req.body);
    res.json({ source: 'local', event: fallback });
  }
});

app.listen(PORT, () => {
  console.log(`[Server] Game server running at http://localhost:${PORT}`);
  console.log(`[Server] Mode: ${USE_AI ? 'AI (Claude)' : 'Local (built-in events)'}`);
  console.log(`[Server] To enable AI mode: USE_AI=true CLAUDE_API_KEY=your_key npm start`);
});
