var wW2 = U(($W2) => {
    Object.defineProperty($W2, "__esModule", {
        value: !0
    });
    $W2.MeterProviderSharedState = void 0;
    var UV5 = fP(),
        wV5 = sX2(),
        qV5 = zW2(),
        NV5 = MSA();
    class CW2 {
        resource;
        viewRegistry = new wV5.ViewRegistry;
        metricCollectors = [];
        meterSharedStates = new Map;
        constructor(A) {
            this.resource = A
        }
        getMeterSharedState(A) {
            let Q = (0, UV5.instrumentationScopeId)(A),
                B = this.meterSharedStates.get(Q);
            if (B == null) B = new qV5.MeterSharedState(this, A), this.meterSharedStates.set(Q, B);
            return B
        }
        selectAggregations(A) {
            let Q = [];
            for (let B of this.metricCollectors) Q.push([B, (0, NV5.toAggregation)(B.selectAggregation(A))]);
            return Q
        }
    }
    $W2.MeterProviderSharedState = CW2
});
