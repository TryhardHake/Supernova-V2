import type { Config } from "@netlify/functions";
import { and, desc, eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { scores } from "../../db/schema.js";

const clampInt = (v: unknown, min: number, max: number) => {
  const n = Math.floor(Number(v));
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
};

export default async (req: Request) => {
  const url = new URL(req.url);

  if (req.method === "GET") {
    const board = url.searchParams.get("board") === "modded";
    const sort = url.searchParams.get("sort") === "time" ? "time" : "score";
    const rows = await db
      .select({
        name: scores.name,
        score: scores.score,
        coins: scores.coins,
        timeMs: scores.timeMs,
        distance: scores.distance,
        createdAt: scores.createdAt,
      })
      .from(scores)
      .where(and(eq(scores.modded, board)))
      .orderBy(sort === "time" ? desc(scores.timeMs) : desc(scores.score))
      .limit(25);
    return Response.json(rows, { headers: { "cache-control": "no-store" } });
  }

  if (req.method === "POST") {
    let body: any;
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400 });
    }
    const name = String(body?.name ?? "")
      .replace(/[^\p{L}\p{N} _\-.]/gu, "")
      .trim()
      .slice(0, 16);
    if (!name) return Response.json({ error: "Name required" }, { status: 400 });

    const timeMs = clampInt(body?.timeMs, 0, 1000 * 60 * 60 * 6);
    const score = clampInt(body?.score, 0, 2_000_000_000);
    const coins = clampInt(body?.coins, 0, 2_000_000_000);
    const distance = clampInt(body?.distance, 0, 2_000_000_000);
    // Anything without the "clean run" flag goes on the modded board.
    const modded = body?.modded !== false;

    const [row] = await db
      .insert(scores)
      .values({ name, score, coins, timeMs, distance, modded })
      .returning({ id: scores.id });
    return Response.json({ ok: true, id: row.id }, { status: 201 });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: "/api/leaderboard",
};
