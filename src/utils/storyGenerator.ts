import type { StoryConfig, Story, StoryParagraph } from "@/types";

interface StoryTemplate {
  themes: string[];
  titleTemplates: Record<string, string>;
  paragraphTemplates: {
    text: string;
    imagePrompt: string;
  }[];
}

const storyTemplates: StoryTemplate[] = [
  {
    themes: ["friendship"],
    titleTemplates: {
      forest: "{主角}和森林里的新朋友",
      seaside: "{主角}在海边的奇妙友谊",
    },
    paragraphTemplates: [
      {
        text: "在一个阳光明媚的早晨，{主角}来到了{场景}，准备开始一天的冒险。{场景装饰}",
        imagePrompt: "{主角}在{场景}中，卡通风格，温馨可爱，儿童插画",
      },
      {
        text: "突然，{主角}听到一阵轻轻的哭泣声。循声望去，发现{朋友}正坐在一旁伤心地抹眼泪。原来{朋友}找不到回家的路了。",
        imagePrompt:
          "{主角}发现哭泣的{朋友}，{场景}背景，柔和色彩，儿童故事插画",
      },
      {
        text: '善良的{主角}立刻走上前去，温柔地说："别担心，我来帮你找回家的路！"于是两个小伙伴手牵着手，一起踏上了寻找的旅程。',
        imagePrompt: "{主角}和{朋友}手拉手，友谊的画面，{场景}，温暖可爱",
      },
      {
        text: "一路上，他们遇到了许多有趣的事情。{场景冒险}虽然累得气喘吁吁，但谁也没有抱怨。",
        imagePrompt: "{主角}和{朋友}一起经历冒险，{场景}，快乐活泼，儿童插画",
      },
      {
        text: "终于，他们找到了{朋友}的家！{朋友}的爸爸妈妈高兴极了，邀请{主角}一起吃美味的晚餐。从那以后，{主角}和{朋友}成了最好的朋友，每天都一起在{场景}玩耍。",
        imagePrompt:
          "{主角}和{朋友}一家人快乐地聚餐，温馨结局，{场景}风格，儿童故事插画",
      },
    ],
  },
  {
    themes: ["bravery"],
    titleTemplates: {
      forest: "{主角}的勇敢大冒险",
      seaside: "{主角}在海边的勇敢之旅",
    },
    paragraphTemplates: [
      {
        text: '今天是特别的一天，{主角}决定去{场景}深处探险。妈妈叮嘱要小心，但{主角}拍着胸脯说："放心吧，我会很勇敢的！" {场景装饰}',
        imagePrompt:
          "勇敢的{主角}准备出发去{场景}探险，卡通风格，积极向上，儿童插画",
      },
      {
        text: '走着走着，天色突然变暗了。{困难场景}{主角}心里有点害怕，想起了妈妈说的话："勇敢不是不害怕，而是害怕时依然往前走。"',
        imagePrompt:
          "{主角}面对{困难场景}，有点紧张但很勇敢，{场景}，儿童故事插画",
      },
      {
        text: "{主角}深吸一口气，拍拍自己的胸口给自己打气。然后开动脑筋，仔细观察周围的环境。{主角}发现了{解决线索}！",
        imagePrompt: "{主角}开动脑筋思考问题，发现线索，卡通风格，聪明可爱",
      },
      {
        text: "按照找到的线索，{主角}小心翼翼地继续前进。虽然一路上遇到了{挑战}，但{主角}都一一克服了。",
        imagePrompt: "{主角}勇敢地克服挑战，{场景}，勇气满满的画面，儿童插画",
      },
      {
        text: '终于，{主角}成功完成了探险！回到家里，{主角}激动地给大家讲述今天的经历。爸爸妈妈骄傲地抱起{主角}说："我们的小宝贝真是太勇敢了！"那天晚上，{主角}带着满足的微笑进入了甜甜的梦乡。',
        imagePrompt:
          "{主角}被爸爸妈妈骄傲地抱着，温馨幸福的结局，{场景}风格，温暖儿童插画",
      },
    ],
  },
];

const characterMap: Record<
  string,
  { name: string; friend: string; friendEmoji: string }
> = {
  rabbit: {
    name: "小兔子白白",
    friend: "小松鼠松松",
    friendEmoji: "🐿️",
  },
  bear: {
    name: "小熊贝贝",
    friend: "小狐狸花花",
    friendEmoji: "🦊",
  },
};

const sceneMap: Record<
  string,
  {
    name: string;
    decoration: string;
    adventure: string;
    difficulty: string;
    clue: string;
    challenge: string;
  }
> = {
  forest: {
    name: "神秘的大森林",
    decoration: "阳光透过树叶洒下斑驳的光影，小鸟在枝头欢快地唱着歌。",
    adventure:
      "他们一起爬过小山坡，穿过蘑菇丛，还在清澈的小溪边喝了甜甜的泉水。",
    difficulty:
      "树林变得越来越密，连熟悉的小路都看不清了。远处还传来奇怪的声音...",
    clue: "一棵大树上刻着的箭头标记，指向森林深处",
    challenge: "长满荆棘的小路和摇晃的独木桥",
  },
  seaside: {
    name: "美丽的海边",
    decoration: "海浪轻轻拍打着金色的沙滩，海鸥在天空中自由飞翔。",
    adventure: "他们一起捡五彩的贝壳，追逐小螃蟹，还用沙子堆了一座漂亮的城堡。",
    difficulty:
      "海面上突然起了大雾，连岸边的灯塔都看不见了，海水似乎也在慢慢涨潮...",
    clue: "海滩上一串特别的脚印，通向一块巨大的礁石后面",
    challenge: "湿滑的礁石和突然涌来的大浪",
  },
};

const themeMap: Record<string, string> = {
  friendship: "友谊",
  bravery: "勇敢",
};

function getImageUrl(prompt: string): string {
  const encodedPrompt = encodeURIComponent(prompt);
  return `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodedPrompt}&image_size=square_hd`;
}

export function generateStory(config: StoryConfig): Story {
  const { character, scene, theme } = config;

  const template = storyTemplates.find((t) => t.themes.includes(theme));
  if (!template) {
    throw new Error("未找到匹配的故事模板");
  }

  const charInfo = characterMap[character];
  const sceneInfo = sceneMap[scene];

  let title = template.titleTemplates[scene]
    .replace("{主角}", charInfo.name)
    .replace("{场景}", sceneInfo.name)
    .replace("{主题}", themeMap[theme]);

  const paragraphs: StoryParagraph[] = template.paragraphTemplates.map((p) => {
    let text = p.text
      .replace(/\{主角\}/g, charInfo.name)
      .replace(/\{朋友\}/g, charInfo.friend)
      .replace(/\{场景\}/g, sceneInfo.name)
      .replace(/\{场景装饰\}/g, sceneInfo.decoration)
      .replace(/\{场景冒险\}/g, sceneInfo.adventure)
      .replace(/\{困难场景\}/g, sceneInfo.difficulty)
      .replace(/\{解决线索\}/g, sceneInfo.clue)
      .replace(/\{挑战\}/g, sceneInfo.challenge);

    let imagePrompt = p.imagePrompt
      .replace("{主角}", charInfo.name)
      .replace("{朋友}", charInfo.friend)
      .replace("{场景}", sceneInfo.name);

    return {
      text,
      imagePrompt: getImageUrl(imagePrompt),
    };
  });

  return {
    title,
    paragraphs,
  };
}
