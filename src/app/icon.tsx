import { ImageResponse } from "next/og";
import { AdrevLogo } from "@/components/brand/AdrevLogo";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#121315",
          borderRadius: 6,
        }}
      >
        <AdrevLogo
          variant="mark"
          textColor="#efede7"
          accentColor="#e03116"
          width={22}
          height={17}
        />
      </div>
    ),
    { ...size }
  );
}
