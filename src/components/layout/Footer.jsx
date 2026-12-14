import SocialIconButton from "@/components/buttons/iconButtons/SocialIconButton";

export default function Footer() {
	return (
		<footer
			style={{
				alignItems: "center",
				backgroundColor: "var(--md-sys-color-tertiary-container)",
				bottom: 0,
				display: "flex",
				flexDirection: "column",
				gap: "16px",
				padding: "64px",
				position: "sticky",
				zIndex: 0,
			}}
		>
			<SocialIconButton />
		</footer>
	);
}
