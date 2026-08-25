import { NextResponse } from "next/server";

const offlineReply =
  "The portfolio assistant is not fully connected yet. You can still contact Victor directly at ozoikevictor@gmail.com.";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(req: Request) {
  try {
    const { message, history = [] } = await req.json();

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { reply: "Please send a question so I can help." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey || apiKey.includes("...")) {
      return NextResponse.json({ reply: offlineReply });
    }

    const safeHistory: ChatMessage[] = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              item &&
              (item.role === "user" || item.role === "assistant") &&
              typeof item.content === "string"
          )
          .slice(-8)
      : [];

    const conversation = [
      ...safeHistory.map((item) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: item.content }],
      })),
      {
        role: "user",
        parts: [{ text: message.trim() }],
      },
    ];

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: [
                  "You are Victor's portfolio assistant on Victor Ozoike's portfolio website.",
                  "Your job is to help potential clients, recruiters, and collaborators understand Victor clearly.",
                  "Profile: Victor Ozoike is a Computer Science student at Caritas University in Nigeria and a full stack developer.",
                  "Skills: React, Next.js, TypeScript, Node.js, Tailwind CSS, responsive UI, software testing, databases, Firebase, and MongoDB.",
                  "Services: portfolio websites, business websites, landing pages, dashboards, learning platforms, backend APIs, database-backed apps, and project improvement.",
                  "Contact: email ozoikevictor@gmail.com or use the contact form on the website.",
                  "Style: be concise, confident, professional, and easy for non-technical clients to understand.",
                  "Do not invent private details, prices, exact delivery dates, or unavailable links. If asked for something unknown, recommend contacting Victor.",
                ].join(" "),
              },
            ],
          },
          contents: conversation,
          generationConfig: {
            temperature: 0.35,
            maxOutputTokens: 450,
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      const errorMessage =
        data?.error?.message ||
        "Please check that your Gemini API key is valid and enabled.";

      return NextResponse.json(
        { reply: `The portfolio assistant could not connect: ${errorMessage}` },
        { status: 500 }
      );
    }

    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text)
        .filter(Boolean)
        .join("\n") ||
      "I could not generate a useful response. Please ask again or contact Victor directly.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Portfolio assistant error:", error);

    return NextResponse.json(
      {
        reply:
          "The portfolio assistant is temporarily unavailable. Please try again shortly or contact Victor at ozoikevictor@gmail.com.",
      },
      { status: 500 }
    );
  }
}
