async function wA5(A) {
    try {
        let {
            cmd: Q
        } = AQ2.findActualExecutable(A, []);
        try {
            return UA5(Q, e02.F_OK | e02.X_OK), !0
        } catch (B) {
            return k(`Command '${A}' found at '${Q}' but not accessible: ${B}`), !1
        }
    } catch (Q) {
        return k(`Command '${A}' not found in PATH: ${Q}`), !1
    }
}
