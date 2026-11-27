export default async (request) => {
  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "فقط درخواست POST مجاز است." }),
      {
        status: 405,
        headers: { "Content-Type": "application/json" }
      }
    );
  }

  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return new Response(
        JSON.stringify({ error: "پیام معتبر نیست." }),
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return new Response(
        JSON.stringify({
          error: "کلید اتصال هوش مصنوعی هنوز تنظیم نشده است."
        }),
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          input: message
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return new Response(
        JSON.stringify({ error: "ارتباط با سرویس هوش مصنوعی برقرار نشد." }),
        { status: response.status }
      );
    }

    const answer =
      data.output_text || "پاسخی دریافت نشد.";

    return new Response(
      JSON.stringify({ answer }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

  } catch (error) {
    return new Response(
      JSON.stringify({ error: "خطای داخلی سرور." }),
      { status: 500 }
    );
  }
};
