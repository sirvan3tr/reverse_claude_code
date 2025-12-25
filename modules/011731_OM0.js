function OM0(A) {
    if (A.installMethod !== void 0) return A;
    let Q = "unknown",
        B = A.autoUpdates ?? !0;
    switch (A.autoUpdaterStatus) {
        case "migrated":
            Q = "local";
            break;
        case "installed":
            Q = "native";
            break;
        case "disabled":
            B = !1;
            break;
        case "enabled":
        case "no_permissions":
        case "not_configured":
            Q = "global";
            break;
        case void 0:
            break
    }
    return {
        ...A,
        installMethod: Q,
        autoUpdates: B
    }
}

