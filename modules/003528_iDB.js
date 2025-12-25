async function iDB(A) {
    let {
        code: Q
    } = await WQ("/usr/libexec/PlistBuddy", ["-c", `Add :'Window Settings':'${A}':useOptionAsMetaKey bool true`, gYA()]);
    if (Q !== 0) {
        let {
            code: B
        } = await WQ("/usr/libexec/PlistBuddy", ["-c", `Set :'Window Settings':'${A}':useOptionAsMetaKey true`, gYA()]);
        if (B !== 0) return t(Error(`Failed to enable Option as Meta key for Terminal.app profile: ${A}`)), !1
    }
    return !0
}
