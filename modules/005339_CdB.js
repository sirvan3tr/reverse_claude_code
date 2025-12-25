function CdB(A, Q, B, G, Z) {
    var Y = [],
        J;
    while (Q) Y.push(Q), J = Q.previousComponent, delete Q.previousComponent, Q = J;
    Y.reverse();
    var X = 0,
        I = Y.length,
        W = 0,
        K = 0;
    for (; X < I; X++) {
        var V = Y[X];
        if (!V.removed) {
            if (!V.added && Z) {
                var H = B.slice(W, W + V.count);
                H = H.map(function(D, F) {
                    var E = G[K + F];
                    return E.length > D.length ? E : D
                }), V.value = A.join(H)
            } else V.value = A.join(B.slice(W, W + V.count));
            if (W += V.count, !V.added) K += V.count
        } else V.value = A.join(G.slice(K, K + V.count)), K += V.count
    }
    return Y
}

