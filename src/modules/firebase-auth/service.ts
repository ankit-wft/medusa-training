// import { AbstractAuthModuleProvider, MedusaError } from "@medusajs/framework/utils";
// import { isValid } from "@medusajs/framework/zod";
// import { AuthenticationInput, AuthIdentityProviderService, AuthenticationResponse } from "@medusajs/types";


// class firebaseAuthProviderService extends AbstractAuthModuleProvider {
//     static identifier = "firebase-auth"



//     async authenticate(data: AuthenticationInput, authIdentityProviderService: AuthIdentityProviderService): Promise<AuthenticationResponse> {

//         const { email } = data.body as { email: string }

//         if (!email) {
//             throw new MedusaError(MedusaError.Types.INVALID_DATA, "Email is required")
//         }



//         return {
//             success: false,
//             error: "Auth Link sent to email"
//         }
//     }

//     async validateCallback(data: AuthenticationInput, authIdentityProviderService: AuthIdentityProviderService): Promise<AuthenticationResponse> {
//         const { email, code } = data.body as { email?: string; code?: string }

//         if (!email || !code) {
//             throw new MedusaError(MedusaError.Types.INVALID_DATA, "Email and code are required")
//         }



//         if (!isValid) {
//             return { success: false, error: "Invalid or expired OTP code" }
//         }
        
//         return {
//             success: true,
//             authIdentity: {
//                 provider_metadata: { email }, // stored on the AuthIdentity
//                 entity_id: email, // uniquely identifies this user
//             },
//         }
//     }

// }