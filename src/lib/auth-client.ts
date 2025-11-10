import { createIsomorphicFn, createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { createAuthClient } from "better-auth/react";
import { auth } from "./auth";

export const authClient = createAuthClient();

export const getAuthSession = createServerFn().handler(async () => {
	const reqHeaders = getRequest().headers;
	const session = await auth.api.getSession({ headers: reqHeaders });
	return session;
});
