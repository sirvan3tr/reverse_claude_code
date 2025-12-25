var AtQ = U((B9G, esQ) => {
    var tsQ = aE(),
        zj8 = (A, Q, B, G, Z) => {
            if (typeof B === "string") Z = G, G = B, B = void 0;
            try {
                return new tsQ(A instanceof tsQ ? A.version : A, B).inc(Q, G, Z).version
            } catch (Y) {
                return null
            }
        };
    esQ.exports = zj8
});
