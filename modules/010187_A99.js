function A99() {
    let A = new Map,
        Q = [{
            scope: "managed",
            source: "policySettings"
        }, {
            scope: "user",
            source: "userSettings"
        }, {
            scope: "project",
            source: "projectSettings"
        }, {
            scope: "local",
            source: "localSettings"
        }, {
            scope: "flag",
            source: "flagSettings"
        }];
    for (let {
            scope: B,
            source: G
        }
        of Q) {
        let Z = gB(G);
        if (!Z?.enabledPlugins) continue;
        for (let [Y, J] of Object.entries(Z.enabledPlugins)) {
            if (!Y.includes("@")) continue;
            if (J === !0) A.set(Y, B);
            else if (J === !1) A.delete(Y)
        }
    }
    return k(`Found ${A.size} enabled plugins with scopes: ${Array.from(A.entries()).map(([B,G])=>`${B}(${G})`).join(", ")}`), A
}
