var SVB = U((eWG, PVB) => {
    var jVB = /^[0-9]+$/,
        TVB = (A, Q) => {
            let B = jVB.test(A),
                G = jVB.test(Q);
            if (B && G) A = +A, Q = +Q;
            return A === Q ? 0 : B && !G ? -1 : G && !B ? 1 : A < Q ? -1 : 1
        },
        yA3 = (A, Q) => TVB(Q, A);
    PVB.exports = {
        compareIdentifiers: TVB,
        rcompareIdentifiers: yA3
    }
});
