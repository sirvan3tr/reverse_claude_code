var VtA, mo8 = 39,
    Ec1 = "\x07",
    vJB = "[",
    do8 = "]",
    kJB = "m",
    KtA, xJB = (A) => `${VtA.values().next().value}${vJB}${A}${kJB}`,
    yJB = (A) => `${VtA.values().next().value}${KtA}${A}${Ec1}`,
    po8 = (A) => A.split(" ").map((Q) => qY(Q)),
    Fc1 = (A, Q, B) => {
        let G = [...Q],
            Z = !1,
            Y = !1,
            J = qY(wX(A.at(-1)));
        for (let [X, I] of G.entries()) {
            let W = qY(I);
            if (J + W <= B) A[A.length - 1] += I;
            else A.push(I), J = 0;
            if (VtA.has(I)) Z = !0, Y = G.slice(X + 1, X + 1 + KtA.length).join("") === KtA;
            if (Z) {
                if (Y) {
                    if (I === Ec1) Z = !1, Y = !1
                } else if (I === kJB) Z = !1;
                continue
            }
            if (J += W, J === B && X < G.length - 1) A.push(""), J = 0
        }
        if (!J && A.at(-1).length > 0 && A.length > 1) A[A.length - 2] += A.pop()
    },
    co8 = (A) => {
        let Q = A.split(" "),
            B = Q.length;
        while (B > 0) {
            if (qY(Q[B - 1]) > 0) break;
            B--
        }
        if (B === Q.length) return A;
        return Q.slice(0, B).join(" ") + Q.slice(B).join("")
    },
    lo8 = (A, Q, B = {}) => {
        if (B.trim !== !1 && A.trim() === "") return "";
        let G = "",
            Z, Y, J = po8(A),
            X = [""];
        for (let [V, H] of A.split(" ").entries()) {
            if (B.trim !== !1) X[X.length - 1] = X.at(-1).trimStart();
            let D = qY(X.at(-1));
            if (V !== 0) {
                if (D >= Q && (B.wordWrap === !1 || B.trim === !1)) X.push(""), D = 0;
                if (D > 0 || B.trim === !1) X[X.length - 1] += " ", D++
            }
            if (B.hard && J[V] > Q) {
                let F = Q - D,
                    E = 1 + Math.floor((J[V] - F - 1) / Q);
                if (Math.floor((J[V] - 1) / Q) < E) X.push("");
                Fc1(X, H, Q);
                continue
            }
            if (D + J[V] > Q && D > 0 && J[V] > 0) {
                if (B.wordWrap === !1 && D < Q) {
                    Fc1(X, H, Q);
                    continue
                }
                X.push("")
            }
            if (D + J[V] > Q && B.wordWrap === !1) {
                Fc1(X, H, Q);
                continue
            }
            X[X.length - 1] += H
        }
        if (B.trim !== !1) X = X.map((V) => co8(V));
        let I = X.join(`
`),
            W = [...I],
            K = 0;
        for (let [V, H] of W.entries()) {
            if (G += H, VtA.has(H)) {
                let {
                    groups: F
                } = new RegExp(`(?:\\${vJB}(?<code>\\d+)m|\\${KtA}(?<uri>.*)${Ec1})`).exec(I.slice(K)) || {
                    groups: {}
                };
                if (F.code !== void 0) {
                    let E = Number.parseFloat(F.code);
                    Z = E === mo8 ? void 0 : E
                } else if (F.uri !== void 0) Y = F.uri.length === 0 ? void 0 : F.uri
            }
            let D = JW.codes.get(Number(Z));
            if (W[V + 1] === `
`) {
                if (Y) G += yJB("");
                if (Z && D) G += xJB(D)
            } else if (H === `
`) {
                if (Z && D) G += xJB(Z);
                if (Y) G += yJB(Y)
            }
            K += H.length
        }
        return G
    };
