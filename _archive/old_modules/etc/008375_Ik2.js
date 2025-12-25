function Ik2(A, Q, B, G, Z, Y, J, X, I, W, K) {
    if (Q === Gm5) {
        let V = G[B];
        Y.push({
            type: "capture",
            name: V
        })
    } else if (Q === Zm5) Y.push({
        type: "string",
        value: Z[B]
    });
    else if (Y.length > 0) {
        if (Y[0].type !== "string") throw Error("Predicates must begin with a literal value");
        let V = Y[0].value;
        switch (V) {
            case "any-not-eq?":
            case "not-eq?":
            case "any-eq?":
            case "eq?":
                Gk2(Y, A, V, J);
                break;
            case "any-not-match?":
            case "not-match?":
            case "any-match?":
            case "match?":
                Zk2(Y, A, V, J);
                break;
            case "not-any-of?":
            case "any-of?":
                Yk2(Y, A, V, J);
                break;
            case "is?":
            case "is-not?":
                Jk2(Y, A, V, W, K);
                break;
            case "set!":
                Xk2(Y, A, I);
                break;
            default:
                X[A].push({
                    operator: V,
                    operands: Y.slice(1)
                })
        }
        Y.length = 0
    }
}
