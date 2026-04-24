import { NextResponse } from "next/server";
export const maxDuration = 600;

type GenerateRequest = {
  prompt?: string;
  scene?: string;
  image?: string | null;
  quality?: "low" | "medium" | "high" | "auto";
  size?: "1024x1024" | "1024x1536" | "1536x1024" | "auto";
};

const sizeMap: Record<string, "1024x1024" | "1024x1536" | "1536x1024" | "auto"> = {
  xiaohongshu: "1024x1536",
  festival: "1024x1024",
  wallpaper: "1024x1536",
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GenerateRequest;
    const apiKey = process.env.OPENAI_API_KEY;

    if (!body.prompt) {
      return NextResponse.json({ error: "prompt is required." }, { status: 400 });
    }

    if (!body.scene) {
      return NextResponse.json({ error: "scene is required." }, { status: 400 });
    }

    const mappedSize = sizeMap[body.scene];
    if (!mappedSize) {
      return NextResponse.json({ error: "unsupported scene." }, { status: 400 });
    }

    if (!apiKey) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not set." }, { status: 500 });
    }

    const endpoint = body.image
      ? "https://api.jiekou.ai/v3/gpt-image-2-edit"
      : "https://api.jiekou.ai/v3/gpt-image-2-text-to-image";
    const payload = {
      n: 1,
      prompt: body.prompt,
      size: body.size ?? mappedSize,
      quality: body.quality ?? "medium",
      background: "auto",
      moderation: "auto",
      output_format: "png",
      output_compression: 100,
      ...(body.image ? { image: body.image } : {}),
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 280000);

    console.log("[generate] endpoint:", endpoint);
    console.log("[generate] payload:", JSON.stringify(payload));
    console.log("[generate] apiKey prefix:", apiKey?.slice(0, 10));

    let response: Response;
    try {
      response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
    } catch (error) {
      console.error("[generate] fetch error name:", error instanceof Error ? error.name : "UnknownError");
      console.error(
        "[generate] fetch error message:",
        error instanceof Error ? error.message : String(error),
      );
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }

    console.log("[generate] response.status:", response.status);
    console.log("[generate] response.ok:", response.ok);
    console.log(
      "[generate] response headers:",
      Object.fromEntries(response.headers.entries()),
    );

    const rawText = await response.text();
    console.log("[generate] rawText length:", rawText.length);
    console.log("[generate] rawText preview:", rawText.slice(0, 500));

    let result: {
      images?: Array<{
        url?: string;
        image_url?: string;
        b64_json?: string;
        base64?: string;
      }>;
      error?: { message?: string } | string;
      message?: string;
    } = {};

    try {
      result = JSON.parse(rawText) as typeof result;
    } catch {
      result = {};
    }

    if (!response.ok) {
      const apiMessage =
        typeof result.error === "string"
          ? result.error
          : result.error?.message || result.message || "Image generation API failed.";
      return NextResponse.json({ error: apiMessage }, { status: response.status });
    }

    const first = result.images?.[0];
    const base64Data = first?.b64_json || first?.base64;
    const imageUrl = first?.url || first?.image_url || (base64Data ? `data:image/png;base64,${base64Data}` : undefined);

    if (!imageUrl) {
      return NextResponse.json(
        { error: "Image generation failed: no URL returned." },
        { status: 500 },
      );
    }

    return NextResponse.json({ imageUrl });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: `Generate request failed: ${message}` },
      { status: 500 },
    );
  }
}
