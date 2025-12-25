var T10 = U((ofG, wfB) => {
    var $fB = /^[0-9]+$/,
        UfB = (A, Q) => {
            let B = $fB.test(A),
                G = $fB.test(Q);
            if (B && G) A = +A, Q = +Q;
            return A === Q ? 0 : B && !G ? -1 : G && !B ? 1 : A < Q ? -1 : 1
        },
        KL3 = (A, Q) => UfB(Q, A);
    wfB.exports = {
        compareIdentifiers: UfB,
        rcompareIdentifiers: KL3
    }
});
