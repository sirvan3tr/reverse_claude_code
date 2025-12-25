var V7B = U((W7B) => {
    Object.defineProperty(W7B, "__esModule", {
        value: !0
    });
    W7B.getRPCMetadata = W7B.deleteRPCMetadata = W7B.setRPCMetadata = W7B.RPCType = void 0;
    var tl8 = y9(),
        Hp1 = (0, tl8.createContextKey)("OpenTelemetry SDK Context Key RPC_METADATA"),
        el8;
    (function(A) {
        A.HTTP = "http"
    })(el8 = W7B.RPCType || (W7B.RPCType = {}));

    function Ai8(A, Q) {
        return A.setValue(Hp1, Q)
    }
    W7B.setRPCMetadata = Ai8;

    function Qi8(A) {
        return A.deleteValue(Hp1)
    }
    W7B.deleteRPCMetadata = Qi8;

    function Bi8(A) {
        return A.getValue(Hp1)
    }
    W7B.getRPCMetadata = Bi8
});
