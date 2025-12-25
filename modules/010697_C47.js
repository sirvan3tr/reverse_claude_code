function C47({
    extraUsage: A,
    maxWidth: Q
}) {
    let B = O6();
    if (!(B === "pro" || B === "max")) return !1;
    if (!A.is_enabled) {
        if (Sd.isEnabled()) return lB.createElement(T, {
            flexDirection: "column"
        }, lB.createElement(C, {
            bold: !0
        }, VN0), lB.createElement(C, {
            dimColor: !0
        }, "Extra usage not enabled • /extra-usage to enable"));
        return null
    }
    if (A.monthly_limit === null) return lB.createElement(T, {
        flexDirection: "column"
    }, lB.createElement(C, {
        bold: !0
    }, VN0), lB.createElement(C, {
        dimColor: !0
    }, "Unlimited"));
    if (typeof A.used_credits !== "number" || typeof A.utilization !== "number") return null;
    let Z = EqA(A.used_credits / 100, 2),
        Y = EqA(A.monthly_limit / 100, 2),
        J = new Date,
        X = new Date(J.getFullYear(), J.getMonth() + 1, 1);
    return lB.createElement(H39, {
        title: VN0,
        limit: {
            utilization: A.utilization,
            resets_at: X.toISOString()
        },
        showTimeInReset: !1,
        extraSubtext: `${Z} / ${Y} spent`,
        maxWidth: Q
    })
}
