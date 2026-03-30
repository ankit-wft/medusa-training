import {
    AuthenticatedMedusaRequest,
    MedusaResponse,
} from "@medusajs/framework/http"
import { AUTHOR_MODULE } from "../../../../modules/author"

export async function GET(
    req: AuthenticatedMedusaRequest,
    res: MedusaResponse
): Promise<void> {
    const query = req.scope.resolve("query")
    const authorId = req.auth_context?.actor_id

    const { data: [author] } = await query.graph({
        entity: AUTHOR_MODULE,
        fields: ["*"],
        filters: {
            id: authorId,
        },
    }, {
        throwIfKeyNotFound: true,
    })

    res.json({ author })
}