"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import GenerateResult from "@/components/GenerateResult";
import FestivalForm from "@/components/forms/FestivalForm";
import WallpaperForm from "@/components/forms/WallpaperForm";
import XiaohongshuForm from "@/components/forms/XiaohongshuForm";
import { Button } from "@/components/ui/button";
import {
  buildFestivalPrompt,
  buildWallpaperPrompt,
  buildXiaohongshuPrompt,
} from "@/lib/prompts";

const sceneMeta: Record<string, { title: string; desc: string }> = {
  xiaohongshu: {
    title: "小红书封面生成",
    desc: "输入你的内容主题与风格偏好，快速生成高点击封面。",
  },
  festival: {
    title: "节日祝福海报生成",
    desc: "选择节日并填写对象，快速生成可直接分享的祝福图。",
  },
  wallpaper: {
    title: "手机壁纸生成",
    desc: "描述心情与偏好元素，生成专属氛围壁纸。",
  },
};

export default function GenerateScenePage() {
  const params = useParams<{ scene: string }>();
  const scene = params.scene;
  const [generatedImage, setGeneratedImage] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const [xiaohongshuData, setXiaohongshuData] = useState({
    topic: "",
    style: "ins清新",
    hasPerson: false,
    colorPreference: undefined as string | undefined,
  });

  const [festivalData, setFestivalData] = useState({
    festival: "生日",
    recipient: "",
    message: "",
    style: "温馨治愈",
  });

  const [wallpaperData, setWallpaperData] = useState({
    mood: "",
    style: "治愈自然",
    elements: [] as string[],
  });

  useEffect(() => {
    const pendingPrompt = localStorage.getItem("pendingPrompt");
    if (!pendingPrompt) return;

    if (scene === "xiaohongshu") {
      setXiaohongshuData((prev) => ({ ...prev, topic: pendingPrompt }));
    } else if (scene === "festival") {
      setFestivalData((prev) => ({ ...prev, message: pendingPrompt }));
    } else if (scene === "wallpaper") {
      setWallpaperData((prev) => ({ ...prev, mood: pendingPrompt }));
    }

    localStorage.removeItem("pendingPrompt");
  }, []);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setGeneratedImage("");

      let prompt = "";

      if (scene === "xiaohongshu") {
        if (!xiaohongshuData.topic) {
          alert("请先填写笔记主题");
          return;
        }
        prompt = buildXiaohongshuPrompt(xiaohongshuData);
      } else if (scene === "festival") {
        if (!festivalData.recipient) {
          alert("请先填写送给谁");
          return;
        }
        prompt = buildFestivalPrompt(festivalData);
      } else {
        if (!wallpaperData.mood) {
          alert("请先填写心情或想要的感觉");
          return;
        }
        prompt = buildWallpaperPrompt(wallpaperData);
      }

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, scene }),
      });

      const data = (await response.json()) as { imageUrl?: string; error?: string };
      if (!response.ok) {
        throw new Error(data.error || "生成失败");
      }

      setGeneratedImage(data.imageUrl || "");
    } catch (error) {
      const message = error instanceof Error ? error.message : "未知错误";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  const currentMeta = sceneMeta[scene];

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <div className="flex min-h-screen">
        <section className="w-full shrink-0 bg-white px-7 py-8 md:w-[420px] md:border-r md:border-[#EFEFED]">
          <Link href="/" className="text-[14px] text-[#8C8C88] hover:text-[#0A0A0A]">
            ← 返回首页
          </Link>
          <h1 className="mt-5 text-[24px] font-extrabold text-[#0A0A0A]">
            {currentMeta?.title || "场景生成"}
          </h1>
          <p className="mt-1 text-[14px] text-[#5A5A55]">{currentMeta?.desc || "请填写信息后生成图片。"}</p>

          <div className="mt-7">
            {scene === "xiaohongshu" ? (
              <XiaohongshuForm value={xiaohongshuData} onChange={setXiaohongshuData} />
            ) : scene === "festival" ? (
              <FestivalForm value={festivalData} onChange={setFestivalData} />
            ) : (
              <WallpaperForm value={wallpaperData} onChange={setWallpaperData} />
            )}
          </div>

          <Button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-6 w-full rounded-[12px] bg-[#0A0A0A] py-4 text-[16px] font-bold text-white hover:bg-[#2A2A2A] disabled:opacity-80"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                生成中...
              </span>
            ) : (
              "生成图片"
            )}
          </Button>
        </section>

        <section className="flex-1 p-10">
          <GenerateResult
            imageUrl={generatedImage}
            loading={loading}
            onRegenerate={handleGenerate}
            scene={scene}
          />
        </section>
      </div>
    </div>
  );
}
