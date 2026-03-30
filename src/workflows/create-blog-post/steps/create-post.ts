import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"

import { BLOG_MODULE } from "../../../modules/blog"
import { createRemoteLinkStep } from "@medusajs/medusa/core-flows";
import { AUTHOR_MODULE } from "../../../modules/author";

export async function createPost(input: { title: string; content: string, author_id: string }, { container }: any) {
    const blogService = container.resolve(BLOG_MODULE)
    const post = await blogService.createPosts({
        title: input.title,
        content: input.content,
    })

    return new StepResponse(post, post.id)
}


export const createPostStep = createStep(
    "create-post-step", createPost,
    
    async (postId: string | undefined, { container }) => {
        if (!postId) return

        const blogService = container.resolve(BLOG_MODULE)
        await blogService.deletePosts([postId])
    }
)