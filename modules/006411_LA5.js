function LA5() {
    let A = gB("policySettings");
    if (!A?.blockedMarketplaces) return null;
    return A.blockedMarketplaces
}

