function Gv(A, Q, B) {
    let G = [...A],
        Z = [],
        Y = typeof B === "number" ? B : G.length,
        J = !1,
        X, I = 0,
        W = "";
    for (let [K, V] of G.entries()) {
        let H = !1;
        if (fJB.includes(V)) {
            let D = /\d[^m]*/.exec(A.slice(K, K + 18));
            if (X = D && D.length > 0 ? D[0] : void 0, I < Y) {
                if (J = !0, X !== void 0) Z.push(X)
            }
        } else if (J && V === "m") J = !1, H = !0;
        if (!J && !H) I++;
        if (!io8.test(V) && Cc1(V.codePointAt())) {
            if (I++, typeof B !== "number") Y++
        }
        if (I > Q && I <= Y) W += V;
        else if (I === Q && !J && X !== void 0) W = bJB(Z);
        else if (I >= Y) {
            W += bJB(Z, !0, X);
            break
        }
    }
    return W
}
