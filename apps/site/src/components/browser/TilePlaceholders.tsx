/**
 * Cells that hold the space of tiles that are not mounted yet. The keys are
 * positions in the full grid, so a tile replaces the placeholder at its own
 * position. Otherwise scroll anchoring follows a placeholder that moves down.
 */
export function TilePlaceholders({
  start = 0,
  count,
}: {
  start?: number;
  count: number;
}) {
  return Array.from({ length: Math.max(0, count) }, (_, index) => (
    <i key={start + index} aria-hidden="true" />
  ));
}
