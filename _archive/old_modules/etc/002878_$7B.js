var $7B = U((z7B) => {
    Object.defineProperty(z7B, "__esModule", {
        value: !0
    });
    z7B.isPlainObject = void 0;
    var Yi8 = "[object Object]",
        Ji8 = "[object Null]",
        Xi8 = "[object Undefined]",
        Ii8 = Function.prototype,
        H7B = Ii8.toString,
        Wi8 = H7B.call(Object),
        Ki8 = Object.getPrototypeOf,
        D7B = Object.prototype,
        F7B = D7B.hasOwnProperty,
        y1A = Symbol ? Symbol.toStringTag : void 0,
        E7B = D7B.toString;

    function Vi8(A) {
        if (!Hi8(A) || Di8(A) !== Yi8) return !1;
        let Q = Ki8(A);
        if (Q === null) return !0;
        let B = F7B.call(Q, "constructor") && Q.constructor;
        return typeof B == "function" && B instanceof B && H7B.call(B) === Wi8
    }
    z7B.isPlainObject = Vi8;

    function Hi8(A) {
        return A != null && typeof A == "object"
    }

    function Di8(A) {
        if (A == null) return A === void 0 ? Xi8 : Ji8;
        return y1A && y1A in Object(A) ? Fi8(A) : Ei8(A)
    }

    function Fi8(A) {
        let Q = F7B.call(A, y1A),
            B = A[y1A],
            G = !1;
        try {
            A[y1A] = void 0, G = !0
        } catch {}
        let Z = E7B.call(A);
        if (G)
            if (Q) A[y1A] = B;
            else delete A[y1A];
        return Z
    }

    function Ei8(A) {
        return E7B.call(A)
    }
});
