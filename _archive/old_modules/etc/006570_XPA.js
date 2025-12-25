var XPA = U((o8Z, F42) => {
    var t9 = d8();
    UP();
    JPA();
    ea();
    BG0();
    ZG0();
    yR();
    U7();
    if (typeof S5 > "u") S5 = t9.jsbn.BigInteger;
    var S5, YG0 = t9.util.isNodejs ? LA("crypto") : null,
        R0 = t9.asn1,
        kR = t9.util;
    t9.pki = t9.pki || {};
    F42.exports = t9.pki.rsa = t9.rsa = t9.rsa || {};
    var Z8 = t9.pki,
        E95 = [6, 4, 2, 4, 2, 4, 6, 2],
        z95 = {
            name: "PrivateKeyInfo",
            tagClass: R0.Class.UNIVERSAL,
            type: R0.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "PrivateKeyInfo.version",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "privateKeyVersion"
            }, {
                name: "PrivateKeyInfo.privateKeyAlgorithm",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "AlgorithmIdentifier.algorithm",
                    tagClass: R0.Class.UNIVERSAL,
                    type: R0.Type.OID,
                    constructed: !1,
                    capture: "privateKeyOid"
                }]
            }, {
                name: "PrivateKeyInfo",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.OCTETSTRING,
                constructed: !1,
                capture: "privateKey"
            }]
        },
        C95 = {
            name: "RSAPrivateKey",
            tagClass: R0.Class.UNIVERSAL,
            type: R0.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "RSAPrivateKey.version",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "privateKeyVersion"
            }, {
                name: "RSAPrivateKey.modulus",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "privateKeyModulus"
            }, {
                name: "RSAPrivateKey.publicExponent",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "privateKeyPublicExponent"
            }, {
                name: "RSAPrivateKey.privateExponent",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "privateKeyPrivateExponent"
            }, {
                name: "RSAPrivateKey.prime1",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "privateKeyPrime1"
            }, {
                name: "RSAPrivateKey.prime2",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "privateKeyPrime2"
            }, {
                name: "RSAPrivateKey.exponent1",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "privateKeyExponent1"
            }, {
                name: "RSAPrivateKey.exponent2",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "privateKeyExponent2"
            }, {
                name: "RSAPrivateKey.coefficient",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "privateKeyCoefficient"
            }]
        },
        $95 = {
            name: "RSAPublicKey",
            tagClass: R0.Class.UNIVERSAL,
            type: R0.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "RSAPublicKey.modulus",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "publicKeyModulus"
            }, {
                name: "RSAPublicKey.exponent",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.INTEGER,
                constructed: !1,
                capture: "publicKeyExponent"
            }]
        },
        U95 = t9.pki.rsa.publicKeyValidator = {
            name: "SubjectPublicKeyInfo",
            tagClass: R0.Class.UNIVERSAL,
            type: R0.Type.SEQUENCE,
            constructed: !0,
            captureAsn1: "subjectPublicKeyInfo",
            value: [{
                name: "SubjectPublicKeyInfo.AlgorithmIdentifier",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "AlgorithmIdentifier.algorithm",
                    tagClass: R0.Class.UNIVERSAL,
                    type: R0.Type.OID,
                    constructed: !1,
                    capture: "publicKeyOid"
                }]
            }, {
                name: "SubjectPublicKeyInfo.subjectPublicKey",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.BITSTRING,
                constructed: !1,
                value: [{
                    name: "SubjectPublicKeyInfo.subjectPublicKey.RSAPublicKey",
                    tagClass: R0.Class.UNIVERSAL,
                    type: R0.Type.SEQUENCE,
                    constructed: !0,
                    optional: !0,
                    captureAsn1: "rsaPublicKey"
                }]
            }]
        },
        w95 = {
            name: "DigestInfo",
            tagClass: R0.Class.UNIVERSAL,
            type: R0.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "DigestInfo.DigestAlgorithm",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "DigestInfo.DigestAlgorithm.algorithmIdentifier",
                    tagClass: R0.Class.UNIVERSAL,
                    type: R0.Type.OID,
                    constructed: !1,
                    capture: "algorithmIdentifier"
                }, {
                    name: "DigestInfo.DigestAlgorithm.parameters",
                    tagClass: R0.Class.UNIVERSAL,
                    type: R0.Type.NULL,
                    capture: "parameters",
                    optional: !0,
                    constructed: !1
                }]
            }, {
                name: "DigestInfo.digest",
                tagClass: R0.Class.UNIVERSAL,
                type: R0.Type.OCTETSTRING,
                constructed: !1,
                capture: "digest"
            }]
        },
        q95 = function(A) {
            var Q;
            if (A.algorithm in Z8.oids) Q = Z8.oids[A.algorithm];
            else {
                var B = Error("Unknown message digest algorithm.");
                throw B.algorithm = A.algorithm, B
            }
            var G = R0.oidToDer(Q).getBytes(),
                Z = R0.create(R0.Class.UNIVERSAL, R0.Type.SEQUENCE, !0, []),
                Y = R0.create(R0.Class.UNIVERSAL, R0.Type.SEQUENCE, !0, []);
            Y.value.push(R0.create(R0.Class.UNIVERSAL, R0.Type.OID, !1, G)), Y.value.push(R0.create(R0.Class.UNIVERSAL, R0.Type.NULL, !1, ""));
            var J = R0.create(R0.Class.UNIVERSAL, R0.Type.OCTETSTRING, !1, A.digest().getBytes());
            return Z.value.push(Y), Z.value.push(J), R0.toDer(Z).getBytes()
        },
        H42 = function(A, Q, B) {
            if (B) return A.modPow(Q.e, Q.n);
            if (!Q.p || !Q.q) return A.modPow(Q.d, Q.n);
            if (!Q.dP) Q.dP = Q.d.mod(Q.p.subtract(S5.ONE));
            if (!Q.dQ) Q.dQ = Q.d.mod(Q.q.subtract(S5.ONE));
            if (!Q.qInv) Q.qInv = Q.q.modInverse(Q.p);
            var G;
            do G = new S5(t9.util.bytesToHex(t9.random.getBytes(Q.n.bitLength() / 8)), 16); while (G.compareTo(Q.n) >= 0 || !G.gcd(Q.n).equals(S5.ONE));
            A = A.multiply(G.modPow(Q.e, Q.n)).mod(Q.n);
            var Z = A.mod(Q.p).modPow(Q.dP, Q.p),
                Y = A.mod(Q.q).modPow(Q.dQ, Q.q);
            while (Z.compareTo(Y) < 0) Z = Z.add(Q.p);
            var J = Z.subtract(Y).multiply(Q.qInv).mod(Q.p).multiply(Q.q).add(Y);
            return J = J.multiply(G.modInverse(Q.n)).mod(Q.n), J
        };
    Z8.rsa.encrypt = function(A, Q, B) {
        var G = B,
            Z, Y = Math.ceil(Q.n.bitLength() / 8);
        if (B !== !1 && B !== !0) G = B === 2, Z = D42(A, Q, B);
        else Z = t9.util.createBuffer(), Z.putBytes(A);
        var J = new S5(Z.toHex(), 16),
            X = H42(J, Q, G),
            I = X.toString(16),
            W = t9.util.createBuffer(),
            K = Y - Math.ceil(I.length / 2);
        while (K > 0) W.putByte(0), --K;
        return W.putBytes(t9.util.hexToBytes(I)), W.getBytes()
    };
    Z8.rsa.decrypt = function(A, Q, B, G) {
        var Z = Math.ceil(Q.n.bitLength() / 8);
        if (A.length !== Z) {
            var Y = Error("Encrypted message length is invalid.");
            throw Y.length = A.length, Y.expected = Z, Y
        }
        var J = new S5(t9.util.createBuffer(A).toHex(), 16);
        if (J.compareTo(Q.n) >= 0) throw Error("Encrypted message is invalid.");
        var X = H42(J, Q, B),
            I = X.toString(16),
            W = t9.util.createBuffer(),
            K = Z - Math.ceil(I.length / 2);
        while (K > 0) W.putByte(0), --K;
        if (W.putBytes(t9.util.hexToBytes(I)), G !== !1) return F51(W.getBytes(), Q, B);
        return W.getBytes()
    };
    Z8.rsa.createKeyPairGenerationState = function(A, Q, B) {
        if (typeof A === "string") A = parseInt(A, 10);
        A = A || 2048, B = B || {};
        var G = B.prng || t9.random,
            Z = {
                nextBytes: function(X) {
                    var I = G.getBytesSync(X.length);
                    for (var W = 0; W < X.length; ++W) X[W] = I.charCodeAt(W)
                }
            },
            Y = B.algorithm || "PRIMEINC",
            J;
        if (Y === "PRIMEINC") J = {
            algorithm: Y,
            state: 0,
            bits: A,
            rng: Z,
            eInt: Q || 65537,
            e: new S5(null),
            p: null,
            q: null,
            qBits: A >> 1,
            pBits: A - (A >> 1),
            pqState: 0,
            num: null,
            keys: null
        }, J.e.fromInt(J.eInt);
        else throw Error("Invalid key generation algorithm: " + Y);
        return J
    };
    Z8.rsa.stepKeyPairGenerationState = function(A, Q) {
        if (!("algorithm" in A)) A.algorithm = "PRIMEINC";
        var B = new S5(null);
        B.fromInt(30);
        var G = 0,
            Z = function(V, H) {
                return V | H
            },
            Y = +new Date,
            J, X = 0;
        while (A.keys === null && (Q <= 0 || X < Q)) {
            if (A.state === 0) {
                var I = A.p === null ? A.pBits : A.qBits,
                    W = I - 1;
                if (A.pqState === 0) {
                    if (A.num = new S5(I, A.rng), !A.num.testBit(W)) A.num.bitwiseTo(S5.ONE.shiftLeft(W), Z, A.num);
                    A.num.dAddOffset(31 - A.num.mod(B).byteValue(), 0), G = 0, ++A.pqState
                } else if (A.pqState === 1)
                    if (A.num.bitLength() > I) A.pqState = 0;
                    else if (A.num.isProbablePrime(L95(A.num.bitLength()))) ++A.pqState;
                else A.num.dAddOffset(E95[G++ % 8], 0);
                else if (A.pqState === 2) A.pqState = A.num.subtract(S5.ONE).gcd(A.e).compareTo(S5.ONE) === 0 ? 3 : 0;
                else if (A.pqState === 3) {
                    if (A.pqState = 0, A.p === null) A.p = A.num;
                    else A.q = A.num;
                    if (A.p !== null && A.q !== null) ++A.state;
                    A.num = null
                }
            } else if (A.state === 1) {
                if (A.p.compareTo(A.q) < 0) A.num = A.p, A.p = A.q, A.q = A.num;
                ++A.state
            } else if (A.state === 2) A.p1 = A.p.subtract(S5.ONE), A.q1 = A.q.subtract(S5.ONE), A.phi = A.p1.multiply(A.q1), ++A.state;
            else if (A.state === 3)
                if (A.phi.gcd(A.e).compareTo(S5.ONE) === 0) ++A.state;
                else A.p = null, A.q = null, A.state = 0;
            else if (A.state === 4)
                if (A.n = A.p.multiply(A.q), A.n.bitLength() === A.bits) ++A.state;
                else A.q = null, A.state = 0;
            else if (A.state === 5) {
                var K = A.e.modInverse(A.phi);
                A.keys = {
                    privateKey: Z8.rsa.setPrivateKey(A.n, A.e, K, A.p, A.q, K.mod(A.p1), K.mod(A.q1), A.q.modInverse(A.p)),
                    publicKey: Z8.rsa.setPublicKey(A.n, A.e)
                }
            }
            J = +new Date, X += J - Y, Y = J
        }
        return A.keys !== null
    };
    Z8.rsa.generateKeyPair = function(A, Q, B, G) {
        if (arguments.length === 1) {
            if (typeof A === "object") B = A, A = void 0;
            else if (typeof A === "function") G = A, A = void 0
        } else if (arguments.length === 2)
            if (typeof A === "number") {
                if (typeof Q === "function") G = Q, Q = void 0;
                else if (typeof Q !== "number") B = Q, Q = void 0
            } else B = A, G = Q, A = void 0, Q = void 0;
        else if (arguments.length === 3)
            if (typeof Q === "number") {
                if (typeof B === "function") G = B, B = void 0
            } else G = B, B = Q, Q = void 0;
        if (B = B || {}, A === void 0) A = B.bits || 2048;
        if (Q === void 0) Q = B.e || 65537;
        if (!t9.options.usePureJavaScript && !B.prng && A >= 256 && A <= 16384 && (Q === 65537 || Q === 3)) {
            if (G) {
                if (I42("generateKeyPair")) return YG0.generateKeyPair("rsa", {
                    modulusLength: A,
                    publicExponent: Q,
                    publicKeyEncoding: {
                        type: "spki",
                        format: "pem"
                    },
                    privateKeyEncoding: {
                        type: "pkcs8",
                        format: "pem"
                    }
                }, function(X, I, W) {
                    if (X) return G(X);
                    G(null, {
                        privateKey: Z8.privateKeyFromPem(W),
                        publicKey: Z8.publicKeyFromPem(I)
                    })
                });
                if (W42("generateKey") && W42("exportKey")) return kR.globalScope.crypto.subtle.generateKey({
                    name: "RSASSA-PKCS1-v1_5",
                    modulusLength: A,
                    publicExponent: V42(Q),
                    hash: {
                        name: "SHA-256"
                    }
                }, !0, ["sign", "verify"]).then(function(X) {
                    return kR.globalScope.crypto.subtle.exportKey("pkcs8", X.privateKey)
                }).then(void 0, function(X) {
                    G(X)
                }).then(function(X) {
                    if (X) {
                        var I = Z8.privateKeyFromAsn1(R0.fromDer(t9.util.createBuffer(X)));
                        G(null, {
                            privateKey: I,
                            publicKey: Z8.setRsaPublicKey(I.n, I.e)
                        })
                    }
                });
                if (K42("generateKey") && K42("exportKey")) {
                    var Z = kR.globalScope.msCrypto.subtle.generateKey({
                        name: "RSASSA-PKCS1-v1_5",
                        modulusLength: A,
                        publicExponent: V42(Q),
                        hash: {
                            name: "SHA-256"
                        }
                    }, !0, ["sign", "verify"]);
                    Z.oncomplete = function(X) {
                        var I = X.target.result,
                            W = kR.globalScope.msCrypto.subtle.exportKey("pkcs8", I.privateKey);
                        W.oncomplete = function(K) {
                            var V = K.target.result,
                                H = Z8.privateKeyFromAsn1(R0.fromDer(t9.util.createBuffer(V)));
                            G(null, {
                                privateKey: H,
                                publicKey: Z8.setRsaPublicKey(H.n, H.e)
                            })
                        }, W.onerror = function(K) {
                            G(K)
                        }
                    }, Z.onerror = function(X) {
                        G(X)
                    };
                    return
                }
            } else if (I42("generateKeyPairSync")) {
                var Y = YG0.generateKeyPairSync("rsa", {
                    modulusLength: A,
                    publicExponent: Q,
                    publicKeyEncoding: {
                        type: "spki",
                        format: "pem"
                    },
                    privateKeyEncoding: {
                        type: "pkcs8",
                        format: "pem"
                    }
                });
                return {
                    privateKey: Z8.privateKeyFromPem(Y.privateKey),
                    publicKey: Z8.publicKeyFromPem(Y.publicKey)
                }
            }
        }
        var J = Z8.rsa.createKeyPairGenerationState(A, Q, B);
        if (!G) return Z8.rsa.stepKeyPairGenerationState(J, 0), J.keys;
        N95(J, B, G)
    };
    Z8.setRsaPublicKey = Z8.rsa.setPublicKey = function(A, Q) {
        var B = {
            n: A,
            e: Q
        };
        return B.encrypt = function(G, Z, Y) {
            if (typeof Z === "string") Z = Z.toUpperCase();
            else if (Z === void 0) Z = "RSAES-PKCS1-V1_5";
            if (Z === "RSAES-PKCS1-V1_5") Z = {
                encode: function(X, I, W) {
                    return D42(X, I, 2).getBytes()
                }
            };
            else if (Z === "RSA-OAEP" || Z === "RSAES-OAEP") Z = {
                encode: function(X, I) {
                    return t9.pkcs1.encode_rsa_oaep(I, X, Y)
                }
            };
            else if (["RAW", "NONE", "NULL", null].indexOf(Z) !== -1) Z = {
                encode: function(X) {
                    return X
                }
            };
            else if (typeof Z === "string") throw Error('Unsupported encryption scheme: "' + Z + '".');
            var J = Z.encode(G, B, !0);
            return Z8.rsa.encrypt(J, B, !0)
        }, B.verify = function(G, Z, Y, J) {
            if (typeof Y === "string") Y = Y.toUpperCase();
            else if (Y === void 0) Y = "RSASSA-PKCS1-V1_5";
            if (J === void 0) J = {
                _parseAllDigestBytes: !0
            };
            if (!("_parseAllDigestBytes" in J)) J._parseAllDigestBytes = !0;
            if (Y === "RSASSA-PKCS1-V1_5") Y = {
                verify: function(I, W) {
                    W = F51(W, B, !0);
                    var K = R0.fromDer(W, {
                            parseAllBytes: J._parseAllDigestBytes
                        }),
                        V = {},
                        H = [];
                    if (!R0.validate(K, w95, V, H)) {
                        var D = Error("ASN.1 object does not contain a valid RSASSA-PKCS1-v1_5 DigestInfo value.");
                        throw D.errors = H, D
                    }
                    var F = R0.derToOid(V.algorithmIdentifier);
                    if (!(F === t9.oids.md2 || F === t9.oids.md5 || F === t9.oids.sha1 || F === t9.oids.sha224 || F === t9.oids.sha256 || F === t9.oids.sha384 || F === t9.oids.sha512 || F === t9.oids["sha512-224"] || F === t9.oids["sha512-256"])) {
                        var D = Error("Unknown RSASSA-PKCS1-v1_5 DigestAlgorithm identifier.");
                        throw D.oid = F, D
                    }
                    if (F === t9.oids.md2 || F === t9.oids.md5) {
                        if (!("parameters" in V)) throw Error("ASN.1 object does not contain a valid RSASSA-PKCS1-v1_5 DigestInfo value. Missing algorithm identifer NULL parameters.")
                    }
                    return I === V.digest
                }
            };
            else if (Y === "NONE" || Y === "NULL" || Y === null) Y = {
                verify: function(I, W) {
                    return W = F51(W, B, !0), I === W
                }
            };
            var X = Z8.rsa.decrypt(Z, B, !0, !1);
            return Y.verify(G, X, B.n.bitLength())
        }, B
    };
    Z8.setRsaPrivateKey = Z8.rsa.setPrivateKey = function(A, Q, B, G, Z, Y, J, X) {
        var I = {
            n: A,
            e: Q,
            d: B,
            p: G,
            q: Z,
            dP: Y,
            dQ: J,
            qInv: X
        };
        return I.decrypt = function(W, K, V) {
            if (typeof K === "string") K = K.toUpperCase();
            else if (K === void 0) K = "RSAES-PKCS1-V1_5";
            var H = Z8.rsa.decrypt(W, I, !1, !1);
            if (K === "RSAES-PKCS1-V1_5") K = {
                decode: F51
            };
            else if (K === "RSA-OAEP" || K === "RSAES-OAEP") K = {
                decode: function(D, F) {
                    return t9.pkcs1.decode_rsa_oaep(F, D, V)
                }
            };
            else if (["RAW", "NONE", "NULL", null].indexOf(K) !== -1) K = {
                decode: function(D) {
                    return D
                }
            };
            else throw Error('Unsupported encryption scheme: "' + K + '".');
            return K.decode(H, I, !1)
        }, I.sign = function(W, K) {
            var V = !1;
            if (typeof K === "string") K = K.toUpperCase();
            if (K === void 0 || K === "RSASSA-PKCS1-V1_5") K = {
                encode: q95
            }, V = 1;
            else if (K === "NONE" || K === "NULL" || K === null) K = {
                encode: function() {
                    return W
                }
            }, V = 1;
            var H = K.encode(W, I.n.bitLength());
            return Z8.rsa.encrypt(H, I, V)
        }, I
    };
    Z8.wrapRsaPrivateKey = function(A) {
        return R0.create(R0.Class.UNIVERSAL, R0.Type.SEQUENCE, !0, [R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, R0.integerToDer(0).getBytes()), R0.create(R0.Class.UNIVERSAL, R0.Type.SEQUENCE, !0, [R0.create(R0.Class.UNIVERSAL, R0.Type.OID, !1, R0.oidToDer(Z8.oids.rsaEncryption).getBytes()), R0.create(R0.Class.UNIVERSAL, R0.Type.NULL, !1, "")]), R0.create(R0.Class.UNIVERSAL, R0.Type.OCTETSTRING, !1, R0.toDer(A).getBytes())])
    };
    Z8.privateKeyFromAsn1 = function(A) {
        var Q = {},
            B = [];
        if (R0.validate(A, z95, Q, B)) A = R0.fromDer(t9.util.createBuffer(Q.privateKey));
        if (Q = {}, B = [], !R0.validate(A, C95, Q, B)) {
            var G = Error("Cannot read private key. ASN.1 object does not contain an RSAPrivateKey.");
            throw G.errors = B, G
        }
        var Z, Y, J, X, I, W, K, V;
        return Z = t9.util.createBuffer(Q.privateKeyModulus).toHex(), Y = t9.util.createBuffer(Q.privateKeyPublicExponent).toHex(), J = t9.util.createBuffer(Q.privateKeyPrivateExponent).toHex(), X = t9.util.createBuffer(Q.privateKeyPrime1).toHex(), I = t9.util.createBuffer(Q.privateKeyPrime2).toHex(), W = t9.util.createBuffer(Q.privateKeyExponent1).toHex(), K = t9.util.createBuffer(Q.privateKeyExponent2).toHex(), V = t9.util.createBuffer(Q.privateKeyCoefficient).toHex(), Z8.setRsaPrivateKey(new S5(Z, 16), new S5(Y, 16), new S5(J, 16), new S5(X, 16), new S5(I, 16), new S5(W, 16), new S5(K, 16), new S5(V, 16))
    };
    Z8.privateKeyToAsn1 = Z8.privateKeyToRSAPrivateKey = function(A) {
        return R0.create(R0.Class.UNIVERSAL, R0.Type.SEQUENCE, !0, [R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, R0.integerToDer(0).getBytes()), R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, Ok(A.n)), R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, Ok(A.e)), R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, Ok(A.d)), R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, Ok(A.p)), R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, Ok(A.q)), R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, Ok(A.dP)), R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, Ok(A.dQ)), R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, Ok(A.qInv))])
    };
    Z8.publicKeyFromAsn1 = function(A) {
        var Q = {},
            B = [];
        if (R0.validate(A, U95, Q, B)) {
            var G = R0.derToOid(Q.publicKeyOid);
            if (G !== Z8.oids.rsaEncryption) {
                var Z = Error("Cannot read public key. Unknown OID.");
                throw Z.oid = G, Z
            }
            A = Q.rsaPublicKey
        }
        if (B = [], !R0.validate(A, $95, Q, B)) {
            var Z = Error("Cannot read public key. ASN.1 object does not contain an RSAPublicKey.");
            throw Z.errors = B, Z
        }
        var Y = t9.util.createBuffer(Q.publicKeyModulus).toHex(),
            J = t9.util.createBuffer(Q.publicKeyExponent).toHex();
        return Z8.setRsaPublicKey(new S5(Y, 16), new S5(J, 16))
    };
    Z8.publicKeyToAsn1 = Z8.publicKeyToSubjectPublicKeyInfo = function(A) {
        return R0.create(R0.Class.UNIVERSAL, R0.Type.SEQUENCE, !0, [R0.create(R0.Class.UNIVERSAL, R0.Type.SEQUENCE, !0, [R0.create(R0.Class.UNIVERSAL, R0.Type.OID, !1, R0.oidToDer(Z8.oids.rsaEncryption).getBytes()), R0.create(R0.Class.UNIVERSAL, R0.Type.NULL, !1, "")]), R0.create(R0.Class.UNIVERSAL, R0.Type.BITSTRING, !1, [Z8.publicKeyToRSAPublicKey(A)])])
    };
    Z8.publicKeyToRSAPublicKey = function(A) {
        return R0.create(R0.Class.UNIVERSAL, R0.Type.SEQUENCE, !0, [R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, Ok(A.n)), R0.create(R0.Class.UNIVERSAL, R0.Type.INTEGER, !1, Ok(A.e))])
    };

    function D42(A, Q, B) {
        var G = t9.util.createBuffer(),
            Z = Math.ceil(Q.n.bitLength() / 8);
        if (A.length > Z - 11) {
            var Y = Error("Message is too long for PKCS#1 v1.5 padding.");
            throw Y.length = A.length, Y.max = Z - 11, Y
        }
        G.putByte(0), G.putByte(B);
        var J = Z - 3 - A.length,
            X;
        if (B === 0 || B === 1) {
            X = B === 0 ? 0 : 255;
            for (var I = 0; I < J; ++I) G.putByte(X)
        } else
            while (J > 0) {
                var W = 0,
                    K = t9.random.getBytes(J);
                for (var I = 0; I < J; ++I)
                    if (X = K.charCodeAt(I), X === 0) ++W;
                    else G.putByte(X);
                J = W
            }
        return G.putByte(0), G.putBytes(A), G
    }

    function F51(A, Q, B, G) {
        var Z = Math.ceil(Q.n.bitLength() / 8),
            Y = t9.util.createBuffer(A),
            J = Y.getByte(),
            X = Y.getByte();
        if (J !== 0 || B && X !== 0 && X !== 1 || !B && X != 2 || B && X === 0 && typeof G > "u") throw Error("Encryption block is invalid.");
        var I = 0;
        if (X === 0) {
            I = Z - 3 - G;
            for (var W = 0; W < I; ++W)
                if (Y.getByte() !== 0) throw Error("Encryption block is invalid.")
        } else if (X === 1) {
            I = 0;
            while (Y.length() > 1) {
                if (Y.getByte() !== 255) {
                    --Y.read;
                    break
                }++I
            }
        } else if (X === 2) {
            I = 0;
            while (Y.length() > 1) {
                if (Y.getByte() === 0) {
                    --Y.read;
                    break
                }++I
            }
        }
        var K = Y.getByte();
        if (K !== 0 || I !== Z - 3 - Y.length()) throw Error("Encryption block is invalid.");
        return Y.getBytes()
    }

    function N95(A, Q, B) {
        if (typeof Q === "function") B = Q, Q = {};
        Q = Q || {};
        var G = {
            algorithm: {
                name: Q.algorithm || "PRIMEINC",
                options: {
                    workers: Q.workers || 2,
                    workLoad: Q.workLoad || 100,
                    workerScript: Q.workerScript
                }
            }
        };
        if ("prng" in Q) G.prng = Q.prng;
        Z();

        function Z() {
            Y(A.pBits, function(X, I) {
                if (X) return B(X);
                if (A.p = I, A.q !== null) return J(X, A.q);
                Y(A.qBits, J)
            })
        }

        function Y(X, I) {
            t9.prime.generateProbablePrime(X, G, I)
        }

        function J(X, I) {
            if (X) return B(X);
            if (A.q = I, A.p.compareTo(A.q) < 0) {
                var W = A.p;
                A.p = A.q, A.q = W
            }
            if (A.p.subtract(S5.ONE).gcd(A.e).compareTo(S5.ONE) !== 0) {
                A.p = null, Z();
                return
            }
            if (A.q.subtract(S5.ONE).gcd(A.e).compareTo(S5.ONE) !== 0) {
                A.q = null, Y(A.qBits, J);
                return
            }
            if (A.p1 = A.p.subtract(S5.ONE), A.q1 = A.q.subtract(S5.ONE), A.phi = A.p1.multiply(A.q1), A.phi.gcd(A.e).compareTo(S5.ONE) !== 0) {
                A.p = A.q = null, Z();
                return
            }
            if (A.n = A.p.multiply(A.q), A.n.bitLength() !== A.bits) {
                A.q = null, Y(A.qBits, J);
                return
            }
            var K = A.e.modInverse(A.phi);
            A.keys = {
                privateKey: Z8.rsa.setPrivateKey(A.n, A.e, K, A.p, A.q, K.mod(A.p1), K.mod(A.q1), A.q.modInverse(A.p)),
                publicKey: Z8.rsa.setPublicKey(A.n, A.e)
            }, B(null, A.keys)
        }
    }

    function Ok(A) {
        var Q = A.toString(16);
        if (Q[0] >= "8") Q = "00" + Q;
        var B = t9.util.hexToBytes(Q);
        if (B.length > 1 && (B.charCodeAt(0) === 0 && (B.charCodeAt(1) & 128) === 0 || B.charCodeAt(0) === 255 && (B.charCodeAt(1) & 128) === 128)) return B.substr(1);
        return B
    }

    function L95(A) {
        if (A <= 100) return 27;
        if (A <= 150) return 18;
        if (A <= 200) return 15;
        if (A <= 250) return 12;
        if (A <= 300) return 9;
        if (A <= 350) return 8;
        if (A <= 400) return 7;
        if (A <= 500) return 6;
        if (A <= 600) return 5;
        if (A <= 800) return 4;
        if (A <= 1250) return 3;
        return 2
    }

    function I42(A) {
        return t9.util.isNodejs && typeof YG0[A] === "function"
    }

    function W42(A) {
        return typeof kR.globalScope < "u" && typeof kR.globalScope.crypto === "object" && typeof kR.globalScope.crypto.subtle === "object" && typeof kR.globalScope.crypto.subtle[A] === "function"
    }

    function K42(A) {
        return typeof kR.globalScope < "u" && typeof kR.globalScope.msCrypto === "object" && typeof kR.globalScope.msCrypto.subtle === "object" && typeof kR.globalScope.msCrypto.subtle[A] === "function"
    }

    function V42(A) {
        var Q = t9.util.hexToBytes(A.toString(16)),
            B = new Uint8Array(Q.length);
        for (var G = 0; G < Q.length; ++G) B[G] = Q.charCodeAt(G);
        return B
    }
});
