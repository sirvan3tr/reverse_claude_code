function s43() {
    let A = ["flagSettings", "policySettings"];
    for (let Q of A) {
        let B = gB(Q);
        if (B?.sandbox?.enabled !== void 0 || B?.sandbox?.autoAllowBashIfSandboxed !== void 0 || B?.sandbox?.allowUnsandboxedCommands !== void 0) return !0
    }
    return !1
}
