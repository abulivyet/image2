"use client";

type FormData = {
  mood: string;
  style: string;
  elements: string[];
};

type Props = {
  value: FormData;
  onChange: (value: FormData) => void;
};

const STYLES = [
  "治愈自然",
  "赛博朋克",
  "国风水墨",
  "暗黑酷感",
  "梦幻星空",
  "简约几何",
  "动漫插画",
  "lofi复古",
];

const ELEMENTS = ["猫咪", "花卉", "山海", "城市", "星空", "咖啡", "雨天", "森林"];

export default function WallpaperForm({ value, onChange }: Props) {
  const toggleElement = (element: string) => {
    if (value.elements.includes(element)) {
      onChange({ ...value, elements: value.elements.filter((item) => item !== element) });
      return;
    }
    onChange({ ...value, elements: [...value.elements, element] });
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-[14px] font-semibold text-[#0A0A0A]">
          你现在的心情或想要的感觉？
        </label>
        <input
          value={value.mood}
          onChange={(event) => onChange({ ...value, mood: event.target.value })}
          placeholder="例如：安静、治愈、想去海边"
          className="w-full rounded-[10px] border-[1.5px] border-[#EFEFED] px-[14px] py-3 text-[15px] outline-none focus:border-[#00C27C]"
          required
        />
      </div>

      <div>
        <p className="mb-2 text-[14px] font-semibold text-[#0A0A0A]">壁纸风格</p>
        <div className="grid grid-cols-2 gap-2">
          {STYLES.map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => onChange({ ...value, style })}
              className={`cursor-pointer rounded-[10px] border-[1.5px] px-3 py-2.5 text-[14px] ${
                value.style === style
                  ? "border-[#00C27C] bg-[#E6FBF3] font-semibold text-[#00A066]"
                  : "border-[#EFEFED] hover:border-[#CDCDC8] hover:bg-[#F7F7F5]"
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-[14px] font-semibold text-[#0A0A0A]">有没有想要的元素？</p>
        <div className="flex flex-wrap gap-2">
          {ELEMENTS.map((element) => (
            <button
              key={element}
              type="button"
              onClick={() => toggleElement(element)}
              className={`rounded-full border-[1.5px] px-3 py-1.5 text-[12px] ${
                value.elements.includes(element)
                  ? "border-[#00C27C] bg-[#E6FBF3] text-[#00A066]"
                  : "border-[#EFEFED] text-[#5A5A55]"
              }`}
            >
              {element}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
