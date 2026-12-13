import { pgTable, serial, text, integer, boolean, timestamp, index } from "drizzle-orm/pg-core";

export const scores = pgTable(
  "scores",
  {
    id: serial().primaryKey(),
    name: text().notNull(),
    score: integer().notNull(),
    coins: integer().notNull().default(0),
    timeMs: integer("time_ms").notNull().default(0),
    distance: integer().notNull().default(0),
    modded: boolean().notNull().default(false),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("scores_modded_score_idx").on(t.modded, t.score)],
);
