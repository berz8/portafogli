import { drizzle } from "drizzle-orm/libsql";
import { env } from "@/env.ts";

import * as schema from "./schema/index.ts";

export const db = drizzle({
	connection: {
		url: env.TURSO_CONNECTION_URL,
		authToken: env.TURSO_AUTH_TOKEN,
	},
	casing: "snake_case",
	schema: schema,
});
