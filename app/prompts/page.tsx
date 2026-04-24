"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import { CATEGORIES, PROMPTS, type Category } from "@/lib/prompts";

function getDaysAgoLabel(createdAt: string) {
  const created = new Date(createdAt).getTime();
  const diff = Math.max(0, Date.now() - created);
  const days = Math.max(1, Math.floor(diff / (1000 * 60 * 60 * 24)));
  return `${days}天前`;
}

export default function PromptsPage() {
  const [mainPrompt, setMainPrompt] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("全部");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string>("");
  const [generateError, setGenerateError] = useState("");

  const filteredPrompts = useMemo(() => {
    const keyword = searchKeyword.trim().toLowerCase();
    return PROMPTS.filter((item) => {
      const categoryMatched = activeCategory === "全部" || item.category === activeCategory;
      const searchMatched =
        keyword.length === 0 ||
        item.title.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword) ||
        item.author.toLowerCase().includes(keyword);
      return categoryMatched && searchMatched;
    });
  }, [activeCategory, searchKeyword]);

  const handleCopy = async (id: string, prompt: string) => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1200);
    } catch {
      setCopiedId(null);
    }
  };

  const handleTryNow = (prompt: string) => {
    setMainPrompt(prompt);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGenerate = async () => {
    if (!mainPrompt.trim()) {
      alert("请先输入你想生成的图像描述");
      return;
    }

    try {
      setGenerating(true);
      setGenerateError("");
      setGeneratedImage("");

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: mainPrompt.trim(),
          scene: "wallpaper",
        }),
      });

      const data = (await response.json()) as { imageUrl?: string; error?: string };
      if (!response.ok) {
        throw new Error(data.error || "生成失败");
      }

      if (!data.imageUrl) {
        throw new Error("未获取到图片地址");
      }

      setGeneratedImage(data.imageUrl);
    } catch (error) {
      setGenerateError(error instanceof Error ? error.message : "生成失败，请稍后重试");
    } finally {
      setGenerating(false);
    }
  };

  const scrollToLibrary = () => {
    document.getElementById("prompt-library")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F]">
      <Navbar />
      <section className="relative overflow-hidden border-b border-black/5 bg-[#FBFBFD] py-20">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-[#1D1D1F] md:text-5xl">
            提示词灵感生成台
          </h1>
          <p className="mt-4 text-sm font-medium text-[#6E6E73]">
            每日持续更新中
          </p>

          <div className="mt-8 w-full max-w-[620px] rounded-3xl bg-white p-4 shadow-[0_6px_16px_rgba(17,24,39,0.04),0_20px_45px_rgba(17,24,39,0.08),0_40px_70px_rgba(17,24,39,0.06)]">
            <textarea
              id="main-prompt-input"
              value={mainPrompt}
              onChange={(event) => setMainPrompt(event.target.value)}
              placeholder="描述你想要生成的图像..."
              className="h-36 w-full resize-none appearance-none rounded-2xl border-0 bg-[#F8F8FA] p-6 text-sm text-[#1D1D1F] outline-none transition-all duration-300 ease-in-out focus:bg-white focus:ring-4 focus:ring-[#00C27C]/12"
            />

            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full border-black/10 bg-white text-[#1D1D1F] transition-all duration-300 ease-in-out"
                >
                  图片
                </Button>
              </div>
              <Button
                type="button"
                onClick={handleGenerate}
                disabled={generating}
                className="rounded-full bg-[#1D1D1F] px-5 text-white transition-all duration-300 ease-in-out hover:bg-[#000]"
              >
                {generating ? "生成中..." : "生成"}
              </Button>
            </div>
            {generateError ? <p className="mt-3 text-left text-sm text-red-600">{generateError}</p> : null}
            {generatedImage ? (
              <div className="mt-3 overflow-hidden rounded-2xl border border-black/10 bg-[#F8F8FA]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={generatedImage} alt="generated result" className="h-auto w-full object-cover" />
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={scrollToLibrary}
            className="mt-5 text-sm text-[#6E6E73] underline underline-offset-4 hover:text-[#1D1D1F]"
          >
            10000+ 免费图像、视频提示词
          </button>
        </div>
      </section>

      <section id="prompt-library" className="bg-[#F5F5F7]">
        <div className="mx-auto w-full max-w-7xl px-6 py-10">
          <div className="mb-6 flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
            <div className="flex w-full items-center gap-3 md:w-auto">
              <Input
                value={searchKeyword}
                onChange={(event) => setSearchKeyword(event.target.value)}
                placeholder="搜索提示词、作者、描述..."
                className="h-11 w-[320px] flex-none rounded-full border-0 bg-[#EEF0F3] px-4 text-[#1D1D1F] shadow-[0_2px_10px_rgba(15,23,42,0.08)] placeholder:text-[#8E8E93] transition-all duration-300 ease-in-out focus:bg-white focus:ring-4 focus:ring-black/5"
              />
              <Badge className="rounded-full border-black/10 bg-white px-3 py-1 text-[#6E6E73] shadow-sm">
                总计 {PROMPTS.length}
              </Badge>
            </div>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <Button
                  key={category}
                  type="button"
                  variant="ghost"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border-0 px-4 text-sm transition-all duration-300 ease-in-out ${
                    isActive
                      ? "bg-[#00C27C] text-white hover:bg-[#00AF70]"
                      : "bg-[#ECEFF3] text-[#4B5563] hover:-translate-y-0.5 hover:bg-[#E3E7EC]"
                  }`}
                >
                  {category}
                </Button>
              );
            })}
          </div>

          <div className="mb-8 rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#6E6E73]">显示 {filteredPrompts.length} 个提示词</p>
              <div className="flex items-center gap-2">
                <Button variant="outline" className="rounded-full border-black/10 bg-white">
                  排序
                </Button>
                <Button variant="outline" className="rounded-full border-black/10 bg-white">
                  筛选
                </Button>
              </div>
            </div>
          </div>

          <div
            key={`${activeCategory}-${searchKeyword}`}
            className="animate-card-list-in grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredPrompts.map((item) => (
              <Card
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)]"
              >
                <CardContent className="space-y-4 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-700">
                        {item.author.slice(0, 1)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#1D1D1F]">{item.author}</p>
                        <p className="text-xs text-[#8E8E93]">{getDaysAgoLabel(item.createdAt)}</p>
                      </div>
                    </div>
                    {item.isFeatured ? (
                      <Badge className="rounded-full border-black/10 bg-[#F2F2F7] text-[#6E6E73]">
                        精选
                      </Badge>
                    ) : null}
                  </div>

                  <div className="relative h-[200px] w-full overflow-hidden rounded-2xl bg-[#EEF1F4]">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-cover transition-all duration-300 ease-in-out hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 flex items-end bg-black/0 p-3 opacity-0 backdrop-blur-none transition-all duration-300 ease-in-out group-hover:bg-black/45 group-hover:opacity-100 group-hover:backdrop-blur-[2px]">
                      <div className="w-full rounded-xl border border-white/20 bg-black/20 p-3">
                        <div className="mb-2 flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => handleCopy(item.id, item.prompt)}
                            className="rounded-full border border-white/30 bg-white/20 px-2.5 py-1 text-xs text-white transition-all duration-300 ease-in-out hover:bg-white/30"
                          >
                            {copiedId === item.id ? "已复制" : "复制"}
                          </button>
                        </div>
                        <pre
                          className="overflow-hidden font-mono text-xs leading-5 text-white whitespace-pre-wrap"
                          style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 4,
                            WebkitBoxOrient: "vertical",
                          }}
                        >
                          {item.prompt}
                        </pre>
                      </div>
                    </div>
                  </div>

                  <h2 className="text-base font-semibold text-[#1D1D1F]">{item.title}</h2>
                  <p
                    className="overflow-hidden text-sm text-[#6E6E73]"
                    style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}
                  >
                    {item.description}
                  </p>

                  <div className="flex justify-end pt-1">
                    <Button
                      className="rounded-full bg-[#1D1D1F] px-4 text-white transition-all duration-300 ease-in-out hover:bg-[#000]"
                      onClick={() => handleTryNow(item.prompt)}
                    >
                      立刻尝试
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
