var Ls = U((s67) => {
    var o67 = sN0(),
        eN0 = tN0();
    s67.NUMERIC = {
        id: "Numeric",
        bit: 1,
        ccBits: [10, 12, 14]
    };
    s67.ALPHANUMERIC = {
        id: "Alphanumeric",
        bit: 2,
        ccBits: [9, 11, 13]
    };
    s67.BYTE = {
        id: "Byte",
        bit: 4,
        ccBits: [8, 16, 16]
    };
    s67.KANJI = {
        id: "Kanji",
        bit: 8,
        ccBits: [8, 10, 12]
    };
    s67.MIXED = {
        bit: -1
    };
    s67.getCharCountIndicator = function(Q, B) {
        if (!Q.ccBits) throw Error("Invalid mode: " + Q);
        if (!o67.isValid(B)) throw Error("Invalid version: " + B);
        if (B >= 1 && B < 10) return Q.ccBits[0];
        else if (B < 27) return Q.ccBits[1];
        return Q.ccBits[2]
    };
    s67.getBestModeForData = function(Q) {
        if (eN0.testNumeric(Q)) return s67.NUMERIC;
        else if (eN0.testAlphanumeric(Q)) return s67.ALPHANUMERIC;
        else if (eN0.testKanji(Q)) return s67.KANJI;
        else return s67.BYTE
    };
    s67.toString = function(Q) {
        if (Q && Q.id) return Q.id;
        throw Error("Invalid mode")
    };
    s67.isValid = function(Q) {
        return Q && Q.bit && Q.ccBits
    };

    function r67(A) {
        if (typeof A !== "string") throw Error("Param is not a string");
        switch (A.toLowerCase()) {
            case "numeric":
                return s67.NUMERIC;
            case "alphanumeric":
                return s67.ALPHANUMERIC;
            case "kanji":
                return s67.KANJI;
            case "byte":
                return s67.BYTE;
            default:
                throw Error("Unknown mode: " + A)
        }
    }
    s67.from = function(Q, B) {
        if (s67.isValid(Q)) return Q;
        try {
            return r67(Q)
        } catch (G) {
            return B
        }
    }
});
