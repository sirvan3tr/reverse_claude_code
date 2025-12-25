var GmB = O(() => {
    O00();
    HW();
    CT3 = h7(BmB), M00 = {
        name: "tokenExchangeMsi",
        async isAvailable(A) {
            let Q = process.env,
                B = Boolean((A || Q.AZURE_CLIENT_ID) && Q.AZURE_TENANT_ID && process.env.AZURE_FEDERATED_TOKEN_FILE);
            if (!B) CT3.info(`${BmB}: Unavailable. The environment variables needed are: AZURE_CLIENT_ID (or the client ID sent through the parameters), AZURE_TENANT_ID and AZURE_FEDERATED_TOKEN_FILE`);
            return B
        },
        async getToken(A, Q = {}) {
            let {
                scopes: B,
                clientId: G
            } = A, Z = {};
            return new GBA(Object.assign(Object.assign({
                clientId: G,
                tenantId: process.env.AZURE_TENANT_ID,
                tokenFilePath: process.env.AZURE_FEDERATED_TOKEN_FILE
            }, Z), {
                disableInstanceDiscovery: !0
            })).getToken(B, Q)
        }
    }
});
