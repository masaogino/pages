
import { GoogleGenAI } from "@google/genai";

export async function getEncouragingFeedback(fullSentence: string): Promise<string> {
  // Use process.env.API_KEY directly as per SDK requirements
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `あなたは優しい日本語教師です。学習者の日記（「 」の中が学生の入力です）に対し、以下の3ステップでフィードバックを作成してください。
学生が手書きでワークブックに書き写すため、「必ず合計2行以内」に収めてください。

1. 【共感・励まし】学生が書いた内容（「 」の中身）に寄り添い、褒める言葉。
2. 【アドバイス】文法や単語の修正。※「 」の中の入力部分を中心にアドバイスしてください。周りの定型文は既に提示されているものなので、修正の必要はありません。
3. 【結び】「明日も頑張りましょう」などの明日への励まし。

構成：
1行目：内容への共感と褒め言葉
2行目：入力箇所への短いアドバイス（あれば）＋ 明日への励まし

※非常に短く、書き写しやすい平易な日本語を使ってください。`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `学習者の振り返り：${fullSentence}\n\nこの文（特に「 」内の入力）に対して、2行以内のフィードバックを作成してください。最後は必ず明日への励ましで終わってください。`,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // Directly access the text property of the GenerateContentResponse object
    return response.text || "素晴らしい振り返りですね！\n明日も一緒に頑張りましょう。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "心温まる日記ですね。その調子です！\n明日も楽しみにしています。";
  }
}
