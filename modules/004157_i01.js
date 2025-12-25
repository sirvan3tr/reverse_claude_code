var i01 = U((HNG, LMB) => {
    var {
        isASCIIHex: CMB
    } = Jr1(), {
        utf8Encode: $MB
    } = l01();

    function _5(A) {
        return A.codePointAt(0)
    }

    function CW3(A) {
        let Q = A.toString(16).toUpperCase();
        if (Q.length === 1) Q = `0${Q}`;
        return `%${Q}`
    }

    function UMB(A) {
        let Q = new Uint8Array(A.byteLength),
            B = 0;
        for (let G = 0; G < A.byteLength; ++G) {
            let Z = A[G];
            if (Z !== 37) Q[B++] = Z;
            else if (Z === 37 && (!CMB(A[G + 1]) || !CMB(A[G + 2]))) Q[B++] = Z;
            else {
                let Y = parseInt(String.fromCodePoint(A[G + 1], A[G + 2]), 16);
                Q[B++] = Y, G += 2
            }
        }
        return Q.slice(0, B)
    }

    function $W3(A) {
        let Q = $MB(A);
        return UMB(Q)
    }

    function Xr1(A) {
        return A <= 31 || A > 126
    }
    var UW3 = new Set([_5(" "), _5('"'), _5("<"), _5(">"), _5("`")]);

    function wW3(A) {
        return Xr1(A) || UW3.has(A)
    }
    var qW3 = new Set([_5(" "), _5('"'), _5("#"), _5("<"), _5(">")]);

    function Ir1(A) {
        return Xr1(A) || qW3.has(A)
    }

    function NW3(A) {
        return Ir1(A) || A === _5("'")
    }
    var LW3 = new Set([_5("?"), _5("`"), _5("{"), _5("}"), _5("^")]);

    function wMB(A) {
        return Ir1(A) || LW3.has(A)
    }
    var OW3 = new Set([_5("/"), _5(":"), _5(";"), _5("="), _5("@"), _5("["), _5("\\"), _5("]"), _5("|")]);

    function qMB(A) {
        return wMB(A) || OW3.has(A)
    }
    var MW3 = new Set([_5("$"), _5("%"), _5("&"), _5("+"), _5(",")]);

    function RW3(A) {
        return qMB(A) || MW3.has(A)
    }
    var _W3 = new Set([_5("!"), _5("'"), _5("("), _5(")"), _5("~")]);

    function jW3(A) {
        return RW3(A) || _W3.has(A)
    }

    function NMB(A, Q) {
        let B = $MB(A),
            G = "";
        for (let Z of B)
            if (!Q(Z)) G += String.fromCharCode(Z);
            else G += CW3(Z);
        return G
    }

    function TW3(A, Q) {
        return NMB(String.fromCodePoint(A), Q)
    }

    function PW3(A, Q, B = !1) {
        let G = "";
        for (let Z of A)
            if (B && Z === " ") G += "+";
            else G += NMB(Z, Q);
        return G
    }
    LMB.exports = {
        isC0ControlPercentEncode: Xr1,
        isFragmentPercentEncode: wW3,
        isQueryPercentEncode: Ir1,
        isSpecialQueryPercentEncode: NW3,
        isPathPercentEncode: wMB,
        isUserinfoPercentEncode: qMB,
        isURLEncodedPercentEncode: jW3,
        percentDecodeString: $W3,
        percentDecodeBytes: UMB,
        utf8PercentEncodeString: PW3,
        utf8PercentEncodeCodePoint: TW3
    }
});
