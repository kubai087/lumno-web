import type { APIRoute } from "astro";
import { AT_REST, COLUMNS, ROWS, createSafe } from "../../lib/dither-safe";

/** The dithered safe at rest (PrivacySafe.astro). Each run of cells with ink is one stroke; within a row it starts from the end of the last. */
export const GET: APIRoute = () => {
  const ink = createSafe().plot(AT_REST);
  let path = "";
  for (let row = 0; row < ROWS; row += 1) {
    const cells = ink.subarray(row * COLUMNS, (row + 1) * COLUMNS).join("");
    let end = -1;
    for (const { 0: run, index } of cells.matchAll(/1+/g)) {
      path += end < 0 ? `M${index} ${row}.5h${run.length}` : `m${index - end} 0h${run.length}`;
      end = index + run.length;
    }
  }
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${COLUMNS}" height="${ROWS}" viewBox="0 0 ${COLUMNS} ${ROWS}" fill="none" stroke="#000" shape-rendering="crispEdges"><path d="${path}"/></svg>`,
    { headers: { "Content-Type": "image/svg+xml" } },
  );
};
