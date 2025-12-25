function MWA() {
    let A = gB("policySettings");
    if (!A?.strictKnownMarketplaces) return null;
    return A.strictKnownMarketplaces
}

