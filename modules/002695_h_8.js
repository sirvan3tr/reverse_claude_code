function h_8() {
    let A = process.env.CLAUDE_CODE_API_KEY_HELPER_TTL_MS;
    if (A) {
        let Q = parseInt(A, 10);
        if (!Number.isNaN(Q) && Q >= 0) return Q;
        k(`Found CLAUDE_CODE_API_KEY_HELPER_TTL_MS env var, but it was not a valid number. Got ${A}`, {
            level: "error"
        })
    }
    return f_8
}

