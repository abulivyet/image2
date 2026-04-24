import Link from "next/link";

import { Button } from "@/components/ui/button";

type Props = {
  title: string;
  emoji: string;
  description: string;
  ratio: string;
  href?: string;
  enabled: boolean;
};

export default function SceneCard({
  title,
  emoji,
  description,
  ratio,
  href,
  enabled,
}: Props) {
  return (
    <div
      className={`rounded-2xl p-6 ${
        enabled
          ? "border-[1.5px] border-[#EFEFED] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all duration-200 hover:-translate-y-[3px] hover:border-[#00C27C] hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)]"
          : "cursor-not-allowed border-[1.5px] border-dashed border-[#CDCDC8] bg-[#FAFAF8] opacity-70"
      }`}
    >
      <div className={`mb-4 text-[36px] ${enabled ? "" : "grayscale"}`}>{emoji}</div>
      <h3 className={`text-[17px] font-bold ${enabled ? "text-[#0A0A0A]" : "text-[#8C8C88]"}`}>{title}</h3>
      <p className={`mt-1.5 min-h-[42px] text-[13px] leading-[1.6] ${enabled ? "text-[#5A5A55]" : "text-[#CDCDC8]"}`}>
        {description}
      </p>
      <span className="mt-4 inline-block w-fit rounded-[6px] bg-[#F7F7F5] px-[10px] py-[3px] text-[12px] text-[#5A5A55]">
        {ratio}
      </span>
      <div className="mt-4">
        {enabled && href ? (
          <Link href={href}>
            <Button className="w-full rounded-[10px] border-0 bg-[#00C27C] py-3 text-[15px] font-semibold text-white hover:bg-[#00A066]">
              立即生成
            </Button>
          </Link>
        ) : (
          <div className="w-full rounded-[10px] bg-[#EFEFED] px-3 py-2.5 text-center text-[14px] text-[#8C8C88]">
            即将上线
          </div>
        )}
      </div>
    </div>
  );
}
