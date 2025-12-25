function rG(A, Q = "") {
    let B = typeof A === "string" ? A : A.source,
        G = {
            replace: (Z, Y) => {
                let J = typeof Y === "string" ? Y : Y.source;
                return J = J.replace(w$.caret, "$1"), B = B.replace(Z, J), G
            },
            getRegex: () => {
                return new RegExp(B, Q)
            }
        };
    return G
}

