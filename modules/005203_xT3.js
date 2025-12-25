function xT3(A) {
    var Q, B, G;
    let Z = (Q = A === null || A === void 0 ? void 0 : A.managedIdentityClientId) !== null && Q !== void 0 ? Q : process.env.AZURE_CLIENT_ID,
        Y = (B = A === null || A === void 0 ? void 0 : A.workloadIdentityClientId) !== null && B !== void 0 ? B : Z,
        J = process.env.AZURE_FEDERATED_TOKEN_FILE,
        X = (G = A === null || A === void 0 ? void 0 : A.tenantId) !== null && G !== void 0 ? G : process.env.AZURE_TENANT_ID;
    if (J && Y) {
        let I = Object.assign(Object.assign({}, A), {
            tenantId: X,
            clientId: Y,
            tokenFilePath: J
        });
        return new GBA(I)
    }
    if (X) {
        let I = Object.assign(Object.assign({}, A), {
            tenantId: X
        });
        return new GBA(I)
    }
    return new GBA(A)
}

