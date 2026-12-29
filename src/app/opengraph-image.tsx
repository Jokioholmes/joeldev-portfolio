import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Joeldev, développeur web et mobile à Lomé";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const file = await readFile(join(process.cwd(), "public/brand/joeldev-horizontal-blanc.svg"), "utf8");
  const logo = file.replace(/<metadata>[\s\S]*<\/metadata>/, "");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#5A45F0", color: "#F7F4EF" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" width={720} height={200} src={`data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`} />
        <div style={{ display: "flex", fontSize: 34, marginTop: 40 }}>Développeur web et mobile · UI/UX designer à Lomé</div>
      </div>
    ),
    size,
  );
}
