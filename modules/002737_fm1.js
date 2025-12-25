var fm1 = U((s2G, psQ) => {
    var msQ = /^[0-9]+$/,
        dsQ = (A, Q) => {
            let B = msQ.test(A),
                G = msQ.test(Q);
            if (B && G) A = +A, Q = +Q;
            return A === Q ? 0 : B && !G ? -1 : G && !B ? 1 : A < Q ? -1 : 1
        },
        Wj8 = (A, Q) => dsQ(Q, A);
    psQ.exports = {
        compareIdentifiers: dsQ,
        rcompareIdentifiers: Wj8
    }
});
