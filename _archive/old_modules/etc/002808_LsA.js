var LsA = U((yAB) => {
    Object.defineProperty(yAB, "__esModule", {
        value: !0
    });
    yAB.INVALID_SPAN_CONTEXT = yAB.INVALID_TRACEID = yAB.INVALID_SPANID = void 0;
    var xS8 = Ed1();
    yAB.INVALID_SPANID = "0000000000000000";
    yAB.INVALID_TRACEID = "00000000000000000000000000000000";
    yAB.INVALID_SPAN_CONTEXT = {
        traceId: yAB.INVALID_TRACEID,
        spanId: yAB.INVALID_SPANID,
        traceFlags: xS8.TraceFlags.NONE
    }
});
