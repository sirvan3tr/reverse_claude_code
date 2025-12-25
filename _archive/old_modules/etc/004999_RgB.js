var RgB = U((phG, MgB) => {
    var NgB = 1 / 0,
        aR3 = 179769313486231570000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000,
        LgB = NaN,
        oR3 = "[object Symbol]",
        rR3 = /^\s+|\s+$/g,
        sR3 = /^[-+]0x[0-9a-f]+$/i,
        tR3 = /^0b[01]+$/i,
        eR3 = /^0o[0-7]+$/i,
        A_3 = parseInt,
        Q_3 = Object.prototype,
        B_3 = Q_3.toString;

    function G_3(A) {
        return typeof A == "number" && A == X_3(A)
    }

    function OgB(A) {
        var Q = typeof A;
        return !!A && (Q == "object" || Q == "function")
    }

    function Z_3(A) {
        return !!A && typeof A == "object"
    }

    function Y_3(A) {
        return typeof A == "symbol" || Z_3(A) && B_3.call(A) == oR3
    }

    function J_3(A) {
        if (!A) return A === 0 ? A : 0;
        if (A = I_3(A), A === NgB || A === -NgB) {
            var Q = A < 0 ? -1 : 1;
            return Q * aR3
        }
        return A === A ? A : 0
    }

    function X_3(A) {
        var Q = J_3(A),
            B = Q % 1;
        return Q === Q ? B ? Q - B : Q : 0
    }

    function I_3(A) {
        if (typeof A == "number") return A;
        if (Y_3(A)) return LgB;
        if (OgB(A)) {
            var Q = typeof A.valueOf == "function" ? A.valueOf() : A;
            A = OgB(Q) ? Q + "" : Q
        }
        if (typeof A != "string") return A === 0 ? A : +A;
        A = A.replace(rR3, "");
        var B = tR3.test(A);
        return B || eR3.test(A) ? A_3(A.slice(2), B ? 2 : 8) : sR3.test(A) ? LgB : +A
    }
    MgB.exports = G_3
});
