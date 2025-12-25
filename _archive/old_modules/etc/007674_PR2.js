var PR2 = U((dS5) => {
    var {
        DOMParser: gS5
    } = jR2();
    dS5.parse = mS5;
    var tY1 = 3,
        TR2 = 4,
        uS5 = 8;

    function AH0(A) {
        return A.nodeType === tY1 || A.nodeType === uS5 || A.nodeType === TR2
    }

    function Id(A) {
        if (!A.childNodes || A.childNodes.length === 0) return !0;
        else return !1
    }

    function M9A(A, Q) {
        if (!A) throw Error(Q)
    }

    function mS5(A) {
        var Q = new gS5().parseFromString(A);
        M9A(Q.documentElement.nodeName === "plist", "malformed document. First element should be <plist>");
        var B = WHA(Q.documentElement);
        if (B.length == 1) B = B[0];
        return B
    }

    function WHA(A) {
        var Q, B, G, Z, Y, J, X, I;
        if (!A) return null;
        if (A.nodeName === "plist") {
            if (Y = [], Id(A)) return Y;
            for (Q = 0; Q < A.childNodes.length; Q++)
                if (!AH0(A.childNodes[Q])) Y.push(WHA(A.childNodes[Q]));
            return Y
        } else if (A.nodeName === "dict") {
            if (B = {}, G = null, X = 0, Id(A)) return B;
            for (Q = 0; Q < A.childNodes.length; Q++) {
                if (AH0(A.childNodes[Q])) continue;
                if (X % 2 === 0) M9A(A.childNodes[Q].nodeName === "key", "Missing key while parsing <dict/>."), G = WHA(A.childNodes[Q]);
                else M9A(A.childNodes[Q].nodeName !== "key", 'Unexpected key "' + WHA(A.childNodes[Q]) + '" while parsing <dict/>.'), B[G] = WHA(A.childNodes[Q]);
                X += 1
            }
            if (X % 2 === 1) B[G] = "";
            return B
        } else if (A.nodeName === "array") {
            if (Y = [], Id(A)) return Y;
            for (Q = 0; Q < A.childNodes.length; Q++)
                if (!AH0(A.childNodes[Q])) {
                    if (J = WHA(A.childNodes[Q]), J != null) Y.push(J)
                } return Y
        } else if (A.nodeName === "#text");
        else if (A.nodeName === "key") {
            if (Id(A)) return "";
            return M9A(A.childNodes[0].nodeValue !== "__proto__", "__proto__ keys can lead to prototype pollution. More details on CVE-2022-22912"), A.childNodes[0].nodeValue
        } else if (A.nodeName === "string") {
            if (J = "", Id(A)) return J;
            for (Q = 0; Q < A.childNodes.length; Q++) {
                var I = A.childNodes[Q].nodeType;
                if (I === tY1 || I === TR2) J += A.childNodes[Q].nodeValue
            }
            return J
        } else if (A.nodeName === "integer") return M9A(!Id(A), 'Cannot parse "" as integer.'), parseInt(A.childNodes[0].nodeValue, 10);
        else if (A.nodeName === "real") {
            M9A(!Id(A), 'Cannot parse "" as real.'), J = "";
            for (Q = 0; Q < A.childNodes.length; Q++)
                if (A.childNodes[Q].nodeType === tY1) J += A.childNodes[Q].nodeValue;
            return parseFloat(J)
        } else if (A.nodeName === "data") {
            if (J = "", Id(A)) return Buffer.from(J, "base64");
            for (Q = 0; Q < A.childNodes.length; Q++)
                if (A.childNodes[Q].nodeType === tY1) J += A.childNodes[Q].nodeValue.replace(/\s+/g, "");
            return Buffer.from(J, "base64")
        } else if (A.nodeName === "date") return M9A(!Id(A), 'Cannot parse "" as Date.'), new Date(A.childNodes[0].nodeValue);
        else if (A.nodeName === "null") return null;
        else if (A.nodeName === "true") return !0;
        else if (A.nodeName === "false") return !1;
        else throw Error("Invalid PLIST tag " + A.nodeName)
    }
});
