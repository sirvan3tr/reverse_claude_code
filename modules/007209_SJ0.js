var SJ0 = U((TJ2) => {
    Object.defineProperty(TJ2, "__esModule", {
        value: !0
    });
    TJ2.getSignificand = TJ2.getNormalBase2 = TJ2.MIN_VALUE = TJ2.MAX_NORMAL_EXPONENT = TJ2.MIN_NORMAL_EXPONENT = TJ2.SIGNIFICAND_WIDTH = void 0;
    TJ2.SIGNIFICAND_WIDTH = 52;
    var CW5 = 2146435072,
        $W5 = 1048575,
        PJ0 = 1023;
    TJ2.MIN_NORMAL_EXPONENT = -PJ0 + 1;
    TJ2.MAX_NORMAL_EXPONENT = PJ0;
    TJ2.MIN_VALUE = Math.pow(2, -1022);

    function UW5(A) {
        let Q = new DataView(new ArrayBuffer(8));
        return Q.setFloat64(0, A), ((Q.getUint32(0) & CW5) >> 20) - PJ0
    }
    TJ2.getNormalBase2 = UW5;

    function wW5(A) {
        let Q = new DataView(new ArrayBuffer(8));
        Q.setFloat64(0, A);
        let B = Q.getUint32(0),
            G = Q.getUint32(4);
        return (B & $W5) * Math.pow(2, 32) + G
    }
    TJ2.getSignificand = wW5
});
