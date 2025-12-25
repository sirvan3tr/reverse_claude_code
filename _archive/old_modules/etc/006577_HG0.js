var HG0 = U((B3Z, x42) => {
    var PY = d8();
    UP();
    uWA();
    ea();
    IG0();
    XG0();
    yR();
    XPA();
    cWA();
    U7();
    U51();
    var {
        asn1: y1,
        pki: Q5
    } = PY, WPA = x42.exports = PY.pkcs12 = PY.pkcs12 || {}, S42 = {
        name: "ContentInfo",
        tagClass: y1.Class.UNIVERSAL,
        type: y1.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "ContentInfo.contentType",
            tagClass: y1.Class.UNIVERSAL,
            type: y1.Type.OID,
            constructed: !1,
            capture: "contentType"
        }, {
            name: "ContentInfo.content",
            tagClass: y1.Class.CONTEXT_SPECIFIC,
            constructed: !0,
            captureAsn1: "content"
        }]
    }, h95 = {
        name: "PFX",
        tagClass: y1.Class.UNIVERSAL,
        type: y1.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "PFX.version",
            tagClass: y1.Class.UNIVERSAL,
            type: y1.Type.INTEGER,
            constructed: !1,
            capture: "version"
        }, S42, {
            name: "PFX.macData",
            tagClass: y1.Class.UNIVERSAL,
            type: y1.Type.SEQUENCE,
            constructed: !0,
            optional: !0,
            captureAsn1: "mac",
            value: [{
                name: "PFX.macData.mac",
                tagClass: y1.Class.UNIVERSAL,
                type: y1.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "PFX.macData.mac.digestAlgorithm",
                    tagClass: y1.Class.UNIVERSAL,
                    type: y1.Type.SEQUENCE,
                    constructed: !0,
                    value: [{
                        name: "PFX.macData.mac.digestAlgorithm.algorithm",
                        tagClass: y1.Class.UNIVERSAL,
                        type: y1.Type.OID,
                        constructed: !1,
                        capture: "macAlgorithm"
                    }, {
                        name: "PFX.macData.mac.digestAlgorithm.parameters",
                        tagClass: y1.Class.UNIVERSAL,
                        captureAsn1: "macAlgorithmParameters"
                    }]
                }, {
                    name: "PFX.macData.mac.digest",
                    tagClass: y1.Class.UNIVERSAL,
                    type: y1.Type.OCTETSTRING,
                    constructed: !1,
                    capture: "macDigest"
                }]
            }, {
                name: "PFX.macData.macSalt",
                tagClass: y1.Class.UNIVERSAL,
                type: y1.Type.OCTETSTRING,
                constructed: !1,
                capture: "macSalt"
            }, {
                name: "PFX.macData.iterations",
                tagClass: y1.Class.UNIVERSAL,
                type: y1.Type.INTEGER,
                constructed: !1,
                optional: !0,
                capture: "macIterations"
            }]
        }]
    }, g95 = {
        name: "SafeBag",
        tagClass: y1.Class.UNIVERSAL,
        type: y1.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "SafeBag.bagId",
            tagClass: y1.Class.UNIVERSAL,
            type: y1.Type.OID,
            constructed: !1,
            capture: "bagId"
        }, {
            name: "SafeBag.bagValue",
            tagClass: y1.Class.CONTEXT_SPECIFIC,
            constructed: !0,
            captureAsn1: "bagValue"
        }, {
            name: "SafeBag.bagAttributes",
            tagClass: y1.Class.UNIVERSAL,
            type: y1.Type.SET,
            constructed: !0,
            optional: !0,
            capture: "bagAttributes"
        }]
    }, u95 = {
        name: "Attribute",
        tagClass: y1.Class.UNIVERSAL,
        type: y1.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "Attribute.attrId",
            tagClass: y1.Class.UNIVERSAL,
            type: y1.Type.OID,
            constructed: !1,
            capture: "oid"
        }, {
            name: "Attribute.attrValues",
            tagClass: y1.Class.UNIVERSAL,
            type: y1.Type.SET,
            constructed: !0,
            capture: "values"
        }]
    }, m95 = {
        name: "CertBag",
        tagClass: y1.Class.UNIVERSAL,
        type: y1.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "CertBag.certId",
            tagClass: y1.Class.UNIVERSAL,
            type: y1.Type.OID,
            constructed: !1,
            capture: "certId"
        }, {
            name: "CertBag.certValue",
            tagClass: y1.Class.CONTEXT_SPECIFIC,
            constructed: !0,
            value: [{
                name: "CertBag.certValue[0]",
                tagClass: y1.Class.UNIVERSAL,
                type: y1.Class.OCTETSTRING,
                constructed: !1,
                capture: "cert"
            }]
        }]
    };

    function IPA(A, Q, B, G) {
        var Z = [];
        for (var Y = 0; Y < A.length; Y++)
            for (var J = 0; J < A[Y].safeBags.length; J++) {
                var X = A[Y].safeBags[J];
                if (G !== void 0 && X.type !== G) continue;
                if (Q === null) {
                    Z.push(X);
                    continue
                }
                if (X.attributes[Q] !== void 0 && X.attributes[Q].indexOf(B) >= 0) Z.push(X)
            }
        return Z
    }
    WPA.pkcs12FromAsn1 = function(A, Q, B) {
        if (typeof Q === "string") B = Q, Q = !0;
        else if (Q === void 0) Q = !0;
        var G = {},
            Z = [];
        if (!y1.validate(A, h95, G, Z)) {
            var Y = Error("Cannot read PKCS#12 PFX. ASN.1 object is not an PKCS#12 PFX.");
            throw Y.errors = Y, Y
        }
        var J = {
            version: G.version.charCodeAt(0),
            safeContents: [],
            getBags: function(z) {
                var $ = {},
                    L;
                if ("localKeyId" in z) L = z.localKeyId;
                else if ("localKeyIdHex" in z) L = PY.util.hexToBytes(z.localKeyIdHex);
                if (L === void 0 && !("friendlyName" in z) && "bagType" in z) $[z.bagType] = IPA(J.safeContents, null, null, z.bagType);
                if (L !== void 0) $.localKeyId = IPA(J.safeContents, "localKeyId", L, z.bagType);
                if ("friendlyName" in z) $.friendlyName = IPA(J.safeContents, "friendlyName", z.friendlyName, z.bagType);
                return $
            },
            getBagsByFriendlyName: function(z, $) {
                return IPA(J.safeContents, "friendlyName", z, $)
            },
            getBagsByLocalKeyId: function(z, $) {
                return IPA(J.safeContents, "localKeyId", z, $)
            }
        };
        if (G.version.charCodeAt(0) !== 3) {
            var Y = Error("PKCS#12 PFX of version other than 3 not supported.");
            throw Y.version = G.version.charCodeAt(0), Y
        }
        if (y1.derToOid(G.contentType) !== Q5.oids.data) {
            var Y = Error("Only PKCS#12 PFX in password integrity mode supported.");
            throw Y.oid = y1.derToOid(G.contentType), Y
        }
        var X = G.content.value[0];
        if (X.tagClass !== y1.Class.UNIVERSAL || X.type !== y1.Type.OCTETSTRING) throw Error("PKCS#12 authSafe content data is not an OCTET STRING.");
        if (X = VG0(X), G.mac) {
            var I = null,
                W = 0,
                K = y1.derToOid(G.macAlgorithm);
            switch (K) {
                case Q5.oids.sha1:
                    I = PY.md.sha1.create(), W = 20;
                    break;
                case Q5.oids.sha256:
                    I = PY.md.sha256.create(), W = 32;
                    break;
                case Q5.oids.sha384:
                    I = PY.md.sha384.create(), W = 48;
                    break;
                case Q5.oids.sha512:
                    I = PY.md.sha512.create(), W = 64;
                    break;
                case Q5.oids.md5:
                    I = PY.md.md5.create(), W = 16;
                    break
            }
            if (I === null) throw Error("PKCS#12 uses unsupported MAC algorithm: " + K);
            var V = new PY.util.ByteBuffer(G.macSalt),
                H = "macIterations" in G ? parseInt(PY.util.bytesToHex(G.macIterations), 16) : 1,
                D = WPA.generateKey(B, V, 3, H, W, I),
                F = PY.hmac.create();
            F.start(I, D), F.update(X.value);
            var E = F.getMac();
            if (E.getBytes() !== G.macDigest) throw Error("PKCS#12 MAC could not be verified. Invalid password?")
        }
        return d95(J, X.value, Q, B), J
    };

    function VG0(A) {
        if (A.composed || A.constructed) {
            var Q = PY.util.createBuffer();
            for (var B = 0; B < A.value.length; ++B) Q.putBytes(A.value[B].value);
            A.composed = A.constructed = !1, A.value = Q.getBytes()
        }
        return A
    }

    function d95(A, Q, B, G) {
        if (Q = y1.fromDer(Q, B), Q.tagClass !== y1.Class.UNIVERSAL || Q.type !== y1.Type.SEQUENCE || Q.constructed !== !0) throw Error("PKCS#12 AuthenticatedSafe expected to be a SEQUENCE OF ContentInfo");
        for (var Z = 0; Z < Q.value.length; Z++) {
            var Y = Q.value[Z],
                J = {},
                X = [];
            if (!y1.validate(Y, S42, J, X)) {
                var I = Error("Cannot read ContentInfo.");
                throw I.errors = X, I
            }
            var W = {
                    encrypted: !1
                },
                K = null,
                V = J.content.value[0];
            switch (y1.derToOid(J.contentType)) {
                case Q5.oids.data:
                    if (V.tagClass !== y1.Class.UNIVERSAL || V.type !== y1.Type.OCTETSTRING) throw Error("PKCS#12 SafeContents Data is not an OCTET STRING.");
                    K = VG0(V).value;
                    break;
                case Q5.oids.encryptedData:
                    K = p95(V, G), W.encrypted = !0;
                    break;
                default:
                    var I = Error("Unsupported PKCS#12 contentType.");
                    throw I.contentType = y1.derToOid(J.contentType), I
            }
            W.safeBags = c95(K, B, G), A.safeContents.push(W)
        }
    }

    function p95(A, Q) {
        var B = {},
            G = [];
        if (!y1.validate(A, PY.pkcs7.asn1.encryptedDataValidator, B, G)) {
            var Z = Error("Cannot read EncryptedContentInfo.");
            throw Z.errors = G, Z
        }
        var Y = y1.derToOid(B.contentType);
        if (Y !== Q5.oids.data) {
            var Z = Error("PKCS#12 EncryptedContentInfo ContentType is not Data.");
            throw Z.oid = Y, Z
        }
        Y = y1.derToOid(B.encAlgorithm);
        var J = Q5.pbe.getCipher(Y, B.encParameter, Q),
            X = VG0(B.encryptedContentAsn1),
            I = PY.util.createBuffer(X.value);
        if (J.update(I), !J.finish()) throw Error("Failed to decrypt PKCS#12 SafeContents.");
        return J.output.getBytes()
    }

    function c95(A, Q, B) {
        if (!Q && A.length === 0) return [];
        if (A = y1.fromDer(A, Q), A.tagClass !== y1.Class.UNIVERSAL || A.type !== y1.Type.SEQUENCE || A.constructed !== !0) throw Error("PKCS#12 SafeContents expected to be a SEQUENCE OF SafeBag.");
        var G = [];
        for (var Z = 0; Z < A.value.length; Z++) {
            var Y = A.value[Z],
                J = {},
                X = [];
            if (!y1.validate(Y, g95, J, X)) {
                var I = Error("Cannot read SafeBag.");
                throw I.errors = X, I
            }
            var W = {
                type: y1.derToOid(J.bagId),
                attributes: l95(J.bagAttributes)
            };
            G.push(W);
            var K, V, H = J.bagValue.value[0];
            switch (W.type) {
                case Q5.oids.pkcs8ShroudedKeyBag:
                    if (H = Q5.decryptPrivateKeyInfo(H, B), H === null) throw Error("Unable to decrypt PKCS#8 ShroudedKeyBag, wrong password?");
                case Q5.oids.keyBag:
                    try {
                        W.key = Q5.privateKeyFromAsn1(H)
                    } catch (F) {
                        W.key = null, W.asn1 = H
                    }
                    continue;
                case Q5.oids.certBag:
                    K = m95, V = function() {
                        if (y1.derToOid(J.certId) !== Q5.oids.x509Certificate) {
                            var F = Error("Unsupported certificate type, only X.509 supported.");
                            throw F.oid = y1.derToOid(J.certId), F
                        }
                        var E = y1.fromDer(J.cert, Q);
                        try {
                            W.cert = Q5.certificateFromAsn1(E, !0)
                        } catch (z) {
                            W.cert = null, W.asn1 = E
                        }
                    };
                    break;
                default:
                    var I = Error("Unsupported PKCS#12 SafeBag type.");
                    throw I.oid = W.type, I
            }
            if (K !== void 0 && !y1.validate(H, K, J, X)) {
                var I = Error("Cannot read PKCS#12 " + K.name);
                throw I.errors = X, I
            }
            V()
        }
        return G
    }

    function l95(A) {
        var Q = {};
        if (A !== void 0)
            for (var B = 0; B < A.length; ++B) {
                var G = {},
                    Z = [];
                if (!y1.validate(A[B], u95, G, Z)) {
                    var Y = Error("Cannot read PKCS#12 BagAttribute.");
                    throw Y.errors = Z, Y
                }
                var J = y1.derToOid(G.oid);
                if (Q5.oids[J] === void 0) continue;
                Q[Q5.oids[J]] = [];
                for (var X = 0; X < G.values.length; ++X) Q[Q5.oids[J]].push(G.values[X].value)
            }
        return Q
    }
    WPA.toPkcs12Asn1 = function(A, Q, B, G) {
        if (G = G || {}, G.saltSize = G.saltSize || 8, G.count = G.count || 2048, G.algorithm = G.algorithm || G.encAlgorithm || "aes128", !("useMac" in G)) G.useMac = !0;
        if (!("localKeyId" in G)) G.localKeyId = null;
        if (!("generateLocalKeyId" in G)) G.generateLocalKeyId = !0;
        var Z = G.localKeyId,
            Y;
        if (Z !== null) Z = PY.util.hexToBytes(Z);
        else if (G.generateLocalKeyId)
            if (Q) {
                var J = PY.util.isArray(Q) ? Q[0] : Q;
                if (typeof J === "string") J = Q5.certificateFromPem(J);
                var X = PY.md.sha1.create();
                X.update(y1.toDer(Q5.certificateToAsn1(J)).getBytes()), Z = X.digest().getBytes()
            } else Z = PY.random.getBytes(20);
        var I = [];
        if (Z !== null) I.push(y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OID, !1, y1.oidToDer(Q5.oids.localKeyId).getBytes()), y1.create(y1.Class.UNIVERSAL, y1.Type.SET, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OCTETSTRING, !1, Z)])]));
        if ("friendlyName" in G) I.push(y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OID, !1, y1.oidToDer(Q5.oids.friendlyName).getBytes()), y1.create(y1.Class.UNIVERSAL, y1.Type.SET, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.BMPSTRING, !1, G.friendlyName)])]));
        if (I.length > 0) Y = y1.create(y1.Class.UNIVERSAL, y1.Type.SET, !0, I);
        var W = [],
            K = [];
        if (Q !== null)
            if (PY.util.isArray(Q)) K = Q;
            else K = [Q];
        var V = [];
        for (var H = 0; H < K.length; ++H) {
            if (Q = K[H], typeof Q === "string") Q = Q5.certificateFromPem(Q);
            var D = H === 0 ? Y : void 0,
                F = Q5.certificateToAsn1(Q),
                E = y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OID, !1, y1.oidToDer(Q5.oids.certBag).getBytes()), y1.create(y1.Class.CONTEXT_SPECIFIC, 0, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OID, !1, y1.oidToDer(Q5.oids.x509Certificate).getBytes()), y1.create(y1.Class.CONTEXT_SPECIFIC, 0, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OCTETSTRING, !1, y1.toDer(F).getBytes())])])]), D]);
            V.push(E)
        }
        if (V.length > 0) {
            var z = y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, V),
                $ = y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OID, !1, y1.oidToDer(Q5.oids.data).getBytes()), y1.create(y1.Class.CONTEXT_SPECIFIC, 0, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OCTETSTRING, !1, y1.toDer(z).getBytes())])]);
            W.push($)
        }
        var L = null;
        if (A !== null) {
            var N = Q5.wrapRsaPrivateKey(Q5.privateKeyToAsn1(A));
            if (B === null) L = y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OID, !1, y1.oidToDer(Q5.oids.keyBag).getBytes()), y1.create(y1.Class.CONTEXT_SPECIFIC, 0, !0, [N]), Y]);
            else L = y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OID, !1, y1.oidToDer(Q5.oids.pkcs8ShroudedKeyBag).getBytes()), y1.create(y1.Class.CONTEXT_SPECIFIC, 0, !0, [Q5.encryptPrivateKeyInfo(N, B, G)]), Y]);
            var M = y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [L]),
                R = y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OID, !1, y1.oidToDer(Q5.oids.data).getBytes()), y1.create(y1.Class.CONTEXT_SPECIFIC, 0, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OCTETSTRING, !1, y1.toDer(M).getBytes())])]);
            W.push(R)
        }
        var j = y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, W),
            P;
        if (G.useMac) {
            var X = PY.md.sha1.create(),
                b = new PY.util.ByteBuffer(PY.random.getBytes(G.saltSize)),
                S = G.count,
                A = WPA.generateKey(B, b, 3, S, 20),
                u = PY.hmac.create();
            u.start(X, A), u.update(y1.toDer(j).getBytes());
            var g = u.getMac();
            P = y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OID, !1, y1.oidToDer(Q5.oids.sha1).getBytes()), y1.create(y1.Class.UNIVERSAL, y1.Type.NULL, !1, "")]), y1.create(y1.Class.UNIVERSAL, y1.Type.OCTETSTRING, !1, g.getBytes())]), y1.create(y1.Class.UNIVERSAL, y1.Type.OCTETSTRING, !1, b.getBytes()), y1.create(y1.Class.UNIVERSAL, y1.Type.INTEGER, !1, y1.integerToDer(S).getBytes())])
        }
        return y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.INTEGER, !1, y1.integerToDer(3).getBytes()), y1.create(y1.Class.UNIVERSAL, y1.Type.SEQUENCE, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OID, !1, y1.oidToDer(Q5.oids.data).getBytes()), y1.create(y1.Class.CONTEXT_SPECIFIC, 0, !0, [y1.create(y1.Class.UNIVERSAL, y1.Type.OCTETSTRING, !1, y1.toDer(j).getBytes())])]), P])
    };
    WPA.generateKey = PY.pbe.generatePkcs12Key
});
