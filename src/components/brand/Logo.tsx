const squares = [[2, 0], [3, 0], [4, 0], [3, 1], [3, 2], [3, 3], [3, 4], [0, 5], [3, 5], [1, 6], [2, 6]];

// Un « J » bâti comme les modules d’un QR code ; le dernier carré, vert, le complète.
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 5 7" aria-hidden="true" className={className}>
      {squares.map(([x, y], index) => (
        <rect
          key={`${x}-${y}`} x={x} y={y} width="0.92" height="0.92"
          className={x === 4 ? "fill-signal" : "fill-ivory"}
          style={{ animationDelay: `${x === 4 ? 560 : index * 40}ms` }}
        />
      ))}
    </svg>
  );
}
