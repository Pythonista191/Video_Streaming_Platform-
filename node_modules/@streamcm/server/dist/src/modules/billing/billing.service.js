export const billingService = {
    async listPlans() {
        return [
            { id: 'basic', name: 'Basic', price: 5000 },
            { id: 'pro', name: 'Pro', price: 15000 }
        ];
    }
};
