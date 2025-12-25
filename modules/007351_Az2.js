var Az2 = U((DCZ, eE2) => {
    eE2.exports = iSA;
    var MU5 = BX0(),
        RU5 = ZX0(),
        wI0 = RU5("fs");

    function iSA(A, Q, B) {
        if (typeof Q === "function") B = Q, Q = {};
        else if (!Q) Q = {};
        if (!B) return MU5(iSA, this, A, Q);
        if (!Q.xhr && wI0 && wI0.readFile) return wI0.readFile(A, function(Z, Y) {
            return Z && typeof XMLHttpRequest < "u" ? iSA.xhr(A, Q, B) : Z ? B(Z) : B(null, Q.binary ? Y : Y.toString("utf8"))
        });
        return iSA.xhr(A, Q, B)
    }
    iSA.xhr = function(Q, B, G) {
        var Z = new XMLHttpRequest;
        if (Z.onreadystatechange = function() {
                if (Z.readyState !== 4) return;
                if (Z.status !== 0 && Z.status !== 200) return G(Error("status " + Z.status));
                if (B.binary) {
                    var J = Z.response;
                    if (!J) {
                        J = [];
                        for (var X = 0; X < Z.responseText.length; ++X) J.push(Z.responseText.charCodeAt(X) & 255)
                    }
                    return G(null, typeof Uint8Array < "u" ? new Uint8Array(J) : J)
                }
                return G(null, Z.responseText)
            }, B.binary) {
            if ("overrideMimeType" in Z) Z.overrideMimeType("text/plain; charset=x-user-defined");
            Z.responseType = "arraybuffer"
        }
        Z.open("GET", Q), Z.send()
    }
});
