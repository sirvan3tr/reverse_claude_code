function yr(A) {
    if (A.type !== "user") return !1;
    if (Array.isArray(A.message.content) && A.message.content[0]?.type === "tool_result") return !1;
    if (MX1(A)) return !1;
    if (A.isMeta) return !1;
    let Q = A.message.content,
        B = typeof Q === "string" ? Q.trim() : Q[Q.length - 1]?.type === "text" ? Q[Q.length - 1].text.trim() : "";
    if (B.indexOf("<local-command-stdout>") !== -1 || B.indexOf("<local-command-stderr>") !== -1 || B.indexOf("<bash-stdout>") !== -1 || B.indexOf("<bash-stderr>") !== -1) return !1;
    return !0
}
