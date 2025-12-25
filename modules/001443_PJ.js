function PJ(A, Q, B, G, Z, Y, J) {
    let X = !0;
    if (B < 0 || B >= Q.variations.length) B = 0, X = !1;
    let {
        hashAttribute: I,
        hashValue: W
    } = Ie(A, Q.hashAttribute, A.user.saveStickyBucketAssignmentDoc && !Q.disableStickyBucketing ? Q.fallbackAttribute : void 0), K = Q.meta ? Q.meta[B] : {}, V = {
        key: K.key || "" + B,
        featureId: Z,
        inExperiment: X,
        hashUsed: G,
        variationId: B,
        value: Q.variations[B],
        hashAttribute: I,
        hashValue: W,
        stickyBucketUsed: !!J
    };
    if (K.name) V.name = K.name;
    if (Y !== void 0) V.bucket = Y;
    if (K.passthrough) V.passthrough = K.passthrough;
    return V
}

