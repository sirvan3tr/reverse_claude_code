async function _A5() {
    try {
        let A = await WQ("ssh", ["-T", "-o", "BatchMode=yes", "-o", "ConnectTimeout=2", "-o", "StrictHostKeyChecking=accept-new", "git@github.com"], {
            timeout: 3000
        });
        return A.code === 1 && (A.stderr?.includes("successfully authenticated") || A.stdout?.includes("successfully authenticated"))
    } catch (A) {
        return k(`SSH configuration check failed: ${A instanceof Error?A.message:String(A)}`, {
            level: "warn"
        }), !1
    }
}
