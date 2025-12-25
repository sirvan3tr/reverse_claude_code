function _$0(A) {
    try {
        return As5(A, ir5.X_OK), !0
    } catch (Q) {
        try {
            return or5(A, ["--version"], {
                timeout: 1000,
                stdio: "ignore"
            }), !0
        } catch {
            return !1
        }
    }
}

