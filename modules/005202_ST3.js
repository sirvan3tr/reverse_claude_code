function ST3(A = {}) {
    var Q, B, G, Z;
    (Q = A.retryOptions) !== null && Q !== void 0 || (A.retryOptions = {
        maxRetries: 5,
        retryDelayInMs: 800
    });
    let Y = (B = A === null || A === void 0 ? void 0 : A.managedIdentityClientId) !== null && B !== void 0 ? B : process.env.AZURE_CLIENT_ID,
        J = (G = A === null || A === void 0 ? void 0 : A.workloadIdentityClientId) !== null && G !== void 0 ? G : Y,
        X = A === null || A === void 0 ? void 0 : A.managedIdentityResourceId,
        I = process.env.AZURE_FEDERATED_TOKEN_FILE,
        W = (Z = A === null || A === void 0 ? void 0 : A.tenantId) !== null && Z !== void 0 ? Z : process.env.AZURE_TENANT_ID;
    if (X) {
        let K = Object.assign(Object.assign({}, A), {
            resourceId: X
        });
        return new tXA(K)
    }
    if (I && J) {
        let K = Object.assign(Object.assign({}, A), {
            tenantId: W
        });
        return new tXA(J, K)
    }
    if (Y) {
        let K = Object.assign(Object.assign({}, A), {
            clientId: Y
        });
        return new tXA(K)
    }
    return new tXA(A)
}

