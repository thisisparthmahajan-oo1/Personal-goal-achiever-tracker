import { ImageResponse } from "next/og";

// The gradient "T" mark from the sidebar logo, rendered as a PNG for the
// home-screen / favicon file conventions (app/icon.tsx, app/apple-icon.tsx).
// Satori doesn't understand oklch, so these are sRGB equivalents of
// --primary oklch(0.66 0.22 285) and the teal accent oklch(0.74 0.14 175).
const PRIMARY = "#7B61FF";
const TEAL = "#22C3A6";

export function renderAppMark(px: number, { rounded }: { rounded: boolean }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${PRIMARY}, ${TEAL})`,
          // iOS masks apple-touch-icons itself, so only the favicon rounds.
          borderRadius: rounded ? px * 0.22 : 0,
          color: "white",
          fontSize: px * 0.56,
          fontWeight: 700,
        }}
      >
        T
      </div>
    ),
    { width: px, height: px }
  );
}
