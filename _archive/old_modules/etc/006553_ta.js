var ta = U((x8Z, O92) => {
    var TY = d8();
    t31();
    u70();
    U7();
    O92.exports = TY.aes = TY.aes || {};
    TY.aes.startEncrypting = function(A, Q, B, G) {
        var Z = Q51({
            key: A,
            output: B,
            decrypt: !1,
            mode: G
        });
        return Z.start(Q), Z
    };
    TY.aes.createEncryptionCipher = function(A, Q) {
        return Q51({
            key: A,
            output: null,
            decrypt: !1,
            mode: Q
        })
    };
    TY.aes.startDecrypting = function(A, Q, B, G) {
        var Z = Q51({
            key: A,
            output: B,
            decrypt: !0,
            mode: G
        });
        return Z.start(Q), Z
    };
    TY.aes.createDecryptionCipher = function(A, Q) {
        return Q51({
            key: A,
            output: null,
            decrypt: !0,
            mode: Q
        })
    };
    TY.aes.Algorithm = function(A, Q) {
        if (!p70) N92();
        var B = this;
        B.name = A, B.mode = new Q({
            blockSize: 16,
            cipher: {
                encrypt: function(G, Z) {
                    return d70(B._w, G, Z, !1)
                },
                decrypt: function(G, Z) {
                    return d70(B._w, G, Z, !0)
                }
            }
        }), B._init = !1
    };
    TY.aes.Algorithm.prototype.initialize = function(A) {
        if (this._init) return;
        var Q = A.key,
            B;
        if (typeof Q === "string" && (Q.length === 16 || Q.length === 24 || Q.length === 32)) Q = TY.util.createBuffer(Q);
        else if (TY.util.isArray(Q) && (Q.length === 16 || Q.length === 24 || Q.length === 32)) {
            B = Q, Q = TY.util.createBuffer();
            for (var G = 0; G < B.length; ++G) Q.putByte(B[G])
        }
        if (!TY.util.isArray(Q)) {
            B = Q, Q = [];
            var Z = B.length();
            if (Z === 16 || Z === 24 || Z === 32) {
                Z = Z >>> 2;
                for (var G = 0; G < Z; ++G) Q.push(B.getInt32())
            }
        }
        if (!TY.util.isArray(Q) || !(Q.length === 4 || Q.length === 6 || Q.length === 8)) throw Error("Invalid key parameter.");
        var Y = this.mode.name,
            J = ["CFB", "OFB", "CTR", "GCM"].indexOf(Y) !== -1;
        this._w = L92(Q, A.decrypt && !J), this._init = !0
    };
    TY.aes._expandKey = function(A, Q) {
        if (!p70) N92();
        return L92(A, Q)
    };
    TY.aes._updateBlock = d70;
    gWA("AES-ECB", TY.cipher.modes.ecb);
    gWA("AES-CBC", TY.cipher.modes.cbc);
    gWA("AES-CFB", TY.cipher.modes.cfb);
    gWA("AES-OFB", TY.cipher.modes.ofb);
    gWA("AES-CTR", TY.cipher.modes.ctr);
    gWA("AES-GCM", TY.cipher.modes.gcm);

    function gWA(A, Q) {
        var B = function() {
            return new TY.aes.Algorithm(A, Q)
        };
        TY.cipher.registerAlgorithm(A, B)
    }
    var p70 = !1,
        hWA = 4,
        E$, m70, q92, G2A, $P;

    function N92() {
        p70 = !0, q92 = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
        var A = Array(256);
        for (var Q = 0; Q < 128; ++Q) A[Q] = Q << 1, A[Q + 128] = Q + 128 << 1 ^ 283;
        E$ = Array(256), m70 = Array(256), G2A = [, , , , ], $P = [, , , , ];
        for (var Q = 0; Q < 4; ++Q) G2A[Q] = Array(256), $P[Q] = Array(256);
        var B = 0,
            G = 0,
            Z, Y, J, X, I, W, K;
        for (var Q = 0; Q < 256; ++Q) {
            X = G ^ G << 1 ^ G << 2 ^ G << 3 ^ G << 4, X = X >> 8 ^ X & 255 ^ 99, E$[B] = X, m70[X] = B, I = A[X], Z = A[B], Y = A[Z], J = A[Y], W = I << 24 ^ X << 16 ^ X << 8 ^ (X ^ I), K = (Z ^ Y ^ J) << 24 ^ (B ^ J) << 16 ^ (B ^ Y ^ J) << 8 ^ (B ^ Z ^ J);
            for (var V = 0; V < 4; ++V) G2A[V][B] = W, $P[V][X] = K, W = W << 24 | W >>> 8, K = K << 24 | K >>> 8;
            if (B === 0) B = G = 1;
            else B = Z ^ A[A[A[Z ^ J]]], G ^= A[A[G]]
        }
    }

    function L92(A, Q) {
        var B = A.slice(0),
            G, Z = 1,
            Y = B.length,
            J = Y + 6 + 1,
            X = hWA * J;
        for (var I = Y; I < X; ++I) {
            if (G = B[I - 1], I % Y === 0) G = E$[G >>> 16 & 255] << 24 ^ E$[G >>> 8 & 255] << 16 ^ E$[G & 255] << 8 ^ E$[G >>> 24] ^ q92[Z] << 24, Z++;
            else if (Y > 6 && I % Y === 4) G = E$[G >>> 24] << 24 ^ E$[G >>> 16 & 255] << 16 ^ E$[G >>> 8 & 255] << 8 ^ E$[G & 255];
            B[I] = B[I - Y] ^ G
        }
        if (Q) {
            var W, K = $P[0],
                V = $P[1],
                H = $P[2],
                D = $P[3],
                F = B.slice(0);
            X = B.length;
            for (var I = 0, E = X - hWA; I < X; I += hWA, E -= hWA)
                if (I === 0 || I === X - hWA) F[I] = B[E], F[I + 1] = B[E + 3], F[I + 2] = B[E + 2], F[I + 3] = B[E + 1];
                else
                    for (var z = 0; z < hWA; ++z) W = B[E + z], F[I + (3 & -z)] = K[E$[W >>> 24]] ^ V[E$[W >>> 16 & 255]] ^ H[E$[W >>> 8 & 255]] ^ D[E$[W & 255]];
            B = F
        }
        return B
    }

    function d70(A, Q, B, G) {
        var Z = A.length / 4 - 1,
            Y, J, X, I, W;
        if (G) Y = $P[0], J = $P[1], X = $P[2], I = $P[3], W = m70;
        else Y = G2A[0], J = G2A[1], X = G2A[2], I = G2A[3], W = E$;
        var K, V, H, D, F, E, z;
        K = Q[0] ^ A[0], V = Q[G ? 3 : 1] ^ A[1], H = Q[2] ^ A[2], D = Q[G ? 1 : 3] ^ A[3];
        var $ = 3;
        for (var L = 1; L < Z; ++L) F = Y[K >>> 24] ^ J[V >>> 16 & 255] ^ X[H >>> 8 & 255] ^ I[D & 255] ^ A[++$], E = Y[V >>> 24] ^ J[H >>> 16 & 255] ^ X[D >>> 8 & 255] ^ I[K & 255] ^ A[++$], z = Y[H >>> 24] ^ J[D >>> 16 & 255] ^ X[K >>> 8 & 255] ^ I[V & 255] ^ A[++$], D = Y[D >>> 24] ^ J[K >>> 16 & 255] ^ X[V >>> 8 & 255] ^ I[H & 255] ^ A[++$], K = F, V = E, H = z;
        B[0] = W[K >>> 24] << 24 ^ W[V >>> 16 & 255] << 16 ^ W[H >>> 8 & 255] << 8 ^ W[D & 255] ^ A[++$], B[G ? 3 : 1] = W[V >>> 24] << 24 ^ W[H >>> 16 & 255] << 16 ^ W[D >>> 8 & 255] << 8 ^ W[K & 255] ^ A[++$], B[2] = W[H >>> 24] << 24 ^ W[D >>> 16 & 255] << 16 ^ W[K >>> 8 & 255] << 8 ^ W[V & 255] ^ A[++$], B[G ? 1 : 3] = W[D >>> 24] << 24 ^ W[K >>> 16 & 255] << 16 ^ W[V >>> 8 & 255] << 8 ^ W[H & 255] ^ A[++$]
    }

    function Q51(A) {
        A = A || {};
        var Q = (A.mode || "CBC").toUpperCase(),
            B = "AES-" + Q,
            G;
        if (A.decrypt) G = TY.cipher.createDecipher(B, A.key);
        else G = TY.cipher.createCipher(B, A.key);
        var Z = G.start;
        return G.start = function(Y, J) {
            var X = null;
            if (J instanceof TY.util.ByteBuffer) X = J, J = {};
            J = J || {}, J.output = X, J.iv = Y, Z.call(G, J)
        }, G
    }
});
