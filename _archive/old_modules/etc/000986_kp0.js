var kp0 = U((Pj7, vp0) => {
    function Hl9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function Dl9(...A) {
        return A.map((B) => Hl9(B)).join("")
    }

    function Fl9(A) {
        let Q = {
                ruleDeclaration: /^[a-zA-Z][a-zA-Z0-9-]*/,
                unexpectedChars: /[!@#$^&',?+~`|:]/
            },
            B = ["ALPHA", "BIT", "CHAR", "CR", "CRLF", "CTL", "DIGIT", "DQUOTE", "HEXDIG", "HTAB", "LF", "LWSP", "OCTET", "SP", "VCHAR", "WSP"],
            G = A.COMMENT(/;/, /$/),
            Z = {
                className: "symbol",
                begin: /%b[0-1]+(-[0-1]+|(\.[0-1]+)+){0,1}/
            },
            Y = {
                className: "symbol",
                begin: /%d[0-9]+(-[0-9]+|(\.[0-9]+)+){0,1}/
            },
            J = {
                className: "symbol",
                begin: /%x[0-9A-F]+(-[0-9A-F]+|(\.[0-9A-F]+)+){0,1}/
            },
            X = {
                className: "symbol",
                begin: /%[si]/
            },
            I = {
                className: "attribute",
                begin: Dl9(Q.ruleDeclaration, /(?=\s*=)/)
            };
        return {
            name: "Augmented Backus-Naur Form",
            illegal: Q.unexpectedChars,
            keywords: B,
            contains: [I, G, Z, Y, J, X, A.QUOTE_STRING_MODE, A.NUMBER_MODE]
        }
    }
    vp0.exports = Fl9
});
