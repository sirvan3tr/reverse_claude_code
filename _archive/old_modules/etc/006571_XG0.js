var XG0 = U((r8Z, $42) => {
    var T2 = d8();
    ta();
    UP();
    ZPA();
    Ck();
    ea();
    W51();
    Z2A();
    yR();
    s70();
    XPA();
    U7();
    if (typeof JG0 > "u") JG0 = T2.jsbn.BigInteger;
    var JG0, ZQ = T2.asn1,
        x8 = T2.pki = T2.pki || {};
    $42.exports = x8.pbe = T2.pbe = T2.pbe || {};
    var X2A = x8.oids,
        O95 = {
            name: "EncryptedPrivateKeyInfo",
            tagClass: ZQ.Class.UNIVERSAL,
            type: ZQ.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "EncryptedPrivateKeyInfo.encryptionAlgorithm",
                tagClass: ZQ.Class.UNIVERSAL,
                type: ZQ.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "AlgorithmIdentifier.algorithm",
                    tagClass: ZQ.Class.UNIVERSAL,
                    type: ZQ.Type.OID,
                    constructed: !1,
                    capture: "encryptionOid"
                }, {
                    name: "AlgorithmIdentifier.parameters",
                    tagClass: ZQ.Class.UNIVERSAL,
                    type: ZQ.Type.SEQUENCE,
                    constructed: !0,
                    captureAsn1: "encryptionParams"
                }]
            }, {
                name: "EncryptedPrivateKeyInfo.encryptedData",
                tagClass: ZQ.Class.UNIVERSAL,
                type: ZQ.Type.OCTETSTRING,
                constructed: !1,
                capture: "encryptedData"
            }]
        },
        M95 = {
            name: "PBES2Algorithms",
            tagClass: ZQ.Class.UNIVERSAL,
            type: ZQ.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "PBES2Algorithms.keyDerivationFunc",
                tagClass: ZQ.Class.UNIVERSAL,
                type: ZQ.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "PBES2Algorithms.keyDerivationFunc.oid",
                    tagClass: ZQ.Class.UNIVERSAL,
                    type: ZQ.Type.OID,
                    constructed: !1,
                    capture: "kdfOid"
                }, {
                    name: "PBES2Algorithms.params",
                    tagClass: ZQ.Class.UNIVERSAL,
                    type: ZQ.Type.SEQUENCE,
                    constructed: !0,
                    value: [{
                        name: "PBES2Algorithms.params.salt",
                        tagClass: ZQ.Class.UNIVERSAL,
                        type: ZQ.Type.OCTETSTRING,
                        constructed: !1,
                        capture: "kdfSalt"
                    }, {
                        name: "PBES2Algorithms.params.iterationCount",
                        tagClass: ZQ.Class.UNIVERSAL,
                        type: ZQ.Type.INTEGER,
                        constructed: !1,
                        capture: "kdfIterationCount"
                    }, {
                        name: "PBES2Algorithms.params.keyLength",
                        tagClass: ZQ.Class.UNIVERSAL,
                        type: ZQ.Type.INTEGER,
                        constructed: !1,
                        optional: !0,
                        capture: "keyLength"
                    }, {
                        name: "PBES2Algorithms.params.prf",
                        tagClass: ZQ.Class.UNIVERSAL,
                        type: ZQ.Type.SEQUENCE,
                        constructed: !0,
                        optional: !0,
                        value: [{
                            name: "PBES2Algorithms.params.prf.algorithm",
                            tagClass: ZQ.Class.UNIVERSAL,
                            type: ZQ.Type.OID,
                            constructed: !1,
                            capture: "prfOid"
                        }]
                    }]
                }]
            }, {
                name: "PBES2Algorithms.encryptionScheme",
                tagClass: ZQ.Class.UNIVERSAL,
                type: ZQ.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "PBES2Algorithms.encryptionScheme.oid",
                    tagClass: ZQ.Class.UNIVERSAL,
                    type: ZQ.Type.OID,
                    constructed: !1,
                    capture: "encOid"
                }, {
                    name: "PBES2Algorithms.encryptionScheme.iv",
                    tagClass: ZQ.Class.UNIVERSAL,
                    type: ZQ.Type.OCTETSTRING,
                    constructed: !1,
                    capture: "encIv"
                }]
            }]
        },
        R95 = {
            name: "pkcs-12PbeParams",
            tagClass: ZQ.Class.UNIVERSAL,
            type: ZQ.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "pkcs-12PbeParams.salt",
                tagClass: ZQ.Class.UNIVERSAL,
                type: ZQ.Type.OCTETSTRING,
                constructed: !1,
                capture: "salt"
            }, {
                name: "pkcs-12PbeParams.iterations",
                tagClass: ZQ.Class.UNIVERSAL,
                type: ZQ.Type.INTEGER,
                constructed: !1,
                capture: "iterations"
            }]
        };
    x8.encryptPrivateKeyInfo = function(A, Q, B) {
        B = B || {}, B.saltSize = B.saltSize || 8, B.count = B.count || 2048, B.algorithm = B.algorithm || "aes128", B.prfAlgorithm = B.prfAlgorithm || "sha1";
        var G = T2.random.getBytesSync(B.saltSize),
            Z = B.count,
            Y = ZQ.integerToDer(Z),
            J, X, I;
        if (B.algorithm.indexOf("aes") === 0 || B.algorithm === "des") {
            var W, K, V;
            switch (B.algorithm) {
                case "aes128":
                    J = 16, W = 16, K = X2A["aes128-CBC"], V = T2.aes.createEncryptionCipher;
                    break;
                case "aes192":
                    J = 24, W = 16, K = X2A["aes192-CBC"], V = T2.aes.createEncryptionCipher;
                    break;
                case "aes256":
                    J = 32, W = 16, K = X2A["aes256-CBC"], V = T2.aes.createEncryptionCipher;
                    break;
                case "des":
                    J = 8, W = 8, K = X2A.desCBC, V = T2.des.createEncryptionCipher;
                    break;
                default:
                    var H = Error("Cannot encrypt private key. Unknown encryption algorithm.");
                    throw H.algorithm = B.algorithm, H
            }
            var D = "hmacWith" + B.prfAlgorithm.toUpperCase(),
                F = C42(D),
                E = T2.pkcs5.pbkdf2(Q, G, Z, J, F),
                z = T2.random.getBytesSync(W),
                $ = V(E);
            $.start(z), $.update(ZQ.toDer(A)), $.finish(), I = $.output.getBytes();
            var L = _95(G, Y, J, D);
            X = ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.SEQUENCE, !0, [ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.OID, !1, ZQ.oidToDer(X2A.pkcs5PBES2).getBytes()), ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.SEQUENCE, !0, [ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.SEQUENCE, !0, [ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.OID, !1, ZQ.oidToDer(X2A.pkcs5PBKDF2).getBytes()), L]), ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.SEQUENCE, !0, [ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.OID, !1, ZQ.oidToDer(K).getBytes()), ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.OCTETSTRING, !1, z)])])])
        } else if (B.algorithm === "3des") {
            J = 24;
            var N = new T2.util.ByteBuffer(G),
                E = x8.pbe.generatePkcs12Key(Q, N, 1, Z, J),
                z = x8.pbe.generatePkcs12Key(Q, N, 2, Z, J),
                $ = T2.des.createEncryptionCipher(E);
            $.start(z), $.update(ZQ.toDer(A)), $.finish(), I = $.output.getBytes(), X = ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.SEQUENCE, !0, [ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.OID, !1, ZQ.oidToDer(X2A["pbeWithSHAAnd3-KeyTripleDES-CBC"]).getBytes()), ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.SEQUENCE, !0, [ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.OCTETSTRING, !1, G), ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.INTEGER, !1, Y.getBytes())])])
        } else {
            var H = Error("Cannot encrypt private key. Unknown encryption algorithm.");
            throw H.algorithm = B.algorithm, H
        }
        var M = ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.SEQUENCE, !0, [X, ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.OCTETSTRING, !1, I)]);
        return M
    };
    x8.decryptPrivateKeyInfo = function(A, Q) {
        var B = null,
            G = {},
            Z = [];
        if (!ZQ.validate(A, O95, G, Z)) {
            var Y = Error("Cannot read encrypted private key. ASN.1 object is not a supported EncryptedPrivateKeyInfo.");
            throw Y.errors = Z, Y
        }
        var J = ZQ.derToOid(G.encryptionOid),
            X = x8.pbe.getCipher(J, G.encryptionParams, Q),
            I = T2.util.createBuffer(G.encryptedData);
        if (X.update(I), X.finish()) B = ZQ.fromDer(X.output);
        return B
    };
    x8.encryptedPrivateKeyToPem = function(A, Q) {
        var B = {
            type: "ENCRYPTED PRIVATE KEY",
            body: ZQ.toDer(A).getBytes()
        };
        return T2.pem.encode(B, {
            maxline: Q
        })
    };
    x8.encryptedPrivateKeyFromPem = function(A) {
        var Q = T2.pem.decode(A)[0];
        if (Q.type !== "ENCRYPTED PRIVATE KEY") {
            var B = Error('Could not convert encrypted private key from PEM; PEM header type is "ENCRYPTED PRIVATE KEY".');
            throw B.headerType = Q.type, B
        }
        if (Q.procType && Q.procType.type === "ENCRYPTED") throw Error("Could not convert encrypted private key from PEM; PEM is encrypted.");
        return ZQ.fromDer(Q.body)
    };
    x8.encryptRsaPrivateKey = function(A, Q, B) {
        if (B = B || {}, !B.legacy) {
            var G = x8.wrapRsaPrivateKey(x8.privateKeyToAsn1(A));
            return G = x8.encryptPrivateKeyInfo(G, Q, B), x8.encryptedPrivateKeyToPem(G)
        }
        var Z, Y, J, X;
        switch (B.algorithm) {
            case "aes128":
                Z = "AES-128-CBC", J = 16, Y = T2.random.getBytesSync(16), X = T2.aes.createEncryptionCipher;
                break;
            case "aes192":
                Z = "AES-192-CBC", J = 24, Y = T2.random.getBytesSync(16), X = T2.aes.createEncryptionCipher;
                break;
            case "aes256":
                Z = "AES-256-CBC", J = 32, Y = T2.random.getBytesSync(16), X = T2.aes.createEncryptionCipher;
                break;
            case "3des":
                Z = "DES-EDE3-CBC", J = 24, Y = T2.random.getBytesSync(8), X = T2.des.createEncryptionCipher;
                break;
            case "des":
                Z = "DES-CBC", J = 8, Y = T2.random.getBytesSync(8), X = T2.des.createEncryptionCipher;
                break;
            default:
                var I = Error('Could not encrypt RSA private key; unsupported encryption algorithm "' + B.algorithm + '".');
                throw I.algorithm = B.algorithm, I
        }
        var W = T2.pbe.opensslDeriveBytes(Q, Y.substr(0, 8), J),
            K = X(W);
        K.start(Y), K.update(ZQ.toDer(x8.privateKeyToAsn1(A))), K.finish();
        var V = {
            type: "RSA PRIVATE KEY",
            procType: {
                version: "4",
                type: "ENCRYPTED"
            },
            dekInfo: {
                algorithm: Z,
                parameters: T2.util.bytesToHex(Y).toUpperCase()
            },
            body: K.output.getBytes()
        };
        return T2.pem.encode(V)
    };
    x8.decryptRsaPrivateKey = function(A, Q) {
        var B = null,
            G = T2.pem.decode(A)[0];
        if (G.type !== "ENCRYPTED PRIVATE KEY" && G.type !== "PRIVATE KEY" && G.type !== "RSA PRIVATE KEY") {
            var Z = Error('Could not convert private key from PEM; PEM header type is not "ENCRYPTED PRIVATE KEY", "PRIVATE KEY", or "RSA PRIVATE KEY".');
            throw Z.headerType = Z, Z
        }
        if (G.procType && G.procType.type === "ENCRYPTED") {
            var Y, J;
            switch (G.dekInfo.algorithm) {
                case "DES-CBC":
                    Y = 8, J = T2.des.createDecryptionCipher;
                    break;
                case "DES-EDE3-CBC":
                    Y = 24, J = T2.des.createDecryptionCipher;
                    break;
                case "AES-128-CBC":
                    Y = 16, J = T2.aes.createDecryptionCipher;
                    break;
                case "AES-192-CBC":
                    Y = 24, J = T2.aes.createDecryptionCipher;
                    break;
                case "AES-256-CBC":
                    Y = 32, J = T2.aes.createDecryptionCipher;
                    break;
                case "RC2-40-CBC":
                    Y = 5, J = function(V) {
                        return T2.rc2.createDecryptionCipher(V, 40)
                    };
                    break;
                case "RC2-64-CBC":
                    Y = 8, J = function(V) {
                        return T2.rc2.createDecryptionCipher(V, 64)
                    };
                    break;
                case "RC2-128-CBC":
                    Y = 16, J = function(V) {
                        return T2.rc2.createDecryptionCipher(V, 128)
                    };
                    break;
                default:
                    var Z = Error('Could not decrypt private key; unsupported encryption algorithm "' + G.dekInfo.algorithm + '".');
                    throw Z.algorithm = G.dekInfo.algorithm, Z
            }
            var X = T2.util.hexToBytes(G.dekInfo.parameters),
                I = T2.pbe.opensslDeriveBytes(Q, X.substr(0, 8), Y),
                W = J(I);
            if (W.start(X), W.update(T2.util.createBuffer(G.body)), W.finish()) B = W.output.getBytes();
            else return B
        } else B = G.body;
        if (G.type === "ENCRYPTED PRIVATE KEY") B = x8.decryptPrivateKeyInfo(ZQ.fromDer(B), Q);
        else B = ZQ.fromDer(B);
        if (B !== null) B = x8.privateKeyFromAsn1(B);
        return B
    };
    x8.pbe.generatePkcs12Key = function(A, Q, B, G, Z, Y) {
        var J, X;
        if (typeof Y > "u" || Y === null) {
            if (!("sha1" in T2.md)) throw Error('"sha1" hash algorithm unavailable.');
            Y = T2.md.sha1.create()
        }
        var {
            digestLength: I,
            blockLength: W
        } = Y, K = new T2.util.ByteBuffer, V = new T2.util.ByteBuffer;
        if (A !== null && A !== void 0) {
            for (X = 0; X < A.length; X++) V.putInt16(A.charCodeAt(X));
            V.putInt16(0)
        }
        var H = V.length(),
            D = Q.length(),
            F = new T2.util.ByteBuffer;
        F.fillWithByte(B, W);
        var E = W * Math.ceil(D / W),
            z = new T2.util.ByteBuffer;
        for (X = 0; X < E; X++) z.putByte(Q.at(X % D));
        var $ = W * Math.ceil(H / W),
            L = new T2.util.ByteBuffer;
        for (X = 0; X < $; X++) L.putByte(V.at(X % H));
        var N = z;
        N.putBuffer(L);
        var M = Math.ceil(Z / I);
        for (var R = 1; R <= M; R++) {
            var j = new T2.util.ByteBuffer;
            j.putBytes(F.bytes()), j.putBytes(N.bytes());
            for (var P = 0; P < G; P++) Y.start(), Y.update(j.getBytes()), j = Y.digest();
            var b = new T2.util.ByteBuffer;
            for (X = 0; X < W; X++) b.putByte(j.at(X % I));
            var S = Math.ceil(D / W) + Math.ceil(H / W),
                u = new T2.util.ByteBuffer;
            for (J = 0; J < S; J++) {
                var g = new T2.util.ByteBuffer(N.getBytes(W)),
                    s = 511;
                for (X = b.length() - 1; X >= 0; X--) s = s >> 8, s += b.at(X) + g.at(X), g.setAt(X, s & 255);
                u.putBuffer(g)
            }
            N = u, K.putBuffer(j)
        }
        return K.truncate(K.length() - Z), K
    };
    x8.pbe.getCipher = function(A, Q, B) {
        switch (A) {
            case x8.oids.pkcs5PBES2:
                return x8.pbe.getCipherForPBES2(A, Q, B);
            case x8.oids["pbeWithSHAAnd3-KeyTripleDES-CBC"]:
            case x8.oids["pbewithSHAAnd40BitRC2-CBC"]:
                return x8.pbe.getCipherForPKCS12PBE(A, Q, B);
            default:
                var G = Error("Cannot read encrypted PBE data block. Unsupported OID.");
                throw G.oid = A, G.supportedOids = ["pkcs5PBES2", "pbeWithSHAAnd3-KeyTripleDES-CBC", "pbewithSHAAnd40BitRC2-CBC"], G
        }
    };
    x8.pbe.getCipherForPBES2 = function(A, Q, B) {
        var G = {},
            Z = [];
        if (!ZQ.validate(Q, M95, G, Z)) {
            var Y = Error("Cannot read password-based-encryption algorithm parameters. ASN.1 object is not a supported EncryptedPrivateKeyInfo.");
            throw Y.errors = Z, Y
        }
        if (A = ZQ.derToOid(G.kdfOid), A !== x8.oids.pkcs5PBKDF2) {
            var Y = Error("Cannot read encrypted private key. Unsupported key derivation function OID.");
            throw Y.oid = A, Y.supportedOids = ["pkcs5PBKDF2"], Y
        }
        if (A = ZQ.derToOid(G.encOid), A !== x8.oids["aes128-CBC"] && A !== x8.oids["aes192-CBC"] && A !== x8.oids["aes256-CBC"] && A !== x8.oids["des-EDE3-CBC"] && A !== x8.oids.desCBC) {
            var Y = Error("Cannot read encrypted private key. Unsupported encryption scheme OID.");
            throw Y.oid = A, Y.supportedOids = ["aes128-CBC", "aes192-CBC", "aes256-CBC", "des-EDE3-CBC", "desCBC"], Y
        }
        var J = G.kdfSalt,
            X = T2.util.createBuffer(G.kdfIterationCount);
        X = X.getInt(X.length() << 3);
        var I, W;
        switch (x8.oids[A]) {
            case "aes128-CBC":
                I = 16, W = T2.aes.createDecryptionCipher;
                break;
            case "aes192-CBC":
                I = 24, W = T2.aes.createDecryptionCipher;
                break;
            case "aes256-CBC":
                I = 32, W = T2.aes.createDecryptionCipher;
                break;
            case "des-EDE3-CBC":
                I = 24, W = T2.des.createDecryptionCipher;
                break;
            case "desCBC":
                I = 8, W = T2.des.createDecryptionCipher;
                break
        }
        var K = z42(G.prfOid),
            V = T2.pkcs5.pbkdf2(B, J, X, I, K),
            H = G.encIv,
            D = W(V);
        return D.start(H), D
    };
    x8.pbe.getCipherForPKCS12PBE = function(A, Q, B) {
        var G = {},
            Z = [];
        if (!ZQ.validate(Q, R95, G, Z)) {
            var Y = Error("Cannot read password-based-encryption algorithm parameters. ASN.1 object is not a supported EncryptedPrivateKeyInfo.");
            throw Y.errors = Z, Y
        }
        var J = T2.util.createBuffer(G.salt),
            X = T2.util.createBuffer(G.iterations);
        X = X.getInt(X.length() << 3);
        var I, W, K;
        switch (A) {
            case x8.oids["pbeWithSHAAnd3-KeyTripleDES-CBC"]:
                I = 24, W = 8, K = T2.des.startDecrypting;
                break;
            case x8.oids["pbewithSHAAnd40BitRC2-CBC"]:
                I = 5, W = 8, K = function(E, z) {
                    var $ = T2.rc2.createDecryptionCipher(E, 40);
                    return $.start(z, null), $
                };
                break;
            default:
                var Y = Error("Cannot read PKCS #12 PBE data block. Unsupported OID.");
                throw Y.oid = A, Y
        }
        var V = z42(G.prfOid),
            H = x8.pbe.generatePkcs12Key(B, J, 1, X, I, V);
        V.start();
        var D = x8.pbe.generatePkcs12Key(B, J, 2, X, W, V);
        return K(H, D)
    };
    x8.pbe.opensslDeriveBytes = function(A, Q, B, G) {
        if (typeof G > "u" || G === null) {
            if (!("md5" in T2.md)) throw Error('"md5" hash algorithm unavailable.');
            G = T2.md.md5.create()
        }
        if (Q === null) Q = "";
        var Z = [E42(G, A + Q)];
        for (var Y = 16, J = 1; Y < B; ++J, Y += 16) Z.push(E42(G, Z[J - 1] + A + Q));
        return Z.join("").substr(0, B)
    };

    function E42(A, Q) {
        return A.start().update(Q).digest().getBytes()
    }

    function z42(A) {
        var Q;
        if (!A) Q = "hmacWithSHA1";
        else if (Q = x8.oids[ZQ.derToOid(A)], !Q) {
            var B = Error("Unsupported PRF OID.");
            throw B.oid = A, B.supported = ["hmacWithSHA1", "hmacWithSHA224", "hmacWithSHA256", "hmacWithSHA384", "hmacWithSHA512"], B
        }
        return C42(Q)
    }

    function C42(A) {
        var Q = T2.md;
        switch (A) {
            case "hmacWithSHA224":
                Q = T2.md.sha512;
            case "hmacWithSHA1":
            case "hmacWithSHA256":
            case "hmacWithSHA384":
            case "hmacWithSHA512":
                A = A.substr(8).toLowerCase();
                break;
            default:
                var B = Error("Unsupported PRF algorithm.");
                throw B.algorithm = A, B.supported = ["hmacWithSHA1", "hmacWithSHA224", "hmacWithSHA256", "hmacWithSHA384", "hmacWithSHA512"], B
        }
        if (!Q || !(A in Q)) throw Error("Unknown hash algorithm: " + A);
        return Q[A].create()
    }

    function _95(A, Q, B, G) {
        var Z = ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.SEQUENCE, !0, [ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.OCTETSTRING, !1, A), ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.INTEGER, !1, Q.getBytes())]);
        if (G !== "hmacWithSHA1") Z.value.push(ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.INTEGER, !1, T2.util.hexToBytes(B.toString(16))), ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.SEQUENCE, !0, [ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.OID, !1, ZQ.oidToDer(x8.oids[G]).getBytes()), ZQ.create(ZQ.Class.UNIVERSAL, ZQ.Type.NULL, !1, "")]));
        return Z
    }
});
