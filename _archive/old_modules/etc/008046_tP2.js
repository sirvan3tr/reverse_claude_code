var tP2 = U((rP2) => {
    Object.defineProperty(rP2, "__esModule", {
        value: !0
    });
    rP2.normalizeArgs = rP2.normalizeOptions = void 0;
    var qv5 = zD0();

    function Nv5(A) {
        return A = A || {}, {
            concatMessages: A.concatMessages === void 0 ? !0 : Boolean(A.concatMessages),
            format: A.format === void 0 ? qv5.format : typeof A.format === "function" ? A.format : !1
        }
    }
    rP2.normalizeOptions = Nv5;

    function Lv5(A, Q) {
        let B, G, Z, Y = "";
        if (typeof A[0] === "string") Z = A;
        else if (typeof A[1] === "string") {
            if (A[0] instanceof Error) B = A[0];
            else G = A[0];
            Z = A.slice(1)
        } else B = A[0], G = A[1], Z = A.slice(2);
        if (Z.length > 0)
            if (Q.format) Y = Q.format.apply(void 0, Z);
            else Y = Z.join(" ");
        if (Q.concatMessages && B && B.message) Y += (Y ? ` 
` : "") + B.message;
        return {
            originalError: B,
            props: G,
            message: Y
        }
    }
    rP2.normalizeArgs = Lv5
});
