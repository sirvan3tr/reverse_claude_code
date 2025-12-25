var l79 = U((X87) => {
    var _H1 = qs(),
        G87 = aN0(),
        m79 = LH1(),
        Os = Ls(),
        ZL0 = sN0(),
        d79 = _H1.getBCHDigit(7973);

    function Z87(A, Q, B) {
        for (let G = 1; G <= 40; G++)
            if (Q <= X87.getCapacity(G, B, A)) return G;
        return
    }

    function p79(A, Q) {
        return Os.getCharCountIndicator(A, Q) + 4
    }

    function Y87(A, Q) {
        let B = 0;
        return A.forEach(function(G) {
            let Z = p79(G.mode, Q);
            B += Z + G.getBitsLength()
        }), B
    }

    function J87(A, Q) {
        for (let B = 1; B <= 40; B++)
            if (Y87(A, B) <= X87.getCapacity(B, Q, Os.MIXED)) return B;
        return
    }
    X87.from = function(Q, B) {
        if (ZL0.isValid(Q)) return parseInt(Q, 10);
        return B
    };
    X87.getCapacity = function(Q, B, G) {
        if (!ZL0.isValid(Q)) throw Error("Invalid QR Code version");
        if (typeof G > "u") G = Os.BYTE;
        let Z = _H1.getSymbolTotalCodewords(Q),
            Y = G87.getTotalCodewordsCount(Q, B),
            J = (Z - Y) * 8;
        if (G === Os.MIXED) return J;
        let X = J - p79(G, Q);
        switch (G) {
            case Os.NUMERIC:
                return Math.floor(X / 10 * 3);
            case Os.ALPHANUMERIC:
                return Math.floor(X / 11 * 2);
            case Os.KANJI:
                return Math.floor(X / 13);
            case Os.BYTE:
            default:
                return Math.floor(X / 8)
        }
    };
    X87.getBestVersionForData = function(Q, B) {
        let G, Z = m79.from(B, m79.M);
        if (Array.isArray(Q)) {
            if (Q.length > 1) return J87(Q, Z);
            if (Q.length === 0) return 1;
            G = Q[0]
        } else G = Q;
        return Z87(G.mode, G.getLength(), Z)
    };
    X87.getEncodedBits = function(Q) {
        if (!ZL0.isValid(Q) || Q < 7) throw Error("Invalid QR Code version");
        let B = Q << 12;
        while (_H1.getBCHDigit(B) - d79 >= 0) B ^= 7973 << _H1.getBCHDigit(B) - d79;
        return Q << 12 | B
    }
});
