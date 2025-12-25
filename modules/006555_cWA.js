var cWA = U((i8Z, Y42) => {
    var Nk = d8();
    Ck();
    U7();
    var G42 = Y42.exports = Nk.sha1 = Nk.sha1 || {};
    Nk.md.sha1 = Nk.md.algorithms.sha1 = G42;
    G42.create = function() {
        if (!Z42) F95();
        var A = null,
            Q = Nk.util.createBuffer(),
            B = Array(80),
            G = {
                algorithm: "sha1",
                blockLength: 64,
                digestLength: 20,
                messageLength: 0,
                fullMessageLength: null,
                messageLengthSize: 8
            };
        return G.start = function() {
            G.messageLength = 0, G.fullMessageLength = G.messageLength64 = [];
            var Z = G.messageLengthSize / 4;
            for (var Y = 0; Y < Z; ++Y) G.fullMessageLength.push(0);
            return Q = Nk.util.createBuffer(), A = {
                h0: 1732584193,
                h1: 4023233417,
                h2: 2562383102,
                h3: 271733878,
                h4: 3285377520
            }, G
        }, G.start(), G.update = function(Z, Y) {
            if (Y === "utf8") Z = Nk.util.encodeUtf8(Z);
            var J = Z.length;
            G.messageLength += J, J = [J / 4294967296 >>> 0, J >>> 0];
            for (var X = G.fullMessageLength.length - 1; X >= 0; --X) G.fullMessageLength[X] += J[1], J[1] = J[0] + (G.fullMessageLength[X] / 4294967296 >>> 0), G.fullMessageLength[X] = G.fullMessageLength[X] >>> 0, J[0] = J[1] / 4294967296 >>> 0;
            if (Q.putBytes(Z), B42(A, B, Q), Q.read > 2048 || Q.length() === 0) Q.compact();
            return G
        }, G.digest = function() {
            var Z = Nk.util.createBuffer();
            Z.putBytes(Q.bytes());
            var Y = G.fullMessageLength[G.fullMessageLength.length - 1] + G.messageLengthSize,
                J = Y & G.blockLength - 1;
            Z.putBytes(QG0.substr(0, G.blockLength - J));
            var X, I, W = G.fullMessageLength[0] * 8;
            for (var K = 0; K < G.fullMessageLength.length - 1; ++K) X = G.fullMessageLength[K + 1] * 8, I = X / 4294967296 >>> 0, W += I, Z.putInt32(W >>> 0), W = X >>> 0;
            Z.putInt32(W);
            var V = {
                h0: A.h0,
                h1: A.h1,
                h2: A.h2,
                h3: A.h3,
                h4: A.h4
            };
            B42(V, B, Z);
            var H = Nk.util.createBuffer();
            return H.putInt32(V.h0), H.putInt32(V.h1), H.putInt32(V.h2), H.putInt32(V.h3), H.putInt32(V.h4), H
        }, G
    };
    var QG0 = null,
        Z42 = !1;

    function F95() {
        QG0 = String.fromCharCode(128), QG0 += Nk.util.fillString(String.fromCharCode(0), 64), Z42 = !0
    }

    function B42(A, Q, B) {
        var G, Z, Y, J, X, I, W, K, V = B.length();
        while (V >= 64) {
            Z = A.h0, Y = A.h1, J = A.h2, X = A.h3, I = A.h4;
            for (K = 0; K < 16; ++K) G = B.getInt32(), Q[K] = G, W = X ^ Y & (J ^ X), G = (Z << 5 | Z >>> 27) + W + I + 1518500249 + G, I = X, X = J, J = (Y << 30 | Y >>> 2) >>> 0, Y = Z, Z = G;
            for (; K < 20; ++K) G = Q[K - 3] ^ Q[K - 8] ^ Q[K - 14] ^ Q[K - 16], G = G << 1 | G >>> 31, Q[K] = G, W = X ^ Y & (J ^ X), G = (Z << 5 | Z >>> 27) + W + I + 1518500249 + G, I = X, X = J, J = (Y << 30 | Y >>> 2) >>> 0, Y = Z, Z = G;
            for (; K < 32; ++K) G = Q[K - 3] ^ Q[K - 8] ^ Q[K - 14] ^ Q[K - 16], G = G << 1 | G >>> 31, Q[K] = G, W = Y ^ J ^ X, G = (Z << 5 | Z >>> 27) + W + I + 1859775393 + G, I = X, X = J, J = (Y << 30 | Y >>> 2) >>> 0, Y = Z, Z = G;
            for (; K < 40; ++K) G = Q[K - 6] ^ Q[K - 16] ^ Q[K - 28] ^ Q[K - 32], G = G << 2 | G >>> 30, Q[K] = G, W = Y ^ J ^ X, G = (Z << 5 | Z >>> 27) + W + I + 1859775393 + G, I = X, X = J, J = (Y << 30 | Y >>> 2) >>> 0, Y = Z, Z = G;
            for (; K < 60; ++K) G = Q[K - 6] ^ Q[K - 16] ^ Q[K - 28] ^ Q[K - 32], G = G << 2 | G >>> 30, Q[K] = G, W = Y & J | X & (Y ^ J), G = (Z << 5 | Z >>> 27) + W + I + 2400959708 + G, I = X, X = J, J = (Y << 30 | Y >>> 2) >>> 0, Y = Z, Z = G;
            for (; K < 80; ++K) G = Q[K - 6] ^ Q[K - 16] ^ Q[K - 28] ^ Q[K - 32], G = G << 2 | G >>> 30, Q[K] = G, W = Y ^ J ^ X, G = (Z << 5 | Z >>> 27) + W + I + 3395469782 + G, I = X, X = J, J = (Y << 30 | Y >>> 2) >>> 0, Y = Z, Z = G;
            A.h0 = A.h0 + Z | 0, A.h1 = A.h1 + Y | 0, A.h2 = A.h2 + J | 0, A.h3 = A.h3 + X | 0, A.h4 = A.h4 + I | 0, V -= 64
        }
    }
});
