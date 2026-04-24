export type Category =
  | "全部"
  | "个人资料/头像"
  | "社交媒体"
  | "信息图/教育"
  | "YouTube缩略图"
  | "漫画/故事板"
  | "海报/传单"
  | "App/网页设计";

export interface Prompt {
  id: string;
  title: string;
  author: string;
  authorHandle: string;
  category: Category;
  description: string;
  prompt: string;
  imageUrl: string;
  isFeatured: boolean;
  createdAt: string;
}

export const CATEGORIES: Category[] = [
  "全部",
  "个人资料/头像",
  "社交媒体",
  "信息图/教育",
  "YouTube缩略图",
  "漫画/故事板",
  "海报/传单",
  "App/网页设计",
];

export const PROMPTS: Prompt[] = [
  {
    id: "p-001",
    title: "清新自然头像",
    author: "小鹿同学",
    authorHandle: "@deer.design",
    category: "个人资料/头像",
    description: "适合微信、小红书和社交平台的自然系人像头像。",
    prompt:
      "一张高质量人像头像，年轻亚洲女性，短发，浅色针织衫，窗边自然光，浅景深，柔和肤色，背景干净简约，摄影棚级细节，真实皮肤质感，4K，居中构图",
    imageUrl: "https://placehold.co/800x1000?text=Profile+Avatar",
    isFeatured: true,
    createdAt: "2026-04-20",
  },
  {
    id: "p-002",
    title: "爆款社交媒体封面",
    author: "阿北视觉",
    authorHandle: "@abei.studio",
    category: "社交媒体",
    description: "用于社交平台发布的高吸引力图文封面。",
    prompt:
      "设计一张社交媒体封面图，主题为春季穿搭灵感，粉橙渐变背景，主体为时尚模特半身，加入轻量几何元素和留白区域，画面明亮有层次，风格现代简洁，适合手机端浏览，高清",
    imageUrl: "https://placehold.co/1200x630?text=Social+Media",
    isFeatured: false,
    createdAt: "2026-04-18",
  },
  {
    id: "p-003",
    title: "教育信息图模板",
    author: "图说研究所",
    authorHandle: "@infolab.cn",
    category: "信息图/教育",
    description: "用于课程讲解的可视化信息图样式。",
    prompt:
      "制作一张教育信息图，主题为人工智能发展历程，纵向布局，包含时间轴、图标和关键里程碑模块，配色使用蓝绿色和深灰，层级清晰，文字区域预留，扁平化风格，易读且专业",
    imageUrl: "https://placehold.co/1080x1920?text=Infographic",
    isFeatured: true,
    createdAt: "2026-04-15",
  },
  {
    id: "p-004",
    title: "高点击缩略图",
    author: "影像阿哲",
    authorHandle: "@video.zhe",
    category: "YouTube缩略图",
    description: "强调冲突感和视觉焦点的视频缩略图。",
    prompt:
      "生成一张YouTube视频缩略图，主题为30天健身挑战前后对比，左右分屏构图，左侧疲惫状态右侧精力充沛，夸张表情与动感光效，背景使用高对比红蓝色，突出主体，强烈视觉冲击，16:9",
    imageUrl: "https://placehold.co/1280x720?text=YouTube+Thumbnail",
    isFeatured: false,
    createdAt: "2026-04-12",
  },
  {
    id: "p-005",
    title: "漫画分镜开场",
    author: "阿沫漫画",
    authorHandle: "@amo.comics",
    category: "漫画/故事板",
    description: "适合剧情短篇的漫画故事板开场镜头。",
    prompt:
      "绘制四格漫画故事板，都市雨夜题材，第一格远景城市天际线，第二格主角在霓虹街道奔跑，第三格特写主角紧张神情与雨滴，第四格神秘人物背影出现，电影感分镜，线条清晰，氛围感强",
    imageUrl: "https://placehold.co/1400x900?text=Comic+Storyboard",
    isFeatured: false,
    createdAt: "2026-04-10",
  },
  {
    id: "p-006",
    title: "活动宣传海报",
    author: "橘子设计局",
    authorHandle: "@orange.poster",
    category: "海报/传单",
    description: "用于线下活动推广的视觉海报模板。",
    prompt:
      "设计一张音乐节宣传海报，主色调为紫色和电光蓝，舞台灯光与烟雾效果，中心区域放置主标题位置，下方预留时间地点信息，加入动感粒子和抽象波形元素，风格潮流年轻，印刷级清晰度",
    imageUrl: "https://placehold.co/1000x1500?text=Poster+Flyer",
    isFeatured: true,
    createdAt: "2026-04-08",
  },
];

