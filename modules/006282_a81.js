function a81(A, {
    isLite: Q = !1,
    includeSidechains: B = !1,
    includeAgentSessions: G = !1
} = {}) {
    if (!Q && !A.messages?.length) return !1;
    if (A.firstPrompt?.startsWith("API Error")) return !1;
    if (A.summary?.startsWith("API Error")) return !1;
    if (!B && A.isSidechain) return !1;
    if (!G && A.teamName) return !1;
    return !0
}

