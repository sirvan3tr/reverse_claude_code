var hD0 = U((kvZ, nS2) => {
    var iS2 = LHA(),
        Cb5 = Nz(),
        $b5 = new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");

    function Ub5(A) {
        if (A === null) return !1;
        if (!$b5.test(A) || A[A.length - 1] === "_") return !1;
        return !0
    }

    function wb5(A) {
        var Q, B;
        if (Q = A.replace(/_/g, "").toLowerCase(), B = Q[0] === "-" ? -1 : 1, "+-".indexOf(Q[0]) >= 0) Q = Q.slice(1);
        if (Q === ".inf") return B === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
        else if (Q === ".nan") return NaN;
        return B * parseFloat(Q, 10)
    }
    var qb5 = /^[-+]?[0-9]+e/;

    function Nb5(A, Q) {
        var B;
        if (isNaN(A)) switch (Q) {
            case "lowercase":
                return ".nan";
            case "uppercase":
                return ".NAN";
            case "camelcase":
                return ".NaN"
        } else if (Number.POSITIVE_INFINITY === A) switch (Q) {
            case "lowercase":
                return ".inf";
            case "uppercase":
                return ".INF";
            case "camelcase":
                return ".Inf"
        } else if (Number.NEGATIVE_INFINITY === A) switch (Q) {
            case "lowercase":
                return "-.inf";
            case "uppercase":
                return "-.INF";
            case "camelcase":
                return "-.Inf"
        } else if (iS2.isNegativeZero(A)) return "-0.0";
        return B = A.toString(10), qb5.test(B) ? B.replace("e", ".e") : B
    }

    function Lb5(A) {
        return Object.prototype.toString.call(A) === "[object Number]" && (A % 1 !== 0 || iS2.isNegativeZero(A))
    }
    nS2.exports = new Cb5("tag:yaml.org,2002:float", {
        kind: "scalar",
        resolve: Ub5,
        construct: wb5,
        predicate: Lb5,
        represent: Nb5,
        defaultStyle: "lowercase"
    })
});
