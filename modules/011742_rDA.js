function rDA() {
    if (cvA()) return "development build";
    if (F0(process.env.DISABLE_AUTOUPDATER)) return "DISABLE_AUTOUPDATER set";
    if (process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC) return "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC set";
    let A = b1();
    if (A.autoUpdates === !1 && (A.installMethod !== "native" || A.autoUpdatesProtectedForNative !== !0)) return "config";
    return null
}

