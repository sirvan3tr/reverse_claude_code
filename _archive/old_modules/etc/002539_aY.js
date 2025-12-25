function aY() {
    if (zB()) {
        let Q = d6();
        if (!Q?.accessToken) return {
            headers: {},
            error: "No OAuth token available"
        };
        return {
            headers: {
                Authorization: `Bearer ${Q.accessToken}`,
                "anthropic-beta": vc
            }
        }
    }
    let A = eq();
    if (!A) return {
        headers: {},
        error: "No API key available"
    };
    return {
        headers: {
            "x-api-key": A
        }
    }
}
