var MsA = U((iAB) => {
    Object.defineProperty(iAB, "__esModule", {
        value: !0
    });
    iAB.wrapSpanContext = iAB.isSpanContextValid = iAB.isValidSpanId = iAB.isValidTraceId = void 0;
    var pAB = LsA(),
        iS8 = OsA(),
        nS8 = /^([0-9a-f]{32})$/i,
        aS8 = /^[0-9a-f]{16}$/i;

    function cAB(A) {
        return nS8.test(A) && A !== pAB.INVALID_TRACEID
    }
    iAB.isValidTraceId = cAB;

    function lAB(A) {
        return aS8.test(A) && A !== pAB.INVALID_SPANID
    }
    iAB.isValidSpanId = lAB;

    function oS8(A) {
        return cAB(A.traceId) && lAB(A.spanId)
    }
    iAB.isSpanContextValid = oS8;

    function rS8(A) {
        return new iS8.NonRecordingSpan(A)
    }
    iAB.wrapSpanContext = rS8
});
