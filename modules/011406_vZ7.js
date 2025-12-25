function vZ7({
    onDone: A,
    context: Q
}) {
    let [B, G] = sd.useState(null), Z = hKA(), Y = O6(), J = yZA(), X = Y3()?.hasExtraUsageEnabled === !0, I = Y === "pro", W = Y === "max", K = W && J === "default_claude_max_20x", V = Y === "team" || Y === "enterprise", H = (I || W) && pG("hide_overages_option_at_rate_limit_hit", "enabled", !1), D = sd.useMemo(() => {
        let z = [{
            label: "Stop and wait for limit to reset",
            value: "cancel"
        }];
        if (!H && Sd.isEnabled()) {
            let $ = xk(),
                L = V && !$,
                N = Z.overageDisabledReason === "out_of_credits" || Z.overageDisabledReason === "org_level_disabled_until" || Z.overageDisabledReason === "org_service_zero_credit_limit";
            if (L && N);
            else {
                let M = Z.overageStatus === "rejected" || Z.overageStatus === "allowed_warning",
                    R;
                if (L) R = M ? "Request more" : "Request extra usage";
                else R = X ? "Add funds to continue with extra usage" : "Switch to extra usage";
                z.push({
                    label: R,
                    value: "extra-usage"
                })
            }
        }
        if (!K && !V && BfA.isEnabled()) z.push({
            label: "Upgrade your plan",
            value: "upgrade"
        });
        return z
    }, [K, V, X, H, Z.overageStatus, Z.overageDisabledReason]);

    function F() {
        n("tengu_rate_limit_options_menu_cancel", {}), A(void 0, {
            display: "skip"
        })
    }

    function E(z) {
        if (z === "upgrade") n("tengu_rate_limit_options_menu_select_upgrade", {}), BfA.call(A, Q).then(($) => {
            if ($) G($)
        });
        else if (z === "extra-usage") n("tengu_rate_limit_options_menu_select_extra_usage", {}), Sd.call(A, Q).then(($) => {
            if ($) G($)
        });
        else if (z === "cancel") F()
    }
    if (B) return B;
    return sd.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderColor: "suggestion",
        paddingLeft: 1,
        paddingRight: 1,
        gap: 1
    }, sd.default.createElement(C, null, "What do you want to do?"), sd.default.createElement(x0, {
        options: D,
        onChange: E,
        onCancel: F,
        visibleOptionCount: D.length
    }))
}
