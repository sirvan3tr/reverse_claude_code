var $d1 = U((mAB) => {
    Object.defineProperty(mAB, "__esModule", {
        value: !0
    });
    mAB.getSpanContext = mAB.setSpanContext = mAB.deleteSpan = mAB.setSpan = mAB.getActiveSpan = mAB.getSpan = void 0;
    var vS8 = aqA(),
        kS8 = OsA(),
        bS8 = rqA(),
        zd1 = (0, vS8.createContextKey)("OpenTelemetry Context Key SPAN");

    function Cd1(A) {
        return A.getValue(zd1) || void 0
    }
    mAB.getSpan = Cd1;

    function fS8() {
        return Cd1(bS8.ContextAPI.getInstance().active())
    }
    mAB.getActiveSpan = fS8;

    function uAB(A, Q) {
        return A.setValue(zd1, Q)
    }
    mAB.setSpan = uAB;

    function hS8(A) {
        return A.deleteValue(zd1)
    }
    mAB.deleteSpan = hS8;

    function gS8(A, Q) {
        return uAB(A, new kS8.NonRecordingSpan(Q))
    }
    mAB.setSpanContext = gS8;

    function uS8(A) {
        var Q;
        return (Q = Cd1(A)) === null || Q === void 0 ? void 0 : Q.spanContext()
    }
    mAB.getSpanContext = uS8
});
