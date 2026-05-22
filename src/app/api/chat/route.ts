/**
 * /api/chat — POST 路由
 * 接收用户消息列表，拼接 system prompt，调用 DeepSeek，返回回复
 * 多轮对话的上下文由前端 messages 数组提供
 */
import { NextRequest, NextResponse } from "next/server";
import { chat } from "@/lib/deepseek";
import { SYSTEM_PROMPT } from "@/lib/system-prompt";

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  // 将 system prompt 置于消息列表最前面
  const fullMessages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...messages,
  ];

  const reply = await chat(fullMessages);
  return NextResponse.json({ reply });
}
