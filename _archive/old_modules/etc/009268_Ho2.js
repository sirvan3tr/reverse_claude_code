function Ho2({
    text: A,
    onOpenRateLimitOptions: Q
}) {
    let B = O6(),
        G = yZA(),
        Z = bP(),
        Y = B === "pro" || B === "max",
        J = B === "team" || B === "enterprise",
        X = G === "default_claude_max_20x",
        I = pG("hide_overages_option_at_rate_limit_hit", "enabled", !1),
        W = (o5A() || zB()) && (Y || Z),
        K = W && !X,
        [V, H] = tF.useState(!1),
        D = K && !V && Q;
    tF.useEffect(() => {
        if (D) H(!0), Q()
    }, [D, Q]);
    let F = tF.useMemo(() => {
        if (!W) return null;
        let E = Sd.isEnabled();
        if (X && E) return tF.default.createElement(C, {
            dimColor: !0
        }, "/extra-usage to finish what you're working on.");
        if (D) return tF.default.createElement(C, {
            dimColor: !0
        }, "Opening your options…");
        if (!J && (I || !E)) return tF.default.createElement(C, {
            dimColor: !0
        }, "/upgrade to increase your usage limit.");
        if (J) {
            if (!E) return null;
            if (xk()) return tF.default.createElement(C, {
                dimColor: !0
            }, "/extra-usage to finish what you're working on.");
            if (Z) return tF.default.createElement(C, {
                dimColor: !0
            }, "/extra-usage to request more usage from your admin.");
            return tF.default.createElement(C, {
                dimColor: !0
            }, "Contact your admin to request extra usage.")
        }
        return tF.default.createElement(C, {
            dimColor: !0
        }, "/upgrade or /extra-usage to finish what you're working on.")
    }, [W, X, J, Z, D, I]);
    return tF.default.createElement(k0, null, tF.default.createElement(T, {
        flexDirection: "column"
    }, tF.default.createElement(C, {
        color: "error"
    }, A), V ? null : F))
}
