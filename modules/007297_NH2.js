var NH2 = U((wH2) => {
    Object.defineProperty(wH2, "__esModule", {
        value: !0
    });
    wH2.JsonTraceSerializer = void 0;
    var mD5 = TX0();
    wH2.JsonTraceSerializer = {
        serializeRequest: (A) => {
            let Q = (0, mD5.createExportTraceServiceRequest)(A, {
                useHex: !0,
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
