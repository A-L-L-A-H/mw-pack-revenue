import type { Knex } from 'knex';
export type SalesSeedStateCode = 'draft' | 'sent' | 'confirmed' | 'done' | 'cancel';
export interface SalesInitialStateSeed {
    readonly id: string;
    readonly code: SalesSeedStateCode;
    readonly name: string;
    readonly sequence: number;
    readonly is_done: boolean;
    readonly color: string;
}
export interface SalesInitialOrderSeed {
    readonly id: string;
    readonly name: string;
    readonly partnerEmail: string;
    readonly stateCode: SalesSeedStateCode;
    readonly opportunityName: string;
    readonly assignedToLogin: string;
    readonly currency: string;
    readonly deadline: string;
    readonly confirmDate: string | null;
    readonly totalAmountMinor: number;
    readonly description: string;
    readonly tagNames: readonly string[];
}
export interface SalesInitialLineSeed {
    readonly id: string;
    readonly orderId: string;
    readonly sequence: number;
    readonly name: string;
    readonly product: string;
    readonly quantity: number;
    readonly unitPriceMinor: number;
    readonly discountPercent: number;
    readonly subtotalMinor: number;
}
export interface SalesInitialSeed {
    readonly version: string;
    readonly states: readonly SalesInitialStateSeed[];
    readonly orders: readonly SalesInitialOrderSeed[];
    readonly lines: readonly SalesInitialLineSeed[];
}
export interface SalesSeedExecutionResult {
    readonly companyId: number;
    readonly statesTotal: number;
    readonly ordersTotal: number;
    readonly linesTotal: number;
    readonly tagLinksTotal: number;
    readonly insertedStates: number;
    readonly insertedOrders: number;
    readonly insertedLines: number;
    readonly insertedTagLinks: number;
}
export interface SeedSalesInitialDataOptions {
    readonly companyId?: number;
    readonly ownerId?: number;
}
export declare function buildSalesInitialSeed(): SalesInitialSeed;
export declare function seedSalesInitialData(db: Knex, options?: SeedSalesInitialDataOptions): Promise<SalesSeedExecutionResult>;
//# sourceMappingURL=seed.d.ts.map