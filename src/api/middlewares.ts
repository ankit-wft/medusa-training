import { authenticate, defineMiddlewares } from "@medusajs/framework/http"
import { AUTHOR_ACTOR_TYPE } from "../workflows/create-author/create-author"

export default defineMiddlewares({
	routes: [
		{
			matcher: "/store/author",
			method: "POST",
			middlewares: [
				authenticate(
					AUTHOR_ACTOR_TYPE,
					["session", "bearer"],
					{
						// Requires a valid auth identity token, but allows creating
						// the actor record before metadata is linked.
						allowUnregistered: true,
					}
				),
			],
		},
		{
			matcher: "/store/author/me*",
			middlewares: [
				authenticate(AUTHOR_ACTOR_TYPE, ["session", "bearer"]),
			],
		},
	],
})