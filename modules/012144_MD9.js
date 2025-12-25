function MD9() {
    let Q = dG().ignorePatterns;
    if (!Q || !Array.isArray(Q) || Q.length === 0) return;
    let B = [];
    for (let Y of Q) {
        let J = ZK7(Y);
        B.push({
            toolName: "Read",
            ruleContent: J
        }, {
            toolName: "Edit",
            ruleContent: J
        })
    }
    if (_A1({
            ruleValues: B,
            ruleBehavior: "deny"
        }, "localSettings")) try {
        hZ((Y) => {
            let {
                ignorePatterns: J,
                ...X
            } = Y;
            return X
        }), n("tengu_migrate_ignore_patterns_success", {
            ignore_patterns_count: Q.length
        })
    } catch (Y) {
        t(Error(`Failed to remove ignorePatterns from config: ${Y instanceof Error?Y.message:String(Y)}`)), n("tengu_migrate_ignore_patterns_config_cleanup_error", {
            ignore_patterns_count: Q.length
        })
    } else t(Error("Failed to migrate ignorePatterns to settings permissions")), n("tengu_migrate_ignore_patterns_error", {
        ignore_patterns_count: Q.length
    })
}
