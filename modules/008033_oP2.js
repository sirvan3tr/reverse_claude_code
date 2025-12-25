var oP2 = U((nP2) => {
    Object.defineProperty(nP2, "__esModule", {
        value: !0
    });
    nP2.extendError = void 0;
    var lP2 = zD0(),
        pJ1 = cP2(),
        iP2 = dJ1(),
        Cv5 = ["name", "message", "stack"];

    function $v5(A, Q, B) {
        let G = A;
        if (Uv5(G, Q), Q && typeof Q === "object") wv5(G, Q);
        if (G.toJSON = iP2.toJSON, lP2.addInspectMethod) lP2.addInspectMethod(G);
        if (B && typeof B === "object") Object.assign(G, B);
        return G
    }
    nP2.extendError = $v5;

    function Uv5(A, Q) {
        let B = Object.getOwnPropertyDescriptor(A, "stack");
        if (pJ1.isLazyStack(B)) pJ1.lazyJoinStacks(B, A, Q);
        else if (pJ1.isWritableStack(B)) A.stack = pJ1.joinStacks(A, Q)
    }

    function wv5(A, Q) {
        let B = iP2.getDeepKeys(Q, Cv5),
            G = A,
            Z = Q;
        for (let Y of B)
            if (G[Y] === void 0) try {
                G[Y] = Z[Y]
            } catch (J) {}
    }
});
