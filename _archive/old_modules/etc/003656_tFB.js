function tFB() {
    try {
        return Y93("which", ["rg"], {
            stdio: "ignore",
            timeout: 1000
        }).status === 0
    } catch {
        return !1
    }
}
