import { appendFile, mkdir } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const required = ["nom", "telephone", "email", "ville"];
    for (const key of required) {
      if (!String(body[key] || "").trim()) {
        return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
      }
    }
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    const line = JSON.stringify({ ...body, at: new Date().toISOString() }) + "\n";
    await appendFile(path.join(dir, "leads.jsonl"), line, "utf8");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Erreur" }, { status: 500 });
  }
}
