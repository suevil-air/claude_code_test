// 本地事件数据（16个预设事件，age 3~18）
// 风格：轻松搞笑 + 略荒诞 + 温暖

const events = [
  {
    id: 0,
    age: 3,
    text: "你把孩子送到托儿所门口。孩子第一次背着小书包，回头看了你一眼，眼泪汪汪地拽着你的手指不肯松开：「妈妈/爸爸别走……我怕。」",
    choices: [
      {
        text: "蹲下来抱了抱孩子，轻声说：「妈妈/爸爸就在门口等你放学，第一个来接你，好不好？」",
        effects: [{ trait: "attachment", delta: 2 }, { trait: "sensitivity", delta: 1 }]
      },
      {
        text: "「你看那边有滑滑梯！去玩一下，妈妈/爸爸马上就回来。」然后趁孩子转头时悄悄离开。",
        effects: [{ trait: "independence", delta: 2 }, { trait: "dominance", delta: 1 }]
      },
      {
        text: "心一软：「好了好了，今天不去了，妈妈/爸爸带你去公园玩。」",
        effects: [{ trait: "attachment", delta: 2 }, { trait: "independence", delta: -1 }]
      }
    ]
  },
  {
    id: 15,
    age: 4,
    text: "孩子从幼儿园回来，脸蛋红扑扑的，神秘兮兮地凑到你耳边说：「妈妈/爸爸，我喜欢班上的小美！我跟她说长大了要娶她！」",
    choices: [
      {
        text: "忍不住笑出来：「哇！那我们小美喜欢什么呢？明天给她带个小礼物去？」",
        effects: [{ trait: "sensitivity", delta: 2 }, { trait: "attachment", delta: 1 }]
      },
      {
        text: "「你才多大就想这个？好好吃饭长高高才是正经事！」",
        effects: [{ trait: "dominance", delta: 1 }, { trait: "independence", delta: 1 }]
      },
      {
        text: "认真地跟孩子说：「喜欢一个人就要对TA好，你要学会分享和照顾别人哦。」",
        effects: [{ trait: "sensitivity", delta: 1 }, { trait: "attachment", delta: 2 }]
      }
    ]
  },
  {
    id: 1,
    age: 5,
    text: "今天是幼儿园第一天，你送孩子到门口。孩子紧紧拽着你的衣角，眼眶里泪花在打转：「妈妈/爸爸，我不想进去，里面的人我都不认识……」",
    choices: [
      {
        text: "蹲下来擦掉孩子的眼泪，温柔地说：「去吧，交到新朋友就不害怕了。」",
        effects: [{ trait: "sensitivity", delta: 2 }, { trait: "attachment", delta: 1 }]
      },
      {
        text: "拍拍孩子的背：「哭什么哭，男子汉/大丈夫要勇敢！进去吧！」",
        effects: [{ trait: "dominance", delta: 2 }, { trait: "independence", delta: 1 }]
      },
      {
        text: "叹了口气抱起孩子：「算了，今天不去了，妈妈/爸爸陪你回家。」",
        effects: [{ trait: "attachment", delta: 2 }, { trait: "independence", delta: -1 }]
      }
    ]
  },
  {
    id: 2,
    age: 6,
    text: "孩子最心爱的玩具小熊不见了，翻遍了整个房间也没找到。孩子坐在地上嚎啕大哭：「我的小熊！没有它我睡不着！」",
    choices: [
      {
        text: "和孩子一起翻箱倒柜地找，最后在床底下找到了，孩子破涕为笑。",
        effects: [{ trait: "attachment", delta: 1 }, { trait: "sensitivity", delta: 1 }]
      },
      {
        text: "「旧的不去新的不来，走，去超市给你买个更大的！」",
        effects: [{ trait: "dominance", delta: 1 }, { trait: "independence", delta: 1 }]
      },
      {
        text: "「找不到就别找了，反正早晚要丢的，要学会习惯失去。」",
        effects: [{ trait: "independence", delta: 2 }, { trait: "sensitivity", delta: -1 }]
      }
    ]
  },
  {
    id: 3,
    age: 7,
    text: "老师打电话说孩子在学校跟同桌打架了。你赶到学校，看到两个孩子都气鼓鼓的，像两只炸毛的小猫。老师说是因为一块橡皮。",
    choices: [
      {
        text: "蹲下来问清楚原因，然后引导两个孩子互相道歉、握手言和。",
        effects: [{ trait: "sensitivity", delta: 1 }, { trait: "dominance", delta: -1 }]
      },
      {
        text: "「他先抢你东西的？打得好！但不能先动手，下次告诉老师。」",
        effects: [{ trait: "dominance", delta: 2 }, { trait: "independence", delta: 1 }]
      },
      {
        text: "替孩子向对方道歉，然后拉着孩子回家：「以后别跟这种同学玩了。」",
        effects: [{ trait: "attachment", delta: 1 }, { trait: "sensitivity", delta: 1 }]
      }
    ]
  },
  {
    id: 4,
    age: 8,
    text: "周末逛公园时，孩子捡到一只受伤的小麻雀，捧在手心里小心翼翼地跑过来：「它能活下来吗？我们带它回家好不好？」",
    choices: [
      {
        text: "和孩子一起用纸箱做了一个小窝，给麻雀喂水喂食，悉心照料了三天。",
        effects: [{ trait: "sensitivity", delta: 2 }, { trait: "attachment", delta: 1 }]
      },
      {
        text: "「把它放回去吧，大自然的规则就是这样，适者生存。」",
        effects: [{ trait: "independence", delta: 2 }, { trait: "sensitivity", delta: -1 }]
      },
      {
        text: "打电话问了一圈，最后找到了附近的动物救助站，带孩子一起送了过去。",
        effects: [{ trait: "dominance", delta: 1 }, { trait: "independence", delta: 1 }]
      }
    ]
  },
  {
    id: 5,
    age: 9,
    text: "学校要举办才艺展示大会，每个班都要出节目。孩子回家后闷闷不乐：「老师说每个人都要上台……可是我不敢。」",
    choices: [
      {
        text: "鼓励孩子报名唱歌，每天晚上陪孩子练歌，还帮孩子设计了舞台动作。",
        effects: [{ trait: "dominance", delta: 1 }, { trait: "independence", delta: 1 }]
      },
      {
        text: "「不想去就不去，我帮你跟老师说身体不舒服。」",
        effects: [{ trait: "attachment", delta: 1 }, { trait: "independence", delta: -1 }]
      },
      {
        text: "「越是害怕越要面对！这次逃避了，下次还会怕。」",
        effects: [{ trait: "dominance", delta: 2 }, { trait: "sensitivity", delta: -1 }]
      }
    ]
  },
  {
    id: 6,
    age: 10,
    text: "孩子放学回来气呼呼地把书包摔在地上：「学校有人欺负我！说我穿的鞋子是假的，还推了我一把！」",
    choices: [
      {
        text: "安抚孩子的情绪，然后教孩子如何坚定地表达自己的立场：「看着他的眼睛说，请你尊重我。」",
        effects: [{ trait: "dominance", delta: 2 }, { trait: "independence", delta: 1 }]
      },
      {
        text: "「明天我带你去找老师！校园霸凌不能忍，我陪你去讨个说法。」",
        effects: [{ trait: "attachment", delta: 2 }, { trait: "sensitivity", delta: 1 }]
      },
      {
        text: "「别理他们就好了，你越在意他们越来劲。专注学习才是正事。」",
        effects: [{ trait: "independence", delta: 2 }, { trait: "sensitivity", delta: -1 }]
      }
    ]
  },
  {
    id: 7,
    age: 11,
    text: "月考成绩出来了，孩子在班上考了第15名。孩子拿着成绩单站在你面前，小声说：「我……我尽力了。」其实你看到试卷上有很多粗心大意的错误。",
    choices: [
      {
        text: "「尽力就好，下次我们认真检查一遍，一定能做得更好。」然后和孩子一起分析错题。",
        effects: [{ trait: "sensitivity", delta: 1 }, { trait: "independence", delta: 1 }]
      },
      {
        text: "「第15名？你平时是不是光顾着玩了？从明天开始每天多学一小时。」",
        effects: [{ trait: "dominance", delta: 2 }, { trait: "independence", delta: -1 }]
      },
      {
        text: "「没事，成绩不重要，你开心就好。周末带你去游乐园放松一下。」",
        effects: [{ trait: "attachment", delta: 2 }, { trait: "sensitivity", delta: 1 }]
      }
    ]
  },
  {
    id: 8,
    age: 12,
    text: "明天是学校运动会，孩子报名了400米接力跑。晚上孩子躺在床上翻来覆去睡不着：「万一我掉棒了怎么办？大家会怪我吗？」",
    choices: [
      {
        text: "坐在床边给孩子讲自己小时候参加运动会的故事，最后说：「不管结果怎样，你都永远是妈妈/爸爸的骄傲。」",
        effects: [{ trait: "attachment", delta: 2 }, { trait: "sensitivity", delta: 1 }]
      },
      {
        text: "「掉棒了就捡起来继续跑！人生就是这样，摔倒了爬起来就行了。」",
        effects: [{ trait: "dominance", delta: 1 }, { trait: "independence", delta: 1 }]
      },
      {
        text: "「你要是真这么紧张，明天我帮你跟老师说身体不舒服，咱们不比了。」",
        effects: [{ trait: "attachment", delta: 1 }, { trait: "independence", delta: -1 }]
      }
    ]
  },
  {
    id: 9,
    age: 13,
    text: "你发现孩子最近总是一个人对着手机傻笑，有时候写到一半的作业本上画满了爱心。某天你路过孩子房间，听到TA在跟朋友打电话：「TA今天在操场打球的时候看了我一眼！！你说TA是不是也喜欢我？！」",
    choices: [
      {
        text: "敲敲门进去，递上一盘水果，装作不经意地说：「喜欢一个人是美好的事情，需要妈妈/爸爸帮你参谋一下吗？」",
        effects: [{ trait: "attachment", delta: 2 }, { trait: "sensitivity", delta: 1 }]
      },
      {
        text: "严肃地提醒：「你现在的主要任务是学习，感情的事情太早了，分了心收不回来。」",
        effects: [{ trait: "dominance", delta: 2 }, { trait: "independence", delta: -1 }]
      },
      {
        text: "跟孩子分享自己当年的初恋故事，然后笑着说：「不管发生什么，妈妈/爸爸都站在你这边。」",
        effects: [{ trait: "sensitivity", delta: 2 }, { trait: "independence", delta: 1 }]
      }
    ]
  },
  {
    id: 10,
    age: 14,
    text: "孩子最近迷上了网络直播，偷偷用你的手机给主播打赏了500块钱。你发现后，孩子涨红了脸：「我就是……就是觉得主播很辛苦，想支持一下……」",
    choices: [
      {
        text: "心平气和地坐下来跟孩子谈钱的概念，约定每个月给固定的零花钱，由孩子自己支配。",
        effects: [{ trait: "independence", delta: 2 }, { trait: "dominance", delta: 1 }]
      },
      {
        text: "当场发了大火：「你知道500块妈妈/爸爸要赚多久吗？这个月零花钱全部扣掉！」",
        effects: [{ trait: "dominance", delta: 2 }, { trait: "attachment", delta: -1 }]
      },
      {
        text: "虽然很生气，但看到孩子认错的样子又心软了：「算了，下次别这样了。你喜欢直播，要不要自己试着做一个？」",
        effects: [{ trait: "sensitivity", delta: 2 }, { trait: "independence", delta: 1 }]
      }
    ]
  },
  {
    id: 11,
    age: 15,
    text: "孩子心事重重地坐到饭桌对面，半天才开口：「我喜欢上了一个人……是班上的同学。TA好像也喜欢我，昨天TA递给了我一封情书。我……我不知道该怎么办。」",
    choices: [
      {
        text: "放下筷子，认真地看着孩子的眼睛：「这是你人生中很珍贵的一份感情，不管你怎么决定，妈妈/爸爸都支持你。但记住，真正的喜欢是让彼此变得更好。」",
        effects: [{ trait: "sensitivity", delta: 2 }, { trait: "attachment", delta: 1 }]
      },
      {
        text: "「恋爱可以，但约法三章：成绩不能下降，晚上9点前回家，有什么事情要跟家里说。」",
        effects: [{ trait: "dominance", delta: 1 }, { trait: "independence", delta: 1 }]
      },
      {
        text: "「你现在还小，根本不懂什么是爱情。等上了大学再见识见识，别急着把自己搭进去。」",
        effects: [{ trait: "dominance", delta: 2 }, { trait: "sensitivity", delta: -1 }]
      }
    ]
  },
  {
    id: 12,
    age: 16,
    text: "你在帮孩子整理房间时，无意中看到了抽屉里的一封信——是一封情书。字迹很工整，显然是很用心写的。孩子发现你看到了，一把抢过来：「你怎么随便翻我东西！」",
    choices: [
      {
        text: "「对不起，是妈妈/爸爸不对。不过……可以跟说说TA是怎样的人吗？」",
        effects: [{ trait: "attachment", delta: 2 }, { trait: "sensitivity", delta: 1 }]
      },
      {
        text: "「早恋会影响学习的你知道吗？现阶段你的任务是读书，不是谈情说爱。」",
        effects: [{ trait: "dominance", delta: 2 }, { trait: "independence", delta: -1 }]
      },
      {
        text: "「青春期有喜欢的人很正常，但要注意分寸。我相信你能处理好。」",
        effects: [{ trait: "independence", delta: 2 }, { trait: "dominance", delta: 1 }]
      }
    ]
  },
  {
    id: 13,
    age: 17,
    text: "高考倒计时30天，孩子却在房间里偷偷打游戏被你抓了个正着。书桌上摊着模拟考试卷，数学只考了68分。孩子紧张地看着你。",
    choices: [
      {
        text: "装作没看到游戏画面，走过去把试卷拿起来看了看：「这道题我也不会，要不我们一起研究一下？」",
        effects: [{ trait: "sensitivity", delta: 2 }, { trait: "attachment", delta: 1 }]
      },
      {
        text: "「现在什么时候了还玩游戏？手机交上来，高考完了再还你！」",
        effects: [{ trait: "dominance", delta: 2 }, { trait: "sensitivity", delta: -1 }]
      },
      {
        text: "坐下跟孩子认真谈了一次，最后约定每天学习4小时可以玩30分钟游戏放松。",
        effects: [{ trait: "independence", delta: 2 }, { trait: "dominance", delta: 1 }]
      }
    ]
  },
  {
    id: 14,
    age: 18,
    text: "今天是孩子18岁生日。你翻出了一本厚厚的相册，每一页都记录着这些年来的点点滴滴。孩子坐在你身边，头靠在你的肩膀上。你问：「这么多年过去了，你觉得妈妈/爸爸是个合格的家长吗？」",
    choices: [
      {
        text: "孩子笑了：「你是我见过最好的妈妈/爸爸。」然后给了你一个大大的拥抱。",
        effects: [{ trait: "attachment", delta: 2 }, { trait: "sensitivity", delta: 2 }]
      },
      {
        text: "孩子认真地看着你：「你教会了我勇敢和坚强。虽然有时候很啰嗦，但我知道你是为了我好。」",
        effects: [{ trait: "dominance", delta: 2 }, { trait: "independence", delta: 2 }]
      },
      {
        text: "孩子沉默了半晌，轻轻说：「有时候我希望你不要那么保护我，但我现在明白了，那是你爱我的方式。」",
        effects: [{ trait: "sensitivity", delta: 1 }, { trait: "independence", delta: 1 }, { trait: "attachment", delta: 1 }, { trait: "dominance", delta: 1 }]
      }
    ]
  }
];

function getRandomLocalEvent(state) {
  // 根据年龄找到匹配的事件
  const ageEvents = events.filter(e => e.age === state.age);
  if (ageEvents.length > 0) {
    return ageEvents[0];
  }
  // fallback: 如果没找到，返回最后一个事件
  return events[events.length - 1];
}

module.exports = { events, getRandomLocalEvent };
