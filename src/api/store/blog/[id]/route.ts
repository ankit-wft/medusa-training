import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
    const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)

    const filters: { id?: string } = {}

    if(req.params.id != "all") {
        filters.id = req.params.id
    }
    const { data: posts } = await query.graph({
        entity: "post",
        fields: [
            "id", 
            "title", 
            "content",
            // "author.*"
            "author.*"
        ],
        filters: filters
    })

    res.json({ posts })
}