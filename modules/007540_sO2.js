async function sO2() {
    let A = gT0();
    if (!A) return;
    let Q = parseInt(process.env.CLAUDE_CODE_OTEL_FLUSH_TIMEOUT_MS || "5000");
    try {
        let B = [A.forceFlush()],
            G = ghA();
        if (G) B.push(G.forceFlush());
        let Z = uhA();
        if (Z) B.push(Z.forceFlush());
        await Promise.race([Promise.all(B), new Promise((Y, J) => setTimeout(() => J(Error("OpenTelemetry flush timeout")), Q))]), k("Telemetry flushed successfully")
    } catch (B) {
        if (B instanceof Error && B.message.includes("timeout")) k(`Telemetry flush timed out after ${Q}ms. Some metrics may not be exported.`, {
            level: "warn"
        });
        else k(`Telemetry flush failed: ${B instanceof Error?B.message:String(B)}`, {
            level: "error"
        })
    }
}

