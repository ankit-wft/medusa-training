import { createWorkflow, transform } from "@medusajs/framework/workflows-sdk";
import { createRemoteLinkStep } from "@medusajs/medusa/core-flows";
import { AUTHOR_MODULE } from "../../modules/author";
import { BLOG_MODULE } from "../../modules/blog";

type bulkAssignAuthorInput = {
    post_ids: string[],
    author_id: string
}

export const bulkAssignAuthorWorkflow = createWorkflow(
    "bulk-assign-author-workflow",
    (input: bulkAssignAuthorInput) => {

        const links = transform({ input }, (data) => {

            return data.input.post_ids.map((post_id) => ({
                [BLOG_MODULE]: { post_id: post_id },
                [AUTHOR_MODULE]: { author_id: data.input.author_id }
            }))
            
        })

        createRemoteLinkStep(links)
    }
)

