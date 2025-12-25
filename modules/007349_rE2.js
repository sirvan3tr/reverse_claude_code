var rE2 = U((VCZ, oE2) => {
    var S$5 = 1 / 0,
        x$5 = "[object Symbol]",
        y$5 = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,
        v$5 = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
        JZ1 = "\\ud800-\\udfff",
        yE2 = "\\u0300-\\u036f\\ufe20-\\ufe23",
        vE2 = "\\u20d0-\\u20f0",
        kE2 = "\\u2700-\\u27bf",
        bE2 = "a-z\\xdf-\\xf6\\xf8-\\xff",
        k$5 = "\\xac\\xb1\\xd7\\xf7",
        b$5 = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf",
        f$5 = "\\u2000-\\u206f",
        h$5 = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",
        fE2 = "A-Z\\xc0-\\xd6\\xd8-\\xde",
        hE2 = "\\ufe0e\\ufe0f",
        gE2 = k$5 + b$5 + f$5 + h$5,
        zI0 = "['’]",
        g$5 = "[" + JZ1 + "]",
        RE2 = "[" + gE2 + "]",
        YZ1 = "[" + yE2 + vE2 + "]",
        uE2 = "\\d+",
        u$5 = "[" + kE2 + "]",
        mE2 = "[" + bE2 + "]",
        dE2 = "[^" + JZ1 + gE2 + uE2 + kE2 + bE2 + fE2 + "]",
        EI0 = "\\ud83c[\\udffb-\\udfff]",
        m$5 = "(?:" + YZ1 + "|" + EI0 + ")",
        pE2 = "[^" + JZ1 + "]",
        CI0 = "(?:\\ud83c[\\udde6-\\uddff]){2}",
        $I0 = "[\\ud800-\\udbff][\\udc00-\\udfff]",
        UVA = "[" + fE2 + "]",
        cE2 = "\\u200d",
        _E2 = "(?:" + mE2 + "|" + dE2 + ")",
        d$5 = "(?:" + UVA + "|" + dE2 + ")",
        jE2 = "(?:" + zI0 + "(?:d|ll|m|re|s|t|ve))?",
        TE2 = "(?:" + zI0 + "(?:D|LL|M|RE|S|T|VE))?",
        lE2 = m$5 + "?",
        iE2 = "[" + hE2 + "]?",
        p$5 = "(?:" + cE2 + "(?:" + [pE2, CI0, $I0].join("|") + ")" + iE2 + lE2 + ")*",
        nE2 = iE2 + lE2 + p$5,
        c$5 = "(?:" + [u$5, CI0, $I0].join("|") + ")" + nE2,
        l$5 = "(?:" + [pE2 + YZ1 + "?", YZ1, CI0, $I0, g$5].join("|") + ")",
        i$5 = RegExp(zI0, "g"),
        n$5 = RegExp(YZ1, "g"),
        a$5 = RegExp(EI0 + "(?=" + EI0 + ")|" + l$5 + nE2, "g"),
        o$5 = RegExp([UVA + "?" + mE2 + "+" + jE2 + "(?=" + [RE2, UVA, "$"].join("|") + ")", d$5 + "+" + TE2 + "(?=" + [RE2, UVA + _E2, "$"].join("|") + ")", UVA + "?" + _E2 + "+" + jE2, UVA + "+" + TE2, uE2, c$5].join("|"), "g"),
        r$5 = RegExp("[" + cE2 + JZ1 + yE2 + vE2 + hE2 + "]"),
        s$5 = /[a-z][A-Z]|[A-Z]{2,}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,
        t$5 = {
            "À": "A",
            "Á": "A",
            "Â": "A",
            "Ã": "A",
            "Ä": "A",
            "Å": "A",
            "à": "a",
            "á": "a",
            "â": "a",
            "ã": "a",
            "ä": "a",
            "å": "a",
            "Ç": "C",
            "ç": "c",
            "Ð": "D",
            "ð": "d",
            "È": "E",
            "É": "E",
            "Ê": "E",
            "Ë": "E",
            "è": "e",
            "é": "e",
            "ê": "e",
            "ë": "e",
            "Ì": "I",
            "Í": "I",
            "Î": "I",
            "Ï": "I",
            "ì": "i",
            "í": "i",
            "î": "i",
            "ï": "i",
            "Ñ": "N",
            "ñ": "n",
            "Ò": "O",
            "Ó": "O",
            "Ô": "O",
            "Õ": "O",
            "Ö": "O",
            "Ø": "O",
            "ò": "o",
            "ó": "o",
            "ô": "o",
            "õ": "o",
            "ö": "o",
            "ø": "o",
            "Ù": "U",
            "Ú": "U",
            "Û": "U",
            "Ü": "U",
            "ù": "u",
            "ú": "u",
            "û": "u",
            "ü": "u",
            "Ý": "Y",
            "ý": "y",
            "ÿ": "y",
            "Æ": "Ae",
            "æ": "ae",
            "Þ": "Th",
            "þ": "th",
            "ß": "ss",
            "Ā": "A",
            "Ă": "A",
            "Ą": "A",
            "ā": "a",
            "ă": "a",
            "ą": "a",
            "Ć": "C",
            "Ĉ": "C",
            "Ċ": "C",
            "Č": "C",
            "ć": "c",
            "ĉ": "c",
            "ċ": "c",
            "č": "c",
            "Ď": "D",
            "Đ": "D",
            "ď": "d",
            "đ": "d",
            "Ē": "E",
            "Ĕ": "E",
            "Ė": "E",
            "Ę": "E",
            "Ě": "E",
            "ē": "e",
            "ĕ": "e",
            "ė": "e",
            "ę": "e",
            "ě": "e",
            "Ĝ": "G",
            "Ğ": "G",
            "Ġ": "G",
            "Ģ": "G",
            "ĝ": "g",
            "ğ": "g",
            "ġ": "g",
            "ģ": "g",
            "Ĥ": "H",
            "Ħ": "H",
            "ĥ": "h",
            "ħ": "h",
            "Ĩ": "I",
            "Ī": "I",
            "Ĭ": "I",
            "Į": "I",
            "İ": "I",
            "ĩ": "i",
            "ī": "i",
            "ĭ": "i",
            "į": "i",
            "ı": "i",
            "Ĵ": "J",
            "ĵ": "j",
            "Ķ": "K",
            "ķ": "k",
            "ĸ": "k",
            "Ĺ": "L",
            "Ļ": "L",
            "Ľ": "L",
            "Ŀ": "L",
            "Ł": "L",
            "ĺ": "l",
            "ļ": "l",
            "ľ": "l",
            "ŀ": "l",
            "ł": "l",
            "Ń": "N",
            "Ņ": "N",
            "Ň": "N",
            "Ŋ": "N",
            "ń": "n",
            "ņ": "n",
            "ň": "n",
            "ŋ": "n",
            "Ō": "O",
            "Ŏ": "O",
            "Ő": "O",
            "ō": "o",
            "ŏ": "o",
            "ő": "o",
            "Ŕ": "R",
            "Ŗ": "R",
            "Ř": "R",
            "ŕ": "r",
            "ŗ": "r",
            "ř": "r",
            "Ś": "S",
            "Ŝ": "S",
            "Ş": "S",
            "Š": "S",
            "ś": "s",
            "ŝ": "s",
            "ş": "s",
            "š": "s",
            "Ţ": "T",
            "Ť": "T",
            "Ŧ": "T",
            "ţ": "t",
            "ť": "t",
            "ŧ": "t",
            "Ũ": "U",
            "Ū": "U",
            "Ŭ": "U",
            "Ů": "U",
            "Ű": "U",
            "Ų": "U",
            "ũ": "u",
            "ū": "u",
            "ŭ": "u",
            "ů": "u",
            "ű": "u",
            "ų": "u",
            "Ŵ": "W",
            "ŵ": "w",
            "Ŷ": "Y",
            "ŷ": "y",
            "Ÿ": "Y",
            "Ź": "Z",
            "Ż": "Z",
            "Ž": "Z",
            "ź": "z",
            "ż": "z",
            "ž": "z",
            "Ĳ": "IJ",
            "ĳ": "ij",
            "Œ": "Oe",
            "œ": "oe",
            "ŉ": "'n",
            "ſ": "ss"
        },
        e$5 = typeof global == "object" && global && global.Object === Object && global,
        AU5 = typeof self == "object" && self && self.Object === Object && self,
        QU5 = e$5 || AU5 || Function("return this")();

    function BU5(A, Q, B, G) {
        var Z = -1,
            Y = A ? A.length : 0;
        if (G && Y) B = A[++Z];
        while (++Z < Y) B = Q(B, A[Z], Z, A);
        return B
    }

    function GU5(A) {
        return A.split("")
    }

    function ZU5(A) {
        return A.match(y$5) || []
    }

    function YU5(A) {
        return function(Q) {
            return A == null ? void 0 : A[Q]
        }
    }
    var JU5 = YU5(t$5);

    function aE2(A) {
        return r$5.test(A)
    }

    function XU5(A) {
        return s$5.test(A)
    }

    function IU5(A) {
        return aE2(A) ? WU5(A) : GU5(A)
    }

    function WU5(A) {
        return A.match(a$5) || []
    }

    function KU5(A) {
        return A.match(o$5) || []
    }
    var VU5 = Object.prototype,
        HU5 = VU5.toString,
        PE2 = QU5.Symbol,
        SE2 = PE2 ? PE2.prototype : void 0,
        xE2 = SE2 ? SE2.toString : void 0;

    function DU5(A, Q, B) {
        var G = -1,
            Z = A.length;
        if (Q < 0) Q = -Q > Z ? 0 : Z + Q;
        if (B = B > Z ? Z : B, B < 0) B += Z;
        Z = Q > B ? 0 : B - Q >>> 0, Q >>>= 0;
        var Y = Array(Z);
        while (++G < Z) Y[G] = A[G + Q];
        return Y
    }

    function FU5(A) {
        if (typeof A == "string") return A;
        if (UU5(A)) return xE2 ? xE2.call(A) : "";
        var Q = A + "";
        return Q == "0" && 1 / A == -S$5 ? "-0" : Q
    }

    function EU5(A, Q, B) {
        var G = A.length;
        return B = B === void 0 ? G : B, !Q && B >= G ? A : DU5(A, Q, B)
    }

    function zU5(A) {
        return function(Q) {
            Q = XZ1(Q);
            var B = aE2(Q) ? IU5(Q) : void 0,
                G = B ? B[0] : Q.charAt(0),
                Z = B ? EU5(B, 1).join("") : Q.slice(1);
            return G[A]() + Z
        }
    }

    function CU5(A) {
        return function(Q) {
            return BU5(OU5(NU5(Q).replace(i$5, "")), A, "")
        }
    }

    function $U5(A) {
        return !!A && typeof A == "object"
    }

    function UU5(A) {
        return typeof A == "symbol" || $U5(A) && HU5.call(A) == x$5
    }

    function XZ1(A) {
        return A == null ? "" : FU5(A)
    }
    var wU5 = CU5(function(A, Q, B) {
        return Q = Q.toLowerCase(), A + (B ? qU5(Q) : Q)
    });

    function qU5(A) {
        return LU5(XZ1(A).toLowerCase())
    }

    function NU5(A) {
        return A = XZ1(A), A && A.replace(v$5, JU5).replace(n$5, "")
    }
    var LU5 = zU5("toUpperCase");

    function OU5(A, Q, B) {
        if (A = XZ1(A), Q = B ? void 0 : Q, Q === void 0) return XU5(A) ? KU5(A) : ZU5(A);
        return A.match(Q) || []
    }
    oE2.exports = wU5
});
