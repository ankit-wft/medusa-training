import { defineLink } from "@medusajs/framework/utils";
import author from "../modules/author";
import blog from "../modules/blog";

export default defineLink(    
    {
        linkable: blog.linkable.post,
        isList: true,
    },
    author.linkable.author
)