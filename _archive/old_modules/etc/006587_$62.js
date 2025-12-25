var $62 = U((H3Z, C62) => {
    var sB = d8();
    ta();
    UP();
    ZPA();
    ea();
    Z2A();
    IG0();
    yR();
    U7();
    U51();
    var l1 = sB.asn1,
        $$ = C62.exports = sB.pkcs7 = sB.pkcs7 || {};
    $$.messageFromPem = function(A) {
        var Q = sB.pem.decode(A)[0];
        if (Q.type !== "PKCS7") {
            var B = Error('Could not convert PKCS#7 message from PEM; PEM header type is not "PKCS#7".');
            throw B.headerType = Q.type, B
        }
        if (Q.procType && Q.procType.type === "ENCRYPTED") throw Error("Could not convert PKCS#7 message from PEM; PEM is encrypted.");
        var G = l1.fromDer(Q.body);
        return $$.messageFromAsn1(G)
    };
    $$.messageToPem = function(A, Q) {
        var B = {
            type: "PKCS7",
            body: l1.toDer(A.toAsn1()).getBytes()
        };
        return sB.pem.encode(B, {
            maxline: Q
        })
    };
    $$.messageFromAsn1 = function(A) {
        var Q = {},
            B = [];
        if (!l1.validate(A, $$.asn1.contentInfoValidator, Q, B)) {
            var G = Error("Cannot read PKCS#7 message. ASN.1 object is not an PKCS#7 ContentInfo.");
            throw G.errors = B, G
        }
        var Z = l1.derToOid(Q.contentType),
            Y;
        switch (Z) {
            case sB.pki.oids.envelopedData:
                Y = $$.createEnvelopedData();
                break;
            case sB.pki.oids.encryptedData:
                Y = $$.createEncryptedData();
                break;
            case sB.pki.oids.signedData:
                Y = $$.createSignedData();
                break;
            default:
                throw Error("Cannot read PKCS#7 message. ContentType with OID " + Z + " is not (yet) supported.")
        }
        return Y.fromAsn1(Q.content.value[0]), Y
    };
    $$.createSignedData = function() {
        var A = null;
        return A = {
            type: sB.pki.oids.signedData,
            version: 1,
            certificates: [],
            crls: [],
            signers: [],
            digestAlgorithmIdentifiers: [],
            contentInfo: null,
            signerInfos: [],
            fromAsn1: function(G) {
                if (fG0(A, G, $$.asn1.signedDataValidator), A.certificates = [], A.crls = [], A.digestAlgorithmIdentifiers = [], A.contentInfo = null, A.signerInfos = [], A.rawCapture.certificates) {
                    var Z = A.rawCapture.certificates.value;
                    for (var Y = 0; Y < Z.length; ++Y) A.certificates.push(sB.pki.certificateFromAsn1(Z[Y]))
                }
            },
            toAsn1: function() {
                if (!A.contentInfo) A.sign();
                var G = [];
                for (var Z = 0; Z < A.certificates.length; ++Z) G.push(sB.pki.certificateToAsn1(A.certificates[Z]));
                var Y = [],
                    J = l1.create(l1.Class.CONTEXT_SPECIFIC, 0, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.INTEGER, !1, l1.integerToDer(A.version).getBytes()), l1.create(l1.Class.UNIVERSAL, l1.Type.SET, !0, A.digestAlgorithmIdentifiers), A.contentInfo])]);
                if (G.length > 0) J.value[0].value.push(l1.create(l1.Class.CONTEXT_SPECIFIC, 0, !0, G));
                if (Y.length > 0) J.value[0].value.push(l1.create(l1.Class.CONTEXT_SPECIFIC, 1, !0, Y));
                return J.value[0].value.push(l1.create(l1.Class.UNIVERSAL, l1.Type.SET, !0, A.signerInfos)), l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.OID, !1, l1.oidToDer(A.type).getBytes()), J])
            },
            addSigner: function(G) {
                var {
                    issuer: Z,
                    serialNumber: Y
                } = G;
                if (G.certificate) {
                    var J = G.certificate;
                    if (typeof J === "string") J = sB.pki.certificateFromPem(J);
                    Z = J.issuer.attributes, Y = J.serialNumber
                }
                var X = G.key;
                if (!X) throw Error("Could not add PKCS#7 signer; no private key specified.");
                if (typeof X === "string") X = sB.pki.privateKeyFromPem(X);
                var I = G.digestAlgorithm || sB.pki.oids.sha1;
                switch (I) {
                    case sB.pki.oids.sha1:
                    case sB.pki.oids.sha256:
                    case sB.pki.oids.sha384:
                    case sB.pki.oids.sha512:
                    case sB.pki.oids.md5:
                        break;
                    default:
                        throw Error("Could not add PKCS#7 signer; unknown message digest algorithm: " + I)
                }
                var W = G.authenticatedAttributes || [];
                if (W.length > 0) {
                    var K = !1,
                        V = !1;
                    for (var H = 0; H < W.length; ++H) {
                        var D = W[H];
                        if (!K && D.type === sB.pki.oids.contentType) {
                            if (K = !0, V) break;
                            continue
                        }
                        if (!V && D.type === sB.pki.oids.messageDigest) {
                            if (V = !0, K) break;
                            continue
                        }
                    }
                    if (!K || !V) throw Error("Invalid signer.authenticatedAttributes. If signer.authenticatedAttributes is specified, then it must contain at least two attributes, PKCS #9 content-type and PKCS #9 message-digest.")
                }
                A.signers.push({
                    key: X,
                    version: 1,
                    issuer: Z,
                    serialNumber: Y,
                    digestAlgorithm: I,
                    signatureAlgorithm: sB.pki.oids.rsaEncryption,
                    signature: null,
                    authenticatedAttributes: W,
                    unauthenticatedAttributes: []
                })
            },
            sign: function(G) {
                if (G = G || {}, typeof A.content !== "object" || A.contentInfo === null) {
                    if (A.contentInfo = l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.OID, !1, l1.oidToDer(sB.pki.oids.data).getBytes())]), "content" in A) {
                        var Z;
                        if (A.content instanceof sB.util.ByteBuffer) Z = A.content.bytes();
                        else if (typeof A.content === "string") Z = sB.util.encodeUtf8(A.content);
                        if (G.detached) A.detachedContent = l1.create(l1.Class.UNIVERSAL, l1.Type.OCTETSTRING, !1, Z);
                        else A.contentInfo.value.push(l1.create(l1.Class.CONTEXT_SPECIFIC, 0, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.OCTETSTRING, !1, Z)]))
                    }
                }
                if (A.signers.length === 0) return;
                var Y = Q();
                B(Y)
            },
            verify: function() {
                throw Error("PKCS#7 signature verification not yet implemented.")
            },
            addCertificate: function(G) {
                if (typeof G === "string") G = sB.pki.certificateFromPem(G);
                A.certificates.push(G)
            },
            addCertificateRevokationList: function(G) {
                throw Error("PKCS#7 CRL support not yet implemented.")
            }
        }, A;

        function Q() {
            var G = {};
            for (var Z = 0; Z < A.signers.length; ++Z) {
                var Y = A.signers[Z],
                    J = Y.digestAlgorithm;
                if (!(J in G)) G[J] = sB.md[sB.pki.oids[J]].create();
                if (Y.authenticatedAttributes.length === 0) Y.md = G[J];
                else Y.md = sB.md[sB.pki.oids[J]].create()
            }
            A.digestAlgorithmIdentifiers = [];
            for (var J in G) A.digestAlgorithmIdentifiers.push(l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.OID, !1, l1.oidToDer(J).getBytes()), l1.create(l1.Class.UNIVERSAL, l1.Type.NULL, !1, "")]));
            return G
        }

        function B(G) {
            var Z;
            if (A.detachedContent) Z = A.detachedContent;
            else Z = A.contentInfo.value[1], Z = Z.value[0];
            if (!Z) throw Error("Could not sign PKCS#7 message; there is no content to sign.");
            var Y = l1.derToOid(A.contentInfo.value[0].value),
                J = l1.toDer(Z);
            J.getByte(), l1.getBerValueLength(J), J = J.getBytes();
            for (var X in G) G[X].start().update(J);
            var I = new Date;
            for (var W = 0; W < A.signers.length; ++W) {
                var K = A.signers[W];
                if (K.authenticatedAttributes.length === 0) {
                    if (Y !== sB.pki.oids.data) throw Error("Invalid signer; authenticatedAttributes must be present when the ContentInfo content type is not PKCS#7 Data.")
                } else {
                    K.authenticatedAttributesAsn1 = l1.create(l1.Class.CONTEXT_SPECIFIC, 0, !0, []);
                    var V = l1.create(l1.Class.UNIVERSAL, l1.Type.SET, !0, []);
                    for (var H = 0; H < K.authenticatedAttributes.length; ++H) {
                        var D = K.authenticatedAttributes[H];
                        if (D.type === sB.pki.oids.messageDigest) D.value = G[K.digestAlgorithm].digest();
                        else if (D.type === sB.pki.oids.signingTime) {
                            if (!D.value) D.value = I
                        }
                        V.value.push(bG0(D)), K.authenticatedAttributesAsn1.value.push(bG0(D))
                    }
                    J = l1.toDer(V).getBytes(), K.md.start().update(J)
                }
                K.signature = K.key.sign(K.md, "RSASSA-PKCS1-V1_5")
            }
            A.signerInfos = u45(A.signers)
        }
    };
    $$.createEncryptedData = function() {
        var A = null;
        return A = {
            type: sB.pki.oids.encryptedData,
            version: 0,
            encryptedContent: {
                algorithm: sB.pki.oids["aes256-CBC"]
            },
            fromAsn1: function(Q) {
                fG0(A, Q, $$.asn1.encryptedDataValidator)
            },
            decrypt: function(Q) {
                if (Q !== void 0) A.encryptedContent.key = Q;
                z62(A)
            }
        }, A
    };
    $$.createEnvelopedData = function() {
        var A = null;
        return A = {
            type: sB.pki.oids.envelopedData,
            version: 0,
            recipients: [],
            encryptedContent: {
                algorithm: sB.pki.oids["aes256-CBC"]
            },
            fromAsn1: function(Q) {
                var B = fG0(A, Q, $$.asn1.envelopedDataValidator);
                A.recipients = f45(B.recipientInfos.value)
            },
            toAsn1: function() {
                return l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.OID, !1, l1.oidToDer(A.type).getBytes()), l1.create(l1.Class.CONTEXT_SPECIFIC, 0, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.INTEGER, !1, l1.integerToDer(A.version).getBytes()), l1.create(l1.Class.UNIVERSAL, l1.Type.SET, !0, h45(A.recipients)), l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, m45(A.encryptedContent))])])])
            },
            findRecipient: function(Q) {
                var B = Q.issuer.attributes;
                for (var G = 0; G < A.recipients.length; ++G) {
                    var Z = A.recipients[G],
                        Y = Z.issuer;
                    if (Z.serialNumber !== Q.serialNumber) continue;
                    if (Y.length !== B.length) continue;
                    var J = !0;
                    for (var X = 0; X < B.length; ++X)
                        if (Y[X].type !== B[X].type || Y[X].value !== B[X].value) {
                            J = !1;
                            break
                        } if (J) return Z
                }
                return null
            },
            decrypt: function(Q, B) {
                if (A.encryptedContent.key === void 0 && Q !== void 0 && B !== void 0) switch (Q.encryptedContent.algorithm) {
                    case sB.pki.oids.rsaEncryption:
                    case sB.pki.oids.desCBC:
                        var G = B.decrypt(Q.encryptedContent.content);
                        A.encryptedContent.key = sB.util.createBuffer(G);
                        break;
                    default:
                        throw Error("Unsupported asymmetric cipher, OID " + Q.encryptedContent.algorithm)
                }
                z62(A)
            },
            addRecipient: function(Q) {
                A.recipients.push({
                    version: 0,
                    issuer: Q.issuer.attributes,
                    serialNumber: Q.serialNumber,
                    encryptedContent: {
                        algorithm: sB.pki.oids.rsaEncryption,
                        key: Q.publicKey
                    }
                })
            },
            encrypt: function(Q, B) {
                if (A.encryptedContent.content === void 0) {
                    B = B || A.encryptedContent.algorithm, Q = Q || A.encryptedContent.key;
                    var G, Z, Y;
                    switch (B) {
                        case sB.pki.oids["aes128-CBC"]:
                            G = 16, Z = 16, Y = sB.aes.createEncryptionCipher;
                            break;
                        case sB.pki.oids["aes192-CBC"]:
                            G = 24, Z = 16, Y = sB.aes.createEncryptionCipher;
                            break;
                        case sB.pki.oids["aes256-CBC"]:
                            G = 32, Z = 16, Y = sB.aes.createEncryptionCipher;
                            break;
                        case sB.pki.oids["des-EDE3-CBC"]:
                            G = 24, Z = 8, Y = sB.des.createEncryptionCipher;
                            break;
                        default:
                            throw Error("Unsupported symmetric cipher, OID " + B)
                    }
                    if (Q === void 0) Q = sB.util.createBuffer(sB.random.getBytes(G));
                    else if (Q.length() != G) throw Error("Symmetric key has wrong length; got " + Q.length() + " bytes, expected " + G + ".");
                    A.encryptedContent.algorithm = B, A.encryptedContent.key = Q, A.encryptedContent.parameter = sB.util.createBuffer(sB.random.getBytes(Z));
                    var J = Y(Q);
                    if (J.start(A.encryptedContent.parameter.copy()), J.update(A.content), !J.finish()) throw Error("Symmetric encryption failed.");
                    A.encryptedContent.content = J.output
                }
                for (var X = 0; X < A.recipients.length; ++X) {
                    var I = A.recipients[X];
                    if (I.encryptedContent.content !== void 0) continue;
                    switch (I.encryptedContent.algorithm) {
                        case sB.pki.oids.rsaEncryption:
                            I.encryptedContent.content = I.encryptedContent.key.encrypt(A.encryptedContent.key.data);
                            break;
                        default:
                            throw Error("Unsupported asymmetric cipher, OID " + I.encryptedContent.algorithm)
                    }
                }
            }
        }, A
    };

    function k45(A) {
        var Q = {},
            B = [];
        if (!l1.validate(A, $$.asn1.recipientInfoValidator, Q, B)) {
            var G = Error("Cannot read PKCS#7 RecipientInfo. ASN.1 object is not an PKCS#7 RecipientInfo.");
            throw G.errors = B, G
        }
        return {
            version: Q.version.charCodeAt(0),
            issuer: sB.pki.RDNAttributesAsArray(Q.issuer),
            serialNumber: sB.util.createBuffer(Q.serial).toHex(),
            encryptedContent: {
                algorithm: l1.derToOid(Q.encAlgorithm),
                parameter: Q.encParameter ? Q.encParameter.value : void 0,
                content: Q.encKey
            }
        }
    }

    function b45(A) {
        return l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.INTEGER, !1, l1.integerToDer(A.version).getBytes()), l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [sB.pki.distinguishedNameToAsn1({
            attributes: A.issuer
        }), l1.create(l1.Class.UNIVERSAL, l1.Type.INTEGER, !1, sB.util.hexToBytes(A.serialNumber))]), l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.OID, !1, l1.oidToDer(A.encryptedContent.algorithm).getBytes()), l1.create(l1.Class.UNIVERSAL, l1.Type.NULL, !1, "")]), l1.create(l1.Class.UNIVERSAL, l1.Type.OCTETSTRING, !1, A.encryptedContent.content)])
    }

    function f45(A) {
        var Q = [];
        for (var B = 0; B < A.length; ++B) Q.push(k45(A[B]));
        return Q
    }

    function h45(A) {
        var Q = [];
        for (var B = 0; B < A.length; ++B) Q.push(b45(A[B]));
        return Q
    }

    function g45(A) {
        var Q = l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.INTEGER, !1, l1.integerToDer(A.version).getBytes()), l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [sB.pki.distinguishedNameToAsn1({
            attributes: A.issuer
        }), l1.create(l1.Class.UNIVERSAL, l1.Type.INTEGER, !1, sB.util.hexToBytes(A.serialNumber))]), l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.OID, !1, l1.oidToDer(A.digestAlgorithm).getBytes()), l1.create(l1.Class.UNIVERSAL, l1.Type.NULL, !1, "")])]);
        if (A.authenticatedAttributesAsn1) Q.value.push(A.authenticatedAttributesAsn1);
        if (Q.value.push(l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.OID, !1, l1.oidToDer(A.signatureAlgorithm).getBytes()), l1.create(l1.Class.UNIVERSAL, l1.Type.NULL, !1, "")])), Q.value.push(l1.create(l1.Class.UNIVERSAL, l1.Type.OCTETSTRING, !1, A.signature)), A.unauthenticatedAttributes.length > 0) {
            var B = l1.create(l1.Class.CONTEXT_SPECIFIC, 1, !0, []);
            for (var G = 0; G < A.unauthenticatedAttributes.length; ++G) {
                var Z = A.unauthenticatedAttributes[G];
                B.values.push(bG0(Z))
            }
            Q.value.push(B)
        }
        return Q
    }

    function u45(A) {
        var Q = [];
        for (var B = 0; B < A.length; ++B) Q.push(g45(A[B]));
        return Q
    }

    function bG0(A) {
        var Q;
        if (A.type === sB.pki.oids.contentType) Q = l1.create(l1.Class.UNIVERSAL, l1.Type.OID, !1, l1.oidToDer(A.value).getBytes());
        else if (A.type === sB.pki.oids.messageDigest) Q = l1.create(l1.Class.UNIVERSAL, l1.Type.OCTETSTRING, !1, A.value.bytes());
        else if (A.type === sB.pki.oids.signingTime) {
            var B = new Date("1950-01-01T00:00:00Z"),
                G = new Date("2050-01-01T00:00:00Z"),
                Z = A.value;
            if (typeof Z === "string") {
                var Y = Date.parse(Z);
                if (!isNaN(Y)) Z = new Date(Y);
                else if (Z.length === 13) Z = l1.utcTimeToDate(Z);
                else Z = l1.generalizedTimeToDate(Z)
            }
            if (Z >= B && Z < G) Q = l1.create(l1.Class.UNIVERSAL, l1.Type.UTCTIME, !1, l1.dateToUtcTime(Z));
            else Q = l1.create(l1.Class.UNIVERSAL, l1.Type.GENERALIZEDTIME, !1, l1.dateToGeneralizedTime(Z))
        }
        return l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.OID, !1, l1.oidToDer(A.type).getBytes()), l1.create(l1.Class.UNIVERSAL, l1.Type.SET, !0, [Q])])
    }

    function m45(A) {
        return [l1.create(l1.Class.UNIVERSAL, l1.Type.OID, !1, l1.oidToDer(sB.pki.oids.data).getBytes()), l1.create(l1.Class.UNIVERSAL, l1.Type.SEQUENCE, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.OID, !1, l1.oidToDer(A.algorithm).getBytes()), !A.parameter ? void 0 : l1.create(l1.Class.UNIVERSAL, l1.Type.OCTETSTRING, !1, A.parameter.getBytes())]), l1.create(l1.Class.CONTEXT_SPECIFIC, 0, !0, [l1.create(l1.Class.UNIVERSAL, l1.Type.OCTETSTRING, !1, A.content.getBytes())])]
    }

    function fG0(A, Q, B) {
        var G = {},
            Z = [];
        if (!l1.validate(Q, B, G, Z)) {
            var Y = Error("Cannot read PKCS#7 message. ASN.1 object is not a supported PKCS#7 message.");
            throw Y.errors = Y, Y
        }
        var J = l1.derToOid(G.contentType);
        if (J !== sB.pki.oids.data) throw Error("Unsupported PKCS#7 message. Only wrapped ContentType Data supported.");
        if (G.encryptedContent) {
            var X = "";
            if (sB.util.isArray(G.encryptedContent))
                for (var I = 0; I < G.encryptedContent.length; ++I) {
                    if (G.encryptedContent[I].type !== l1.Type.OCTETSTRING) throw Error("Malformed PKCS#7 message, expecting encrypted content constructed of only OCTET STRING objects.");
                    X += G.encryptedContent[I].value
                } else X = G.encryptedContent;
            A.encryptedContent = {
                algorithm: l1.derToOid(G.encAlgorithm),
                parameter: sB.util.createBuffer(G.encParameter.value),
                content: sB.util.createBuffer(X)
            }
        }
        if (G.content) {
            var X = "";
            if (sB.util.isArray(G.content))
                for (var I = 0; I < G.content.length; ++I) {
                    if (G.content[I].type !== l1.Type.OCTETSTRING) throw Error("Malformed PKCS#7 message, expecting content constructed of only OCTET STRING objects.");
                    X += G.content[I].value
                } else X = G.content;
            A.content = sB.util.createBuffer(X)
        }
        return A.version = G.version.charCodeAt(0), A.rawCapture = G, G
    }

    function z62(A) {
        if (A.encryptedContent.key === void 0) throw Error("Symmetric key not available.");
        if (A.content === void 0) {
            var Q;
            switch (A.encryptedContent.algorithm) {
                case sB.pki.oids["aes128-CBC"]:
                case sB.pki.oids["aes192-CBC"]:
                case sB.pki.oids["aes256-CBC"]:
                    Q = sB.aes.createDecryptionCipher(A.encryptedContent.key);
                    break;
                case sB.pki.oids.desCBC:
                case sB.pki.oids["des-EDE3-CBC"]:
                    Q = sB.des.createDecryptionCipher(A.encryptedContent.key);
                    break;
                default:
                    throw Error("Unsupported symmetric cipher, OID " + A.encryptedContent.algorithm)
            }
            if (Q.start(A.encryptedContent.parameter), Q.update(A.encryptedContent.content), !Q.finish()) throw Error("Symmetric decryption failed.");
            A.content = Q.output
        }
    }
});
