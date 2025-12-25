var o42 = U((U45) => {
    var $45 = d8();
    UP();
    var QD = $45.asn1;
    U45.privateKeyValidator = {
        name: "PrivateKeyInfo",
        tagClass: QD.Class.UNIVERSAL,
        type: QD.Type.SEQUENCE,
        constructed: !0,
        value: [{
            name: "PrivateKeyInfo.version",
            tagClass: QD.Class.UNIVERSAL,
            type: QD.Type.INTEGER,
            constructed: !1,
            capture: "privateKeyVersion"
        }, {
            name: "PrivateKeyInfo.privateKeyAlgorithm",
            tagClass: QD.Class.UNIVERSAL,
            type: QD.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "AlgorithmIdentifier.algorithm",
                tagClass: QD.Class.UNIVERSAL,
                type: QD.Type.OID,
                constructed: !1,
                capture: "privateKeyOid"
            }]
        }, {
            name: "PrivateKeyInfo",
            tagClass: QD.Class.UNIVERSAL,
            type: QD.Type.OCTETSTRING,
            constructed: !1,
            capture: "privateKey"
        }]
    };
    U45.publicKeyValidator = {
        name: "SubjectPublicKeyInfo",
        tagClass: QD.Class.UNIVERSAL,
        type: QD.Type.SEQUENCE,
        constructed: !0,
        captureAsn1: "subjectPublicKeyInfo",
        value: [{
            name: "SubjectPublicKeyInfo.AlgorithmIdentifier",
            tagClass: QD.Class.UNIVERSAL,
            type: QD.Type.SEQUENCE,
            constructed: !0,
            value: [{
                name: "AlgorithmIdentifier.algorithm",
                tagClass: QD.Class.UNIVERSAL,
                type: QD.Type.OID,
                constructed: !1,
                capture: "publicKeyOid"
            }]
        }, {
            tagClass: QD.Class.UNIVERSAL,
            type: QD.Type.BITSTRING,
            constructed: !1,
            composed: !0,
            captureBitStringValue: "ed25519PublicKey"
        }]
    }
});
