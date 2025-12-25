function eXQ() {
    if (process.platform !== "darwin") return !1;
    try {
        return R3A("security", ["show-keychain-info"], {
            reject: !1,
            stdio: ["ignore", "pipe", "pipe"]
        }).exitCode === 36
    } catch {
        return !1
    }
}
