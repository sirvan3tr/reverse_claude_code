async function Bn(A) {
    let Q = Date.now(),
        {
            stdout: B,
            code: G
        } = await g6("git", ["worktree", "list", "--porcelain"], {
            cwd: A,
            preserveOutputOnError: !1
        }),
        Z = Date.now() - Q;
    if (G !== 0) return n("tengu_worktree_detection", {
        duration_ms: Z,
        worktree_count: 0,
        success: !1
    }), [];
    let Y = B.split(`
`).filter((J) => J.startsWith("worktree ")).map((J) => J.slice(9));
    return n("tengu_worktree_detection", {
        duration_ms: Z,
        worktree_count: Y.length,
        success: !0
    }), Y
}
