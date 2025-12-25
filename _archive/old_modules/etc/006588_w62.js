var w62 = U((D3Z, U62) => {
    var bK = d8();
    ta();
    uWA();
    Y51();
    cWA();
    U7();
    var T51 = U62.exports = bK.ssh = bK.ssh || {};
    T51.privateKeyToPutty = function(A, Q, B) {
        B = B || "", Q = Q || "";
        var G = "ssh-rsa",
            Z = Q === "" ? "none" : "aes256-cbc",
            Y = "PuTTY-User-Key-File-2: " + G + `\r
`;
        Y += "Encryption: " + Z + `\r
`, Y += "Comment: " + B + `\r
`;
        var J = bK.util.createBuffer();
        eWA(J, G), Mk(J, A.e), Mk(J, A.n);
        var X = bK.util.encode64(J.bytes(), 64),
            I = Math.floor(X.length / 66) + 1;
        Y += "Public-Lines: " + I + `\r
`, Y += X;
        var W = bK.util.createBuffer();
        Mk(W, A.d), Mk(W, A.p), Mk(W, A.q), Mk(W, A.qInv);
        var K;
        if (!Q) K = bK.util.encode64(W.bytes(), 64);
        else {
            var V = W.length() + 16 - 1;
            V -= V % 16;
            var H = j51(W.bytes());
            H.truncate(H.length() - V + W.length()), W.putBuffer(H);
            var D = bK.util.createBuffer();
            D.putBuffer(j51("\x00\x00\x00\x00", Q)), D.putBuffer(j51("\x00\x00\x00\x01", Q));
            var F = bK.aes.createEncryptionCipher(D.truncate(8), "CBC");
            F.start(bK.util.createBuffer().fillWithByte(0, 16)), F.update(W.copy()), F.finish();
            var E = F.output;
            E.truncate(16), K = bK.util.encode64(E.bytes(), 64)
        }
        I = Math.floor(K.length / 66) + 1, Y += `\r
Private-Lines: ` + I + `\r
`, Y += K;
        var z = j51("putty-private-key-file-mac-key", Q),
            $ = bK.util.createBuffer();
        eWA($, G), eWA($, Z), eWA($, B), $.putInt32(J.length()), $.putBuffer(J), $.putInt32(W.length()), $.putBuffer(W);
        var L = bK.hmac.create();
        return L.start("sha1", z), L.update($.bytes()), Y += `\r
Private-MAC: ` + L.digest().toHex() + `\r
`, Y
    };
    T51.publicKeyToOpenSSH = function(A, Q) {
        var B = "ssh-rsa";
        Q = Q || "";
        var G = bK.util.createBuffer();
        return eWA(G, B), Mk(G, A.e), Mk(G, A.n), B + " " + bK.util.encode64(G.bytes()) + " " + Q
    };
    T51.privateKeyToOpenSSH = function(A, Q) {
        if (!Q) return bK.pki.privateKeyToPem(A);
        return bK.pki.encryptRsaPrivateKey(A, Q, {
            legacy: !0,
            algorithm: "aes128"
        })
    };
    T51.getPublicKeyFingerprint = function(A, Q) {
        Q = Q || {};
        var B = Q.md || bK.md.md5.create(),
            G = "ssh-rsa",
            Z = bK.util.createBuffer();
        eWA(Z, G), Mk(Z, A.e), Mk(Z, A.n), B.start(), B.update(Z.getBytes());
        var Y = B.digest();
        if (Q.encoding === "hex") {
            var J = Y.toHex();
            if (Q.delimiter) return J.match(/.{2}/g).join(Q.delimiter);
            return J
        } else if (Q.encoding === "binary") return Y.getBytes();
        else if (Q.encoding) throw Error('Unknown encoding "' + Q.encoding + '".');
        return Y
    };

    function Mk(A, Q) {
        var B = Q.toString(16);
        if (B[0] >= "8") B = "00" + B;
        var G = bK.util.hexToBytes(B);
        A.putInt32(G.length), A.putBytes(G)
    }

    function eWA(A, Q) {
        A.putInt32(Q.length), A.putString(Q)
    }

    function j51() {
        var A = bK.md.sha1.create(),
            Q = arguments.length;
        for (var B = 0; B < Q; ++B) A.update(arguments[B]);
        return A.digest()
    }
});
