function n07(A) {
    if (!A.officialMarketplaceAutoInstallAttempted) return !0;
    if (A.officialMarketplaceAutoInstalled) return !1;
    let Q = A.officialMarketplaceAutoInstallFailReason,
        B = A.officialMarketplaceAutoInstallRetryCount || 0,
        G = A.officialMarketplaceAutoInstallNextRetryTime,
        Z = Date.now();
    if (B >= WV1.MAX_ATTEMPTS) return !1;
    if (Q === "policy_blocked") return !1;
    if (G && Z < G) return !1;
    return Q === "unknown" || Q === "git_unavailable" || Q === void 0
}
