"use client";

import Hero from "@/components/layout/error/Hero";
import Footer from "@/components/layout/Footer";
import NavBar from "@/components/surfaces/NavBar";

export default function Error() {
	return (
		<>
			<div className="page-content">
				<NavBar />
				<Hero />
			</div>
			<Footer />
		</>
	);
}
