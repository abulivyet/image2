import { NextResponse } from "next/server";

import { openai } from "@/lib/openai";

type AnalyzeRequest = {
  imageBase64?: string;
  scene?: string;
};

function getSceneInstruction(scene: string) {
  if (scene === "xiaohongshu") {
    return "Analyze this image's visual style, color tone, and composition. Return a concise description suitable for generating a Xiaohongshu cover image.";
  }

  if (scene === "avatar") {
    return "Analyze this person's face characteristics, skin tone, hairstyle, and overall portrait style. Return concise avatar-enhancement guidance.";
  }

  return "Analyze this design image's visual style, color palette, and layout structure. Return concise guidance for generating a professional poster.";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AnalyzeRequest;

    if (!body.imageBase64) {
      return NextResponse.json(
        { error: "imageBase64 is required." },
        { status: 400 },
      );
    }

    if (!body.scene) {
      return NextResponse.json({ error: "scene is required." }, { status: 400 });
    }

    const instruction = getSceneInstruction(body.scene);
    const imageUrl = `data:image/jpeg;base64,${body.imageBase64}`;

    const response = await openai.responses.create({
      model: "gpt-4o",
      input: [
        {
          role: "user",
          content: [
            { type: "input_text", text: instruction },
            { type: "input_image", image_url: imageUrl, detail: "auto" },
          ],
        },
      ],
    });

    return NextResponse.json({
      analysis: response.output_text || "No analysis generated.",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: `Analyze request failed: ${message}` },
      { status: 500 },
    );
  }
}
