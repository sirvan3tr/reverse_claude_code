async function na5(A) {
    let Q = Date.now(),
        B;
    try {
        B = pa5(iC0(ua5(), "claude-cdn-dark-read-")), await Xp2(A, B, Jp2);
        let G = Date.now() - Q;
        n("tengu_native_cdn_dark_read_success", {
            latency_ms: G
        }), k(`CDN dark read succeeded for ${A}`)
    } catch (G) {
        let Z = Date.now() - Q,
            Y = G instanceof Error ? G.message : String(G),
            J;
        if (SQ.isAxiosError(G) && G.response) J = G.response.status;
        n("tengu_native_cdn_dark_read_failure", {
            latency_ms: Z,
            http_status: J,
            is_timeout: Y.includes("timeout"),
            is_checksum_mismatch: Y.includes("Checksum mismatch")
        }), t(Error(`CDN dark read failed for ${A}: ${Y}`))
    } finally {
        if (B) try {
            let G = fvA(Ob());
            da5(iC0(B, G)), ca5(B)
        } catch {}
    }
}
