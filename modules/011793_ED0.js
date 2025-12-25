function ED0(A) {
    let Q = q4(A),
        B = ps(Q);
    if (B.endsWith("/.claude/settings.json") || B.endsWith("/.claude/settings.local.json")) return !0;
    return JX7().some((G) => ps(G) === B)
}

