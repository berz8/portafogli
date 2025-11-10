import { createFileRoute, redirect } from "@tanstack/react-router";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/(auth)/home")({
	beforeLoad: async () => {},
	component: RouteComponent,
});

function RouteComponent() {
	const handleSignout = async () => {
		await authClient.signOut();
		window.location.href = "/";
	};

	return (
		<div className="container mx-auto p-8">
			<div className="max-w-4xl mx-auto">
				<h1 className="text-3xl font-bold mb-6">Welcome Home!</h1>
				<div className="bg-white rounded-lg shadow-md p-6">
					<p className="text-gray-600 mb-4">
						You are successfully logged in to your Portafogli account.
					</p>
					<Button onClick={handleSignout} variant="outline">
						Sign Out
					</Button>
				</div>
			</div>
		</div>
	);
}
