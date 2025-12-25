var Y2Q = U((z24) => {
    var E24 = G2Q();
    z24.operation = function(A) {
        var Q = z24.timeouts(A);
        return new E24(Q, {
            forever: A && A.forever,
            unref: A && A.unref,
            maxRetryTime: A && A.maxRetryTime
        })
    };
    z24.timeouts = function(A) {
        if (A instanceof Array) return [].concat(A);
        var Q = {
            retries: 10,
            factor: 2,
            minTimeout: 1000,
            maxTimeout: 1 / 0,
            randomize: !1
        };
        for (var B in A) Q[B] = A[B];
        if (Q.minTimeout > Q.maxTimeout) throw Error("minTimeout is greater than maxTimeout");
        var G = [];
        for (var Z = 0; Z < Q.retries; Z++) G.push(this.createTimeout(Z, Q));
        if (A && A.forever && !G.length) G.push(this.createTimeout(Z, Q));
        return G.sort(function(Y, J) {
            return Y - J
        }), G
    };
    z24.createTimeout = function(A, Q) {
        var B = Q.randomize ? Math.random() + 1 : 1,
            G = Math.round(B * Q.minTimeout * Math.pow(Q.factor, A));
        return G = Math.min(G, Q.maxTimeout), G
    };
    z24.wrap = function(A, Q, B) {
        if (Q instanceof Array) B = Q, Q = null;
        if (!B) {
            B = [];
            for (var G in A)
                if (typeof A[G] === "function") B.push(G)
        }
        for (var Z = 0; Z < B.length; Z++) {
            var Y = B[Z],
                J = A[Y];
            A[Y] = function(I) {
                var W = z24.operation(Q),
                    K = Array.prototype.slice.call(arguments, 1),
                    V = K.pop();
                K.push(function(H) {
                    if (W.retry(H)) return;
                    if (H) arguments[0] = W.mainError();
                    V.apply(this, arguments)
                }), W.attempt(function() {
                    I.apply(A, K)
                })
            }.bind(A, J), A[Y].options = Q
        }
    }
});
