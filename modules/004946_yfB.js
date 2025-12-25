var yfB = U((AhG, xfB) => {
    var SfB = Zz(),
        CL3 = (A, Q, B, G, Z) => {
            if (typeof B === "string") Z = G, G = B, B = void 0;
            try {
                return new SfB(A instanceof SfB ? A.version : A, B).inc(Q, G, Z).version
            } catch (Y) {
                return null
            }
        };
    xfB.exports = CL3
});
