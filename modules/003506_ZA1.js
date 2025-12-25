async function ZA1() {
    let {
        inProgress: A,
        backupPath: Q
    } = FB3();
    if (!A) return {
        status: "no_backup"
    };
    if (!Q || !jA().existsSync(Q)) return zLA(), {
        status: "no_backup"
    };
    try {
        let {
            code: B
        } = await WQ("defaults", ["import", "com.apple.Terminal", Q]);
        if (B !== 0) return {
            status: "failed",
            backupPath: Q
        };
        return await WQ("killall", ["cfprefsd"]), zLA(), {
            status: "restored"
        }
    } catch (B) {
        return t(Error(`Failed to restore Terminal.app settings with: ${B}`)), zLA(), {
            status: "failed",
            backupPath: Q
        }
    }
}
