function O47(A) {
    let Q = {};
    return A.forEach((B) => {
        if (!B.path) {
            Q[""] = B.message;
            return
        }
        let G = B.path.split("."),
            Z = B.path;
        if (B.invalidValue !== null && B.invalidValue !== void 0 && G.length > 0) {
            let Y = [];
            for (let J = 0; J < G.length; J++) {
                let X = G[J];
                if (!X) continue;
                let I = parseInt(X, 10);
                if (!isNaN(I) && J === G.length - 1) {
                    let W;
                    if (typeof B.invalidValue === "string") W = `"${B.invalidValue}"`;
                    else if (B.invalidValue === null) W = "null";
                    else if (B.invalidValue === void 0) W = "undefined";
                    else W = String(B.invalidValue);
                    Y.push(W)
                } else Y.push(X)
            }
            Z = Y.join(".")
        }
        qe0(Q, Z, B.message, Object)
    }), Q
}

