function h69({
    allowedToolsCli: A,
    disallowedToolsCli: Q,
    baseToolsCli: B,
    permissionMode: G,
    allowDangerouslySkipPermissions: Z,
    addDirs: Y
}) {
    let J = G4A(A),
        X = G4A(Q);
    if (B && B.length > 0) {
        let $ = b27(B),
            L = new Set($),
            M = uq0().filter((R) => !L.has(R));
        X = [...X, ...M]
    }
    let I = [],
        W = new Map,
        K = process.env.PWD;
    if (K && K !== nQ() && f27({
            originalCwd: nQ(),
            processPwd: K
        })) W.set(K, {
        path: K,
        source: "session"
    });
    let V = gZ("tengu_disable_bypass_permissions_mode"),
        H = zQ() || {},
        D = H.permissions?.disableBypassPermissionsMode === "disable",
        E = u69({
            mode: G,
            additionalWorkingDirectories: W,
            alwaysAllowRules: {
                cliArg: J
            },
            alwaysDenyRules: {
                cliArg: X
            },
            alwaysAskRules: {},
            isBypassPermissionsModeAvailable: (G === "bypassPermissions" || Z) && !V && !D
        }, MA1()),
        z = [...H.permissions?.additionalDirectories || [], ...Y];
    for (let $ of z) {
        let L = tLA($, E);
        if (L.resultType === "success") E = WW(E, {
            type: "addDirectories",
            directories: [L.absolutePath],
            destination: "cliArg"
        });
        else if (L.resultType !== "alreadyInWorkingDirectory") I.push(eLA(L))
    }
    return {
        toolPermissionContext: E,
        warnings: I
    }
}
