function Da5(A) {
    try {
        let Q = process.platform === "win32" ? "where" : "which";
        return Kd2(`${Q} ${A}`, {
            stdio: "ignore"
        }), !0
    } catch {
        return !1
    }
}
