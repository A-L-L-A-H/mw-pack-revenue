export interface VolumePriceTier {
    /** Minimum quantity (inclusive) to qualify for this tier */
    minQuantity: number;
    /** Unit price in integer cents */
    unitPriceCents: number;
}
export interface QuoteLineInput {
    lineId: string;
    sku: string;
    description?: string;
    quantity: number;
    /** Base unit list price in integer cents */
    unitPriceCents: number;
    /** Unit cost (COGS) in integer cents for gross-margin floor guard */
    unitCostCents: number;
    /** Optional volume pricing tiers */
    volumeTiers?: readonly VolumePriceTier[];
    /** Optional line-level percentage discount in basis points (0..10000) */
    discountBps?: number;
    /** Optional line-level fixed discount in integer cents */
    discountAmountCents?: number;
    /** Tax category tag (defaults to 'standard') */
    taxCategory?: string;
    /** Whether this line is taxable (defaults to true) */
    taxable?: boolean;
}
export interface TaxRule {
    jurisdiction: string;
    /** Tax rate in basis points (e.g., 825 = 8.25%) */
    rateBps: number;
    /** If true, tax is computed on (taxableSubtotal + prior taxes) */
    compound?: boolean;
    /** Optional list of tax categories this rule applies to (omitted = all taxable lines) */
    appliesToCategories?: readonly string[];
}
export interface QuoteCompileInput {
    quoteId: string;
    customerId: string;
    currency: string;
    lines: readonly QuoteLineInput[];
    /** Optional quote-level percentage discount in basis points (0..10000) */
    quoteDiscountBps?: number;
    /** Optional quote-level fixed discount in integer cents */
    quoteDiscountCents?: number;
    /** Multi-jurisdiction tax rules evaluated in order */
    taxRules?: readonly TaxRule[];
    /** Minimum acceptable gross margin in basis points (e.g., 3000 = 30.00%) */
    minGrossMarginBps?: number;
    /** Optional per-line minimum gross margin in basis points */
    minLineGrossMarginBps?: number;
}
export interface CompiledQuoteLine {
    lineId: string;
    sku: string;
    description: string;
    quantity: number;
    appliedUnitPriceCents: number;
    unitCostCents: number;
    grossSubtotalCents: number;
    lineDiscountCents: number;
    allocatedQuoteDiscountCents: number;
    netSubtotalCents: number;
    totalCostCents: number;
    grossMarginCents: number;
    grossMarginBps: number;
    taxCategory: string;
    taxable: boolean;
}
export interface TaxBreakdownEntry {
    jurisdiction: string;
    rateBps: number;
    compound: boolean;
    taxableBaseCents: number;
    taxAmountCents: number;
}
export interface CompiledQuote {
    quoteId: string;
    customerId: string;
    currency: string;
    lines: CompiledQuoteLine[];
    grossSubtotalCents: number;
    lineDiscountTotalCents: number;
    quoteDiscountTotalCents: number;
    discountTotalCents: number;
    netSubtotalCents: number;
    totalCostCents: number;
    grossMarginCents: number;
    grossMarginBps: number;
    taxBreakdown: TaxBreakdownEntry[];
    taxTotalCents: number;
    grandTotalCents: number;
    requiresApproval: boolean;
    approvalReasons: string[];
}
export interface ProjectedOrderLinePayload {
    lineId: string;
    sku: string;
    description: string;
    quantity: number;
    unitPriceCents: number;
    discountCents: number;
    netSubtotalCents: number;
}
export interface ProjectedOrderPayload {
    quoteId: string;
    customerId: string;
    currency: string;
    status: 'ready_to_confirm' | 'pending_approval';
    requiresApproval: boolean;
    approvalReasons: string[];
    lines: ProjectedOrderLinePayload[];
    subtotalCents: number;
    discountTotalCents: number;
    taxTotalCents: number;
    grandTotalCents: number;
    taxBreakdown: TaxBreakdownEntry[];
}
/**
 * Integer-cent quote-to-order pricing compiler with tiered volume pricing,
 * line + quote discounts, multi-jurisdiction taxes, and gross-margin floor guard.
 */
export declare function compileQuote(input: QuoteCompileInput): CompiledQuote;
/**
 * Projects a compiled quote into a deterministic order payload ready for persistence/confirmation.
 */
export declare function projectOrderPayload(compiled: CompiledQuote): ProjectedOrderPayload;
//# sourceMappingURL=quote-engine.d.ts.map