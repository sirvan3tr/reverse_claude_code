var F92 = U((j8Z, D92) => {
    var v70 = {};
    D92.exports = v70;
    var H92 = {};
    v70.encode = function(A, Q, B) {
        if (typeof Q !== "string") throw TypeError('"alphabet" must be a string.');
        if (B !== void 0 && typeof B !== "number") throw TypeError('"maxline" must be a number.');
        var G = "";
        if (!(A instanceof Uint8Array)) G = GB5(A, Q);
        else {
            var Z = 0,
                Y = Q.length,
                J = Q.charAt(0),
                X = [0];
            for (Z = 0; Z < A.length; ++Z) {
                for (var I = 0, W = A[Z]; I < X.length; ++I) W += X[I] << 8, X[I] = W % Y, W = W / Y | 0;
                while (W > 0) X.push(W % Y), W = W / Y | 0
            }
            for (Z = 0; A[Z] === 0 && Z < A.length - 1; ++Z) G += J;
            for (Z = X.length - 1; Z >= 0; --Z) G += Q[X[Z]]
        }
        if (B) {
            var K = new RegExp(".{1," + B + "}", "g");
            G = G.match(K).join(`\r
`)
        }
        return G
    };
    v70.decode = function(A, Q) {
        if (typeof A !== "string") throw TypeError('"input" must be a string.');
        if (typeof Q !== "string") throw TypeError('"alphabet" must be a string.');
        var B = H92[Q];
        if (!B) {
            B = H92[Q] = [];
            for (var G = 0; G < Q.length; ++G) B[Q.charCodeAt(G)] = G
        }
        A = A.replace(/\s/g, "");
        var Z = Q.length,
            Y = Q.charAt(0),
            J = [0];
        for (var G = 0; G < A.length; G++) {
            var X = B[A.charCodeAt(G)];
            if (X === void 0) return;
            for (var I = 0, W = X; I < J.length; ++I) W += J[I] * Z, J[I] = W & 255, W >>= 8;
            while (W > 0) J.push(W & 255), W >>= 8
        }
        for (var K = 0; A[K] === Y && K < A.length - 1; ++K) J.push(0);
        if (typeof Buffer < "u") return Buffer.from(J.reverse());
        return new Uint8Array(J.reverse())
    };

    function GB5(A, Q) {
        var B = 0,
            G = Q.length,
            Z = Q.charAt(0),
            Y = [0];
        for (B = 0; B < A.length(); ++B) {
            for (var J = 0, X = A.at(B); J < Y.length; ++J) X += Y[J] << 8, Y[J] = X % G, X = X / G | 0;
            while (X > 0) Y.push(X % G), X = X / G | 0
        }
        var I = "";
        for (B = 0; A.at(B) === 0 && B < A.length() - 1; ++B) I += Z;
        for (B = Y.length - 1; B >= 0; --B) I += Q[Y[B]];
        return I
    }
});
