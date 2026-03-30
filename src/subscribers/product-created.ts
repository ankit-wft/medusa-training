import type {
  SubscriberArgs,
  SubscriberConfig,
} from "@medusajs/framework"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

export default async function productCreateHandler({ event, container }: SubscriberArgs<{ id: string }>) {
  const productId = event.data.id

  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const productModuleService = container.resolve("product")

  const directusBaseUrl = process.env.DIRECTUS_URL
  const directusToken = process.env.DIRECTUS_API_TOKEN

  if (!directusBaseUrl) {
    logger.warn("api url not found")
    return
  }

  const product = await productModuleService.retrieveProduct(productId)

  const response = await fetch(`${directusBaseUrl}/items/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${directusToken}`
    },
    body: JSON.stringify({
      medusa_product_id: product.id,
      product_name: product.title,
      status: "draft",
    }),
  })

  if (!response.ok) {
    const details = await response.text()
    logger.error(
      `Failed syncing product ${product.id} to Directus. Status ${response.status}. ${details}`
    )
  }
}

export const config: SubscriberConfig = {
  event: "product.created",
}