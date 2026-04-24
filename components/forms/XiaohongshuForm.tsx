"use client";

type FormData = {
  topic: string;
  style: string;
  hasPerson: boolean;
  colorPreference: string | undefined;
};

type Props = {
  value: FormData;
  onChange: (value: FormData) => void;
};

const STYLES = ["ins清新", "国潮风", "极简黑白", "复古胶片", "暗黑酷感", "梦幻少女"];
const COLORS = ["白", "黑", "米色", "绿", "粉", "蓝", "橙", "紫"];
const COLOR_HEX: Record<string, string> = {
  白: "#FFFFFF",
  黑: "#0A0A0A",
  米色: "#EADBC8",
  绿: "#00C27C",
  粉: "#F7A8B8",
  蓝: "#5B8DEF",
  橙: "#FF9F43",
  紫: "#9B6BDF",
};

export default function XiaohongshuForm({ value, onChange }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-[14px] font-semibold text-[#0A0A0A]">这篇笔记讲什么？</label>
        <input
          value={value.topic}
          onChange={(event) => onChange({ ...value, topic: event.target.value })}
          placeholder="例如：夏日防晒穿搭推荐"
          className="w-full rounded-[10px] border-[1.5px] border-[#EFEFED] px-[14px] py-3 text-[15px] outline-none focus:border-[#00C27C]"
          required
        />
      </div>

      <div>
        <p className="mb-2 text-[14px] font-semibold text-[#0A0A0A]">封面风格</p>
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

      <div className="flex items-center justify-between rounded-[10px] border-[1.5px] border-[#EFEFED] px-[14px] py-3">
        <p className="text-[14px] font-semibold text-[#0A0A0A]">画面里有人吗？</p>
        <button
          type="button"
          onClick={() => onChange({ ...value, hasPerson: !value.hasPerson })}
          className={`h-6 w-11 rounded-full p-1 transition ${
            value.hasPerson ? "bg-[#00C27C]" : "bg-zinc-300"
          }`}
        >
          <span
            className={`block h-4 w-4 rounded-full bg-white transition ${
              value.hasPerson ? "translate-x-5" : ""
            }`}
          />
        </button>
      </div>

      <div>
        <p className="mb-2 text-[14px] font-semibold text-[#0A0A0A]">主色调（可选）</p>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() =>
                onChange({
                  ...value,
                  colorPreference: value.colorPreference === color ? undefined : color,
                })
              }
              className="h-7 w-7 rounded-full border border-[#EFEFED]"
              style={{
                backgroundColor: COLOR_HEX[color],
                outline: value.colorPreference === color ? "3px solid #00C27C" : "none",
                outlineOffset: "2px",
              }}
              aria-label={color}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
