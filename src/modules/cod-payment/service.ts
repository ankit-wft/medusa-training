import { AuthorizePaymentInput, AuthorizePaymentOutput, CancelPaymentInput, CancelPaymentOutput, CapturePaymentInput, CapturePaymentOutput, DeletePaymentInput, DeletePaymentOutput, GetPaymentStatusInput, GetPaymentStatusOutput, InitiatePaymentInput, InitiatePaymentOutput, ProviderWebhookPayload, RefundPaymentInput, RefundPaymentOutput, RetrievePaymentInput, RetrievePaymentOutput, UpdatePaymentInput, UpdatePaymentOutput, WebhookActionResult } from "@medusajs/framework/types";
import { AbstractPaymentProvider, PaymentSessionStatus } from "@medusajs/framework/utils";

class CODPaymentProviderService extends AbstractPaymentProvider {

    static identifier = "cod"

    public constructor(container: any, options: any) {
        super(container, options)
    }

    async initiatePayment(input: InitiatePaymentInput): Promise<InitiatePaymentOutput> {

        return {
            id: `cod-${Date.now()}`,
            data: {
                // id: `cod-${Date.now()}`,
                // cod_reference: `cod-${Date.now()}`,
                amount: input.amount,
                currency: input.currency_code,
            }
        }
    }

    async authorizePayment(input: AuthorizePaymentInput): Promise<AuthorizePaymentOutput> {

        return {
            status: PaymentSessionStatus.AUTHORIZED,
            data: input
        }
    }

    async capturePayment(input: CapturePaymentInput): Promise<CapturePaymentOutput> {

        return {
            ...input,
        }
    }

    async refundPayment(input: RefundPaymentInput): Promise<RefundPaymentOutput> {
        return {
            ...input,
        }
    }

    async cancelPayment(input: CancelPaymentInput): Promise<CancelPaymentOutput> {
        return {
            ...input,
        }
    }

    async retrievePayment(input: RetrievePaymentInput): Promise<RetrievePaymentOutput> {
        return input

    }

    async deletePayment(input: DeletePaymentInput): Promise<DeletePaymentOutput> {
        return input
    }

    async getPaymentStatus(input: GetPaymentStatusInput): Promise<GetPaymentStatusOutput> {
        return input.data?.status as GetPaymentStatusOutput
    }

    async updatePayment(input: UpdatePaymentInput): Promise<UpdatePaymentOutput> {
        return input
    }

    async getWebhookActionAndData(data: ProviderWebhookPayload['payload']): Promise<WebhookActionResult> {
        return {
            action: "not_supported",
            // data: {}
        }
    }
}

export default CODPaymentProviderService