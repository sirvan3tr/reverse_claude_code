var Q0Q = U((Cf7, A0Q) => {
    var s14 = "Function.prototype.bind called on incompatible ",
        t14 = Object.prototype.toString,
        e14 = Math.max,
        A04 = "[object Function]",
        e1Q = function(Q, B) {
            var G = [];
            for (var Z = 0; Z < Q.length; Z += 1) G[Z] = Q[Z];
            for (var Y = 0; Y < B.length; Y += 1) G[Y + Q.length] = B[Y];
            return G
        },
        Q04 = function(Q, B) {
            var G = [];
            for (var Z = B || 0, Y = 0; Z < Q.length; Z += 1, Y += 1) G[Y] = Q[Z];
            return G
        },
        B04 = function(A, Q) {
            var B = "";
            for (var G = 0; G < A.length; G += 1)
                if (B += A[G], G + 1 < A.length) B += Q;
            return B
        };
    A0Q.exports = function(Q) {
        var B = this;
        if (typeof B !== "function" || t14.apply(B) !== A04) throw TypeError(s14 + B);
        var G = Q04(arguments, 1),
            Z, Y = function() {
                if (this instanceof Z) {
                    var K = B.apply(this, e1Q(G, arguments));
                    if (Object(K) === K) return K;
                    return this
                }
                return B.apply(Q, e1Q(G, arguments))
            },
            J = e14(0, B.length - G.length),
            X = [];
        for (var I = 0; I < J; I++) X[I] = "$" + I;
        if (Z = Function("binder", "return function (" + B04(X, ",") + "){ return binder.apply(this,arguments); }")(Y), B.prototype) {
            var W = function() {};
            W.prototype = B.prototype, Z.prototype = new W, W.prototype = null
        }
        return Z
    }
});
