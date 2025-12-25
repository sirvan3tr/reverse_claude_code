function gG7(A) {
    let Q = j_.basename(A),
        B = j_.basename(j_.dirname(A));
    if (Q === "plugin.json") return "plugin";
    if (Q === "marketplace.json") return "marketplace";
    if (B === ".claude-plugin") return "plugin";
    return "unknown"
}

