var W51 = U((u8Z, h92) => {
    var z$ = d8();
    uWA();
    Ck();
    U7();
    var LB5 = z$.pkcs5 = z$.pkcs5 || {},
        zm;
    if (z$.util.isNodejs && !z$.options.usePureJavaScript) zm = LA("crypto");
    h92.exports = z$.pbkdf2 = LB5.pbkdf2 = function(A, Q, B, G, Z, Y) {
        if (typeof Z === "function") Y = Z, Z = null;
        if (z$.util.isNodejs && !z$.options.usePureJavaScript && zm.pbkdf2 && (Z === null || typeof Z !== "object") && (zm.pbkdf2Sync.length > 4 || (!Z || Z === "sha1"))) {
            if (typeof Z !== "string") Z = "sha1";
            if (A = Buffer.from(A, "binary"), Q = Buffer.from(Q, "binary"), !Y) {
                if (zm.pbkdf2Sync.length === 4) return zm.pbkdf2Sync(A, Q, B, G).toString("binary");
                return zm.pbkdf2Sync(A, Q, B, G, Z).toString("binary")
            }
            if (zm.pbkdf2Sync.length === 4) return zm.pbkdf2(A, Q, B, G, function(N, M) {
                if (N) return Y(N);
                Y(null, M.toString("binary"))
            });
            return zm.pbkdf2(A, Q, B, G, Z, function(N, M) {
                if (N) return Y(N);
                Y(null, M.toString("binary"))
            })
        }
        if (typeof Z > "u" || Z === null) Z = "sha1";
        if (typeof Z === "string") {
            if (!(Z in z$.md.algorithms)) throw Error("Unknown hash algorithm: " + Z);
            Z = z$.md[Z].create()
        }
        var J = Z.digestLength;
        if (G > 4294967295 * J) {
            var X = Error("Derived key is too long.");
            if (Y) return Y(X);
            throw X
        }
        var I = Math.ceil(G / J),
            W = G - (I - 1) * J,
            K = z$.hmac.create();
        K.start(Z, A);
        var V = "",
            H, D, F;
        if (!Y) {
            for (var E = 1; E <= I; ++E) {
                K.start(null, null), K.update(Q), K.update(z$.util.int32ToBytes(E)), H = F = K.digest().getBytes();
                for (var z = 2; z <= B; ++z) K.start(null, null), K.update(F), D = K.digest().getBytes(), H = z$.util.xorBytes(H, D, J), F = D;
                V += E < I ? H : H.substr(0, W)
            }
            return V
        }
        var E = 1,
            z;

        function $() {
            if (E > I) return Y(null, V);
            K.start(null, null), K.update(Q), K.update(z$.util.int32ToBytes(E)), H = F = K.digest().getBytes(), z = 2, L()
        }

        function L() {
            if (z <= B) return K.start(null, null), K.update(F), D = K.digest().getBytes(), H = z$.util.xorBytes(H, D, J), F = D, ++z, z$.util.setImmediate(L);
            V += E < I ? H : H.substr(0, W), ++E, $()
        }
        $()
    }
});
