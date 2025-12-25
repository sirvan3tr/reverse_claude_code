async function la5(A = "latest", Q, B) {
    let G = Date.now(),
        Z = Q === FW1;
    try {
        let Y = await SQ.get(`${Q}/${A}`, {
                timeout: 30000,
                responseType: "text",
                ...B
            }),
            J = Date.now() - G;
        return n("tengu_version_check_success", {
            latency_ms: J,
            source_gcs: Z
        }), Y.data.trim()
    } catch (Y) {
        let J = Date.now() - G,
            X = Y instanceof Error ? Y.message : String(Y),
            I;
        if (SQ.isAxiosError(Y) && Y.response) I = Y.response.status;
        throw n("tengu_version_check_failure", {
            latency_ms: J,
            http_status: I,
            source_gcs: Z,
            is_timeout: X.includes("timeout")
        }), t(Error(`Failed to fetch version from ${Q}/${A}: ${X}`)), Error(`Failed to fetch version from ${A}: ${Y}`)
    }
}
