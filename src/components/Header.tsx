import { Link } from "@tanstack/react-router";

export default function Header() {
	return (
		<header className="p-4 flex items-center justify-between">
			<div className="font-black">PORTAFOGLI</div>
			<nav>
				<Link to="/signin" className="underline">
					Sign In
				</Link>
			</nav>
		</header>
	);
}
