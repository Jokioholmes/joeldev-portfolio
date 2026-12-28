import { ImageResponse } from "next/og";

export const alt = "Joeldev, développeur web et mobile à Lomé";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0B0D12", color: "#F2F0E9" }}>
        <div style={{ display: "flex", fontSize: 140, color: "#C6FF3D" }}>Joeldev</div>
        <div style={{ display: "flex", fontSize: 48, marginTop: 24 }}>Développeur web et mobile, UI/UX designer à Lomé</div>
      </div>
    ),
    size,
  );
}
