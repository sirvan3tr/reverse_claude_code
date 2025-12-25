var V62 = U((W3Z, K62) => {
    var QL = d8();
    U7();
    yR();
    JPA();
    K62.exports = QL.kem = QL.kem || {};
    var I62 = QL.jsbn.BigInteger;
    QL.kem.rsa = {};
    QL.kem.rsa.create = function(A, Q) {
        Q = Q || {};
        var B = Q.prng || QL.random,
            G = {};
        return G.encrypt = function(Z, Y) {
            var J = Math.ceil(Z.n.bitLength() / 8),
                X;
            do X = new I62(QL.util.bytesToHex(B.getBytesSync(J)), 16).mod(Z.n); while (X.compareTo(I62.ONE) <= 0);
            X = QL.util.hexToBytes(X.toString(16));
            var I = J - X.length;
            if (I > 0) X = QL.util.fillString(String.fromCharCode(0), I) + X;
            var W = Z.encrypt(X, "NONE"),
                K = A.generate(X, Y);
            return {
                encapsulation: W,
                key: K
            }
        }, G.decrypt = function(Z, Y, J) {
            var X = Z.decrypt(Y, "NONE");
            return A.generate(X, J)
        }, G
    };
    QL.kem.kdf1 = function(A, Q) {
        W62(this, A, 0, Q || A.digestLength)
    };
    QL.kem.kdf2 = function(A, Q) {
        W62(this, A, 1, Q || A.digestLength)
    };

    function W62(A, Q, B, G) {
        A.generate = function(Z, Y) {
            var J = new QL.util.ByteBuffer,
                X = Math.ceil(Y / G) + B,
                I = new QL.util.ByteBuffer;
            for (var W = B; W < X; ++W) {
                I.putInt32(W), Q.start(), Q.update(Z + I.getBytes());
                var K = Q.digest();
                J.putBytes(K.getBytes(G))
            }
            return J.truncate(J.length() - Y), J.getBytes()
        }
    }
});
