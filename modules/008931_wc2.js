function wc2(A, Q, {
    auto: B = !0
} = {}) {
    let G = (Z) => {
        let Y = Object.keys(Z),
            J = ro5(Z);
        if (!J && Y.length > 1 && !W$0(Z)) return G(Jc2(Z));
        if (so5(Z)) {
            let I = J ? Z[I$0.PATH] : Y[0],
                W = J ? Z[I$0.PATTERN] : Z[I];
            if (!Pb(W)) throw Error(Po5(I));
            let K = {
                keyId: Z$0(I),
                pattern: W
            };
            if (B) K.searcher = X$0(W, Q);
            return K
        }
        let X = {
            children: [],
            operator: Y[0]
        };
        return Y.forEach((I) => {
            let W = Z[I];
            if (_d(W)) W.forEach((K) => {
                X.children.push(G(K))
            })
        }), X
    };
    if (!W$0(A)) A = Jc2(A);
    return G(A)
}

