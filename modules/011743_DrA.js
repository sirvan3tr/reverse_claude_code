function DrA() {
    if (F0(process.env.DISABLE_COST_WARNINGS)) return !1;
    if (zB()) return !1;
    let Q = Ei(),
        B = eq() !== null;
    if (!Q.hasToken && !B) return !1;
    let G = b1(),
        Z = G.oauthAccount?.organizationRole,
        Y = G.oauthAccount?.workspaceRole;
    if (!Z || !Y) return !1;
    return ["admin", "billing"].includes(Z) || ["workspace_admin", "workspace_billing"].includes(Y)
}

