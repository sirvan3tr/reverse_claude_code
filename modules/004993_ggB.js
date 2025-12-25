var ggB = U((nhG, hgB) => {
    var P_3 = "Expected a function",
        kgB = 1 / 0,
        S_3 = 179769313486231570000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000,
        bgB = NaN,
        x_3 = "[object Symbol]",
        y_3 = /^\s+|\s+$/g,
        v_3 = /^[-+]0x[0-9a-f]+$/i,
        k_3 = /^0b[01]+$/i,
        b_3 = /^0o[0-7]+$/i,
        f_3 = parseInt,
        h_3 = Object.prototype,
        g_3 = h_3.toString;

    function u_3(A, Q) {
        var B;
        if (typeof Q != "function") throw TypeError(P_3);
        return A = l_3(A),
            function() {
                if (--A > 0) B = Q.apply(this, arguments);
                if (A <= 1) Q = void 0;
                return B
            }
    }

    function m_3(A) {
        return u_3(2, A)
    }

    function fgB(A) {
        var Q = typeof A;
        return !!A && (Q == "object" || Q == "function")
    }

    function d_3(A) {
        return !!A && typeof A == "object"
    }

    function p_3(A) {
        return typeof A == "symbol" || d_3(A) && g_3.call(A) == x_3
    }

    function c_3(A) {
        if (!A) return A === 0 ? A : 0;
        if (A = i_3(A), A === kgB || A === -kgB) {
            var Q = A < 0 ? -1 : 1;
            return Q * S_3
        }
        return A === A ? A : 0
    }

    function l_3(A) {
        var Q = c_3(A),
            B = Q % 1;
        return Q === Q ? B ? Q - B : Q : 0
    }

    function i_3(A) {
        if (typeof A == "number") return A;
        if (p_3(A)) return bgB;
        if (fgB(A)) {
            var Q = typeof A.valueOf == "function" ? A.valueOf() : A;
            A = fgB(Q) ? Q + "" : Q
        }
        if (typeof A != "string") return A === 0 ? A : +A;
        A = A.replace(y_3, "");
        var B = k_3.test(A);
        return B || b_3.test(A) ? f_3(A.slice(2), B ? 2 : 8) : v_3.test(A) ? bgB : +A
    }
    hgB.exports = m_3
});
