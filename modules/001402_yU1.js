function yU1(A) {
    let Q = FzA(A);
    if (!("isRemoteEval" in A) || !A.isRemoteEval()) return Q;
    let B = A.getAttributes(),
        G = A.getCacheKeyAttributes() || Object.keys(A.getAttributes()),
        Z = {};
    G.forEach((X) => {
        Z[X] = B[X]
    });
    let Y = A.getForcedVariations(),
        J = A.getUrl();
    return `${Q}||${JSON.stringify({ca:Z,fv:Y,url:J})}`
}
