import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk";
import { AUTHOR_MODULE } from "../../../modules/author";

export const createAuthorStep = createStep("create-author", async (input: { name: string; }, { container }: any) => {

    const authorService = container.resolve(AUTHOR_MODULE)

    const author = await authorService.createAuthors(input)

    console.log(author)

    return new StepResponse(author)
})