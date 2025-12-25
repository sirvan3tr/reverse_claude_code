function ZP5() {
    let A = (process.env.OTEL_METRICS_EXPORTER || "").trim().split(",").filter(Boolean),
        Q = parseInt(process.env.OTEL_METRIC_EXPORT_INTERVAL || BP5.toString()),
        B = [];
    for (let G of A)
        if (G === "console") {
            let Z = new vxA.ConsoleMetricExporter,
                Y = Z.export.bind(Z);
            Z.export = (J, X) => {
                if (J.resource && J.resource.attributes) k(`
=== Resource Attributes ===`), k(JSON.stringify(J.resource.attributes)), k(`===========================
`);
                return Y(J, X)
            }, B.push(Z)
        } else if (G === "otlp") {
        let Z = process.env.OTEL_EXPORTER_OTLP_METRICS_PROTOCOL?.trim() || process.env.OTEL_EXPORTER_OTLP_PROTOCOL?.trim(),
            Y = HV0();
        switch (Z) {
            case "grpc":
                B.push(new mO2.OTLPMetricExporter);
                break;
            case "http/json":
                B.push(new dO2.OTLPMetricExporter(Y));
                break;
            case "http/protobuf":
                B.push(new uO2.OTLPMetricExporter(Y));
                break;
            default:
                throw Error(`Unknown protocol set in OTEL_EXPORTER_OTLP_METRICS_PROTOCOL or OTEL_EXPORTER_OTLP_PROTOCOL env var: ${Z}`)
        }
    } else if (G === "prometheus") B.push(new pO2.PrometheusExporter);
    else throw Error(`Unknown exporter type set in OTEL_EXPORTER_OTLP_METRICS_PROTOCOL or OTEL_EXPORTER_OTLP_PROTOCOL env var: ${G}`);
    return B.map((G) => {
        if ("export" in G) return new WV0.PeriodicExportingMetricReader({
            exporter: G,
            exportIntervalMillis: Q
        });
        return G
    })
}

