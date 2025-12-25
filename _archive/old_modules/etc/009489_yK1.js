function yK1() {
    if (!Ks2()) return {
        eligible: !1,
        needsRefresh: !1,
        hasCache: !1
    };
    let A = Y3()?.organizationUuid;
    if (!A) return {
        eligible: !1,
        needsRefresh: !1,
        hasCache: !1
    };
    let B = b1().passesEligibilityCache?.[A];
    if (!B) return {
        eligible: !1,
        needsRefresh: !0,
        hasCache: !1
    };
    let {
        eligible: G,
        timestamp: Z
    } = B, J = Date.now() - Z > Is2;
    return {
        eligible: G,
        needsRefresh: J,
        hasCache: !0
    }
}
