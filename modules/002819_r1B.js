var r1B = U((a1B) => {
    Object.defineProperty(a1B, "__esModule", {
        value: !0
    });
    a1B.deleteBaggage = a1B.setBaggage = a1B.getActiveBaggage = a1B.getBaggage = void 0;
    var Tx8 = rqA(),
        Px8 = aqA(),
        yd1 = (0, Px8.createContextKey)("OpenTelemetry Baggage Key");

    function n1B(A) {
        return A.getValue(yd1) || void 0
    }
    a1B.getBaggage = n1B;

    function Sx8() {
        return n1B(Tx8.ContextAPI.getInstance().active())
    }
    a1B.getActiveBaggage = Sx8;

    function xx8(A, Q) {
        return A.setValue(yd1, Q)
    }
    a1B.setBaggage = xx8;

    function yx8(A) {
        return A.deleteValue(yd1)
    }
    a1B.deleteBaggage = yx8
});
