function KP5() {
    let A = {},
        Q = process.env.OTEL_EXPORTER_OTLP_HEADERS;
    if (Q)
        for (let B of Q.split(",")) {
            let [G, ...Z] = B.split("=");
            if (G && Z.length > 0) A[G.trim()] = Z.join("=").trim()
        }
    return A
}

