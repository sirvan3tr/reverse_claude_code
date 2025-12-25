var Bw1 = U((Df7, n1Q) => {
    n1Q.exports = function() {
        if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") return !1;
        if (typeof Symbol.iterator === "symbol") return !0;
        var Q = {},
            B = Symbol("test"),
            G = Object(B);
        if (typeof B === "string") return !1;
        if (Object.prototype.toString.call(B) !== "[object Symbol]") return !1;
        if (Object.prototype.toString.call(G) !== "[object Symbol]") return !1;
        var Z = 42;
        Q[B] = Z;
        for (var Y in Q) return !1;
        if (typeof Object.keys === "function" && Object.keys(Q).length !== 0) return !1;
        if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(Q).length !== 0) return !1;
        var J = Object.getOwnPropertySymbols(Q);
        if (J.length !== 1 || J[0] !== B) return !1;
        if (!Object.prototype.propertyIsEnumerable.call(Q, B)) return !1;
        if (typeof Object.getOwnPropertyDescriptor === "function") {
            var X = Object.getOwnPropertyDescriptor(Q, B);
            if (X.value !== Z || X.enumerable !== !0) return !1
        }
        return !0
    }
});
