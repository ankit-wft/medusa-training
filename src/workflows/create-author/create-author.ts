import { createWorkflow, WorkflowResponse } from "@medusajs/framework/workflows-sdk";
import { createAuthorStep } from "./steps/create-author-step";
import { AUTHOR_MODULE } from "../../modules/author";
import { setAuthAppMetadataStep } from "@medusajs/medusa/core-flows";

export const AUTHOR_ACTOR_TYPE = "author"

const createAuthorWorkflow = createWorkflow("create-author", (input: { name: string; authIdentityId: string }) => {
    const author = createAuthorStep(input)

    console.log(input)
    
    const result = setAuthAppMetadataStep({
        authIdentityId: input.authIdentityId,
        actorType: AUTHOR_ACTOR_TYPE,
        value: author.id
    })
    
    console.log(result)
    return new WorkflowResponse(author)
})

export default createAuthorWorkflow