async function* fF0(A, Q, B, G) {
    let Z = G;
    for (let {
            isConcurrencySafe: Y,
            blocks: J
        }
        of og5(A, Z))
        if (Y) {
            let X = {};
            for await (let I of sg5(J, Q, B, Z)) {
                if (I.contextModifier) {
                    let {
                        toolUseID: W,
                        modifyContext: K
                    } = I.contextModifier;
                    if (!X[W]) X[W] = [];
                    X[W].push(K)
                }
                yield {
                    message: I.message,
                    newContext: Z
                }
            }
            for (let I of J) {
                let W = X[I.id];
                if (!W) continue;
                for (let K of W) Z = K(Z)
            }
            yield {
                newContext: Z
            }
        } else
            for await (let X of rg5(J, Q, B, Z)) {
                if (X.newContext) Z = X.newContext;
                yield {
                    message: X.message,
                    newContext: Z
                }
            }
}

