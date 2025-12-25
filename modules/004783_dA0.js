function dA0(A, Q, B, G, Z) {
    return {
        credentialType: wG.ID_TOKEN,
        homeAccountId: A,
        environment: Q,
        clientId: G,
        secret: B,
        realm: Z,
        lastUpdatedAt: Date.now().toString()
    }
}

