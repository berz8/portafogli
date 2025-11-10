import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { authClient, getAuthSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/signin")({
	beforeLoad: async () => {
		const session = await getAuthSession();
		if (session) {
			throw redirect({ to: "/home" });
		}
	},
	component: Signin,
});

function Signin() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState("");

	const handleSignin = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setError("");

		await authClient.signIn.email(
			{
				email,
				password,
				callbackURL: "/home",
			},
			{
				onError: (err) => {
					setIsLoading(false);
					setError(err instanceof Error ? err.message : "Sign in failed");
				},
			},
		);
	};

	return (
		<div className="container mx-auto flex min-h-screen items-center justify-center px-4">
			<div className="w-full max-w-md space-y-6">
				<div className="space-y-2 text-center">
					<h1 className="text-3xl font-bold">Welcome Back</h1>
					<p className="text-muted-foreground">
						Sign in to your account to continue
					</p>
				</div>

				<form onSubmit={handleSignin} className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="email">Email</Label>
						<Input
							id="email"
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
							disabled={isLoading}
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="password">Password</Label>
						<Input
							id="password"
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
							disabled={isLoading}
						/>
					</div>

					{error && (
						<div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
							{error}
						</div>
					)}

					<Button type="submit" className="w-full" disabled={isLoading}>
						{isLoading ? "Signing in..." : "Sign In"}
					</Button>
				</form>

				<div className="text-center text-sm">
					Don't have an account?{" "}
					<a href="/signup" className="text-primary hover:underline">
						Sign up
					</a>
				</div>
			</div>
		</div>
	);
}
