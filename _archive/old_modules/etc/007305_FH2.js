var FH2 = U((HH2) => {
    Object.defineProperty(HH2, "__esModule", {
        value: !0
    });
    HH2.JsonLogsSerializer = void 0;
    var kD5 = OX0();
    HH2.JsonLogsSerializer = {
        serializeRequest: (A) => {
            let Q = (0, kD5.createExportLogsServiceRequest)(A, {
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
