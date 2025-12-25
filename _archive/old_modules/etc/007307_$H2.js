var $H2 = U((zH2) => {
    Object.defineProperty(zH2, "__esModule", {
        value: !0
    });
    zH2.JsonMetricsSerializer = void 0;
    var hD5 = _X0();
    zH2.JsonMetricsSerializer = {
        serializeRequest: (A) => {
            let Q = (0, hD5.createExportMetricsServiceRequest)([A], {
                useLongBits: !1
            });
            return new TextEncoder().encode(JSON.stringify(Q))
        },
        deserializeResponse: (A) => {
            if (A.length === 0) return {};
            return JSON.parse(new TextDecoder().decode(A))
        }
    }
});
