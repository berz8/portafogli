import { createFileRoute, redirect } from "@tanstack/react-router";
import { authClient } from "@/lib/auth-client";

export const Route = createFileRoute("/")({
	beforeLoad: async () => {
		const session = await authClient.getSession();
		if (session.data) {
			throw redirect({ to: "/home" });
		}
	},
	component: App,
});

function App() {
	return (
		<div>
			<div className="relative max-w-5xl mx-auto">
				<div className="flex items-center justify-center gap-6 mb-6">
					<h1 className="mt-10 text-6xl md:text-7xl font-black text-white [letter-spacing:-0.08em]">
						<span className="text-gray-300">PORTA</span>
						<span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
							FOGLI
						</span>
					</h1>
				</div>
			</div>
		</div>
	);
}
