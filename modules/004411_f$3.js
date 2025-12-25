function f$3(A, Q, B) {
    if (Q.length === 0) return !1;
    let G = new URL(A).hostname;
    if (B === null || B === void 0 ? void 0 : B.has(G)) return B.get(G);
    let Z = !1;
    for (let Y of Q)
        if (Y[0] === ".") {
            if (G.endsWith(Y)) Z = !0;
            else if (G.length === Y.length - 1 && G === Y.slice(1)) Z = !0
        } else if (G === Y) Z = !0;
    return B === null || B === void 0 || B.set(G, Z), Z
}

