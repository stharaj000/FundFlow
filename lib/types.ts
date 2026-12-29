export interface CustomerInfo {
    name: string;
    emai: string;
    phone: string;
}

export interface AmountBreakdown {
    label: string;
    amount: number;
}

export interface ProductDetail {
    identity: string;
    name: string;
    total_price: number;
    quantity: number;
    unit_price: number;
}

export interface PaymentRequestData {
    return_url: string;
    website_url: string;
    amount: string;
    transactionId: string;
    productName: string;

    customer_info?: CustomerInfo;

    amount_breakdown?: AmountBreakdown[];

    product_details?: ProductDetail[];

    merchant_username?: string;
    merchant_extra?: string;
}