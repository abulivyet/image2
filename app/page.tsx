"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CATEGORIES, PROMPTS, type Category } from "@/lib/prompts";

function getDaysAgoLabel(createdAt: string) {
  const created = new Date(createdAt).getTime();
  const diff = Math.max(0, Date.now() - created);
  const days = Math.max(1, Math.floor(diff / (1000 * 60 * 60 * 24)));
  return `${days}天前`;
}

export default function Home() {
  const router = useRouter();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("全部");
  const [copiedId, setCopiedId] = useState<string | null>(null);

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
    localStorage.setItem("pendingPrompt", prompt);
    router.push("/generate");
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gray-50 py-12">
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-center gap-6 px-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <h1 className="text-2xl font-bold">提示词</h1>
            <div className="flex w-full items-center gap-3 md:w-auto">
              <Input
                value={searchKeyword}
                onChange={(event) => setSearchKeyword(event.target.value)}
                placeholder="搜索提示词、作者、描述..."
                className="h-9 w-[280px] flex-none border-gray-300 bg-white text-gray-900 placeholder:text-gray-500"
              />
              <Badge className="border-amber-300 bg-amber-200 text-amber-950">
                总计 {PROMPTS.length}
              </Badge>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <Button
                  key={category}
                  type="button"
                  variant={isActive ? "default" : "outline"}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-6 py-8">
          <div className="mb-8 flex items-center justify-between">
            <p className="text-sm text-gray-600">显示 {filteredPrompts.length} 个提示词</p>
            <div className="flex items-center gap-2">
              <Button variant="outline">排序</Button>
              <Button variant="outline">筛选</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPrompts.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <CardContent className="space-y-4 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-700">
                        {item.author.slice(0, 1)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{item.author}</p>
                        <p className="text-xs text-gray-500">{getDaysAgoLabel(item.createdAt)}</p>
                      </div>
                    </div>
                    {item.isFeatured ? (
                      <Badge className="bg-amber-200 text-amber-950">精选</Badge>
                    ) : null}
                  </div>

                  <div className="relative h-[200px] w-full overflow-hidden rounded-md">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>

                  <h2 className="text-base font-semibold">{item.title}</h2>
                  <p
                    className="overflow-hidden text-sm text-gray-500"
                    style={{
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {item.description}
                  </p>

                  <div className="relative rounded-lg bg-gray-900 p-3 pr-16">
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.prompt)}
                      className="absolute top-2 right-2 rounded-md bg-gray-700 px-2 py-1 text-xs text-white hover:bg-gray-600"
                    >
                      {copiedId === item.id ? "已复制" : "复制"}
                    </button>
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

                  <Button className="w-full" onClick={() => handleTryNow(item.prompt)}>
                    立刻尝试
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
