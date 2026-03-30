import { model } from "@medusajs/framework/utils"
import author from "../../author"

export const Status = {
    PUBLISHED: "published",
    DRAFT: "draft"
}

const Post = model.define("post", {
    id: model.id().primaryKey(),
    title: model.text(),
    content: model.text(),
    published: model.boolean().default(false),
    // author_id: model.hasOne(author, {mappedBy: "id"}),
    status: model.enum(Status).default(Status.DRAFT)
})

export default Post