var BG0 = U((n8Z, X42) => {
    var Lk = d8();
    U7();
    yR();
    cWA();
    var J42 = X42.exports = Lk.pkcs1 = Lk.pkcs1 || {};
    J42.encode_rsa_oaep = function(A, Q, B) {
        var G, Z, Y, J;
        if (typeof B === "string") G = B, Z = arguments[3] || void 0, Y = arguments[4] || void 0;
        else if (B) {
            if (G = B.label || void 0, Z = B.seed || void 0, Y = B.md || void 0, B.mgf1 && B.mgf1.md) J = B.mgf1.md
        }
        if (!Y) Y = Lk.md.sha1.create();
        else Y.start();
        if (!J) J = Y;
        var X = Math.ceil(A.n.bitLength() / 8),
            I = X - 2 * Y.digestLength - 2;
        if (Q.length > I) {
            var W = Error("RSAES-OAEP input message length is too long.");
            throw W.length = Q.length, W.maxLength = I, W
        }
        if (!G) G = "";
        Y.update(G, "raw");
        var K = Y.digest(),
            V = "",
            H = I - Q.length;
        for (var D = 0; D < H; D++) V += "\x00";
        var F = K.getBytes() + V + "\x01" + Q;
        if (!Z) Z = Lk.random.getBytes(Y.digestLength);
        else if (Z.length !== Y.digestLength) {
            var W = Error("Invalid RSAES-OAEP seed. The seed length must match the digest length.");
            throw W.seedLength = Z.length, W.digestLength = Y.digestLength, W
        }
        var E = D51(Z, X - Y.digestLength - 1, J),
            z = Lk.util.xorBytes(F, E, F.length),
            $ = D51(z, Y.digestLength, J),
            L = Lk.util.xorBytes(Z, $, Z.length);
        return "\x00" + L + z
    };
    J42.decode_rsa_oaep = function(A, Q, B) {
        var G, Z, Y;
        if (typeof B === "string") G = B, Z = arguments[3] || void 0;
        else if (B) {
            if (G = B.label || void 0, Z = B.md || void 0, B.mgf1 && B.mgf1.md) Y = B.mgf1.md
        }
        var J = Math.ceil(A.n.bitLength() / 8);
        if (Q.length !== J) {
            var z = Error("RSAES-OAEP encoded message length is invalid.");
            throw z.length = Q.length, z.expectedLength = J, z
        }
        if (Z === void 0) Z = Lk.md.sha1.create();
        else Z.start();
        if (!Y) Y = Z;
        if (J < 2 * Z.digestLength + 2) throw Error("RSAES-OAEP key is too short for the hash function.");
        if (!G) G = "";
        Z.update(G, "raw");
        var X = Z.digest().getBytes(),
            I = Q.charAt(0),
            W = Q.substring(1, Z.digestLength + 1),
            K = Q.substring(1 + Z.digestLength),
            V = D51(K, Z.digestLength, Y),
            H = Lk.util.xorBytes(W, V, W.length),
            D = D51(H, J - Z.digestLength - 1, Y),
            F = Lk.util.xorBytes(K, D, K.length),
            E = F.substring(0, Z.digestLength),
            z = I !== "\x00";
        for (var $ = 0; $ < Z.digestLength; ++$) z |= X.charAt($) !== E.charAt($);
        var L = 1,
            N = Z.digestLength;
        for (var M = Z.digestLength; M < F.length; M++) {
            var R = F.charCodeAt(M),
                j = R & 1 ^ 1,
                P = L ? 65534 : 0;
            z |= R & P, L = L & j, N += L
        }
        if (z || F.charCodeAt(N) !== 1) throw Error("Invalid RSAES-OAEP padding.");
        return F.substring(N + 1)
    };

    function D51(A, Q, B) {
        if (!B) B = Lk.md.sha1.create();
        var G = "",
            Z = Math.ceil(Q / B.digestLength);
        for (var Y = 0; Y < Z; ++Y) {
            var J = String.fromCharCode(Y >> 24 & 255, Y >> 16 & 255, Y >> 8 & 255, Y & 255);
            B.start(), B.update(A + J), G += B.digest().getBytes()
        }
        return G.substring(0, Q)
    }
});
