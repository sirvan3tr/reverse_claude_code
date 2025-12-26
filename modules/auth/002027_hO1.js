function hO1({
    accountUuid: A,
    emailAddress: Q,
    organizationUuid: B,
    displayName: G,
    hasExtraUsageEnabled: Z
}) {
    let Y = {
        accountUuid: A,
        emailAddress: Q,
        organizationUuid: B,
        hasExtraUsageEnabled: Z
    };
    if (G) Y.displayName = G;
    d0((J) => {
        if (J.oauthAccount?.accountUuid === Y.accountUuid && J.oauthAccount?.emailAddress === Y.emailAddress && J.oauthAccount?.organizationUuid === Y.organizationUuid && J.oauthAccount?.displayName === Y.displayName && J.oauthAccount?.hasExtraUsageEnabled === Y.hasExtraUsageEnabled) return J;
        return {
            ...J,
            oauthAccount: Y
        }
    })
}
