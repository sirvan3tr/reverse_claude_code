var sqA = U((a0B) => {
    Object.defineProperty(a0B, "__esModule", {
        value: !0
    });
    a0B.isTracingSuppressed = a0B.unsuppressTracing = a0B.suppressTracing = void 0;
    var Ny8 = y9(),
        sd1 = (0, Ny8.createContextKey)("OpenTelemetry SDK Context Key SUPPRESS_TRACING");

    function Ly8(A) {
        return A.setValue(sd1, !0)
    }
    a0B.suppressTracing = Ly8;

    function Oy8(A) {
        return A.deleteValue(sd1)
    }
    a0B.unsuppressTracing = Oy8;

    function My8(A) {
        return A.getValue(sd1) === !0
    }
    a0B.isTracingSuppressed = My8
});
