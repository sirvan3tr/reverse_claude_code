function XV1(A) {
    if (q9() && A !== !0) return !1;
    if (A === !0) return !0;
    if (A === !1) return !1;
    if (F0(process.env.CLAUDE_CODE_ENABLE_CFC)) return !0;
    if (AI(process.env.CLAUDE_CODE_ENABLE_CFC)) return !1;
    let Q = b1();
    if (Q.claudeInChromeDefaultEnabled !== void 0) return Q.claudeInChromeDefaultEnabled;
    return !1
}

