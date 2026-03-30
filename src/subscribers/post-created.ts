import { SubscriberArgs, SubscriberConfig } from "@medusajs/framework";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";
export const discordWebhook = "https://discord.com/api/webhooks/1485961891913400330/GdJTzyL4P2Lx8DM68Guge0G3Zot2ta4TeaFsnOK06RdepmG1avZAw1dRhzJYlD05ELmx"

export default async function postCreatedHandler({ event, container }: SubscriberArgs<{ id: string, title: string }>) {
    console.log("id: ", event.data.id, "title: ", event.data.title)

    const query = container.resolve(ContainerRegistrationKeys.QUERY)

    const { data: posts } = await query.graph({
        entity: "post",
        fields: [
            "id",
            "title",
            "content",
            "author.*"
        ],
        filters: {
            id: event.data.id,
        },
    })

    const postDetals = posts[0]
    const authorName = Array.isArray(postDetals?.author)
        ? postDetals.author[0]?.name
        : postDetals?.author?.name


    await fetch(discordWebhook, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        
        body: JSON.stringify({
            content: `New post created: ${event.data.title ?? postDetals?.title ?? event.data.id}`,
            embeds: [{
                title: event.data.title ?? postDetals?.title ?? "New post created",
                description: postDetals?.content,
                author: {
                    name: authorName ?? "Unknown author"
                }
            }]
        })
    })
}


export const config: SubscriberConfig = {
    event: ["blog.post.created"],
}