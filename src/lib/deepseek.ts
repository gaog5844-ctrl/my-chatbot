/**
 * DeepSeek API 客户端封装
 * 使用 OpenAI 兼容接口格式，baseURL 指向 DeepSeek
 * 多轮对话通过 messages 数组携带完整上下文
 */
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "",
  baseURL: process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com",
});

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function chat(messages: ChatMessage[]) {
  const response = await client.chat.completions.create({
    model: process.env.DEEPSEEK_MODEL || "deepseek-v4-flash",
    messages,
    temperature: 0.7,
  });
  return response.choices[0]?.message?.content || "";
}
