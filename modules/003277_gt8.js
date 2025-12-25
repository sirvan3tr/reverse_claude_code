function gt8() {
    if (ht8()) return !0;
    if (process.platform === "win32" && process.env.TERM_PROGRAM === "vscode" && process.env.TERM_PROGRAM_VERSION) return !0;
    return !1
}

