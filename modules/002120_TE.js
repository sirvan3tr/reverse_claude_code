var TE = U((uf4) => {
    var vVQ = yVQ(),
        hf4 = (A) => A[vVQ.SMITHY_CONTEXT_KEY] || (A[vVQ.SMITHY_CONTEXT_KEY] = {}),
        gf4 = (A) => {
            if (typeof A === "function") return A;
            let Q = Promise.resolve(A);
            return () => Q
        };
    uf4.getSmithyContext = hf4;
    uf4.normalizeProvider = gf4
});
