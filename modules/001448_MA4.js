function MA4(A) {
    let {
        ctx: Q,
        expKey: B,
        expBucketVersion: G,
        expHashAttribute: Z,
        expFallbackAttribute: Y,
        expMinBucketVersion: J,
        expMeta: X
    } = A;
    G = G || 0, J = J || 0, Z = Z || "id", X = X || [];
    let I = mU1(B, G),
        W = RA4(Q, Z, Y);
    if (J > 0)
        for (let H = 0; H <= J; H++) {
            let D = mU1(B, H);
            if (W[D] !== void 0) return {
                variation: -1,
                versionIsBlocked: !0
            }
        }
    let K = W[I];
    if (K === void 0) return {
        variation: -1
    };
    let V = X.findIndex((H) => H.key === K);
    if (V < 0) return {
        variation: -1
    };
    return {
        variation: V
    }
}

