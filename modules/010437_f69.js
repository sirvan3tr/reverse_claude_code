function f69({
    permissionModeCli: A,
    dangerouslySkipPermissions: Q
}) {
    let B = zQ() || {},
        G = gZ("tengu_disable_bypass_permissions_mode"),
        Z = B.permissions?.disableBypassPermissionsMode === "disable",
        Y = G || Z,
        J = [];
    if (Q) J.push("bypassPermissions");
    if (A) J.push(nA1(A));
    if (B.permissions?.defaultMode) J.push(B.permissions.defaultMode);
    let X;
    for (let I of J)
        if (I === "bypassPermissions" && Y) {
            if (G) k("bypassPermissions mode is disabled by Statsig gate", {
                level: "warn"
            }), X = "Bypass permissions mode was disabled by your organization policy";
            else k("bypassPermissions mode is disabled by settings", {
                level: "warn"
            }), X = "Bypass permissions mode was disabled by settings";
            continue
        } else return {
            mode: I,
            notification: X
        };
    return {
        mode: "default",
        notification: X
    }
}