const stylePrompts: Record<string, string> = {
  ins清新:
    "Instagram aesthetic, bright and airy, soft pastel colors, clean minimalist composition, lifestyle photography style, warm natural light",
  国潮风:
    "Chinese trendy guochao style, traditional Chinese cultural elements mixed with modern streetwear aesthetic, bold colors, dragon phoenix patterns, retro Chinese design",
  极简黑白:
    "minimalist black and white photography, high contrast, clean geometric composition, editorial fashion style, stark shadows",
  复古胶片:
    "vintage 35mm film photography, authentic film grain, warm faded tones, light leaks, retro color grading, nostalgic aesthetic",
  暗黑酷感:
    "dark moody aesthetic, deep shadows, neon accents, edgy underground style, high contrast dramatic lighting, dark aesthetic wallpaper, deep blacks, subtle textures, minimal dark design",
  梦幻少女:
    "dreamy pastel fantasy, soft bokeh, flower petals, fairy tale aesthetic, gentle glowing light, romantic soft focus",
  治愈自然:
    "healing nature scenery, soft morning light, misty forests, gentle colors, peaceful tranquil atmosphere, studio ghibli inspired",
  赛博朋克:
    "cyberpunk cityscape, neon lights, rain reflections, futuristic urban, blade runner aesthetic, purple and cyan tones",
  国风水墨:
    "traditional Chinese ink painting, mountains and mist, elegant brushwork, monochrome with subtle color accents, poetic composition",
  梦幻星空:
    "dreamy galaxy wallpaper, milky way, aurora borealis, cosmic nebula, deep space, purple and blue tones",
  简约几何:
    "minimal geometric wallpaper, clean lines, subtle gradients, modern abstract shapes, sophisticated palette",
  动漫插画:
    "anime illustration style, vibrant colors, detailed character art, manga aesthetic, Japanese animation style",
  lofi复古:
    "lofi aesthetic, cozy room, pixel art influenced, warm amber tones, vintage computer, rainy window, nostalgic",
  温馨治愈:
    "warm and healing design, soft watercolor textures, gentle color palette, heartfelt emotional atmosphere",
  喜庆热闹:
    "festive and celebratory, vibrant red and gold colors, traditional Chinese celebration elements, joyful energetic",
  简约高级:
    "minimalist luxury design, elegant typography, sophisticated color palette, premium feel, clean layout",
  可爱卡通:
    "cute cartoon illustration style, kawaii aesthetic, bright cheerful colors, adorable character elements",
};

const festivalPrompts: Record<string, string> = {
  生日: "birthday celebration, cake with candles, balloons, confetti, birthday party atmosphere",
  春节:
    "Chinese New Year, red lanterns, fireworks, dragon decorations, traditional festive elements, 春节快乐",
  情人节: "Valentines Day, roses, hearts, romantic atmosphere, love letter aesthetic",
  母亲节: "Mothers Day, flowers bouquet, warm family atmosphere, heartfelt and tender",
  父亲节: "Fathers Day, strong and warm, family bond, sincere and heartfelt design",
  中秋节:
    "Mid-Autumn Festival, full moon, mooncakes, lanterns, family reunion atmosphere",
  圣诞节: "Christmas celebration, snow, christmas tree, gifts, warm cozy winter atmosphere",
};

export function buildXiaohongshuPrompt(input: {
  topic: string;
  style: string;
  hasPerson: boolean;
  colorPreference?: string;
}): string {
  return `
    A stunning xiaohongshu (little red book) cover image, vertical format 3:4 ratio,
    Theme: ${input.topic},
    ${stylePrompts[input.style]},
    ${
      input.hasPerson
        ? "featuring an attractive young Asian woman, natural makeup, fashionable outfit, authentic candid pose,"
        : "no people, focus on objects scenery and aesthetic composition,"
    }
    ${input.colorPreference ? `dominant color palette: ${input.colorPreference},` : ""}
    eye-catching composition that would perform well on social media,
    high quality commercial photography style,
    trending xiaohongshu aesthetic,
    crisp sharp details, professional lighting,
    no text no watermark no logo
  `.trim();
}

export function buildFestivalPrompt(input: {
  festival: string;
  recipient: string;
  message?: string;
  style: string;
}): string {
  const autoMessage: Record<string, string> = {
    生日: `祝${input.recipient}生日快乐，万事如意`,
    春节: `祝${input.recipient}新年快乐，龙年大吉`,
    情人节: `送给最爱的${input.recipient}`,
    母亲节: `感谢${input.recipient}的爱，母亲节快乐`,
    父亲节: `感谢${input.recipient}，父亲节快乐`,
    中秋节: `祝${input.recipient}中秋快乐，阖家团圆`,
    圣诞节: `祝${input.recipient}圣诞快乐`,
  };

  const displayMessage =
    input.message || autoMessage[input.festival] || `祝${input.recipient}一切顺心`;

  return `
    A beautiful festival greeting poster design,
    ${festivalPrompts[input.festival] || "festive celebration atmosphere"},
    ${stylePrompts[input.style]},
    The poster includes elegant Chinese text: "${displayMessage}",
    Typography integrated naturally into the design,
    Square format 1:1 ratio,
    Premium greeting card quality,
    Emotionally warm and visually stunning,
    Ready to share on WeChat,
    no additional watermark
  `.trim();
}

export function buildWallpaperPrompt(input: {
  mood: string;
  style: string;
  elements?: string[];
}): string {
  const elementStr =
    input.elements && input.elements.length > 0
      ? `Include these elements: ${input.elements.join(", ")},`
      : "";

  return `
    A stunning mobile phone wallpaper,
    Mood and feeling: ${input.mood},
    ${stylePrompts[input.style]},
    ${elementStr}
    Vertical format optimized for mobile screen 9:16,
    High resolution, rich details,
    Immersive and atmospheric composition,
    Perfect as a phone lock screen or home screen wallpaper,
    Visually captivating with strong aesthetic appeal,
    no text no watermark no UI elements
  `.trim();
}
