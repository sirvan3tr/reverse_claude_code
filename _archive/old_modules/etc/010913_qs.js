var qs = U((Z67) => {
    var iN0, G67 = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085, 1156, 1258, 1364, 1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532, 3706];
    Z67.getSymbolSize = function(Q) {
        if (!Q) throw Error('"version" cannot be null or undefined');
        if (Q < 1 || Q > 40) throw Error('"version" should be in range from 1 to 40');
        return Q * 4 + 17
    };
    Z67.getSymbolTotalCodewords = function(Q) {
        return G67[Q]
    };
    Z67.getBCHDigit = function(A) {
        let Q = 0;
        while (A !== 0) Q++, A >>>= 1;
        return Q
    };
    Z67.setToSJISFunction = function(Q) {
        if (typeof Q !== "function") throw Error('"toSJISFunc" is not a valid function.');
        iN0 = Q
    };
    Z67.isKanjiModeEnabled = function() {
        return typeof iN0 < "u"
    };
    Z67.toSJIS = function(Q) {
        return iN0(Q)
    }
});
