import { SaleOrder } from './models/index.js';
export type SaleOrderInstance = InstanceType<typeof SaleOrder>;
export interface ConvertOpportunityOptions {
    readonly companyId?: number;
    readonly name?: string;
    readonly salespersonId?: number;
}
export interface ConfirmSaleOrderOptions {
    readonly companyId?: number;
    readonly confirmDate?: string;
}
export declare function convertOpportunityToSaleOrder(opportunityId: number, options?: ConvertOpportunityOptions): Promise<SaleOrderInstance>;
export declare function confirmSaleOrder(saleOrderId: number, options?: ConfirmSaleOrderOptions): Promise<SaleOrderInstance>;
//# sourceMappingURL=automation.d.ts.map