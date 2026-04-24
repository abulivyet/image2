import SceneCard from "@/components/SceneCard";

const scenes = [
  {
    title: "小红书封面",
    emoji: "📱",
    description: "输入主题风格，生成高点击率封面",
    ratio: "3:4 竖版",
    href: "/generate/xiaohongshu",
    enabled: true,
  },
  {
    title: "节日祝福海报",
    emoji: "🎉",
    description: "生日春节情人节，一键生成精美祝福图",
    ratio: "1:1",
    href: "/generate/festival",
    enabled: true,
  },
  {
    title: "手机壁纸",
    emoji: "✨",
    description: "描述你的心情，生成专属壁纸",
    ratio: "9:16",
    href: "/generate/wallpaper",
    enabled: true,
  },
  {
    title: "社交媒体配图",
    emoji: "🖼️",
    description: "输入文案，生成匹配氛围图",
    ratio: "即将上线",
    enabled: false,
  },
  {
    title: "文字排版封面",
    emoji: "✍️",
    description: "输入标题，生成小红书纯文字封面",
    ratio: "即将上线",
    enabled: false,
  },
  {
    title: "表情包生成",
    emoji: "😂",
    description: "输入一句话，生成趣味表情包",
    ratio: "即将上线",
    enabled: false,
  },
];

export default function SceneGrid() {
  return (
    <section id="scenes" className="py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-left text-[22px] font-bold text-[#0A0A0A]">选择你的场景</h2>
        <p className="mt-1 text-left text-[14px] text-[#8C8C88]">
          已有 3 个场景可用，更多即将上线
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {scenes.map((scene) => (
            <SceneCard key={scene.title} {...scene} />
          ))}
        </div>
      </div>
    </section>
  );
}
