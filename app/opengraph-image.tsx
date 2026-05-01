import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          background: "linear-gradient(135deg, #1f2937, #7f1d1d)",
          color: "white",
          padding: "72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 2, opacity: 0.9 }}>Локальная парикмахерская</div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1, marginTop: 16 }}>Парикмахерская У Дома</div>
        <div style={{ fontSize: 30, marginTop: 20, maxWidth: 900, opacity: 0.95 }}>
          Стрижки, укладки и окрашивание. Онлайн-запись, звонок и WhatsApp в один клик.
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
