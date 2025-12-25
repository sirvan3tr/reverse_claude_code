async function ZIQ(A) {
    try {
        let Q = await SQ.post(D9().API_KEY_URL, null, {
                headers: {
                    Authorization: `Bearer ${A}`
                }
            }),
            B = Q.data?.raw_key;
        if (B) return JIQ(B), n("tengu_oauth_api_key", {
            status: "success",
            statusCode: Q.status
        }), B;
        return null
    } catch (Q) {
        throw n("tengu_oauth_api_key", {
            status: "failure",
            error: Q instanceof Error ? Q.message : String(Q)
        }), Q
    }
}

