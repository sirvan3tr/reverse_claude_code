async function G12(A, Q, B) {
    try {
        let G = await SQ.get(Q, {
            headers: B,
            timeout: 1e4,
            validateStatus: (Z) => Z < 500
        });
        if (G.status === 200) {
            let Z = G.data;
            if (!Z || typeof Z !== "object" || !Array.isArray(Z.loglines)) return t(Error(`Invalid session logs response format: ${JSON.stringify(Z)}`)), V3("error", "session_get_fail_invalid_response"), null;
            let Y = Z.loglines;
            return k(`Fetched ${Y.length} session logs for session ${A}`), Y
        }
        if (G.status === 404) return k(`No existing logs for session ${A}`), V3("warn", "session_get_no_logs_for_session"), [];
        if (G.status === 401) throw k("Auth token expired or invalid"), V3("error", "session_get_fail_bad_token"), Error("Your session has expired. Please run /login to sign in again.");
        return k(`Failed to fetch session logs: ${G.status} ${G.statusText}`), V3("error", "session_get_fail_status", {
            status: G.status
        }), null
    } catch (G) {
        let Z = G;
        return t(Error(`Error fetching session logs: ${Z.message}`)), V3("error", "session_get_fail_status", {
            status: Z.status
        }), null
    }
}
