var IG0 = U((s8Z, q42) => {
    var lWA = d8();
    UP();
    U7();
    var z2 = lWA.asn1,
        iWA = q42.exports = lWA.pkcs7asn1 = lWA.pkcs7asn1 || {};
    lWA.pkcs7 = lWA.pkcs7 || {};
    lWA.pkcs7.asn1 = iWA;
    var U42 = {
        name: "ContentInfo",
        tagClass: z2.Class.UNIVERSAL,
        type: z2.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "ContentInfo.ContentType",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.OID,
            constructed: !1,
            capture: "contentType"
        }, {
            name: "ContentInfo.content",
            tagClass: z2.Class.CONTEXT_SPECIFIC,
            type: 0,
            constructed: !0,
            optional: !0,
            captureAsn1: "content"
        }]
    };
    iWA.contentInfoValidator = U42;
    var w42 = {
        name: "EncryptedContentInfo",
        tagClass: z2.Class.UNIVERSAL,
        type: z2.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "EncryptedContentInfo.contentType",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.OID,
            constructed: !1,
            capture: "contentType"
        }, {
            name: "EncryptedContentInfo.contentEncryptionAlgorithm",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "EncryptedContentInfo.contentEncryptionAlgorithm.algorithm",
                tagClass: z2.Class.UNIVERSAL,
                type: z2.Type.OID,
                constructed: !1,
                capture: "encAlgorithm"
            }, {
                name: "EncryptedContentInfo.contentEncryptionAlgorithm.parameter",
                tagClass: z2.Class.UNIVERSAL,
                captureAsn1: "encParameter"
            }]
        }, {
            name: "EncryptedContentInfo.encryptedContent",
            tagClass: z2.Class.CONTEXT_SPECIFIC,
            type: 0,
            capture: "encryptedContent",
            captureAsn1: "encryptedContentAsn1"
        }]
    };
    iWA.envelopedDataValidator = {
        name: "EnvelopedData",
        tagClass: z2.Class.UNIVERSAL,
        type: z2.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "EnvelopedData.Version",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.INTEGER,
            constructed: !1,
            capture: "version"
        }, {
            name: "EnvelopedData.RecipientInfos",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.SET,
            constructed: !0,
            captureAsn1: "recipientInfos"
        }].concat(w42)
    };
    iWA.encryptedDataValidator = {
        name: "EncryptedData",
        tagClass: z2.Class.UNIVERSAL,
        type: z2.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "EncryptedData.Version",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.INTEGER,
            constructed: !1,
            capture: "version"
        }].concat(w42)
    };
    var j95 = {
        name: "SignerInfo",
        tagClass: z2.Class.UNIVERSAL,
        type: z2.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "SignerInfo.version",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.INTEGER,
            constructed: !1
        }, {
            name: "SignerInfo.issuerAndSerialNumber",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "SignerInfo.issuerAndSerialNumber.issuer",
                tagClass: z2.Class.UNIVERSAL,
                type: z2.Type.SEQUENCE,
                constructed: !0,
                captureAsn1: "issuer"
            }, {
                name: "SignerInfo.issuerAndSerialNumber.serialNumber",
                tagClass: z2.Class.UNIVERSAL,
                type: z2.Type.INTEGER,
                constructed: !1,
                capture: "serial"
            }]
        }, {
            name: "SignerInfo.digestAlgorithm",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "SignerInfo.digestAlgorithm.algorithm",
                tagClass: z2.Class.UNIVERSAL,
                type: z2.Type.OID,
                constructed: !1,
                capture: "digestAlgorithm"
            }, {
                name: "SignerInfo.digestAlgorithm.parameter",
                tagClass: z2.Class.UNIVERSAL,
                constructed: !1,
                captureAsn1: "digestParameter",
                optional: !0
            }]
        }, {
            name: "SignerInfo.authenticatedAttributes",
            tagClass: z2.Class.CONTEXT_SPECIFIC,
            type: 0,
            constructed: !0,
            optional: !0,
            capture: "authenticatedAttributes"
        }, {
            name: "SignerInfo.digestEncryptionAlgorithm",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.SEQUENCE,
            constructed: !0,
            capture: "signatureAlgorithm"
        }, {
            name: "SignerInfo.encryptedDigest",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.OCTETSTRING,
            constructed: !1,
            capture: "signature"
        }, {
            name: "SignerInfo.unauthenticatedAttributes",
            tagClass: z2.Class.CONTEXT_SPECIFIC,
            type: 1,
            constructed: !0,
            optional: !0,
            capture: "unauthenticatedAttributes"
        }]
    };
    iWA.signedDataValidator = {
        name: "SignedData",
        tagClass: z2.Class.UNIVERSAL,
        type: z2.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "SignedData.Version",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.INTEGER,
            constructed: !1,
            capture: "version"
        }, {
            name: "SignedData.DigestAlgorithms",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.SET,
            constructed: !0,
            captureAsn1: "digestAlgorithms"
        }, U42, {
            name: "SignedData.Certificates",
            tagClass: z2.Class.CONTEXT_SPECIFIC,
            type: 0,
            optional: !0,
            captureAsn1: "certificates"
        }, {
            name: "SignedData.CertificateRevocationLists",
            tagClass: z2.Class.CONTEXT_SPECIFIC,
            type: 1,
            optional: !0,
            captureAsn1: "crls"
        }, {
            name: "SignedData.SignerInfos",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.SET,
            capture: "signerInfos",
            optional: !0,
            value: [j95]
        }]
    };
    iWA.recipientInfoValidator = {
        name: "RecipientInfo",
        tagClass: z2.Class.UNIVERSAL,
        type: z2.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "RecipientInfo.version",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.INTEGER,
            constructed: !1,
            capture: "version"
        }, {
            name: "RecipientInfo.issuerAndSerial",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "RecipientInfo.issuerAndSerial.issuer",
                tagClass: z2.Class.UNIVERSAL,
                type: z2.Type.SEQUENCE,
                constructed: !0,
                captureAsn1: "issuer"
            }, {
                name: "RecipientInfo.issuerAndSerial.serialNumber",
                tagClass: z2.Class.UNIVERSAL,
                type: z2.Type.INTEGER,
                constructed: !1,
                capture: "serial"
            }]
        }, {
            name: "RecipientInfo.keyEncryptionAlgorithm",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "RecipientInfo.keyEncryptionAlgorithm.algorithm",
                tagClass: z2.Class.UNIVERSAL,
                type: z2.Type.OID,
                constructed: !1,
                capture: "encAlgorithm"
            }, {
                name: "RecipientInfo.keyEncryptionAlgorithm.parameter",
                tagClass: z2.Class.UNIVERSAL,
                constructed: !1,
                captureAsn1: "encParameter",
                optional: !0
            }]
        }, {
            name: "RecipientInfo.encryptedKey",
            tagClass: z2.Class.UNIVERSAL,
            type: z2.Type.OCTETSTRING,
            constructed: !1,
            capture: "encKey"
        }]
    }
});
