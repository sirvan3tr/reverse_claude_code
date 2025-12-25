function HbA() {
    let A = gZ("tengu_disable_bypass_permissions_mode"),
        B = (zQ() || {}).permissions?.disableBypassPermissionsMode === "disable";
    return A || B
}

