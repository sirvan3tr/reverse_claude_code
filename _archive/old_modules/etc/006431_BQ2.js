async function BQ2({
    configuredMarketplaceCount: A,
    failedMarketplaceCount: Q
}) {
    if (!await N31()) return "git-not-installed";
    let G = MWA();
    if (G !== null) {
        if (G.length === 0) return "all-blocked-by-policy";
        if (A === 0) return "policy-restricts-sources"
    }
    if (A === 0) return "no-marketplaces-configured";
    if (Q > 0 && Q === A) return "all-marketplaces-failed";
    return "all-plugins-installed"
}
