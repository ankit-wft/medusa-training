import { AbstractFulfillmentProviderService } from "@medusajs/framework/utils";
import { CalculatedShippingOptionPrice, CalculateShippingOptionPriceDTO, CreateFulfillmentResult, CreateShippingOptionDTO, FulfillmentDTO, FulfillmentItemDTO, FulfillmentOption, FulfillmentOrderDTO, ValidateFulfillmentDataContext } from "@medusajs/types";

class CustomCourierService extends AbstractFulfillmentProviderService {
    static identifier = "custom-courier"

    constructor() {
        super()
    }

    myFulfilmentOptions = [
        {
            id: "regular",
            name: "Regular Shipping",
        },
        {
            id: "fast",
            name: "Fast Shipping",
        },
        {
            id: "return",
            name: "Return Shipping",
        }
    ]

    async getFulfillmentOptions(): Promise<FulfillmentOption[]> {
        return this.myFulfilmentOptions;
    }


    async validateFulfillmentData(optionData: Record<string, unknown>, data: Record<string, unknown>, context: ValidateFulfillmentDataContext): Promise<any> {

        console.log("Validating fulfillment data with optionData:", optionData, "data:", data, "context:", context)

        if (optionData.id === "regular" || optionData.id === "fast" || optionData.id === "return") {
            if (!context.shipping_address) {
                throw new Error("Address is required for " + optionData.name)
            }
        }

        // context = cart, address




        return {
            ...data, optionId: optionData.id
            // add required data here to carry forward.
        }
    }

    async validateOption(data: Record<string, unknown>): Promise<boolean> {
        // when admin creats a fulfilment option. validate here.

        const myOptionIds = this.myFulfilmentOptions.map(option => option.id)

        return myOptionIds.includes(data.id as string)

        // admin can only create option id that we created.
    }

    async canCalculate(data: CreateShippingOptionDTO): Promise<boolean> {
        // is dynamic shipping price required with selected options or items of cart????

        return data.shipping_profile_id == "fast"
    }

    async calculatePrice(optionData: CalculateShippingOptionPriceDTO["optionData"], data: CalculateShippingOptionPriceDTO["data"], context: CalculateShippingOptionPriceDTO["context"]): Promise<CalculatedShippingOptionPrice> {
        // calculate price based on option data and cart data.

        return {
            calculated_amount: 1000,
            is_calculated_price_tax_inclusive: false,
        }

    }


    async createFulfillment(data: Record<string, unknown>, items: Partial<Omit<FulfillmentItemDTO, "fulfillment">>[], order: Partial<FulfillmentOrderDTO> | undefined, fulfillment: Partial<Omit<FulfillmentDTO, "provider_id" | "data" | "items">>): Promise<CreateFulfillmentResult> {

        return {
            data: {
                ...data,
                id: "random_id",


                // add other required data here to carry forward.
            },
            labels: [
                {
                    tracking_number: "tracking_number_123",
                    tracking_url: "https://trackingurl.com/track/123",
                    label_url: "https://labelurl.com/label/123"
                }
            ]
        }
    }

    async cancelFulfillment(data: Record<string, unknown>): Promise<any> {
        // process calcelation
        return data
    }

    async createReturnFulfillment(fulfillment: Record<string, unknown>): Promise<CreateFulfillmentResult> {
        // process retur

        return {
            data: {
                ...fulfillment,
                id: "random_id",
            },
            labels: [
                {
                    tracking_number: "tracking_number_123",
                    tracking_url: "https://trackingurl.com/track/123",
                    label_url: "https://labelurl.com/label/123"
                }
            ]
        }

    }

    async getFulfillmentDocuments(data: Record<string, unknown>): Promise<never[]> {
        // async getFulfillmentDocuments(data: Record<string, unknown>): Promise<{ name: string; url: string }[]> {
        // fetch documents/

        return [
            // {
            //     name: "invoice.pdf",
            //     url: "https://documenturl.com/invoice/123"
            // }
        ]
    }

    async getReturnDocuments(data: Record<string, unknown>): Promise<never[]> {
        return []
    }

    async getShipmentDocuments(data: Record<string, unknown>): Promise<never[]> {
        return []
    }
}

export default CustomCourierService