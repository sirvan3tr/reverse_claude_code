function Ji() {
    let A = Y3()?.organizationUuid;
    if (!A) return {
        hasAccess: !1,
        wasPartOfDefaultRollout: !1,
        needsRefresh: !1
    };
    let Q = b1(),
        B = (zB() ? Q.s1mAccessCache : Q.s1mNonSubscriberAccessCache)?.[A],
        G = Date.now();
    if (!B) return {
        hasAccess: !1,
        wasPartOfDefaultRollout: !1,
        needsRefresh: !0
    };
    let {
        hasAccess: Z,
        hasAccessNotAsDefault: Y,
        timestamp: J
    } = B, X = G - J > PD8;
    return {
        hasAccess: Z || (Y ?? !1),
        wasPartOfDefaultRollout: Z,
        needsRefresh: X
    }
}
