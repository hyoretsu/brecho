import { ImageResponse } from "next/og";
import { siteName } from "./constants";

export const runtime = "edge";
export const size = { height: 630, width: 1200 };
export const contentType = "image/png";

export default function OgImage() {
	return new ImageResponse(
		<div
			style={{
				alignItems: "center",
				background: "linear-gradient(135deg, #1c1917 0%, #292524 100%)",
				display: "flex",
				flexDirection: "column",
				gap: 20,
				height: "100%",
				justifyContent: "center",
				width: "100%",
			}}
		>
			<div style={{ fontSize: 88 }}>🛍️</div>
			<div
				style={{
					color: "#fafaf9",
					fontSize: 72,
					fontWeight: 700,
					letterSpacing: "-2px",
				}}
			>
				{siteName}
			</div>
			<div
				style={{
					color: "#a8a29e",
					fontSize: 32,
					marginTop: 4,
				}}
			>
				Eletrônicos e periféricos seminovos
			</div>
		</div>,
		size,
	);
}
