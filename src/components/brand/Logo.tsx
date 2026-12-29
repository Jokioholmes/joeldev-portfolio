// Symbole officiel Joeldev : l’œil rond (humain) et l’œil carré (pixel) sont animables séparément.
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="32 28 192 200" aria-hidden="true" className={className}>
      <path className="arch fill-ivory" d="M32 124A96 96 0 0 1 224 124V208A20 20 0 0 1 204 228H52A20 20 0 0 1 32 208Z" />
      <circle className="eye eye-round fill-signal" cx="92" cy="134" r="22" />
      <rect className="eye fill-signal" x="144" y="114" width="40" height="40" />
    </svg>
  );
}
