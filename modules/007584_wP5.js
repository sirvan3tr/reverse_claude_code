function wP5() {
    try {
        let {
            key: Q
        } = nE({
            skipRetrievingKeyFromApiKeyHelper: !0
        });
        if (Q) return {
            headers: {
                "x-api-key": Q
            }
        }
    } catch {}
    let A = d6();
    if (A?.accessToken) return {
        headers: {
            Authorization: `Bearer ${A.accessToken}`,
            "anthropic-beta": vc
        }
    };
    return {
        headers: {},
        error: "No authentication available"
    }
}
