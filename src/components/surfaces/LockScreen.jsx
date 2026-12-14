import Image from "next/image";

import useMediaQuery from "@/hooks/useMediaQuery";

import { useWallpaper } from "@/contexts/WallpaperContext";

import breakpoints from "@/styles/breakpoints.json";

import LockScreenOverlay from "@/components/surfaces/lockscreen/LockScreenOverlay";

export default function LockScreen() {
	const xs = useMediaQuery(breakpoints.width.xs);
	const wallpaper = useWallpaper();

	return (
		<div
			style={{
				aspectRatio: "9 / 20",
				borderRadius: "var(--md-sys-shape-corner-extra-large)",
				color: "var(--md-sys-color-primary)",
				height: xs ? "60vh" : "80vh",
				overflow: "hidden",
				position: "relative",
			}}
		>
			<Image
				alt="Lock screen wallpaper"
				className="lock-screen-image"
				fill
				preload
				sizes="(max-width: 1280px) 100vw, 33vw"
				src={wallpaper.src}
				style={{
					objectFit: "cover",
				}}
			/>
			<LockScreenOverlay />
		</div>
	);
}
