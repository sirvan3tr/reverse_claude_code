async function fO1(A) {
    let Q = await a5A(A),
        B = Q?.organization?.organization_type,
        G = null;
    switch (B) {
        case "claude_max":
            G = "max";
            break;
        case "claude_pro":
            G = "pro";
            break;
        case "claude_enterprise":
            G = "enterprise";
            break;
        case "claude_team":
            G = "team";
            break;
        default:
            G = null;
            break
    }
    let Z = {
        subscriptionType: G,
        rateLimitTier: Q?.organization?.rate_limit_tier ?? null,
        hasExtraUsageEnabled: Q?.organization?.has_extra_usage_enabled ?? null
    };
    if (Q?.account?.display_name) Z.displayName = Q.account.display_name;
    return n("tengu_oauth_profile_fetch_success", {}), Z
}
