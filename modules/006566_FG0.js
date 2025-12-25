var FG0 = U((G3Z, y42) => {
    var Go = d8();
    UP();
    ea();
    XG0();
    Z2A();
    W51();
    HG0();
    z51();
    XPA();
    U7();
    U51();
    var DG0 = Go.asn1,
        aWA = y42.exports = Go.pki = Go.pki || {};
    aWA.pemToDer = function(A) {
        var Q = Go.pem.decode(A)[0];
        if (Q.procType && Q.procType.type === "ENCRYPTED") throw Error("Could not convert PEM to DER; PEM is encrypted.");
        return Go.util.createBuffer(Q.body)
    };
    aWA.privateKeyFromPem = function(A) {
        var Q = Go.pem.decode(A)[0];
        if (Q.type !== "PRIVATE KEY" && Q.type !== "RSA PRIVATE KEY") {
            var B = Error('Could not convert private key from PEM; PEM header type is not "PRIVATE KEY" or "RSA PRIVATE KEY".');
            throw B.headerType = Q.type, B
        }
        if (Q.procType && Q.procType.type === "ENCRYPTED") throw Error("Could not convert private key from PEM; PEM is encrypted.");
        var G = DG0.fromDer(Q.body);
        return aWA.privateKeyFromAsn1(G)
    };
    aWA.privateKeyToPem = function(A, Q) {
        var B = {
            type: "RSA PRIVATE KEY",
            body: DG0.toDer(aWA.privateKeyToAsn1(A)).getBytes()
        };
        return Go.pem.encode(B, {
            maxline: Q
        })
    };
    aWA.privateKeyInfoToPem = function(A, Q) {
        var B = {
            type: "PRIVATE KEY",
            body: DG0.toDer(A).getBytes()
        };
        return Go.pem.encode(B, {
            maxline: Q
        })
    }
});
