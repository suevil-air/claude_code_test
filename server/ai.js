// AI事件生成器 - Claude API调用封装
// 支持无key降级到本地事件

const { getRandomLocalEvent } = require('./events');

async function getAIEvent(state) {
  const apiKey = process.env.CLAUDE_API_KEY;

  // 如果没有API Key，自动降级到本地事件
  if (!apiKey || apiKey === '') {
    console.log('[AI] No API key found, falling back to local events');
    return { source: 'local', event: getRandomLocalEvent(state) };
  }

  const traits = state.traits;
  const prompt = `你是一个AI驱动的养成游戏事件生成器。请生成一个有趣的、荒诞温暖的养育事件。

当前游戏状态：
- 孩子年龄：${state.age}岁
- 当前性格数值：敏感度${traits.sensitivity}，支配欲${traits.dominance}，依赖度${traits.attachment}，独立性${traits.independence}

要求：
1. 事件要符合孩子的年龄特点
2. 风格要轻松搞笑、略荒诞但温暖
3. 提供3个选项，每个选项要有不同的性格影响
4. 性格变化值的范围是 -2 到 +2

请严格按以下JSON格式返回，不要包含任何其他文字：
{
  "text": "事件描述文本",
  "choices": [
    {
      "text": "选项描述",
      "effects": [{"trait": "sensitivity", "delta": 1}]
    }
  ]
}

注意：trait只能是以下四个之一：sensitivity, dominance, attachment, independence。
每个选项的effects数组可以包含1-2个effect。`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20241022',
        max_tokens: 500,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      console.log('[AI] API request failed, falling back to local events');
      return { source: 'local', event: getRandomLocalEvent(state) };
    }

    const data = await response.json();
    const content = data.content[0].text;

    // 解析JSON
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.log('[AI] Failed to parse AI response, falling back to local events');
      return { source: 'local', event: getRandomLocalEvent(state) };
    }

    const eventData = JSON.parse(jsonMatch[0]);

    // 验证结构
    if (!eventData.text || !Array.isArray(eventData.choices) || eventData.choices.length !== 3) {
      console.log('[AI] Invalid event structure, falling back to local events');
      return { source: 'local', event: getRandomLocalEvent(state) };
    }

    return { source: 'ai', event: eventData };
  } catch (err) {
    console.log('[AI] Error:', err.message, '- falling back to local events');
    return { source: 'local', event: getRandomLocalEvent(state) };
  }
}

module.exports = { getAIEvent };
