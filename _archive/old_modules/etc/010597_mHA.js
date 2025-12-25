function mHA(A) {
    if (!_B.isSandboxingEnabled()) return !1;
    if (A.dangerouslyDisableSandbox && _B.areUnsandboxedCommandsAllowed()) return !1;
    if (!A.command) return !1;
    if (d97(A.command)) return !1;
    return !0
}
