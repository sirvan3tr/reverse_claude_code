function OX1() {
    if (process.env.MAX_THINKING_TOKENS) return parseInt(process.env.MAX_THINKING_TOKENS, 10) > 0;
    let {
        settings: A
    } = VS();
    if (A.alwaysThinkingEnabled === !1) return !1;
    return Vu5(p3())
}
