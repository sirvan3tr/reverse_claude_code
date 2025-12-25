async function Rs3(A, Q, B, G) {
    for (let Z = 1; Z <= c81; Z++) {
        try {
            let J = K50.get(A),
                X = {
                    ...G
                };
            if (J) X["Last-Uuid"] = J;
            let I = await SQ.put(B, Q, {
                headers: X,
                validateStatus: (W) => W < 500
            });
            if (I.status === 200 || I.status === 201) return K50.set(A, Q.uuid), k(`Successfully persisted session log entry for session ${A}`), !0;
            if (I.status === 409) {
                let K = I.data.error?.message || "Concurrent modification detected";
                return t(Error(`Session persistence conflict: UUID mismatch for session ${A}, entry ${Q.uuid}. ${K}`)), V3("error", "session_persist_fail_concurrent_modification"), !1
            }
            if (I.status === 401) return k("Session token expired or invalid"), V3("error", "session_persist_fail_bad_token"), !1;
            k(`Failed to persist session log: ${I.status} ${I.statusText}`), V3("error", "session_persist_fail_status", {
                status: I.status,
                attempt: Z
            })
        } catch (J) {
            let X = J;
            t(Error(`Error persisting session log: ${X.message}`)), V3("error", "session_persist_fail_status", {
                status: X.status,
                attempt: Z
            })
        }
        if (Z === c81) return k(`Remote persistence failed after ${c81} attempts`), V3("error", "session_persist_error_retries_exhausted", {
            attempt: Z
        }), !1;
        let Y = Math.min(Ms3 * Math.pow(2, Z - 1), 8000);
        k(`Remote persistence attempt ${Z}/${c81} failed, retrying in ${Y}ms…`), await new Promise((J) => setTimeout(J, Y))
    }
    return !1
}
