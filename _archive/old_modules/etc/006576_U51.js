var U51 = U((Q3Z, P42) => {
    var e9 = d8();
    ta();
    UP();
    ZPA();
    Ck();
    O42();
    ea();
    Z2A();
    z51();
    XPA();
    U7();
    var lA = e9.asn1,
        bB = P42.exports = e9.pki = e9.pki || {},
        Q7 = bB.oids,
        qI = {};
    qI.CN = Q7.commonName;
    qI.commonName = "CN";
    qI.C = Q7.countryName;
    qI.countryName = "C";
    qI.L = Q7.localityName;
    qI.localityName = "L";
    qI.ST = Q7.stateOrProvinceName;
    qI.stateOrProvinceName = "ST";
    qI.O = Q7.organizationName;
    qI.organizationName = "O";
    qI.OU = Q7.organizationalUnitName;
    qI.organizationalUnitName = "OU";
    qI.E = Q7.emailAddress;
    qI.emailAddress = "E";
    var _42 = e9.pki.rsa.publicKeyValidator,
        S95 = {
            name: "Certificate",
            tagClass: lA.Class.UNIVERSAL,
            type: lA.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "Certificate.TBSCertificate",
                tagClass: lA.Class.UNIVERSAL,
                type: lA.Type.SEQUENCE,
                constructed: !0,
                captureAsn1: "tbsCertificate",
                value: [{
                    name: "Certificate.TBSCertificate.version",
                    tagClass: lA.Class.CONTEXT_SPECIFIC,
                    type: 0,
                    constructed: !0,
                    optional: !0,
                    value: [{
                        name: "Certificate.TBSCertificate.version.integer",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.INTEGER,
                        constructed: !1,
                        capture: "certVersion"
                    }]
                }, {
                    name: "Certificate.TBSCertificate.serialNumber",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Type.INTEGER,
                    constructed: !1,
                    capture: "certSerialNumber"
                }, {
                    name: "Certificate.TBSCertificate.signature",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Type.SEQUENCE,
                    constructed: !0,
                    value: [{
                        name: "Certificate.TBSCertificate.signature.algorithm",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.OID,
                        constructed: !1,
                        capture: "certinfoSignatureOid"
                    }, {
                        name: "Certificate.TBSCertificate.signature.parameters",
                        tagClass: lA.Class.UNIVERSAL,
                        optional: !0,
                        captureAsn1: "certinfoSignatureParams"
                    }]
                }, {
                    name: "Certificate.TBSCertificate.issuer",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Type.SEQUENCE,
                    constructed: !0,
                    captureAsn1: "certIssuer"
                }, {
                    name: "Certificate.TBSCertificate.validity",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Type.SEQUENCE,
                    constructed: !0,
                    value: [{
                        name: "Certificate.TBSCertificate.validity.notBefore (utc)",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.UTCTIME,
                        constructed: !1,
                        optional: !0,
                        capture: "certValidity1UTCTime"
                    }, {
                        name: "Certificate.TBSCertificate.validity.notBefore (generalized)",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.GENERALIZEDTIME,
                        constructed: !1,
                        optional: !0,
                        capture: "certValidity2GeneralizedTime"
                    }, {
                        name: "Certificate.TBSCertificate.validity.notAfter (utc)",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.UTCTIME,
                        constructed: !1,
                        optional: !0,
                        capture: "certValidity3UTCTime"
                    }, {
                        name: "Certificate.TBSCertificate.validity.notAfter (generalized)",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.GENERALIZEDTIME,
                        constructed: !1,
                        optional: !0,
                        capture: "certValidity4GeneralizedTime"
                    }]
                }, {
                    name: "Certificate.TBSCertificate.subject",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Type.SEQUENCE,
                    constructed: !0,
                    captureAsn1: "certSubject"
                }, _42, {
                    name: "Certificate.TBSCertificate.issuerUniqueID",
                    tagClass: lA.Class.CONTEXT_SPECIFIC,
                    type: 1,
                    constructed: !0,
                    optional: !0,
                    value: [{
                        name: "Certificate.TBSCertificate.issuerUniqueID.id",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.BITSTRING,
                        constructed: !1,
                        captureBitStringValue: "certIssuerUniqueId"
                    }]
                }, {
                    name: "Certificate.TBSCertificate.subjectUniqueID",
                    tagClass: lA.Class.CONTEXT_SPECIFIC,
                    type: 2,
                    constructed: !0,
                    optional: !0,
                    value: [{
                        name: "Certificate.TBSCertificate.subjectUniqueID.id",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.BITSTRING,
                        constructed: !1,
                        captureBitStringValue: "certSubjectUniqueId"
                    }]
                }, {
                    name: "Certificate.TBSCertificate.extensions",
                    tagClass: lA.Class.CONTEXT_SPECIFIC,
                    type: 3,
                    constructed: !0,
                    captureAsn1: "certExtensions",
                    optional: !0
                }]
            }, {
                name: "Certificate.signatureAlgorithm",
                tagClass: lA.Class.UNIVERSAL,
                type: lA.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "Certificate.signatureAlgorithm.algorithm",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Type.OID,
                    constructed: !1,
                    capture: "certSignatureOid"
                }, {
                    name: "Certificate.TBSCertificate.signature.parameters",
                    tagClass: lA.Class.UNIVERSAL,
                    optional: !0,
                    captureAsn1: "certSignatureParams"
                }]
            }, {
                name: "Certificate.signatureValue",
                tagClass: lA.Class.UNIVERSAL,
                type: lA.Type.BITSTRING,
                constructed: !1,
                captureBitStringValue: "certSignature"
            }]
        },
        x95 = {
            name: "rsapss",
            tagClass: lA.Class.UNIVERSAL,
            type: lA.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "rsapss.hashAlgorithm",
                tagClass: lA.Class.CONTEXT_SPECIFIC,
                type: 0,
                constructed: !0,
                value: [{
                    name: "rsapss.hashAlgorithm.AlgorithmIdentifier",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Class.SEQUENCE,
                    constructed: !0,
                    optional: !0,
                    value: [{
                        name: "rsapss.hashAlgorithm.AlgorithmIdentifier.algorithm",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.OID,
                        constructed: !1,
                        capture: "hashOid"
                    }]
                }]
            }, {
                name: "rsapss.maskGenAlgorithm",
                tagClass: lA.Class.CONTEXT_SPECIFIC,
                type: 1,
                constructed: !0,
                value: [{
                    name: "rsapss.maskGenAlgorithm.AlgorithmIdentifier",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Class.SEQUENCE,
                    constructed: !0,
                    optional: !0,
                    value: [{
                        name: "rsapss.maskGenAlgorithm.AlgorithmIdentifier.algorithm",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.OID,
                        constructed: !1,
                        capture: "maskGenOid"
                    }, {
                        name: "rsapss.maskGenAlgorithm.AlgorithmIdentifier.params",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.SEQUENCE,
                        constructed: !0,
                        value: [{
                            name: "rsapss.maskGenAlgorithm.AlgorithmIdentifier.params.algorithm",
                            tagClass: lA.Class.UNIVERSAL,
                            type: lA.Type.OID,
                            constructed: !1,
                            capture: "maskGenHashOid"
                        }]
                    }]
                }]
            }, {
                name: "rsapss.saltLength",
                tagClass: lA.Class.CONTEXT_SPECIFIC,
                type: 2,
                optional: !0,
                value: [{
                    name: "rsapss.saltLength.saltLength",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Class.INTEGER,
                    constructed: !1,
                    capture: "saltLength"
                }]
            }, {
                name: "rsapss.trailerField",
                tagClass: lA.Class.CONTEXT_SPECIFIC,
                type: 3,
                optional: !0,
                value: [{
                    name: "rsapss.trailer.trailer",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Class.INTEGER,
                    constructed: !1,
                    capture: "trailer"
                }]
            }]
        },
        y95 = {
            name: "CertificationRequestInfo",
            tagClass: lA.Class.UNIVERSAL,
            type: lA.Type.SEQUENCE,
            constructed: !0,
            captureAsn1: "certificationRequestInfo",
            value: [{
                name: "CertificationRequestInfo.integer",
                tagClass: lA.Class.UNIVERSAL,
                type: lA.Type.INTEGER,
                constructed: !1,
                capture: "certificationRequestInfoVersion"
            }, {
                name: "CertificationRequestInfo.subject",
                tagClass: lA.Class.UNIVERSAL,
                type: lA.Type.SEQUENCE,
                constructed: !0,
                captureAsn1: "certificationRequestInfoSubject"
            }, _42, {
                name: "CertificationRequestInfo.attributes",
                tagClass: lA.Class.CONTEXT_SPECIFIC,
                type: 0,
                constructed: !0,
                optional: !0,
                capture: "certificationRequestInfoAttributes",
                value: [{
                    name: "CertificationRequestInfo.attributes",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Type.SEQUENCE,
                    constructed: !0,
                    value: [{
                        name: "CertificationRequestInfo.attributes.type",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.OID,
                        constructed: !1
                    }, {
                        name: "CertificationRequestInfo.attributes.value",
                        tagClass: lA.Class.UNIVERSAL,
                        type: lA.Type.SET,
                        constructed: !0
                    }]
                }]
            }]
        },
        v95 = {
            name: "CertificationRequest",
            tagClass: lA.Class.UNIVERSAL,
            type: lA.Type.SEQUENCE,
            constructed: !0,
            captureAsn1: "csr",
            value: [y95, {
                name: "CertificationRequest.signatureAlgorithm",
                tagClass: lA.Class.UNIVERSAL,
                type: lA.Type.SEQUENCE,
                constructed: !0,
                value: [{
                    name: "CertificationRequest.signatureAlgorithm.algorithm",
                    tagClass: lA.Class.UNIVERSAL,
                    type: lA.Type.OID,
                    constructed: !1,
                    capture: "csrSignatureOid"
                }, {
                    name: "CertificationRequest.signatureAlgorithm.parameters",
                    tagClass: lA.Class.UNIVERSAL,
                    optional: !0,
                    captureAsn1: "csrSignatureParams"
                }]
            }, {
                name: "CertificationRequest.signature",
                tagClass: lA.Class.UNIVERSAL,
                type: lA.Type.BITSTRING,
                constructed: !1,
                captureBitStringValue: "csrSignature"
            }]
        };
    bB.RDNAttributesAsArray = function(A, Q) {
        var B = [],
            G, Z, Y;
        for (var J = 0; J < A.value.length; ++J) {
            G = A.value[J];
            for (var X = 0; X < G.value.length; ++X) {
                if (Y = {}, Z = G.value[X], Y.type = lA.derToOid(Z.value[0].value), Y.value = Z.value[1].value, Y.valueTagClass = Z.value[1].type, Y.type in Q7) {
                    if (Y.name = Q7[Y.type], Y.name in qI) Y.shortName = qI[Y.name]
                }
                if (Q) Q.update(Y.type), Q.update(Y.value);
                B.push(Y)
            }
        }
        return B
    };
    bB.CRIAttributesAsArray = function(A) {
        var Q = [];
        for (var B = 0; B < A.length; ++B) {
            var G = A[B],
                Z = lA.derToOid(G.value[0].value),
                Y = G.value[1].value;
            for (var J = 0; J < Y.length; ++J) {
                var X = {};
                if (X.type = Z, X.value = Y[J].value, X.valueTagClass = Y[J].type, X.type in Q7) {
                    if (X.name = Q7[X.type], X.name in qI) X.shortName = qI[X.name]
                }
                if (X.type === Q7.extensionRequest) {
                    X.extensions = [];
                    for (var I = 0; I < X.value.length; ++I) X.extensions.push(bB.certificateExtensionFromAsn1(X.value[I]))
                }
                Q.push(X)
            }
        }
        return Q
    };

    function Bo(A, Q) {
        if (typeof Q === "string") Q = {
            shortName: Q
        };
        var B = null,
            G;
        for (var Z = 0; B === null && Z < A.attributes.length; ++Z)
            if (G = A.attributes[Z], Q.type && Q.type === G.type) B = G;
            else if (Q.name && Q.name === G.name) B = G;
        else if (Q.shortName && Q.shortName === G.shortName) B = G;
        return B
    }
    var C51 = function(A, Q, B) {
            var G = {};
            if (A !== Q7["RSASSA-PSS"]) return G;
            if (B) G = {
                hash: {
                    algorithmOid: Q7.sha1
                },
                mgf: {
                    algorithmOid: Q7.mgf1,
                    hash: {
                        algorithmOid: Q7.sha1
                    }
                },
                saltLength: 20
            };
            var Z = {},
                Y = [];
            if (!lA.validate(Q, x95, Z, Y)) {
                var J = Error("Cannot read RSASSA-PSS parameter block.");
                throw J.errors = Y, J
            }
            if (Z.hashOid !== void 0) G.hash = G.hash || {}, G.hash.algorithmOid = lA.derToOid(Z.hashOid);
            if (Z.maskGenOid !== void 0) G.mgf = G.mgf || {}, G.mgf.algorithmOid = lA.derToOid(Z.maskGenOid), G.mgf.hash = G.mgf.hash || {}, G.mgf.hash.algorithmOid = lA.derToOid(Z.maskGenHashOid);
            if (Z.saltLength !== void 0) G.saltLength = Z.saltLength.charCodeAt(0);
            return G
        },
        $51 = function(A) {
            switch (Q7[A.signatureOid]) {
                case "sha1WithRSAEncryption":
                case "sha1WithRSASignature":
                    return e9.md.sha1.create();
                case "md5WithRSAEncryption":
                    return e9.md.md5.create();
                case "sha256WithRSAEncryption":
                    return e9.md.sha256.create();
                case "sha384WithRSAEncryption":
                    return e9.md.sha384.create();
                case "sha512WithRSAEncryption":
                    return e9.md.sha512.create();
                case "RSASSA-PSS":
                    return e9.md.sha256.create();
                default:
                    var Q = Error("Could not compute " + A.type + " digest. Unknown signature OID.");
                    throw Q.signatureOid = A.signatureOid, Q
            }
        },
        j42 = function(A) {
            var Q = A.certificate,
                B;
            switch (Q.signatureOid) {
                case Q7.sha1WithRSAEncryption:
                case Q7.sha1WithRSASignature:
                    break;
                case Q7["RSASSA-PSS"]:
                    var G, Z;
                    if (G = Q7[Q.signatureParameters.mgf.hash.algorithmOid], G === void 0 || e9.md[G] === void 0) {
                        var Y = Error("Unsupported MGF hash function.");
                        throw Y.oid = Q.signatureParameters.mgf.hash.algorithmOid, Y.name = G, Y
                    }
                    if (Z = Q7[Q.signatureParameters.mgf.algorithmOid], Z === void 0 || e9.mgf[Z] === void 0) {
                        var Y = Error("Unsupported MGF function.");
                        throw Y.oid = Q.signatureParameters.mgf.algorithmOid, Y.name = Z, Y
                    }
                    if (Z = e9.mgf[Z].create(e9.md[G].create()), G = Q7[Q.signatureParameters.hash.algorithmOid], G === void 0 || e9.md[G] === void 0) {
                        var Y = Error("Unsupported RSASSA-PSS hash function.");
                        throw Y.oid = Q.signatureParameters.hash.algorithmOid, Y.name = G, Y
                    }
                    B = e9.pss.create(e9.md[G].create(), Z, Q.signatureParameters.saltLength);
                    break
            }
            return Q.publicKey.verify(A.md.digest().getBytes(), A.signature, B)
        };
    bB.certificateFromPem = function(A, Q, B) {
        var G = e9.pem.decode(A)[0];
        if (G.type !== "CERTIFICATE" && G.type !== "X509 CERTIFICATE" && G.type !== "TRUSTED CERTIFICATE") {
            var Z = Error('Could not convert certificate from PEM; PEM header type is not "CERTIFICATE", "X509 CERTIFICATE", or "TRUSTED CERTIFICATE".');
            throw Z.headerType = G.type, Z
        }
        if (G.procType && G.procType.type === "ENCRYPTED") throw Error("Could not convert certificate from PEM; PEM is encrypted.");
        var Y = lA.fromDer(G.body, B);
        return bB.certificateFromAsn1(Y, Q)
    };
    bB.certificateToPem = function(A, Q) {
        var B = {
            type: "CERTIFICATE",
            body: lA.toDer(bB.certificateToAsn1(A)).getBytes()
        };
        return e9.pem.encode(B, {
            maxline: Q
        })
    };
    bB.publicKeyFromPem = function(A) {
        var Q = e9.pem.decode(A)[0];
        if (Q.type !== "PUBLIC KEY" && Q.type !== "RSA PUBLIC KEY") {
            var B = Error('Could not convert public key from PEM; PEM header type is not "PUBLIC KEY" or "RSA PUBLIC KEY".');
            throw B.headerType = Q.type, B
        }
        if (Q.procType && Q.procType.type === "ENCRYPTED") throw Error("Could not convert public key from PEM; PEM is encrypted.");
        var G = lA.fromDer(Q.body);
        return bB.publicKeyFromAsn1(G)
    };
    bB.publicKeyToPem = function(A, Q) {
        var B = {
            type: "PUBLIC KEY",
            body: lA.toDer(bB.publicKeyToAsn1(A)).getBytes()
        };
        return e9.pem.encode(B, {
            maxline: Q
        })
    };
    bB.publicKeyToRSAPublicKeyPem = function(A, Q) {
        var B = {
            type: "RSA PUBLIC KEY",
            body: lA.toDer(bB.publicKeyToRSAPublicKey(A)).getBytes()
        };
        return e9.pem.encode(B, {
            maxline: Q
        })
    };
    bB.getPublicKeyFingerprint = function(A, Q) {
        Q = Q || {};
        var B = Q.md || e9.md.sha1.create(),
            G = Q.type || "RSAPublicKey",
            Z;
        switch (G) {
            case "RSAPublicKey":
                Z = lA.toDer(bB.publicKeyToRSAPublicKey(A)).getBytes();
                break;
            case "SubjectPublicKeyInfo":
                Z = lA.toDer(bB.publicKeyToAsn1(A)).getBytes();
                break;
            default:
                throw Error('Unknown fingerprint type "' + Q.type + '".')
        }
        B.start(), B.update(Z);
        var Y = B.digest();
        if (Q.encoding === "hex") {
            var J = Y.toHex();
            if (Q.delimiter) return J.match(/.{2}/g).join(Q.delimiter);
            return J
        } else if (Q.encoding === "binary") return Y.getBytes();
        else if (Q.encoding) throw Error('Unknown encoding "' + Q.encoding + '".');
        return Y
    };
    bB.certificationRequestFromPem = function(A, Q, B) {
        var G = e9.pem.decode(A)[0];
        if (G.type !== "CERTIFICATE REQUEST") {
            var Z = Error('Could not convert certification request from PEM; PEM header type is not "CERTIFICATE REQUEST".');
            throw Z.headerType = G.type, Z
        }
        if (G.procType && G.procType.type === "ENCRYPTED") throw Error("Could not convert certification request from PEM; PEM is encrypted.");
        var Y = lA.fromDer(G.body, B);
        return bB.certificationRequestFromAsn1(Y, Q)
    };
    bB.certificationRequestToPem = function(A, Q) {
        var B = {
            type: "CERTIFICATE REQUEST",
            body: lA.toDer(bB.certificationRequestToAsn1(A)).getBytes()
        };
        return e9.pem.encode(B, {
            maxline: Q
        })
    };
    bB.createCertificate = function() {
        var A = {};
        return A.version = 2, A.serialNumber = "00", A.signatureOid = null, A.signature = null, A.siginfo = {}, A.siginfo.algorithmOid = null, A.validity = {}, A.validity.notBefore = new Date, A.validity.notAfter = new Date, A.issuer = {}, A.issuer.getField = function(Q) {
            return Bo(A.issuer, Q)
        }, A.issuer.addField = function(Q) {
            bR([Q]), A.issuer.attributes.push(Q)
        }, A.issuer.attributes = [], A.issuer.hash = null, A.subject = {}, A.subject.getField = function(Q) {
            return Bo(A.subject, Q)
        }, A.subject.addField = function(Q) {
            bR([Q]), A.subject.attributes.push(Q)
        }, A.subject.attributes = [], A.subject.hash = null, A.extensions = [], A.publicKey = null, A.md = null, A.setSubject = function(Q, B) {
            if (bR(Q), A.subject.attributes = Q, delete A.subject.uniqueId, B) A.subject.uniqueId = B;
            A.subject.hash = null
        }, A.setIssuer = function(Q, B) {
            if (bR(Q), A.issuer.attributes = Q, delete A.issuer.uniqueId, B) A.issuer.uniqueId = B;
            A.issuer.hash = null
        }, A.setExtensions = function(Q) {
            for (var B = 0; B < Q.length; ++B) T42(Q[B], {
                cert: A
            });
            A.extensions = Q
        }, A.getExtension = function(Q) {
            if (typeof Q === "string") Q = {
                name: Q
            };
            var B = null,
                G;
            for (var Z = 0; B === null && Z < A.extensions.length; ++Z)
                if (G = A.extensions[Z], Q.id && G.id === Q.id) B = G;
                else if (Q.name && G.name === Q.name) B = G;
            return B
        }, A.sign = function(Q, B) {
            A.md = B || e9.md.sha1.create();
            var G = Q7[A.md.algorithm + "WithRSAEncryption"];
            if (!G) {
                var Z = Error("Could not compute certificate digest. Unknown message digest algorithm OID.");
                throw Z.algorithm = A.md.algorithm, Z
            }
            A.signatureOid = A.siginfo.algorithmOid = G, A.tbsCertificate = bB.getTBSCertificate(A);
            var Y = lA.toDer(A.tbsCertificate);
            A.md.update(Y.getBytes()), A.signature = Q.sign(A.md)
        }, A.verify = function(Q) {
            var B = !1;
            if (!A.issued(Q)) {
                var G = Q.issuer,
                    Z = A.subject,
                    Y = Error("The parent certificate did not issue the given child certificate; the child certificate's issuer does not match the parent's subject.");
                throw Y.expectedIssuer = Z.attributes, Y.actualIssuer = G.attributes, Y
            }
            var J = Q.md;
            if (J === null) {
                J = $51({
                    signatureOid: Q.signatureOid,
                    type: "certificate"
                });
                var X = Q.tbsCertificate || bB.getTBSCertificate(Q),
                    I = lA.toDer(X);
                J.update(I.getBytes())
            }
            if (J !== null) B = j42({
                certificate: A,
                md: J,
                signature: Q.signature
            });
            return B
        }, A.isIssuer = function(Q) {
            var B = !1,
                G = A.issuer,
                Z = Q.subject;
            if (G.hash && Z.hash) B = G.hash === Z.hash;
            else if (G.attributes.length === Z.attributes.length) {
                B = !0;
                var Y, J;
                for (var X = 0; B && X < G.attributes.length; ++X)
                    if (Y = G.attributes[X], J = Z.attributes[X], Y.type !== J.type || Y.value !== J.value) B = !1
            }
            return B
        }, A.issued = function(Q) {
            return Q.isIssuer(A)
        }, A.generateSubjectKeyIdentifier = function() {
            return bB.getPublicKeyFingerprint(A.publicKey, {
                type: "RSAPublicKey"
            })
        }, A.verifySubjectKeyIdentifier = function() {
            var Q = Q7.subjectKeyIdentifier;
            for (var B = 0; B < A.extensions.length; ++B) {
                var G = A.extensions[B];
                if (G.id === Q) {
                    var Z = A.generateSubjectKeyIdentifier().getBytes();
                    return e9.util.hexToBytes(G.subjectKeyIdentifier) === Z
                }
            }
            return !1
        }, A
    };
    bB.certificateFromAsn1 = function(A, Q) {
        var B = {},
            G = [];
        if (!lA.validate(A, S95, B, G)) {
            var Z = Error("Cannot read X.509 certificate. ASN.1 object is not an X509v3 Certificate.");
            throw Z.errors = G, Z
        }
        var Y = lA.derToOid(B.publicKeyOid);
        if (Y !== bB.oids.rsaEncryption) throw Error("Cannot read public key. OID is not RSA.");
        var J = bB.createCertificate();
        J.version = B.certVersion ? B.certVersion.charCodeAt(0) : 0;
        var X = e9.util.createBuffer(B.certSerialNumber);
        J.serialNumber = X.toHex(), J.signatureOid = e9.asn1.derToOid(B.certSignatureOid), J.signatureParameters = C51(J.signatureOid, B.certSignatureParams, !0), J.siginfo.algorithmOid = e9.asn1.derToOid(B.certinfoSignatureOid), J.siginfo.parameters = C51(J.siginfo.algorithmOid, B.certinfoSignatureParams, !1), J.signature = B.certSignature;
        var I = [];
        if (B.certValidity1UTCTime !== void 0) I.push(lA.utcTimeToDate(B.certValidity1UTCTime));
        if (B.certValidity2GeneralizedTime !== void 0) I.push(lA.generalizedTimeToDate(B.certValidity2GeneralizedTime));
        if (B.certValidity3UTCTime !== void 0) I.push(lA.utcTimeToDate(B.certValidity3UTCTime));
        if (B.certValidity4GeneralizedTime !== void 0) I.push(lA.generalizedTimeToDate(B.certValidity4GeneralizedTime));
        if (I.length > 2) throw Error("Cannot read notBefore/notAfter validity times; more than two times were provided in the certificate.");
        if (I.length < 2) throw Error("Cannot read notBefore/notAfter validity times; they were not provided as either UTCTime or GeneralizedTime.");
        if (J.validity.notBefore = I[0], J.validity.notAfter = I[1], J.tbsCertificate = B.tbsCertificate, Q) {
            J.md = $51({
                signatureOid: J.signatureOid,
                type: "certificate"
            });
            var W = lA.toDer(J.tbsCertificate);
            J.md.update(W.getBytes())
        }
        var K = e9.md.sha1.create(),
            V = lA.toDer(B.certIssuer);
        if (K.update(V.getBytes()), J.issuer.getField = function(F) {
                return Bo(J.issuer, F)
            }, J.issuer.addField = function(F) {
                bR([F]), J.issuer.attributes.push(F)
            }, J.issuer.attributes = bB.RDNAttributesAsArray(B.certIssuer), B.certIssuerUniqueId) J.issuer.uniqueId = B.certIssuerUniqueId;
        J.issuer.hash = K.digest().toHex();
        var H = e9.md.sha1.create(),
            D = lA.toDer(B.certSubject);
        if (H.update(D.getBytes()), J.subject.getField = function(F) {
                return Bo(J.subject, F)
            }, J.subject.addField = function(F) {
                bR([F]), J.subject.attributes.push(F)
            }, J.subject.attributes = bB.RDNAttributesAsArray(B.certSubject), B.certSubjectUniqueId) J.subject.uniqueId = B.certSubjectUniqueId;
        if (J.subject.hash = H.digest().toHex(), B.certExtensions) J.extensions = bB.certificateExtensionsFromAsn1(B.certExtensions);
        else J.extensions = [];
        return J.publicKey = bB.publicKeyFromAsn1(B.subjectPublicKeyInfo), J
    };
    bB.certificateExtensionsFromAsn1 = function(A) {
        var Q = [];
        for (var B = 0; B < A.value.length; ++B) {
            var G = A.value[B];
            for (var Z = 0; Z < G.value.length; ++Z) Q.push(bB.certificateExtensionFromAsn1(G.value[Z]))
        }
        return Q
    };
    bB.certificateExtensionFromAsn1 = function(A) {
        var Q = {};
        if (Q.id = lA.derToOid(A.value[0].value), Q.critical = !1, A.value[1].type === lA.Type.BOOLEAN) Q.critical = A.value[1].value.charCodeAt(0) !== 0, Q.value = A.value[2].value;
        else Q.value = A.value[1].value;
        if (Q.id in Q7) {
            if (Q.name = Q7[Q.id], Q.name === "keyUsage") {
                var B = lA.fromDer(Q.value),
                    G = 0,
                    Z = 0;
                if (B.value.length > 1) G = B.value.charCodeAt(1), Z = B.value.length > 2 ? B.value.charCodeAt(2) : 0;
                Q.digitalSignature = (G & 128) === 128, Q.nonRepudiation = (G & 64) === 64, Q.keyEncipherment = (G & 32) === 32, Q.dataEncipherment = (G & 16) === 16, Q.keyAgreement = (G & 8) === 8, Q.keyCertSign = (G & 4) === 4, Q.cRLSign = (G & 2) === 2, Q.encipherOnly = (G & 1) === 1, Q.decipherOnly = (Z & 128) === 128
            } else if (Q.name === "basicConstraints") {
                var B = lA.fromDer(Q.value);
                if (B.value.length > 0 && B.value[0].type === lA.Type.BOOLEAN) Q.cA = B.value[0].value.charCodeAt(0) !== 0;
                else Q.cA = !1;
                var Y = null;
                if (B.value.length > 0 && B.value[0].type === lA.Type.INTEGER) Y = B.value[0].value;
                else if (B.value.length > 1) Y = B.value[1].value;
                if (Y !== null) Q.pathLenConstraint = lA.derToInteger(Y)
            } else if (Q.name === "extKeyUsage") {
                var B = lA.fromDer(Q.value);
                for (var J = 0; J < B.value.length; ++J) {
                    var X = lA.derToOid(B.value[J].value);
                    if (X in Q7) Q[Q7[X]] = !0;
                    else Q[X] = !0
                }
            } else if (Q.name === "nsCertType") {
                var B = lA.fromDer(Q.value),
                    G = 0;
                if (B.value.length > 1) G = B.value.charCodeAt(1);
                Q.client = (G & 128) === 128, Q.server = (G & 64) === 64, Q.email = (G & 32) === 32, Q.objsign = (G & 16) === 16, Q.reserved = (G & 8) === 8, Q.sslCA = (G & 4) === 4, Q.emailCA = (G & 2) === 2, Q.objCA = (G & 1) === 1
            } else if (Q.name === "subjectAltName" || Q.name === "issuerAltName") {
                Q.altNames = [];
                var I, B = lA.fromDer(Q.value);
                for (var W = 0; W < B.value.length; ++W) {
                    I = B.value[W];
                    var K = {
                        type: I.type,
                        value: I.value
                    };
                    switch (Q.altNames.push(K), I.type) {
                        case 1:
                        case 2:
                        case 6:
                            break;
                        case 7:
                            K.ip = e9.util.bytesToIP(I.value);
                            break;
                        case 8:
                            K.oid = lA.derToOid(I.value);
                            break;
                        default:
                    }
                }
            } else if (Q.name === "subjectKeyIdentifier") {
                var B = lA.fromDer(Q.value);
                Q.subjectKeyIdentifier = e9.util.bytesToHex(B.value)
            }
        }
        return Q
    };
    bB.certificationRequestFromAsn1 = function(A, Q) {
        var B = {},
            G = [];
        if (!lA.validate(A, v95, B, G)) {
            var Z = Error("Cannot read PKCS#10 certificate request. ASN.1 object is not a PKCS#10 CertificationRequest.");
            throw Z.errors = G, Z
        }
        var Y = lA.derToOid(B.publicKeyOid);
        if (Y !== bB.oids.rsaEncryption) throw Error("Cannot read public key. OID is not RSA.");
        var J = bB.createCertificationRequest();
        if (J.version = B.csrVersion ? B.csrVersion.charCodeAt(0) : 0, J.signatureOid = e9.asn1.derToOid(B.csrSignatureOid), J.signatureParameters = C51(J.signatureOid, B.csrSignatureParams, !0), J.siginfo.algorithmOid = e9.asn1.derToOid(B.csrSignatureOid), J.siginfo.parameters = C51(J.siginfo.algorithmOid, B.csrSignatureParams, !1), J.signature = B.csrSignature, J.certificationRequestInfo = B.certificationRequestInfo, Q) {
            J.md = $51({
                signatureOid: J.signatureOid,
                type: "certification request"
            });
            var X = lA.toDer(J.certificationRequestInfo);
            J.md.update(X.getBytes())
        }
        var I = e9.md.sha1.create();
        return J.subject.getField = function(W) {
            return Bo(J.subject, W)
        }, J.subject.addField = function(W) {
            bR([W]), J.subject.attributes.push(W)
        }, J.subject.attributes = bB.RDNAttributesAsArray(B.certificationRequestInfoSubject, I), J.subject.hash = I.digest().toHex(), J.publicKey = bB.publicKeyFromAsn1(B.subjectPublicKeyInfo), J.getAttribute = function(W) {
            return Bo(J, W)
        }, J.addAttribute = function(W) {
            bR([W]), J.attributes.push(W)
        }, J.attributes = bB.CRIAttributesAsArray(B.certificationRequestInfoAttributes || []), J
    };
    bB.createCertificationRequest = function() {
        var A = {};
        return A.version = 0, A.signatureOid = null, A.signature = null, A.siginfo = {}, A.siginfo.algorithmOid = null, A.subject = {}, A.subject.getField = function(Q) {
            return Bo(A.subject, Q)
        }, A.subject.addField = function(Q) {
            bR([Q]), A.subject.attributes.push(Q)
        }, A.subject.attributes = [], A.subject.hash = null, A.publicKey = null, A.attributes = [], A.getAttribute = function(Q) {
            return Bo(A, Q)
        }, A.addAttribute = function(Q) {
            bR([Q]), A.attributes.push(Q)
        }, A.md = null, A.setSubject = function(Q) {
            bR(Q), A.subject.attributes = Q, A.subject.hash = null
        }, A.setAttributes = function(Q) {
            bR(Q), A.attributes = Q
        }, A.sign = function(Q, B) {
            A.md = B || e9.md.sha1.create();
            var G = Q7[A.md.algorithm + "WithRSAEncryption"];
            if (!G) {
                var Z = Error("Could not compute certification request digest. Unknown message digest algorithm OID.");
                throw Z.algorithm = A.md.algorithm, Z
            }
            A.signatureOid = A.siginfo.algorithmOid = G, A.certificationRequestInfo = bB.getCertificationRequestInfo(A);
            var Y = lA.toDer(A.certificationRequestInfo);
            A.md.update(Y.getBytes()), A.signature = Q.sign(A.md)
        }, A.verify = function() {
            var Q = !1,
                B = A.md;
            if (B === null) {
                B = $51({
                    signatureOid: A.signatureOid,
                    type: "certification request"
                });
                var G = A.certificationRequestInfo || bB.getCertificationRequestInfo(A),
                    Z = lA.toDer(G);
                B.update(Z.getBytes())
            }
            if (B !== null) Q = j42({
                certificate: A,
                md: B,
                signature: A.signature
            });
            return Q
        }, A
    };

    function nWA(A) {
        var Q = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, []),
            B, G, Z = A.attributes;
        for (var Y = 0; Y < Z.length; ++Y) {
            B = Z[Y];
            var J = B.value,
                X = lA.Type.PRINTABLESTRING;
            if ("valueTagClass" in B) {
                if (X = B.valueTagClass, X === lA.Type.UTF8) J = e9.util.encodeUtf8(J)
            }
            G = lA.create(lA.Class.UNIVERSAL, lA.Type.SET, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.OID, !1, lA.oidToDer(B.type).getBytes()), lA.create(lA.Class.UNIVERSAL, X, !1, J)])]), Q.value.push(G)
        }
        return Q
    }

    function bR(A) {
        var Q;
        for (var B = 0; B < A.length; ++B) {
            if (Q = A[B], typeof Q.name > "u") {
                if (Q.type && Q.type in bB.oids) Q.name = bB.oids[Q.type];
                else if (Q.shortName && Q.shortName in qI) Q.name = bB.oids[qI[Q.shortName]]
            }
            if (typeof Q.type > "u")
                if (Q.name && Q.name in bB.oids) Q.type = bB.oids[Q.name];
                else {
                    var G = Error("Attribute type not specified.");
                    throw G.attribute = Q, G
                } if (typeof Q.shortName > "u") {
                if (Q.name && Q.name in qI) Q.shortName = qI[Q.name]
            }
            if (Q.type === Q7.extensionRequest) {
                if (Q.valueConstructed = !0, Q.valueTagClass = lA.Type.SEQUENCE, !Q.value && Q.extensions) {
                    Q.value = [];
                    for (var Z = 0; Z < Q.extensions.length; ++Z) Q.value.push(bB.certificateExtensionToAsn1(T42(Q.extensions[Z])))
                }
            }
            if (typeof Q.value > "u") {
                var G = Error("Attribute value not specified.");
                throw G.attribute = Q, G
            }
        }
    }

    function T42(A, Q) {
        if (Q = Q || {}, typeof A.name > "u") {
            if (A.id && A.id in bB.oids) A.name = bB.oids[A.id]
        }
        if (typeof A.id > "u")
            if (A.name && A.name in bB.oids) A.id = bB.oids[A.name];
            else {
                var B = Error("Extension ID not specified.");
                throw B.extension = A, B
            } if (typeof A.value < "u") return A;
        if (A.name === "keyUsage") {
            var G = 0,
                Z = 0,
                Y = 0;
            if (A.digitalSignature) Z |= 128, G = 7;
            if (A.nonRepudiation) Z |= 64, G = 6;
            if (A.keyEncipherment) Z |= 32, G = 5;
            if (A.dataEncipherment) Z |= 16, G = 4;
            if (A.keyAgreement) Z |= 8, G = 3;
            if (A.keyCertSign) Z |= 4, G = 2;
            if (A.cRLSign) Z |= 2, G = 1;
            if (A.encipherOnly) Z |= 1, G = 0;
            if (A.decipherOnly) Y |= 128, G = 7;
            var J = String.fromCharCode(G);
            if (Y !== 0) J += String.fromCharCode(Z) + String.fromCharCode(Y);
            else if (Z !== 0) J += String.fromCharCode(Z);
            A.value = lA.create(lA.Class.UNIVERSAL, lA.Type.BITSTRING, !1, J)
        } else if (A.name === "basicConstraints") {
            if (A.value = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, []), A.cA) A.value.value.push(lA.create(lA.Class.UNIVERSAL, lA.Type.BOOLEAN, !1, String.fromCharCode(255)));
            if ("pathLenConstraint" in A) A.value.value.push(lA.create(lA.Class.UNIVERSAL, lA.Type.INTEGER, !1, lA.integerToDer(A.pathLenConstraint).getBytes()))
        } else if (A.name === "extKeyUsage") {
            A.value = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, []);
            var X = A.value.value;
            for (var I in A) {
                if (A[I] !== !0) continue;
                if (I in Q7) X.push(lA.create(lA.Class.UNIVERSAL, lA.Type.OID, !1, lA.oidToDer(Q7[I]).getBytes()));
                else if (I.indexOf(".") !== -1) X.push(lA.create(lA.Class.UNIVERSAL, lA.Type.OID, !1, lA.oidToDer(I).getBytes()))
            }
        } else if (A.name === "nsCertType") {
            var G = 0,
                Z = 0;
            if (A.client) Z |= 128, G = 7;
            if (A.server) Z |= 64, G = 6;
            if (A.email) Z |= 32, G = 5;
            if (A.objsign) Z |= 16, G = 4;
            if (A.reserved) Z |= 8, G = 3;
            if (A.sslCA) Z |= 4, G = 2;
            if (A.emailCA) Z |= 2, G = 1;
            if (A.objCA) Z |= 1, G = 0;
            var J = String.fromCharCode(G);
            if (Z !== 0) J += String.fromCharCode(Z);
            A.value = lA.create(lA.Class.UNIVERSAL, lA.Type.BITSTRING, !1, J)
        } else if (A.name === "subjectAltName" || A.name === "issuerAltName") {
            A.value = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, []);
            var W;
            for (var K = 0; K < A.altNames.length; ++K) {
                W = A.altNames[K];
                var J = W.value;
                if (W.type === 7 && W.ip) {
                    if (J = e9.util.bytesFromIP(W.ip), J === null) {
                        var B = Error('Extension "ip" value is not a valid IPv4 or IPv6 address.');
                        throw B.extension = A, B
                    }
                } else if (W.type === 8)
                    if (W.oid) J = lA.oidToDer(lA.oidToDer(W.oid));
                    else J = lA.oidToDer(J);
                A.value.value.push(lA.create(lA.Class.CONTEXT_SPECIFIC, W.type, !1, J))
            }
        } else if (A.name === "nsComment" && Q.cert) {
            if (!/^[\x00-\x7F]*$/.test(A.comment) || A.comment.length < 1 || A.comment.length > 128) throw Error('Invalid "nsComment" content.');
            A.value = lA.create(lA.Class.UNIVERSAL, lA.Type.IA5STRING, !1, A.comment)
        } else if (A.name === "subjectKeyIdentifier" && Q.cert) {
            var V = Q.cert.generateSubjectKeyIdentifier();
            A.subjectKeyIdentifier = V.toHex(), A.value = lA.create(lA.Class.UNIVERSAL, lA.Type.OCTETSTRING, !1, V.getBytes())
        } else if (A.name === "authorityKeyIdentifier" && Q.cert) {
            A.value = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, []);
            var X = A.value.value;
            if (A.keyIdentifier) {
                var H = A.keyIdentifier === !0 ? Q.cert.generateSubjectKeyIdentifier().getBytes() : A.keyIdentifier;
                X.push(lA.create(lA.Class.CONTEXT_SPECIFIC, 0, !1, H))
            }
            if (A.authorityCertIssuer) {
                var D = [lA.create(lA.Class.CONTEXT_SPECIFIC, 4, !0, [nWA(A.authorityCertIssuer === !0 ? Q.cert.issuer : A.authorityCertIssuer)])];
                X.push(lA.create(lA.Class.CONTEXT_SPECIFIC, 1, !0, D))
            }
            if (A.serialNumber) {
                var F = e9.util.hexToBytes(A.serialNumber === !0 ? Q.cert.serialNumber : A.serialNumber);
                X.push(lA.create(lA.Class.CONTEXT_SPECIFIC, 2, !1, F))
            }
        } else if (A.name === "cRLDistributionPoints") {
            A.value = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, []);
            var X = A.value.value,
                E = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, []),
                z = lA.create(lA.Class.CONTEXT_SPECIFIC, 0, !0, []),
                W;
            for (var K = 0; K < A.altNames.length; ++K) {
                W = A.altNames[K];
                var J = W.value;
                if (W.type === 7 && W.ip) {
                    if (J = e9.util.bytesFromIP(W.ip), J === null) {
                        var B = Error('Extension "ip" value is not a valid IPv4 or IPv6 address.');
                        throw B.extension = A, B
                    }
                } else if (W.type === 8)
                    if (W.oid) J = lA.oidToDer(lA.oidToDer(W.oid));
                    else J = lA.oidToDer(J);
                z.value.push(lA.create(lA.Class.CONTEXT_SPECIFIC, W.type, !1, J))
            }
            E.value.push(lA.create(lA.Class.CONTEXT_SPECIFIC, 0, !0, [z])), X.push(E)
        }
        if (typeof A.value > "u") {
            var B = Error("Extension value not specified.");
            throw B.extension = A, B
        }
        return A
    }

    function KG0(A, Q) {
        switch (A) {
            case Q7["RSASSA-PSS"]:
                var B = [];
                if (Q.hash.algorithmOid !== void 0) B.push(lA.create(lA.Class.CONTEXT_SPECIFIC, 0, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.OID, !1, lA.oidToDer(Q.hash.algorithmOid).getBytes()), lA.create(lA.Class.UNIVERSAL, lA.Type.NULL, !1, "")])]));
                if (Q.mgf.algorithmOid !== void 0) B.push(lA.create(lA.Class.CONTEXT_SPECIFIC, 1, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.OID, !1, lA.oidToDer(Q.mgf.algorithmOid).getBytes()), lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.OID, !1, lA.oidToDer(Q.mgf.hash.algorithmOid).getBytes()), lA.create(lA.Class.UNIVERSAL, lA.Type.NULL, !1, "")])])]));
                if (Q.saltLength !== void 0) B.push(lA.create(lA.Class.CONTEXT_SPECIFIC, 2, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.INTEGER, !1, lA.integerToDer(Q.saltLength).getBytes())]));
                return lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, B);
            default:
                return lA.create(lA.Class.UNIVERSAL, lA.Type.NULL, !1, "")
        }
    }

    function k95(A) {
        var Q = lA.create(lA.Class.CONTEXT_SPECIFIC, 0, !0, []);
        if (A.attributes.length === 0) return Q;
        var B = A.attributes;
        for (var G = 0; G < B.length; ++G) {
            var Z = B[G],
                Y = Z.value,
                J = lA.Type.UTF8;
            if ("valueTagClass" in Z) J = Z.valueTagClass;
            if (J === lA.Type.UTF8) Y = e9.util.encodeUtf8(Y);
            var X = !1;
            if ("valueConstructed" in Z) X = Z.valueConstructed;
            var I = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.OID, !1, lA.oidToDer(Z.type).getBytes()), lA.create(lA.Class.UNIVERSAL, lA.Type.SET, !0, [lA.create(lA.Class.UNIVERSAL, J, X, Y)])]);
            Q.value.push(I)
        }
        return Q
    }
    var b95 = new Date("1950-01-01T00:00:00Z"),
        f95 = new Date("2050-01-01T00:00:00Z");

    function R42(A) {
        if (A >= b95 && A < f95) return lA.create(lA.Class.UNIVERSAL, lA.Type.UTCTIME, !1, lA.dateToUtcTime(A));
        else return lA.create(lA.Class.UNIVERSAL, lA.Type.GENERALIZEDTIME, !1, lA.dateToGeneralizedTime(A))
    }
    bB.getTBSCertificate = function(A) {
        var Q = R42(A.validity.notBefore),
            B = R42(A.validity.notAfter),
            G = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [lA.create(lA.Class.CONTEXT_SPECIFIC, 0, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.INTEGER, !1, lA.integerToDer(A.version).getBytes())]), lA.create(lA.Class.UNIVERSAL, lA.Type.INTEGER, !1, e9.util.hexToBytes(A.serialNumber)), lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.OID, !1, lA.oidToDer(A.siginfo.algorithmOid).getBytes()), KG0(A.siginfo.algorithmOid, A.siginfo.parameters)]), nWA(A.issuer), lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [Q, B]), nWA(A.subject), bB.publicKeyToAsn1(A.publicKey)]);
        if (A.issuer.uniqueId) G.value.push(lA.create(lA.Class.CONTEXT_SPECIFIC, 1, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.BITSTRING, !1, String.fromCharCode(0) + A.issuer.uniqueId)]));
        if (A.subject.uniqueId) G.value.push(lA.create(lA.Class.CONTEXT_SPECIFIC, 2, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.BITSTRING, !1, String.fromCharCode(0) + A.subject.uniqueId)]));
        if (A.extensions.length > 0) G.value.push(bB.certificateExtensionsToAsn1(A.extensions));
        return G
    };
    bB.getCertificationRequestInfo = function(A) {
        var Q = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.INTEGER, !1, lA.integerToDer(A.version).getBytes()), nWA(A.subject), bB.publicKeyToAsn1(A.publicKey), k95(A)]);
        return Q
    };
    bB.distinguishedNameToAsn1 = function(A) {
        return nWA(A)
    };
    bB.certificateToAsn1 = function(A) {
        var Q = A.tbsCertificate || bB.getTBSCertificate(A);
        return lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [Q, lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.OID, !1, lA.oidToDer(A.signatureOid).getBytes()), KG0(A.signatureOid, A.signatureParameters)]), lA.create(lA.Class.UNIVERSAL, lA.Type.BITSTRING, !1, String.fromCharCode(0) + A.signature)])
    };
    bB.certificateExtensionsToAsn1 = function(A) {
        var Q = lA.create(lA.Class.CONTEXT_SPECIFIC, 3, !0, []),
            B = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, []);
        Q.value.push(B);
        for (var G = 0; G < A.length; ++G) B.value.push(bB.certificateExtensionToAsn1(A[G]));
        return Q
    };
    bB.certificateExtensionToAsn1 = function(A) {
        var Q = lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, []);
        if (Q.value.push(lA.create(lA.Class.UNIVERSAL, lA.Type.OID, !1, lA.oidToDer(A.id).getBytes())), A.critical) Q.value.push(lA.create(lA.Class.UNIVERSAL, lA.Type.BOOLEAN, !1, String.fromCharCode(255)));
        var B = A.value;
        if (typeof A.value !== "string") B = lA.toDer(B).getBytes();
        return Q.value.push(lA.create(lA.Class.UNIVERSAL, lA.Type.OCTETSTRING, !1, B)), Q
    };
    bB.certificationRequestToAsn1 = function(A) {
        var Q = A.certificationRequestInfo || bB.getCertificationRequestInfo(A);
        return lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [Q, lA.create(lA.Class.UNIVERSAL, lA.Type.SEQUENCE, !0, [lA.create(lA.Class.UNIVERSAL, lA.Type.OID, !1, lA.oidToDer(A.signatureOid).getBytes()), KG0(A.signatureOid, A.signatureParameters)]), lA.create(lA.Class.UNIVERSAL, lA.Type.BITSTRING, !1, String.fromCharCode(0) + A.signature)])
    };
    bB.createCaStore = function(A) {
        var Q = {
            certs: {}
        };
        Q.getIssuer = function(J) {
            var X = B(J.issuer);
            return X
        }, Q.addCertificate = function(J) {
            if (typeof J === "string") J = e9.pki.certificateFromPem(J);
            if (G(J.subject), !Q.hasCertificate(J))
                if (J.subject.hash in Q.certs) {
                    var X = Q.certs[J.subject.hash];
                    if (!e9.util.isArray(X)) X = [X];
                    X.push(J), Q.certs[J.subject.hash] = X
                } else Q.certs[J.subject.hash] = J
        }, Q.hasCertificate = function(J) {
            if (typeof J === "string") J = e9.pki.certificateFromPem(J);
            var X = B(J.subject);
            if (!X) return !1;
            if (!e9.util.isArray(X)) X = [X];
            var I = lA.toDer(bB.certificateToAsn1(J)).getBytes();
            for (var W = 0; W < X.length; ++W) {
                var K = lA.toDer(bB.certificateToAsn1(X[W])).getBytes();
                if (I === K) return !0
            }
            return !1
        }, Q.listAllCertificates = function() {
            var J = [];
            for (var X in Q.certs)
                if (Q.certs.hasOwnProperty(X)) {
                    var I = Q.certs[X];
                    if (!e9.util.isArray(I)) J.push(I);
                    else
                        for (var W = 0; W < I.length; ++W) J.push(I[W])
                } return J
        }, Q.removeCertificate = function(J) {
            var X;
            if (typeof J === "string") J = e9.pki.certificateFromPem(J);
            if (G(J.subject), !Q.hasCertificate(J)) return null;
            var I = B(J.subject);
            if (!e9.util.isArray(I)) return X = Q.certs[J.subject.hash], delete Q.certs[J.subject.hash], X;
            var W = lA.toDer(bB.certificateToAsn1(J)).getBytes();
            for (var K = 0; K < I.length; ++K) {
                var V = lA.toDer(bB.certificateToAsn1(I[K])).getBytes();
                if (W === V) X = I[K], I.splice(K, 1)
            }
            if (I.length === 0) delete Q.certs[J.subject.hash];
            return X
        };

        function B(J) {
            return G(J), Q.certs[J.hash] || null
        }

        function G(J) {
            if (!J.hash) {
                var X = e9.md.sha1.create();
                J.attributes = bB.RDNAttributesAsArray(nWA(J), X), J.hash = X.digest().toHex()
            }
        }
        if (A)
            for (var Z = 0; Z < A.length; ++Z) {
                var Y = A[Z];
                Q.addCertificate(Y)
            }
        return Q
    };
    bB.certificateError = {
        bad_certificate: "forge.pki.BadCertificate",
        unsupported_certificate: "forge.pki.UnsupportedCertificate",
        certificate_revoked: "forge.pki.CertificateRevoked",
        certificate_expired: "forge.pki.CertificateExpired",
        certificate_unknown: "forge.pki.CertificateUnknown",
        unknown_ca: "forge.pki.UnknownCertificateAuthority"
    };
    bB.verifyCertificateChain = function(A, Q, B) {
        if (typeof B === "function") B = {
            verify: B
        };
        B = B || {}, Q = Q.slice(0);
        var G = Q.slice(0),
            Z = B.validityCheckDate;
        if (typeof Z > "u") Z = new Date;
        var Y = !0,
            J = null,
            X = 0;
        do {
            var I = Q.shift(),
                W = null,
                K = !1;
            if (Z) {
                if (Z < I.validity.notBefore || Z > I.validity.notAfter) J = {
                    message: "Certificate is not valid yet or has expired.",
                    error: bB.certificateError.certificate_expired,
                    notBefore: I.validity.notBefore,
                    notAfter: I.validity.notAfter,
                    now: Z
                }
            }
            if (J === null) {
                if (W = Q[0] || A.getIssuer(I), W === null) {
                    if (I.isIssuer(I)) K = !0, W = I
                }
                if (W) {
                    var V = W;
                    if (!e9.util.isArray(V)) V = [V];
                    var H = !1;
                    while (!H && V.length > 0) {
                        W = V.shift();
                        try {
                            H = W.verify(I)
                        } catch (R) {}
                    }
                    if (!H) J = {
                        message: "Certificate signature is invalid.",
                        error: bB.certificateError.bad_certificate
                    }
                }
                if (J === null && (!W || K) && !A.hasCertificate(I)) J = {
                    message: "Certificate is not trusted.",
                    error: bB.certificateError.unknown_ca
                }
            }
            if (J === null && W && !I.isIssuer(W)) J = {
                message: "Certificate issuer is invalid.",
                error: bB.certificateError.bad_certificate
            };
            if (J === null) {
                var D = {
                    keyUsage: !0,
                    basicConstraints: !0
                };
                for (var F = 0; J === null && F < I.extensions.length; ++F) {
                    var E = I.extensions[F];
                    if (E.critical && !(E.name in D)) J = {
                        message: "Certificate has an unsupported critical extension.",
                        error: bB.certificateError.unsupported_certificate
                    }
                }
            }
            if (J === null && (!Y || Q.length === 0 && (!W || K))) {
                var z = I.getExtension("basicConstraints"),
                    $ = I.getExtension("keyUsage");
                if ($ !== null) {
                    if (!$.keyCertSign || z === null) J = {
                        message: "Certificate keyUsage or basicConstraints conflict or indicate that the certificate is not a CA. If the certificate is the only one in the chain or isn't the first then the certificate must be a valid CA.",
                        error: bB.certificateError.bad_certificate
                    }
                }
                if (J === null && z !== null && !z.cA) J = {
                    message: "Certificate basicConstraints indicates the certificate is not a CA.",
                    error: bB.certificateError.bad_certificate
                };
                if (J === null && $ !== null && "pathLenConstraint" in z) {
                    var L = X - 1;
                    if (L > z.pathLenConstraint) J = {
                        message: "Certificate basicConstraints pathLenConstraint violated.",
                        error: bB.certificateError.bad_certificate
                    }
                }
            }
            var N = J === null ? !0 : J.error,
                M = B.verify ? B.verify(N, X, G) : N;
            if (M === !0) J = null;
            else {
                if (N === !0) J = {
                    message: "The application rejected the certificate.",
                    error: bB.certificateError.bad_certificate
                };
                if (M || M === 0) {
                    if (typeof M === "object" && !e9.util.isArray(M)) {
                        if (M.message) J.message = M.message;
                        if (M.error) J.error = M.error
                    } else if (typeof M === "string") J.error = M
                }
                throw J
            }
            Y = !1, ++X
        } while (Q.length > 0);
        return !0
    }
});
