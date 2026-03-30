import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import { bulkAssignAuthorWorkflow } from "../../../../workflows/bulk-assign-author/bulk-assign-author"

type bulkAssignBody = {
    post_ids: string[],
    author_id: string
}

export const POST = async (req: MedusaRequest<bulkAssignBody>, res: MedusaResponse) => {

    if (!req.body.post_ids || !req.body.author_id) {
        res.status(400).json({ error: "posts and author required" })
        return
    }

    await bulkAssignAuthorWorkflow(req.scope).run({
        input: {
            post_ids: req.body.post_ids,
            author_id: req.body.author_id
        }
    })

    res.status(200).json({ message: "Posts assigned to author" })
}

