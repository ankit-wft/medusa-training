import { AuthenticatedMedusaRequest, MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { AUTHOR_MODULE } from "../../../modules/author";
import { MedusaError } from "@medusajs/framework/utils";
import createAuthorWorkflow from "../../../workflows/create-author/create-author";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
    const authorService = req.scope.resolve(AUTHOR_MODULE)

    const authors = await authorService.listAuthors()

    res.json({ authors })
}

type createAuthorReqBody = {
    id?: string,
    name: string
}

// export const POST = async (req: MedusaRequest<createAuthorReqBody>, res: MedusaResponse) => {
//     const authorService = req.scope.resolve(AUTHOR_MODULE)

//     const authors = await authorService.createAuthors(req.body)

//     res.json({authors})
// }


export const POST = async (req: AuthenticatedMedusaRequest<createAuthorReqBody>, res: MedusaResponse) => {

    if (req?.auth_context?.actor_id) {
        throw new MedusaError(MedusaError.Types.INVALID_DATA,
            "Request already authenticated as an author."
        )
    }

    if (!req?.auth_context?.auth_identity_id) {
        throw new MedusaError(
            MedusaError.Types.UNAUTHORIZED,
            "Authentication context missing. Pass a valid bearer token and ensure auth middleware is applied."
        )
    }

    
    const result = await createAuthorWorkflow(req.scope).run({
        input: {
            name: req.body.name,
            authIdentityId: req.auth_context.auth_identity_id
        }
    })

    res.json({ result })
}