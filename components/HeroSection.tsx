export default function HeroSection() {
  return (
    <section className="bg-white py-[80px]">
      <div className="mx-auto max-w-[680px] px-4 text-center">
        <div className="mx-auto inline-flex rounded-[20px] bg-[#E6FBF3] px-[14px] py-[4px] text-[13px] text-[#00A066]">
          ✦ GPT-Image-2 驱动
        </div>
        <h1 className="mt-4 text-[40px] leading-[1.15] font-extrabold text-[#0A0A0A] md:text-[48px]">
          内容创作者的 AI 出图助手
        </h1>
        <p className="mt-3 text-[18px] text-[#5A5A55]">
          不用懂 AI，不用写提示词，选场景填内容，10 秒出图
        </p>
        <div className="mt-8 flex justify-center gap-8 md:gap-12">
          {[
            { value: "3 个场景", label: "持续增加中" },
            { value: "10 秒", label: "平均出图速度" },
            { value: "免费", label: "每日赠送次数" },
          ].map((item) => (
            <div key={item.value}>
              <p className="text-[24px] font-bold text-[#0A0A0A] md:text-[28px]">{item.value}</p>
              <p className="text-[12px] text-[#8C8C88]">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center text-[#CDCDC8]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 9L12 15L18 9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
