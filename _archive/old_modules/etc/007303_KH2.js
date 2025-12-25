var KH2 = U((IH2) => {
    Object.defineProperty(IH2, "__esModule", {
        value: !0
    });
    IH2.ProtobufTraceSerializer = void 0;
    var XH2 = vG1(),
        PD5 = TX0(),
        SD5 = XH2.opentelemetry.proto.collector.trace.v1.ExportTraceServiceResponse,
        xD5 = XH2.opentelemetry.proto.collector.trace.v1.ExportTraceServiceRequest;
    IH2.ProtobufTraceSerializer = {
        serializeRequest: (A) => {
            let Q = (0, PD5.createExportTraceServiceRequest)(A);
            return xD5.encode(Q).finish()
        },
        deserializeResponse: (A) => {
            return SD5.decode(A)
        }
    }
});
