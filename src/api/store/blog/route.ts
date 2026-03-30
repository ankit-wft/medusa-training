import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { createBlogPostWorkflow } from "../../../workflows/create-blog-post/create-blog-post"
import { BLOG_MODULE } from "../../../modules/blog"

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
    const blogService = req.scope.resolve(BLOG_MODULE)

    const posts = await blogService.listPosts()

    res.json({ posts })
}

type CreatePostBody = {
    title: string
    content: string
    author_id: string
}

type UpdatePostBody = {
    title: string
    content: string
    id: string
}


export const POST = async (req: MedusaRequest<CreatePostBody>, res: MedusaResponse) => {
    const { title, content, author_id } = req.body
    
    const { result: post } = await createBlogPostWorkflow(req.scope).run({
        input: { title, content, author_id },
    })

    res.status(201).json({ post })
}

export const PATCH = async (req: MedusaRequest<UpdatePostBody>, res: MedusaResponse) => {
    const { id, title, content } = req.body

    const blogService = req.scope.resolve(BLOG_MODULE)
    
    const updatedPost = await blogService.updatePosts({id: id, title: title, content: content})

    res.status(201).json({ updatedPost })
}