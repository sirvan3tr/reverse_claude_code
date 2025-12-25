function xK9(A, Q, B) {
    let G = (() => {
            switch (Q) {
                case "edit":
                    return j3;
                case "read":
                    return T3
            }
        })(),
        Z = FM0(A, G, B),
        Y = new Map;
    for (let [J, X] of Z.entries()) {
        let {
            relativePattern: I,
            root: W
        } = zX7(J, X.source), K = Y.get(W);
        if (K === void 0) K = new Map, Y.set(W, K);
        K.set(I, X)
    }
    return Y
}

