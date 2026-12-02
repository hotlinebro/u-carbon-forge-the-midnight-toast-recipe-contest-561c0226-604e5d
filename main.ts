// The Midnight Toast Recipe Contest — program/v1 entry.
// Writes one short toast recipe to /output/entry.txt.
// Judge criteria (RULES.txt): one slice of bread, at most four ordinary
// pantry ingredients, vivid and mouthwatering, an inventive twist,
// beginner-friendly and quick, with quantities and step order.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Toast one slice of bread until golden. Spread 1 tbsp crunchy peanut butter thick, edge to edge. Drizzle 1 tsp honey in slow zigzags, then scatter a pinch of chilli flakes over the top so every bite hums with heat. The first bite is creamy and sweet; then the warmth creeps in, salty and smoky at the edges. Three ingredients, two minutes, one dangerously moreish midnight toast.";

function selfCheck(text: string): void {
  // Gate: UTF-8 text, 1-600 characters, not only whitespace.
  const bytes = Buffer.from(text, "utf8");
  if (bytes.toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8");
  }
  if (text.length < 1 || text.length > 600) {
    throw new Error(`entry length ${text.length} outside 1-600 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

selfCheck(RECIPE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
