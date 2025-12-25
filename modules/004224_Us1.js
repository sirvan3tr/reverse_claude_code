var Us1 = U((ME3) => {
    var gTB = jTB(),
        NQ1 = hTB(),
        OE3 = ["HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512"];
    ME3.ALGORITHMS = OE3;
    ME3.sign = gTB.sign;
    ME3.verify = NQ1.verify;
    ME3.decode = NQ1.decode;
    ME3.isValid = NQ1.isValid;
    ME3.createSign = function(Q) {
        return new gTB(Q)
    };
    ME3.createVerify = function(Q) {
        return new NQ1(Q)
    }
});
