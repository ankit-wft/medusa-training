import { ModuleProvider, Modules } from "@medusajs/framework/utils"
import CodPaymentProviderService from "./service"

export const COD_PAYMENT_MODULE = "codPaymentProvider"

export default ModuleProvider(Modules.PAYMENT, {
    services: [CodPaymentProviderService],
})