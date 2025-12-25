var eo1 = U((ZNG, bOB) => {
    var u01 = Object.prototype.hasOwnProperty,
        kOB = Object.prototype.toString,
        TOB = Object.defineProperty,
        POB = Object.getOwnPropertyDescriptor,
        SOB = function(Q) {
            if (typeof Array.isArray === "function") return Array.isArray(Q);
            return kOB.call(Q) === "[object Array]"
        },
        xOB = function(Q) {
            if (!Q || kOB.call(Q) !== "[object Object]") return !1;
            var B = u01.call(Q, "constructor"),
                G = Q.constructor && Q.constructor.prototype && u01.call(Q.constructor.prototype, "isPrototypeOf");
            if (Q.constructor && !B && !G) return !1;
            var Z;
            for (Z in Q);
            return typeof Z > "u" || u01.call(Q, Z)
        },
        yOB = function(Q, B) {
            if (TOB && B.name === "__proto__") TOB(Q, B.name, {
                enumerable: !0,
                configurable: !0,
                value: B.newValue,
                writable: !0
            });
            else Q[B.name] = B.newValue
        },
        vOB = function(Q, B) {
            if (B === "__proto__") {
                if (!u01.call(Q, B)) return;
                else if (POB) return POB(Q, B).value
            }
            return Q[B]
        };
    bOB.exports = function A() {
        var Q, B, G, Z, Y, J, X = arguments[0],
            I = 1,
            W = arguments.length,
            K = !1;
        if (typeof X === "boolean") K = X, X = arguments[1] || {}, I = 2;
        if (X == null || typeof X !== "object" && typeof X !== "function") X = {};
        for (; I < W; ++I)
            if (Q = arguments[I], Q != null) {
                for (B in Q)
                    if (G = vOB(X, B), Z = vOB(Q, B), X !== Z) {
                        if (K && Z && (xOB(Z) || (Y = SOB(Z)))) {
                            if (Y) Y = !1, J = G && SOB(G) ? G : [];
                            else J = G && xOB(G) ? G : {};
                            yOB(X, {
                                name: B,
                                newValue: A(K, J, Z)
                            })
                        } else if (typeof Z < "u") yOB(X, {
                            name: B,
                            newValue: Z
                        })
                    }
            } return X
    }
});
