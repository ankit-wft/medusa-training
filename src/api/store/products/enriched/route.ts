import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";

export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
) {
    
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY);

  const directusBaseUrl = process.env.DIRECTUS_URL;
  const getQueryParam = (value: unknown): string | undefined => {
    if (typeof value === "string" && value.trim().length) {
      return value.trim();
    }

    if (
      Array.isArray(value) &&
      typeof value[0] === "string" &&
      value[0].trim().length
    ) {
      return value[0].trim();
    }

    return undefined;
  };

  const id = getQueryParam(req.query?.id);
  const handle = getQueryParam(req.query?.handle);

  const productFilters: Record<string, string> = {};
  if (id) {
    productFilters.id = id;
  }

  if (handle) {
    productFilters.handle = handle;
  }

  if (!directusBaseUrl) {
    return res.status(500).json({
      message: "api url not found",
    });
  }

  const { data: medusaProducts } = await query.graph({
    entity: "product",
    fields: ["*"],
    ...(Object.keys(productFilters).length
      ? {
          filters: productFilters,
        }
      : {}),
  });

  const directusProductsUrl = `${directusBaseUrl}/items/products`;
  const directusResponse = await fetch(directusProductsUrl);

  if (!directusResponse.ok) {
    return res.status(502).json({
      message: "something went wrong",
      status: directusResponse.status,
    });
  }

  const directusPayload = await directusResponse.json();
  const directusProducts = Array.isArray(directusPayload?.data) ? directusPayload.data : [];

  const directusByMedusaId = new Map<string, Record<string, unknown>>();

  for (const item of directusProducts) {
    const medusaProductId = item?.medusa_product_id;
    if (typeof medusaProductId === "string" && medusaProductId.length) {
      directusByMedusaId.set(medusaProductId, item);
    }
  }

  const enrichedProducts = (medusaProducts ?? []).map((product) => {
    const directusData = directusByMedusaId.get(product.id) ?? null;

    return {
      ...product,
      directus: directusData,
    };
  });

  res.status(200).json({
    products: enrichedProducts
  });
}