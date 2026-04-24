"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "login" | "signup";

export default function AuthPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!supabase) {
      setErrorMessage("Supabase 环境变量未配置，请先检查 .env.local");
      return;
    }

    setLoading(true);

    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        setSuccessMessage("请检查邮箱完成验证");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push("/prompts");
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "操作失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F5F7] px-4 py-12">
      <Card className="w-full max-w-md border-black/10 bg-white shadow-sm">
        <CardContent className="p-6">
          <div className="mb-5 grid grid-cols-2 rounded-full bg-[#F2F2F7] p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`rounded-full px-3 py-1.5 text-sm transition ${
                mode === "login" ? "bg-white font-medium text-[#1D1D1F] shadow-sm" : "text-[#6E6E73]"
              }`}
            >
              登录
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`rounded-full px-3 py-1.5 text-sm transition ${
                mode === "signup" ? "bg-white font-medium text-[#1D1D1F] shadow-sm" : "text-[#6E6E73]"
              }`}
            >
              注册
            </button>
          </div>

          <h1 className="mb-1 text-xl font-semibold text-[#1D1D1F]">
            {mode === "login" ? "欢迎回来" : "创建账号"}
          </h1>
          <p className="mb-5 text-sm text-[#6E6E73]">
            {mode === "login" ? "登录后即可使用提示词库与生成功能" : "注册后请先完成邮箱验证"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              type="email"
              placeholder="邮箱"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="h-10 rounded-xl"
            />
            <Input
              type="password"
              placeholder="密码"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="h-10 rounded-xl"
            />
            <Button type="submit" disabled={loading} className="h-10 w-full rounded-full">
              {loading ? "提交中..." : mode === "login" ? "登录" : "注册"}
            </Button>
          </form>

          {successMessage ? <p className="mt-3 text-sm text-[#00A066]">{successMessage}</p> : null}
          {errorMessage ? <p className="mt-3 text-sm text-red-600">{errorMessage}</p> : null}
        </CardContent>
      </Card>
    </div>
  );
}
