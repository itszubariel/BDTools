interface DiscordWebhookPayload {
  embeds: {
    title: string;
    color: number;
    fields: { name: string; value: string; inline: boolean }[];
    footer: { text: string };
    timestamp: string;
  }[];
}

const notAllowed = (req: Request) => {
  console.warn(`[contact] ⚠️  Invalid HTTP method: ${req.method}`);
  return Response.json({ error: "Method Not Allowed. Use POST." }, { status: 405 });
};

export const GET = notAllowed;
export const PUT = notAllowed;
export const PATCH = notAllowed;
export const DELETE = notAllowed;

export async function POST(req: Request) {
  console.log("[contact] 🔔 Handler triggered");

  const webhookURL = process.env.WEBHOOK_URL;
  if (!webhookURL) {
    console.error("[contact] ❌ Missing WEBHOOK_URL environment variable");
    return Response.json({ error: "Server misconfiguration: webhook URL not set." }, { status: 500 });
  }

  let data: unknown;
  try {
    data = JSON.parse(await req.text());
  } catch (err) {
    console.error("[contact] ❌ Failed to parse request body:", (err as Error).message);
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { discord, email, topic, subject, msg } = (data ?? {}) as {
    discord?: string;
    email?: string;
    topic?: string;
    subject?: string;
    msg?: string;
  };

  if (!subject || !msg) {
    console.warn("[contact] ⚠️  Missing required fields — subject and msg are required");
    return Response.json({ error: "Subject and message are required." }, { status: 400 });
  }

  console.log(
    `[contact] 📨 Incoming contact form — subject: "${subject}", topic: "${topic || "N/A"}", from: "${discord || "anonymous"}"`,
  );

  const payload: DiscordWebhookPayload = {
    embeds: [
      {
        title: `New Contact Message — ${subject}`,
        color: 0x4f46e5,
        fields: [
          { name: "Discord", value: discord || "N/A", inline: true },
          { name: "Email", value: email || "N/A", inline: true },
          { name: "Topic", value: topic || "N/A", inline: false },
          { name: "Message", value: msg || "N/A", inline: false },
        ],
        footer: { text: "BDTools Contact Form" },
        timestamp: new Date().toISOString(),
      },
    ],
  };

  console.log("[contact] 🚀 Sending payload to Discord webhook...");
  let response: Response;
  try {
    response = await fetch(webhookURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.error("[contact] ❌ Network error sending to Discord webhook:", (err as Error).message);
    return Response.json({ error: "Failed to reach Discord. Please try again." }, { status: 500 });
  }

  if (!response.ok) {
    let errorText = "";
    try {
      errorText = await response.text();
    } catch {}
    console.error(`[contact] ❌ Discord webhook rejected the request (HTTP ${response.status}): ${errorText}`);
    return Response.json({ error: `Discord webhook failed with status ${response.status}.` }, { status: 502 });
  }

  console.log("[contact] 🎉 Contact form message delivered to Discord successfully");
  return Response.json({ success: true });
}
