"use client";

type FormData = {
  festival: string;
  recipient: string;
  message: string;
  style: string;
};

type Props = {
  value: FormData;
  onChange: (value: FormData) => void;
};

const FESTIVALS = [
  { label: "生日", emoji: "🎂" },
  { label: "春节", emoji: "🧧" },
  { label: "情人节", emoji: "💝" },
  { label: "母亲节", emoji: "👩" },
  { label: "父亲节", emoji: "👨" },
  { label: "中秋节", emoji: "🥮" },
  { label: "圣诞节", emoji: "🎄" },
  { label: "自定义", emoji: "✨" },
];

const STYLES = ["温馨治愈", "喜庆热闹", "简约高级", "可爱卡通"];

export default function FestivalForm({ value, onChange }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-[14px] font-semibold text-[#0A0A0A]">选择节日</p>
        <div className="grid grid-cols-2 gap-2">
          {FESTIVALS.map((festival) => (
            <button
              key={festival.label}
              type="button"
              onClick={() => onChange({ ...value, festival: festival.label })}
              className={`cursor-pointer rounded-[10px] border-[1.5px] px-3 py-2.5 text-[14px] ${
                value.festival === festival.label
                  ? "border-[#00C27C] bg-[#E6FBF3] font-semibold text-[#00A066]"
                  : "border-[#EFEFED] hover:border-[#CDCDC8] hover:bg-[#F7F7F5]"
              }`}
            >
              {festival.emoji} {festival.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-[14px] font-semibold text-[#0A0A0A]">送给谁？</label>
        <input
          value={value.recipient}
          onChange={(event) => onChange({ ...value, recipient: event.target.value })}
          placeholder='例如："妈妈"、"好朋友小李"'
          className="w-full rounded-[10px] border-[1.5px] border-[#EFEFED] px-[14px] py-3 text-[15px] outline-none focus:border-[#00C27C]"
          required
        />
      </div>

      <div>
        <label className="mb-2 block text-[14px] font-semibold text-[#0A0A0A]">祝福语（可选）</label>
        <input
          value={value.message}
          onChange={(event) => onChange({ ...value, message: event.target.value })}
          placeholder="不填则由 AI 自动生成"
          className="w-full rounded-[10px] border-[1.5px] border-[#EFEFED] px-[14px] py-3 text-[15px] outline-none focus:border-[#00C27C]"
        />
      </div>

      <div>
        <p className="mb-2 text-[14px] font-semibold text-[#0A0A0A]">海报风格</p>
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
    </div>
  );
}
