function O17() {
    let A = b1(),
        {
            eligible: Q,
            hasCache: B
        } = yK1();
    if (!Q || !B) return !1;
    if ((A.passesUpsellSeenCount ?? 0) >= 3) return !1;
    if (A.hasVisitedPasses) return !1;
    return !0
}

