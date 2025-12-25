function qM2(A) {
    if (!A?.leadAgentId) return !1;
    let Q = process.env.CLAUDE_CODE_AGENT_ID,
        B = A.leadAgentId;
    if (Q === B) return !0;
    if (!Q) return !0;
    return !1
}
