function s39(A) {
    try {
        h47("git", ["rev-parse", "--is-inside-work-tree"], {
            cwd: A,
            stdio: "ignore"
        })
    } catch (Q) {
        return !1
    }
    return !0
}
