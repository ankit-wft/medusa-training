import { MedusaContainer } from "@medusajs/framework/types";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";
import { discordWebhook } from "../subscribers/post-created";

export default async function discordPostReportJob(container: MedusaContainer) {
    const query = container.resolve(ContainerRegistrationKeys.QUERY);
    const webhookUrl = discordWebhook

    const { data: posts } = await query.graph({
        entity: "post",
        fields: ["title", "author.name"],
    });

    if (posts.length === 0) return;

    const postList = posts.map((p: any) => `${p.title} (author: ${p.author?.name})`).join("\n");

    const message = {
        content: `ALL Posts  (Total: ${posts.length}) \n${postList}`,
    };

    await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(message),
    });
}

export const config = {
    name: "discord-post-report",
     schedule: "0 9 * * *",
    // schedule: "*/30 * * * * *", 
};