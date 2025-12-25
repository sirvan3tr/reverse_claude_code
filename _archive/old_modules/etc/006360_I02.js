var I02 = U((m9Z, X02) => {
    var Y31 = P50(),
        $t3 = Z02(),
        u9Z = S50();

    function Y02(A) {
        return A === void 0 || A === null
    }

    function Ut3(A) {
        var Q = {};
        for (var B in A) Q[B] = A[B];
        return Q
    }

    function J02(A) {
        A = Ut3(A || {}), A.whiteList = A.whiteList || Y31.whiteList, A.onAttr = A.onAttr || Y31.onAttr, A.onIgnoreAttr = A.onIgnoreAttr || Y31.onIgnoreAttr, A.safeAttrValue = A.safeAttrValue || Y31.safeAttrValue, this.options = A
    }
    J02.prototype.process = function(A) {
        if (A = A || "", A = A.toString(), !A) return "";
        var Q = this,
            B = Q.options,
            G = B.whiteList,
            Z = B.onAttr,
            Y = B.onIgnoreAttr,
            J = B.safeAttrValue,
            X = $t3(A, function(I, W, K, V, H) {
                var D = G[K],
                    F = !1;
                if (D === !0) F = D;
                else if (typeof D === "function") F = D(V);
                else if (D instanceof RegExp) F = D.test(V);
                if (F !== !0) F = !1;
                if (V = J(K, V), !V) return;
                var E = {
                    position: W,
                    sourcePosition: I,
                    source: H,
                    isWhite: F
                };
                if (F) {
                    var z = Z(K, V, E);
                    if (Y02(z)) return K + ":" + V;
                    else return z
                } else {
                    var z = Y(K, V, E);
                    if (!Y02(z)) return z
                }
            });
        return X
    };
    X02.exports = J02
});
