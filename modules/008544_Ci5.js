async function Ci5(A) {
    try {
        let Q = await SQ.get(`https://claude.ai/api/web/domain_info?domain=${encodeURIComponent(A)}`);
        if (Q.status === 200) return Q.data.can_fetch === !0 ? {
            status: "allowed"
        } : {
            status: "blocked"
        };
        return {
            status: "check_failed",
            error: Error(`Domain check returned status ${Q.status}`)
        }
    } catch (Q) {
        return t(Q), {
            status: "check_failed",
            error: Q
        }
    }
}

