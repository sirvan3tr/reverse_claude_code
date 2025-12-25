var TN1 = U((s4Q) => {
    Object.defineProperty(s4Q, "__esModule", {
        value: !0
    });

    function t74(A) {
        let Q = void 0,
            B = A[0],
            G = 1;
        while (G < A.length) {
            let Z = A[G],
                Y = A[G + 1];
            if (G += 2, (Z === "optionalAccess" || Z === "optionalCall") && B == null) return;
            if (Z === "access" || Z === "optionalAccess") Q = B, B = Y(B);
            else if (Z === "call" || Z === "optionalCall") B = Y((...J) => B.call(Q, ...J)), Q = void 0
        }
        return B
    }
    s4Q._optionalChain = t74
});
