function ex5(A) {
    if (!F0(process.env.CLAUDE_CODE_ENABLE_TOKEN_USAGE_ATTACHMENT)) return [];
    let Q = EHA(),
        B = gK(A);
    return [{
        type: "token_usage",
        used: B,
        total: Q,
        remaining: Q - B
    }]
}

