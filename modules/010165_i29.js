async function i29(A, Q, B) {
    let G = Q ? "enable" : "disable";
    if (B) NV1(B);
    let {
        enabled: Z,
        disabled: Y
    } = await u7(), X = c29(A, Q ? Y : Z);
    if (!X) return {
        success: !1,
        message: `Plugin "${A}" not found in ${Q?"disabled":"enabled"} plugins`
    };
    let I = A.includes("@") ? A : `${X.name}@${X.source?.split("@")[1]||"unknown"}`,
        W;
    if (B) {
        let K = md(B);
        W = {
            scope: B,
            projectPath: K
        };
        let V = ud(I);
        if (V.scope !== B) return {
            success: !1,
            message: `Plugin "${A}" is installed at ${V.scope} scope, not ${B}. Use --scope ${V.scope} or omit --scope to auto-detect.`
        }
    } else W = ud(I);
    if (!$s(W.scope)) return {
        success: !1,
        message: `Managed plugins cannot be ${G}d. They can only be updated.`
    };
    try {
        QB7(I, Q, X, W)
    } catch (K) {
        return {
            success: !1,
            message: K instanceof Error ? K.message : `Failed to ${G} plugin`
        }
    }
    return {
        success: !0,
        message: `Successfully ${G}d plugin: ${X.name} (scope: ${W.scope})`,
        pluginId: I,
        pluginName: X.name,
        scope: W.scope
    }
}
