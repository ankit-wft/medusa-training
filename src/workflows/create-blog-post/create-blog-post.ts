import {
createStep,
StepResponse,
createWorkflow,
WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"

import { BLOG_MODULE } from "../../modules/blog"
import { createPostStep } from "./steps/create-post"
import { createRemoteLinkStep, emitEventStep } from "@medusajs/medusa/core-flows"
import { AUTHOR_MODULE } from "../../modules/author"

type CreateBlogPostInput = {
    title: string
    content: string
    author_id: string
}

export const createBlogPostWorkflow = createWorkflow(
    "create-blog-post",
    (input: CreateBlogPostInput) => {
        
        const post = createPostStep(input)

        createRemoteLinkStep([{
            [BLOG_MODULE]: { post_id: post.id },
            [AUTHOR_MODULE]: { author_id: input.author_id }
        }])

        emitEventStep({
            eventName: "blog.post.created",
            data: {
                id: post.id,
                title: input.title,
            },
        })

        return new WorkflowResponse(post)
    }
)