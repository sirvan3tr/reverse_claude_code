var n70 = U((m8Z, p92) => {
    var wk = d8();
    Ck();
    U7();
    var u92 = p92.exports = wk.sha256 = wk.sha256 || {};
    wk.md.sha256 = wk.md.algorithms.sha256 = u92;
    u92.create = function() {
        if (!m92) OB5();
        var A = null,
            Q = wk.util.createBuffer(),
            B = Array(64),
            G = {
                algorithm: "sha256",
                blockLength: 64,
                digestLength: 32,
                messageLength: 0,
                fullMessageLength: null,
                messageLengthSize: 8
            };
        return G.start = function() {
            G.messageLength = 0, G.fullMessageLength = G.messageLength64 = [];
            var Z = G.messageLengthSize / 4;
            for (var Y = 0; Y < Z; ++Y) G.fullMessageLength.push(0);
            return Q = wk.util.createBuffer(), A = {
                h0: 1779033703,
                h1: 3144134277,
                h2: 1013904242,
                h3: 2773480762,
                h4: 1359893119,
                h5: 2600822924,
                h6: 528734635,
                h7: 1541459225
            }, G
        }, G.start(), G.update = function(Z, Y) {
            if (Y === "utf8") Z = wk.util.encodeUtf8(Z);
            var J = Z.length;
            G.messageLength += J, J = [J / 4294967296 >>> 0, J >>> 0];
            for (var X = G.fullMessageLength.length - 1; X >= 0; --X) G.fullMessageLength[X] += J[1], J[1] = J[0] + (G.fullMessageLength[X] / 4294967296 >>> 0), G.fullMessageLength[X] = G.fullMessageLength[X] >>> 0, J[0] = J[1] / 4294967296 >>> 0;
            if (Q.putBytes(Z), g92(A, B, Q), Q.read > 2048 || Q.length() === 0) Q.compact();
            return G
        }, G.digest = function() {
            var Z = wk.util.createBuffer();
            Z.putBytes(Q.bytes());
            var Y = G.fullMessageLength[G.fullMessageLength.length - 1] + G.messageLengthSize,
                J = Y & G.blockLength - 1;
            Z.putBytes(i70.substr(0, G.blockLength - J));
            var X, I, W = G.fullMessageLength[0] * 8;
            for (var K = 0; K < G.fullMessageLength.length - 1; ++K) X = G.fullMessageLength[K + 1] * 8, I = X / 4294967296 >>> 0, W += I, Z.putInt32(W >>> 0), W = X >>> 0;
            Z.putInt32(W);
            var V = {
                h0: A.h0,
                h1: A.h1,
                h2: A.h2,
                h3: A.h3,
                h4: A.h4,
                h5: A.h5,
                h6: A.h6,
                h7: A.h7
            };
            g92(V, B, Z);
            var H = wk.util.createBuffer();
            return H.putInt32(V.h0), H.putInt32(V.h1), H.putInt32(V.h2), H.putInt32(V.h3), H.putInt32(V.h4), H.putInt32(V.h5), H.putInt32(V.h6), H.putInt32(V.h7), H
        }, G
    };
    var i70 = null,
        m92 = !1,
        d92 = null;

    function OB5() {
        i70 = String.fromCharCode(128), i70 += wk.util.fillString(String.fromCharCode(0), 64), d92 = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298], m92 = !0
    }

    function g92(A, Q, B) {
        var G, Z, Y, J, X, I, W, K, V, H, D, F, E, z, $, L = B.length();
        while (L >= 64) {
            for (W = 0; W < 16; ++W) Q[W] = B.getInt32();
            for (; W < 64; ++W) G = Q[W - 2], G = (G >>> 17 | G << 15) ^ (G >>> 19 | G << 13) ^ G >>> 10, Z = Q[W - 15], Z = (Z >>> 7 | Z << 25) ^ (Z >>> 18 | Z << 14) ^ Z >>> 3, Q[W] = G + Q[W - 7] + Z + Q[W - 16] | 0;
            K = A.h0, V = A.h1, H = A.h2, D = A.h3, F = A.h4, E = A.h5, z = A.h6, $ = A.h7;
            for (W = 0; W < 64; ++W) J = (F >>> 6 | F << 26) ^ (F >>> 11 | F << 21) ^ (F >>> 25 | F << 7), X = z ^ F & (E ^ z), Y = (K >>> 2 | K << 30) ^ (K >>> 13 | K << 19) ^ (K >>> 22 | K << 10), I = K & V | H & (K ^ V), G = $ + J + X + d92[W] + Q[W], Z = Y + I, $ = z, z = E, E = F, F = D + G >>> 0, D = H, H = V, V = K, K = G + Z >>> 0;
            A.h0 = A.h0 + K | 0, A.h1 = A.h1 + V | 0, A.h2 = A.h2 + H | 0, A.h3 = A.h3 + D | 0, A.h4 = A.h4 + F | 0, A.h5 = A.h5 + E | 0, A.h6 = A.h6 + z | 0, A.h7 = A.h7 + $ | 0, L -= 64
        }
    }
});
