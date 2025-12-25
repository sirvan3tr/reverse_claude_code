function qQ0(A, Q) {
    let B = Q || function(Y) {
            return Y.message
        },
        G = {
            errors: []
        },
        Z = (Y, J = []) => {
            var X, I;
            for (let W of Y.issues)
                if (W.code === "invalid_union" && W.errors.length) W.errors.map((K) => Z({
                    issues: K
                }, W.path));
                else if (W.code === "invalid_key") Z({
                issues: W.issues
            }, W.path);
            else if (W.code === "invalid_element") Z({
                issues: W.issues
            }, W.path);
            else {
                let K = [...J, ...W.path];
                if (K.length === 0) {
                    G.errors.push(B(W));
                    continue
                }
                let V = G,
                    H = 0;
                while (H < K.length) {
                    let D = K[H],
                        F = H === K.length - 1;
                    if (typeof D === "string") V.properties ?? (V.properties = {}), (X = V.properties)[D] ?? (X[D] = {
                        errors: []
                    }), V = V.properties[D];
                    else V.items ?? (V.items = []), (I = V.items)[D] ?? (I[D] = {
                        errors: []
                    }), V = V.items[D];
                    if (F) V.errors.push(B(W));
                    H++
                }
            }
        };
    return Z(A), G
}

