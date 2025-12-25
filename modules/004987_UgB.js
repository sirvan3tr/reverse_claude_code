var UgB = U((mhG, $gB) => {
    var FgB = 1 / 0,
        zgB = 9007199254740991,
        YR3 = 179769313486231570000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000,
        EgB = NaN,
        JR3 = "[object Arguments]",
        XR3 = "[object Function]",
        IR3 = "[object GeneratorFunction]",
        WR3 = "[object String]",
        KR3 = "[object Symbol]",
        VR3 = /^\s+|\s+$/g,
        HR3 = /^[-+]0x[0-9a-f]+$/i,
        DR3 = /^0b[01]+$/i,
        FR3 = /^0o[0-7]+$/i,
        ER3 = /^(?:0|[1-9]\d*)$/,
        zR3 = parseInt;

    function CR3(A, Q) {
        var B = -1,
            G = A ? A.length : 0,
            Z = Array(G);
        while (++B < G) Z[B] = Q(A[B], B, A);
        return Z
    }

    function $R3(A, Q, B, G) {
        var Z = A.length,
            Y = B + (G ? 1 : -1);
        while (G ? Y-- : ++Y < Z)
            if (Q(A[Y], Y, A)) return Y;
        return -1
    }

    function UR3(A, Q, B) {
        if (Q !== Q) return $R3(A, wR3, B);
        var G = B - 1,
            Z = A.length;
        while (++G < Z)
            if (A[G] === Q) return G;
        return -1
    }

    function wR3(A) {
        return A !== A
    }

    function qR3(A, Q) {
        var B = -1,
            G = Array(A);
        while (++B < A) G[B] = Q(B);
        return G
    }

    function NR3(A, Q) {
        return CR3(Q, function(B) {
            return A[B]
        })
    }

    function LR3(A, Q) {
        return function(B) {
            return A(Q(B))
        }
    }
    var h21 = Object.prototype,
        i10 = h21.hasOwnProperty,
        g21 = h21.toString,
        OR3 = h21.propertyIsEnumerable,
        MR3 = LR3(Object.keys, Object),
        RR3 = Math.max;

    function _R3(A, Q) {
        var B = CgB(A) || xR3(A) ? qR3(A.length, String) : [],
            G = B.length,
            Z = !!G;
        for (var Y in A)
            if ((Q || i10.call(A, Y)) && !(Z && (Y == "length" || TR3(Y, G)))) B.push(Y);
        return B
    }

    function jR3(A) {
        if (!PR3(A)) return MR3(A);
        var Q = [];
        for (var B in Object(A))
            if (i10.call(A, B) && B != "constructor") Q.push(B);
        return Q
    }

    function TR3(A, Q) {
        return Q = Q == null ? zgB : Q, !!Q && (typeof A == "number" || ER3.test(A)) && (A > -1 && A % 1 == 0 && A < Q)
    }

    function PR3(A) {
        var Q = A && A.constructor,
            B = typeof Q == "function" && Q.prototype || h21;
        return A === B
    }

    function SR3(A, Q, B, G) {
        A = n10(A) ? A : dR3(A), B = B && !G ? gR3(B) : 0;
        var Z = A.length;
        if (B < 0) B = RR3(Z + B, 0);
        return bR3(A) ? B <= Z && A.indexOf(Q, B) > -1 : !!Z && UR3(A, Q, B) > -1
    }

    function xR3(A) {
        return yR3(A) && i10.call(A, "callee") && (!OR3.call(A, "callee") || g21.call(A) == JR3)
    }
    var CgB = Array.isArray;

    function n10(A) {
        return A != null && kR3(A.length) && !vR3(A)
    }

    function yR3(A) {
        return a10(A) && n10(A)
    }

    function vR3(A) {
        var Q = l10(A) ? g21.call(A) : "";
        return Q == XR3 || Q == IR3
    }

    function kR3(A) {
        return typeof A == "number" && A > -1 && A % 1 == 0 && A <= zgB
    }

    function l10(A) {
        var Q = typeof A;
        return !!A && (Q == "object" || Q == "function")
    }

    function a10(A) {
        return !!A && typeof A == "object"
    }

    function bR3(A) {
        return typeof A == "string" || !CgB(A) && a10(A) && g21.call(A) == WR3
    }

    function fR3(A) {
        return typeof A == "symbol" || a10(A) && g21.call(A) == KR3
    }

    function hR3(A) {
        if (!A) return A === 0 ? A : 0;
        if (A = uR3(A), A === FgB || A === -FgB) {
            var Q = A < 0 ? -1 : 1;
            return Q * YR3
        }
        return A === A ? A : 0
    }

    function gR3(A) {
        var Q = hR3(A),
            B = Q % 1;
        return Q === Q ? B ? Q - B : Q : 0
    }

    function uR3(A) {
        if (typeof A == "number") return A;
        if (fR3(A)) return EgB;
        if (l10(A)) {
            var Q = typeof A.valueOf == "function" ? A.valueOf() : A;
            A = l10(Q) ? Q + "" : Q
        }
        if (typeof A != "string") return A === 0 ? A : +A;
        A = A.replace(VR3, "");
        var B = DR3.test(A);
        return B || FR3.test(A) ? zR3(A.slice(2), B ? 2 : 8) : HR3.test(A) ? EgB : +A
    }

    function mR3(A) {
        return n10(A) ? _R3(A) : jR3(A)
    }

    function dR3(A) {
        return A ? NR3(A, mR3(A)) : []
    }
    $gB.exports = SR3
});
