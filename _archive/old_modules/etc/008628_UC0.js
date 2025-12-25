var UC0 = U((znZ, Nu2) => {
    Nu2.exports = function(A, Q) {
        if (!Q) Q = {};
        if (typeof Q === "function") Q = {
            cmp: Q
        };
        var B = typeof Q.cycles === "boolean" ? Q.cycles : !1,
            G = Q.cmp && function(Y) {
                return function(J) {
                    return function(X, I) {
                        var W = {
                                key: X,
                                value: J[X]
                            },
                            K = {
                                key: I,
                                value: J[I]
                            };
                        return Y(W, K)
                    }
                }
            }(Q.cmp),
            Z = [];
        return function Y(J) {
            if (J && J.toJSON && typeof J.toJSON === "function") J = J.toJSON();
            if (J === void 0) return;
            if (typeof J == "number") return isFinite(J) ? "" + J : "null";
            if (typeof J !== "object") return JSON.stringify(J);
            var X, I;
            if (Array.isArray(J)) {
                I = "[";
                for (X = 0; X < J.length; X++) {
                    if (X) I += ",";
                    I += Y(J[X]) || "null"
                }
                return I + "]"
            }
            if (J === null) return "null";
            if (Z.indexOf(J) !== -1) {
                if (B) return JSON.stringify("__cycle__");
                throw TypeError("Converting circular structure to JSON")
            }
            var W = Z.push(J) - 1,
                K = Object.keys(J).sort(G && G(J));
            I = "";
            for (X = 0; X < K.length; X++) {
                var V = K[X],
                    H = Y(J[V]);
                if (!H) continue;
                if (I) I += ",";
                I += JSON.stringify(V) + ":" + H
            }
            return Z.splice(W, 1), "{" + I + "}"
        }(A)
    }
});
