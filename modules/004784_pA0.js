function pA0(A, Q, B, G, Z, Y, J, X, I, W, K, V, H, D, F) {
    let E = {
        homeAccountId: A,
        credentialType: wG.ACCESS_TOKEN,
        secret: B,
        cachedAt: pN().toString(),
        expiresOn: J.toString(),
        extendedExpiresOn: X.toString(),
        environment: Q,
        clientId: G,
        realm: Z,
        target: Y,
        tokenType: K || a3.BEARER,
        lastUpdatedAt: Date.now().toString()
    };
    if (V) E.userAssertionHash = V;
    if (W) E.refreshOn = W.toString();
    if (D) E.requestedClaims = D, E.requestedClaimsHash = F;
    if (E.tokenType?.toLowerCase() !== a3.BEARER.toLowerCase()) switch (E.credentialType = wG.ACCESS_TOKEN_WITH_AUTH_SCHEME, E.tokenType) {
        case a3.POP:
            let z = Uu(B, I);
            if (!z?.cnf?.kid) throw YQ(EQA);
            E.keyId = z.cnf.kid;
            break;
        case a3.SSH:
            E.keyId = H
    }
    return E
}

