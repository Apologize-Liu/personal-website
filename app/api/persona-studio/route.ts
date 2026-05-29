import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  const apiKey = process.env.VITE_DIFY_API_KEY

  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 })
  }

  let body: { role?: string; number?: number; scene?: string }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const { role, number, scene } = body

  if (!role?.trim() || !scene || number == null || number < 1) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  try {
    const res = await fetch("https://api.dify.ai/v1/completion-messages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: {
          role: role.trim(),
          number,
          scene,
        },
        response_mode: "blocking",
        user: "website-visitor",
      }),
    })

    if (!res.ok) {
      return NextResponse.json({ error: "Generation failed" }, { status: res.status })
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ error: "Generation failed" }, { status: 500 })
  }
}
