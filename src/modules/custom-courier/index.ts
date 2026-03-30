import { ModuleProviderExports } from "@medusajs/framework/types";
import CustomCourierService from "./client";

const providerExport: ModuleProviderExports = {
    services: [CustomCourierService]
}

export default providerExport;