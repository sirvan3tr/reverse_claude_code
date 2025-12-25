async function RkA() {
    if (!Ks2()) return null;
    let A = Y3()?.organizationUuid;
    if (!A) return null;
    let B = b1().passesEligibilityCache?.[A],
        G = Date.now();
    if (!B) return k("Passes: No cache, fetching eligibility"), await Xs2();
    if (G - B.timestamp > Is2) {
        k("Passes: Cache stale, returning cached data and refreshing in background"), Xs2();
        let {
            timestamp: J,
            ...X
        } = B;
        return X
    }
    k("Passes: Using fresh cached eligibility data");
    let {
        timestamp: Z,
        ...Y
    } = B;
    return Y
}
