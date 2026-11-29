import { seedSalesInitialData } from './seed.js';
export const salesSeedManifest = {
    seedVersion: '1.0.0',
    dependencies: ['orm-base'],
    seed: async (ctx) => {
        const result = await seedSalesInitialData(ctx.db, {
            companyId: ctx.companyId,
            ownerId: ctx.ownerId,
        });
        const inserted = result.insertedStates +
            result.insertedOrders +
            result.insertedLines +
            result.insertedTagLinks;
        return { inserted, updated: 0, skipped: 0 };
    },
};
//# sourceMappingURL=seed-manifest.js.map