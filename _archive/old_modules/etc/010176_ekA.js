async function ekA(A, Q = "user") {
    NV1(Q);
    let {
        enabled: B,
        disabled: G
    } = await u7(), Z = [...B, ...G], Y = c29(A, Z);
    if (!Y) return {
        success: !1,
        message: `Plugin "${A}" not found in installed plugins`
    };
    let J = Hk(Q),
        X = gB(J),
        I = AB7(A, Y, X),
        W = md(Q),
        V = TR().plugins[I],
        H = V?.find(($) => $.scope === Q && $.projectPath === W);
    if (!H) {
        let {
            scope: $
        } = ud(I);
        if ($ !== Q && V && V.length > 0) return {
            success: !1,
            message: `Plugin "${A}" is installed in ${$} scope, not ${Q}. Use --scope ${$} to uninstall.`
        };
        return {
            success: !1,
            message: `Plugin "${A}" is not installed in ${Q} scope. Use --scope to specify the correct scope.`
        }
    }
    let D = H.installPath,
        F = {
            ...X?.enabledPlugins
        };
    F[I] = void 0, nB(J, {
        enabledPlugins: F
    }), sZ(), FQ2(I, Q, W);
    let z = TR().plugins[I];
    if ((!z || z.length === 0) && D) f51(D);
    return {
        success: !0,
        message: `Successfully uninstalled plugin: ${Y.name} (scope: ${Q})`,
        pluginId: I,
        pluginName: Y.name,
        scope: Q
    }
}
