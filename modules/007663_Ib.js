var Ib = U((SR2, Hr) => {
    (function() {
        var A, Q, B, G, Z, Y, J, X = {}.hasOwnProperty;
        A = function(I, ...W) {
            var K, V, H, D;
            if (Z(Object.assign)) Object.assign.apply(null, arguments);
            else
                for (K = 0, H = W.length; K < H; K++)
                    if (D = W[K], D != null)
                        for (V in D) {
                            if (!X.call(D, V)) continue;
                            I[V] = D[V]
                        }
            return I
        }, Z = function(I) {
            return !!I && Object.prototype.toString.call(I) === "[object Function]"
        }, Y = function(I) {
            var W;
            return !!I && ((W = typeof I) === "function" || W === "object")
        }, B = function(I) {
            if (Z(Array.isArray)) return Array.isArray(I);
            else return Object.prototype.toString.call(I) === "[object Array]"
        }, G = function(I) {
            var W;
            if (B(I)) return !I.length;
            else {
                for (W in I) {
                    if (!X.call(I, W)) continue;
                    return !1
                }
                return !0
            }
        }, J = function(I) {
            var W, K;
            return Y(I) && (K = Object.getPrototypeOf(I)) && (W = K.constructor) && typeof W === "function" && W instanceof W && Function.prototype.toString.call(W) === Function.prototype.toString.call(Object)
        }, Q = function(I) {
            if (Z(I.valueOf)) return I.valueOf();
            else return I
        }, SR2.assign = A, SR2.isFunction = Z, SR2.isObject = Y, SR2.isArray = B, SR2.isEmpty = G, SR2.isPlainObject = J, SR2.getValue = Q
    }).call(SR2)
});
