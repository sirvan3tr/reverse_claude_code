var n79 = U((V87) => {
    var YL0 = qs(),
        i79 = YL0.getBCHDigit(1335);
    V87.getEncodedBits = function(Q, B) {
        let G = Q.bit << 3 | B,
            Z = G << 10;
        while (YL0.getBCHDigit(Z) - i79 >= 0) Z ^= 1335 << YL0.getBCHDigit(Z) - i79;
        return (G << 10 | Z) ^ 21522
    }
});
