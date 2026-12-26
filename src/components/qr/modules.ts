export type QrMatrix = { size: number; cells: number[] };

const glyphs: Record<string, string[]> = {
  J: ["00111", "00010", "00010", "00010", "00010", "10010", "01100"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
};

export const NAME_COLUMNS = 41; // 7 lettres de 5 colonnes, 6 espaces
export const NAME_ROWS = 7;

export const namePoints: [number, number][] = [..."JOELDEV"].flatMap((letter, index) =>
  glyphs[letter].flatMap((row, y) =>
    [...row].flatMap((bit, x): [number, number][] => (bit === "1" ? [[index * 6 + x, y]] : [])),
  ),
);
