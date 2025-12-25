var c42 = U((Y3Z, p42) => {
    var Yo = d8();
    ta();
    wG0();
    var hR = p42.exports = Yo.tls;
    hR.CipherSuites.TLS_RSA_WITH_AES_128_CBC_SHA = {
        id: [0, 47],
        name: "TLS_RSA_WITH_AES_128_CBC_SHA",
        initSecurityParameters: function(A) {
            A.bulk_cipher_algorithm = hR.BulkCipherAlgorithm.aes, A.cipher_type = hR.CipherType.block, A.enc_key_length = 16, A.block_length = 16, A.fixed_iv_length = 16, A.record_iv_length = 16, A.mac_algorithm = hR.MACAlgorithm.hmac_sha1, A.mac_length = 20, A.mac_key_length = 20
        },
        initConnectionState: d42
    };
    hR.CipherSuites.TLS_RSA_WITH_AES_256_CBC_SHA = {
        id: [0, 53],
        name: "TLS_RSA_WITH_AES_256_CBC_SHA",
        initSecurityParameters: function(A) {
            A.bulk_cipher_algorithm = hR.BulkCipherAlgorithm.aes, A.cipher_type = hR.CipherType.block, A.enc_key_length = 32, A.block_length = 16, A.fixed_iv_length = 16, A.record_iv_length = 16, A.mac_algorithm = hR.MACAlgorithm.hmac_sha1, A.mac_length = 20, A.mac_key_length = 20
        },
        initConnectionState: d42
    };

    function d42(A, Q, B) {
        var G = Q.entity === Yo.tls.ConnectionEnd.client;
        A.read.cipherState = {
            init: !1,
            cipher: Yo.cipher.createDecipher("AES-CBC", G ? B.keys.server_write_key : B.keys.client_write_key),
            iv: G ? B.keys.server_write_IV : B.keys.client_write_IV
        }, A.write.cipherState = {
            init: !1,
            cipher: Yo.cipher.createCipher("AES-CBC", G ? B.keys.client_write_key : B.keys.server_write_key),
            iv: G ? B.keys.client_write_IV : B.keys.server_write_IV
        }, A.read.cipherFunction = E45, A.write.cipherFunction = H45, A.read.macLength = A.write.macLength = B.mac_length, A.read.macFunction = A.write.macFunction = hR.hmac_sha1
    }

    function H45(A, Q) {
        var B = !1,
            G = Q.macFunction(Q.macKey, Q.sequenceNumber, A);
        A.fragment.putBytes(G), Q.updateSequenceNumber();
        var Z;
        if (A.version.minor === hR.Versions.TLS_1_0.minor) Z = Q.cipherState.init ? null : Q.cipherState.iv;
        else Z = Yo.random.getBytesSync(16);
        Q.cipherState.init = !0;
        var Y = Q.cipherState.cipher;
        if (Y.start({
                iv: Z
            }), A.version.minor >= hR.Versions.TLS_1_1.minor) Y.output.putBytes(Z);
        if (Y.update(A.fragment), Y.finish(D45)) A.fragment = Y.output, A.length = A.fragment.length(), B = !0;
        return B
    }

    function D45(A, Q, B) {
        if (!B) {
            var G = A - Q.length() % A;
            Q.fillWithByte(G - 1, G)
        }
        return !0
    }

    function F45(A, Q, B) {
        var G = !0;
        if (B) {
            var Z = Q.length(),
                Y = Q.last();
            for (var J = Z - 1 - Y; J < Z - 1; ++J) G = G && Q.at(J) == Y;
            if (G) Q.truncate(Y + 1)
        }
        return G
    }

    function E45(A, Q) {
        var B = !1,
            G;
        if (A.version.minor === hR.Versions.TLS_1_0.minor) G = Q.cipherState.init ? null : Q.cipherState.iv;
        else G = A.fragment.getBytes(16);
        Q.cipherState.init = !0;
        var Z = Q.cipherState.cipher;
        Z.start({
            iv: G
        }), Z.update(A.fragment), B = Z.finish(F45);
        var Y = Q.macLength,
            J = Yo.random.getBytesSync(Y),
            X = Z.output.length();
        if (X >= Y) A.fragment = Z.output.getBytes(X - Y), J = Z.output.getBytes(Y);
        else A.fragment = Z.output.getBytes();
        A.fragment = Yo.util.createBuffer(A.fragment), A.length = A.fragment.length();
        var I = Q.macFunction(Q.macKey, Q.sequenceNumber, A);
        return Q.updateSequenceNumber(), B = z45(Q.macKey, J, I) && B, B
    }

    function z45(A, Q, B) {
        var G = Yo.hmac.create();
        return G.start("SHA1", A), G.update(Q), Q = G.digest().getBytes(), G.start(null, null), G.update(B), B = G.digest().getBytes(), Q === B
    }
});
