import { NextRequest, NextResponse } from "next/server";

// Fallback suggestions for when Groq API is unavailable
function getFallbackSuggestion(foods: string[]): string {
  if (foods.length === 0) {
    return "Add some food items to get meal suggestions!";
  }

  const foodList = foods.slice(0, 3).join(", ");
  const extras = foods.length > 3 ? ` and ${foods.length - 3} more items` : "";

  return `Try making a simple dish with ${foodList}${extras}. Mix and match to create something delicious!`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { foods } = body;

    if (!Array.isArray(foods) || foods.length === 0) {
      return NextResponse.json(
        { suggestion: "Please provide at least one food item." },
        { status: 400 }
      );
    }

    // Check if Groq API key is configured
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      // No API key configured, return fallback
      return NextResponse.json({
        suggestion: getFallbackSuggestion(foods),
      });
    }

    // Call Groq API
    try {
      const groqResponse = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              {
                role: "system",
                content:
                  "You are a helpful cooking assistant. Suggest SHORT meal ideas (1-2 sentences max) based on the available ingredients. Be creative but practical.",
              },
              {
                role: "user",
                content: `Suggest a quick meal idea using these ingredients: ${foods.join(
                  ", "
                )}`,
              },
            ],
            temperature: 0.7,
            max_tokens: 100,
          }),
        }
      );

      if (!groqResponse.ok) {
        throw new Error("Groq API request failed");
      }

      const groqData = await groqResponse.json();
      const suggestion =
        groqData.choices?.[0]?.message?.content || getFallbackSuggestion(foods);

      return NextResponse.json({ suggestion });
    } catch (groqError) {
      // Groq API failed, return fallback
      console.error("Groq API error:", groqError);
      return NextResponse.json({
        suggestion: getFallbackSuggestion(foods),
      });
    }
  } catch (error) {
    console.error("API route error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
