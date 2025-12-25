function cA0(A, Q, B, G, Z, Y, J) {
    let X = {
        credentialType: wG.REFRESH_TOKEN,
        homeAccountId: A,
        environment: Q,
        clientId: G,
        secret: B,
        lastUpdatedAt: Date.now().toString()
    };
    if (Y) X.userAssertionHash = Y;
    if (Z) X.familyId = Z;
    if (J) X.expiresOn = J.toString();
    return X
}

