async function Wx5(A, Q, B, G, Z) {
    let Y = Date.now();
    try {
        k(`[teleport] Starting fetch for session: ${A}`), G?.("fetching_logs");
        let J = Date.now(),
            X = await B12(A, B, Q);
        if (k(`[teleport] Session logs fetched in ${Date.now()-J}ms`), X === null) throw Error("Failed to fetch session logs");
        let I = Date.now(),
            W = X.filter((V) => jTA(V) && !V.isSidechain);
        k(`[teleport] Filtered ${X.length} entries to ${W.length} messages in ${Date.now()-I}ms`), G?.("fetching_branch");
        let K = Z ? W50(Z) : void 0;
        if (K) k(`[teleport] Found branch: ${K}`);
        return k(`[teleport] Total teleportFromSessionsAPI time: ${Date.now()-Y}ms`), {
            log: W,
            branch: K
        }
    } catch (J) {
        let X = J instanceof Error ? J : Error(String(J));
        if (SQ.isAxiosError(J) && J.response?.status === 404) throw n("tengu_teleport_error_session_not_found_404", {
            sessionId: A
        }), new DV(`${A} not found.`, `${A} not found.
${V1.dim("Run /status in Claude Code to check your account.")}`);
        throw t(X), Error(`Failed to fetch session from Sessions API: ${X.message}`)
    }
}
