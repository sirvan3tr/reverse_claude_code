async function nDB(A) {
    let {
        code: Q
    } = await WQ("/usr/libexec/PlistBuddy", ["-c", `Add :'Window Settings':'${A}':Bell bool false`, gYA()]);
    if (Q !== 0) {
        let {
            code: B
        } = await WQ("/usr/libexec/PlistBuddy", ["-c", `Set :'Window Settings':'${A}':Bell false`, gYA()]);
        if (B !== 0) return t(Error(`Failed to disable audio bell for Terminal.app profile: ${A}`)), !1
    }
    return !0
}
