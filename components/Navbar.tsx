"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = useMemo(() => createClient(), []);
  const [emailPrefix, setEmailPrefix] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (!supabase) {
      return;
    }

    let mounted = true;

    const loadSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!mounted) return;
      const email = session?.user?.email ?? null;
      setEmailPrefix(email ? email.split("@")[0] : null);
    };

    void loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const email = session?.user?.email ?? null;
      setEmailPrefix(email ? email.split("@")[0] : null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    router.refresh();
  };

  const handleSceneLibraryClick = () => {
    if (pathname === "/prompts") {
      document.getElementById("prompt-library")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    router.push("/prompts#prompt-library");
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-white/80 backdrop-blur-md transition-all duration-300 ease-in-out ${
        isScrolled
          ? "shadow-[0_8px_24px_rgba(15,23,42,0.12)]"
          : "shadow-[0_2px_10px_rgba(15,23,42,0.05)]"
      }`}
    >
      <div className="mx-auto flex h-[60px] w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-[20px] font-black tracking-tight text-[#00C27C]">
          <span className="h-2 w-2 rounded-full bg-[#00C27C]" />
          PromptMuse
        </Link>
        <nav className="hidden gap-8 text-sm text-[#5A5A55] md:flex">
          <Link
            href="/prompts"
            className="no-underline transition-all duration-300 ease-in-out hover:text-[#0A0A0A]"
          >
            首页
          </Link>
          <button
            type="button"
            onClick={handleSceneLibraryClick}
            className="cursor-pointer no-underline transition-all duration-300 ease-in-out hover:text-[#0A0A0A]"
          >
            场景库
          </button>
          <a href="#pricing" className="no-underline transition-all duration-300 ease-in-out hover:text-[#0A0A0A]">
            定价
          </a>
        </nav>
        {emailPrefix ? (
          <div className="flex items-center gap-2">
            <span className="max-w-32 truncate text-sm text-[#5A5A55]">{emailPrefix}</span>
            <Button
              type="button"
              variant="outline"
              onClick={handleSignOut}
              className="rounded-[8px] px-[14px] text-[14px]"
            >
              退出
            </Button>
          </div>
        ) : (
          <a
            href="/auth"
            className="inline-flex h-8 items-center justify-center rounded-[8px] bg-[#0A0A0A] px-[18px] py-[8px] text-[14px] text-white transition-all duration-300 ease-in-out hover:bg-[#2A2A2A]"
          >
            登录
          </a>
        )}
      </div>
    </header>
  );
}
