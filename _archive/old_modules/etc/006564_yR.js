var yR = U((p8Z, o70) => {
    var AD = d8();
    ta();
    n70();
    a70();
    U7();
    (function() {
        if (AD.random && AD.random.getBytes) {
            o70.exports = AD.random;
            return
        }(function(A) {
            var Q = {},
                B = [, , , , ],
                G = AD.util.createBuffer();
            Q.formatKey = function(V) {
                var H = AD.util.createBuffer(V);
                return V = [, , , , ], V[0] = H.getInt32(), V[1] = H.getInt32(), V[2] = H.getInt32(), V[3] = H.getInt32(), AD.aes._expandKey(V, !1)
            }, Q.formatSeed = function(V) {
                var H = AD.util.createBuffer(V);
                return V = [, , , , ], V[0] = H.getInt32(), V[1] = H.getInt32(), V[2] = H.getInt32(), V[3] = H.getInt32(), V
            }, Q.cipher = function(V, H) {
                return AD.aes._updateBlock(V, H, B, !1), G.putInt32(B[0]), G.putInt32(B[1]), G.putInt32(B[2]), G.putInt32(B[3]), G.getBytes()
            }, Q.increment = function(V) {
                return ++V[3], V
            }, Q.md = AD.md.sha256;

            function Z() {
                var V = AD.prng.create(Q);
                return V.getBytes = function(H, D) {
                    return V.generate(H, D)
                }, V.getBytesSync = function(H) {
                    return V.generate(H)
                }, V
            }
            var Y = Z(),
                J = null,
                X = AD.util.globalScope,
                I = X.crypto || X.msCrypto;
            if (I && I.getRandomValues) J = function(V) {
                return I.getRandomValues(V)
            };
            if (AD.options.usePureJavaScript || !AD.util.isNodejs && !J) {
                if (typeof window > "u" || window.document === void 0);
                if (Y.collectInt(+new Date, 32), typeof navigator < "u") {
                    var W = "";
                    for (var K in navigator) try {
                        if (typeof navigator[K] == "string") W += navigator[K]
                    } catch (V) {}
                    Y.collect(W), W = null
                }
                if (A) A().mousemove(function(V) {
                    Y.collectInt(V.clientX, 16), Y.collectInt(V.clientY, 16)
                }), A().keypress(function(V) {
                    Y.collectInt(V.charCode, 8)
                })
            }
            if (!AD.random) AD.random = Y;
            else
                for (var K in Y) AD.random[K] = Y[K];
            AD.random.createInstance = Z, o70.exports = AD.random
        })(typeof jQuery < "u" ? jQuery : null)
    })()
});
