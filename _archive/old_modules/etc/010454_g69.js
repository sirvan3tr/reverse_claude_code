async function g69(A) {
    if (!A.isBypassPermissionsModeAvailable) return;
    if (!await mw0()) return;
    k("bypassPermissions mode is being disabled by Statsig gate (async check)", {
        level: "warn"
    }), j8(1, "bypass_permissions_disabled")
}
