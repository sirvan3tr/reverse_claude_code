var tN0 = U((u67) => {
    var xbA = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    xbA = xbA.replace(/u/g, "\\u");
    var b67 = "(?:(?![A-Z0-9 $%*+\\-./:]|" + xbA + `)(?:.|[\r
]))+`;
    u67.KANJI = new RegExp(xbA, "g");
    u67.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    u67.BYTE = new RegExp(b67, "g");
    u67.NUMERIC = new RegExp("[0-9]+", "g");
    u67.ALPHANUMERIC = new RegExp("[A-Z $%*+\\-./:]+", "g");
    var f67 = new RegExp("^" + xbA + "$"),
        h67 = new RegExp("^[0-9]+$"),
        g67 = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    u67.testKanji = function(Q) {
        return f67.test(Q)
    };
    u67.testNumeric = function(Q) {
        return h67.test(Q)
    };
    u67.testAlphanumeric = function(Q) {
        return g67.test(Q)
    }
});
