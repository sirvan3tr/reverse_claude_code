function YP5() {
    let A = (process.env.OTEL_LOGS_EXPORTER || "").trim().split(",").filter(Boolean),
        Q = [];
    for (let B of A)
        if (B === "console") Q.push(new Ir.ConsoleLogRecordExporter);
        else if (B === "otlp") {
        let G = process.env.OTEL_EXPORTER_OTLP_LOGS_PROTOCOL?.trim() || process.env.OTEL_EXPORTER_OTLP_PROTOCOL?.trim(),
            Z = HV0();
        switch (G) {
            case "grpc":
                Q.push(new lO2.OTLPLogExporter);
                break;
            case "http/json":
                Q.push(new KV0.OTLPLogExporter(Z));
                break;
            case "http/protobuf":
                Q.push(new cO2.OTLPLogExporter(Z));
                break;
            default:
                throw Error(`Unknown protocol set in OTEL_EXPORTER_OTLP_LOGS_PROTOCOL or OTEL_EXPORTER_OTLP_PROTOCOL env var: ${G}`)
        }
    } else throw Error(`Unknown exporter type set in OTEL_LOGS_EXPORTER env var: ${B}`);
    return Q
}

