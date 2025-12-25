function $B1(A, Q, B, G) {
    let Z = A;
    if (Q) {
        let {
            isHomeTenant: Y,
            ...J
        } = Q;
        Z = {
            ...A,
            ...J
        }
    }
    if (B) {
        let {
            isHomeTenant: Y,
            ...J
        } = eMA(A.homeAccountId, A.localAccountId, A.tenantId, B);
        return Z = {
            ...Z,
            ...J,
            idTokenClaims: B,
            idToken: G
        }, Z
    }
    return Z
}
