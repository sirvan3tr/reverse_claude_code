function Dq1(A) {
    try {
        return umA(`dir "${A}"`, {
            stdio: "pipe"
        }), !0
    } catch {
        return !1
    }
}

