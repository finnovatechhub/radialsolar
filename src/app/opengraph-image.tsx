import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const segments = 32;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "#08090a",
          padding: 96,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -180,
            top: -120,
            display: "flex",
            width: 620,
            height: 620,
          }}
        >
          {Array.from({ length: segments }).map((_, i) => {
            const angle = (360 / segments) * i;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 18,
                  width: 8,
                  height: 42,
                  borderRadius: 999,
                  background: "#ff8a00",
                  opacity: 0.5,
                  transform: `rotate(${angle}deg)`,
                  transformOrigin: "4px 292px",
                }}
              />
            );
          })}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              background: "#ff8a00",
              display: "flex",
            }}
          />
          <span
            style={{
              fontSize: 28,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#a5a5a5",
              display: "flex",
            }}
          >
            Maringá — Paraná
          </span>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 88,
            fontWeight: 800,
            color: "#f5f5f5",
            letterSpacing: -2,
          }}
        >
          RADIAL SOLAR
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 34,
            color: "#ffa312",
            fontWeight: 700,
          }}
        >
          Energia que se paga.
        </div>
      </div>
    ),
    { ...size }
  );
}
