var q21 = U((gN3) => {
    var JfB = obB(),
        w21 = YfB(),
        hN3 = ["HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512"];
    gN3.ALGORITHMS = hN3;
    gN3.sign = JfB.sign;
    gN3.verify = w21.verify;
    gN3.decode = w21.decode;
    gN3.isValid = w21.isValid;
    gN3.createSign = function(Q) {
        return new JfB(Q)
    };
    gN3.createVerify = function(Q) {
        return new w21(Q)
    }
});
