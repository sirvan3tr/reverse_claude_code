function Qd(A, Q = rT5) {
    if (A.length <= Q) return {
        content: A,
        truncated: !1
    };
    return {
        content: A.slice(0, Q) + `

[TRUNCATED - Content exceeds 60KB limit]`,
        truncated: !0
    }
}

