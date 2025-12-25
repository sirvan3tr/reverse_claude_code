function g55(A) {
    let Q = [],
        B = 0;
    while (B < A.length) {
        let G = A[B];
        if (!G) {
            B++;
            continue
        }
        if (G.type === "remove") {
            let Z = [G],
                Y = B + 1;
            while (Y < A.length && A[Y]?.type === "remove") {
                let X = A[Y];
                if (X) Z.push(X);
                Y++
            }
            let J = [];
            while (Y < A.length && A[Y]?.type === "add") {
                let X = A[Y];
                if (X) J.push(X);
                Y++
            }
            if (Z.length > 0 && J.length > 0) {
                let X = Math.min(Z.length, J.length);
                for (let I = 0; I < X; I++) {
                    let W = Z[I],
                        K = J[I];
                    if (W && K) W.wordDiff = !0, K.wordDiff = !0, W.matchedLine = K, K.matchedLine = W
                }
                Q.push(...Z.filter(Boolean)), Q.push(...J.filter(Boolean)), B = Y
            } else Q.push(G), B++
        } else Q.push(G), B++
    }
    return Q
}

