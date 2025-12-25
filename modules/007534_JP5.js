function JP5() {
    let A = (process.env.OTEL_TRACES_EXPORTER || "").trim().split(",").filter(Boolean),
        Q = [];
    for (let B of A)
        if (B === "console") Q.push(new Wr.ConsoleSpanExporter);
        else if (B === "otlp") {
        let G = process.env.OTEL_EXPORTER_OTLP_TRACES_PROTOCOL?.trim() || process.env.OTEL_EXPORTER_OTLP_PROTOCOL?.trim(),
            Z = HV0();
        switch (G) {
            case "grpc":
                Q.push(new nO2.OTLPTraceExporter);
                break;
            case "http/json":
                Q.push(new VV0.OTLPTraceExporter(Z));
                break;
            case "http/protobuf":
                Q.push(new iO2.OTLPTraceExporter(Z));
                break;
            default:
                throw Error(`Unknown protocol set in OTEL_EXPORTER_OTLP_TRACES_PROTOCOL or OTEL_EXPORTER_OTLP_PROTOCOL env var: ${G}`)
        }
    } else throw Error(`Unknown exporter type set in OTEL_TRACES_EXPORTER env var: ${B}`);
    return Q
}

