function YY7(A) {
    let Q = [],
        B = A.split(`
`);
    for (let G of B) {
        let Z = [],
            Y = I6A,
            J = !1,
            X = 0;
        while (X < G.length) {
            if (G[X] === "\x1B" && G[X + 1] === "[") {
                let K = X + 2;
                while (K < G.length && !/[A-Za-z]/.test(G[K])) K++;
                if (G[K] === "m") {
                    let V = G.slice(X + 2, K).split(";").map(Number),
                        H = 0;
                    while (H < V.length) {
                        let D = V[H];
                        if (D === 0) Y = I6A, J = !1;
                        else if (D === 1) J = !0;
                        else if (D >= 30 && D <= 37) Y = XW9[D] || I6A;
                        else if (D >= 90 && D <= 97) Y = XW9[D] || I6A;
                        else if (D === 39) Y = I6A;
                        else if (D === 38) {
                            if (V[H + 1] === 5 && V[H + 2] !== void 0) {
                                let F = V[H + 2];
                                Y = JY7(F), H += 2
                            } else if (V[H + 1] === 2 && V[H + 2] !== void 0 && V[H + 3] !== void 0 && V[H + 4] !== void 0) Y = {
                                r: V[H + 2],
                                g: V[H + 3],
                                b: V[H + 4]
                            }, H += 4
                        }
                        H++
                    }
                }
                X = K + 1;
                continue
            }
            let I = X;
            while (X < G.length && G[X] !== "\x1B") X++;
            let W = G.slice(I, X);
            if (W) Z.push({
                text: W,
                color: Y,
                bold: J
            })
        }
        if (Z.length === 0) Z.push({
            text: "",
            color: I6A,
            bold: !1
        });
        Q.push(Z)
    }
    return Q
}

