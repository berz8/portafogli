import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getAuthSession } from "@/lib/auth-client";

export const Route = createFileRoute("/(auth)")({
	beforeLoad: async () => {
		const session = await getAuthSession();
		if (!session) {
			throw redirect({ to: "/signin" });
		}
	},
	component: RouteComponent,
});

function RouteComponent() {
	return <Outlet />;
}
