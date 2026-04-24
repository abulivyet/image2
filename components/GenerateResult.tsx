import { Check, Copy, Download } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

type Props = {
  imageUrl?: string;
  loading: boolean;
  onRegenerate: () => void;
  scene: string;
};

const sceneTipMap: Record<string, string> = {
  xiaohongshu: "图片已按3:4比例生成，可直接上传小红书",
  festival: "长按图片保存，直接发送微信",
  wallpaper: "长按图片保存，设置为手机壁纸",
};

export default function GenerateResult({
  imageUrl,
  loading,
  onRegenerate,
  scene,
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!imageUrl) {
      return;
    }
    await navigator.clipboard.writeText(imageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (loading) {
    return (
      <div className="flex h-full min-h-[calc(100vh-80px)] flex-col items-center justify-center rounded-2xl bg-transparent">
        <div className="flex items-end gap-2">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="h-3 w-3 rounded-full bg-[#00C27C]"
              style={{ animation: `dot-bounce 1.2s ${dot * 0.15}s infinite` }}
            />
          ))}
        </div>
        <p className="mt-5 text-[15px] text-[#5A5A55]">AI 正在为你生成...</p>
        <p className="mt-1 text-[12px] text-[#8C8C88]">通常需要 15-30 秒</p>
      </div>
    );
  }

  if (!imageUrl) {
    return (
      <div className="flex h-full min-h-[calc(100vh-80px)] flex-col items-center justify-center">
        <div className="flex h-40 w-40 items-center justify-center rounded-full border-2 border-dashed border-[#CDCDC8]">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#CDCDC8]"
          >
            <path
              d="M4 7.5C4 6.11929 5.11929 5 6.5 5H17.5C18.8807 5 20 6.11929 20 7.5V16.5C20 17.8807 18.8807 19 17.5 19H6.5C5.11929 19 4 17.8807 4 16.5V7.5Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path d="M8 14L10.5 11.5L13 14L16 11" stroke="currentColor" strokeWidth="1.7" />
            <circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" />
          </svg>
        </div>
        <p className="mt-6 text-[15px] text-[#CDCDC8]">填写左侧表单，点击生成图片</p>
        <p className="mt-2 text-[12px] text-[#CDCDC8]">每次生成消耗 1 积分</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#EFEFED] bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt="generated"
        className="max-h-[calc(100vh-220px)] w-full object-cover"
      />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEFED] bg-white p-4">
        <div>
          <p className="text-[12px] text-[#8C8C88]">{sceneTipMap[scene] || ""}</p>
          <button
            type="button"
            onClick={handleCopy}
            className="mt-1 inline-flex items-center text-[12px] text-[#8C8C88] hover:text-[#0A0A0A]"
          >
            {copied ? <Check className="mr-1 h-3.5 w-3.5" /> : <Copy className="mr-1 h-3.5 w-3.5" />}
            复制链接分享给朋友
          </button>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="rounded-[8px] border-[1.5px] border-[#EFEFED] px-4 py-2 text-[14px] text-[#5A5A55]"
            onClick={onRegenerate}
          >
            重新生成
          </Button>
          <a href={imageUrl} download target="_blank" rel="noreferrer">
            <Button className="rounded-[8px] bg-[#00C27C] px-4 py-2 text-[14px] text-white hover:bg-[#00A066]">
              <Download className="mr-1 h-4 w-4" />
              下载图片
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
