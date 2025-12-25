function tgB(A, Q, B, G) {
    let Z = RRA.getStandardAuthorizeRequestParameters({
        ...A.auth,
        authority: Q,
        redirectUri: B.redirectUri || ""
    }, B, G);
    if (J2.addLibraryInfo(Z, {
            sku: iC.MSAL_SKU,
            version: iT,
            cpu: process.arch || "",
            os: process.platform || ""
        }), A.auth.protocolMode !== Bz.OIDC) J2.addApplicationTelemetry(Z, A.telemetry.application);
    if (J2.addResponseType(Z, qXA.CODE), B.codeChallenge && B.codeChallengeMethod) J2.addCodeChallengeParams(Z, B.codeChallenge, B.codeChallengeMethod);
    return J2.addExtraQueryParameters(Z, B.extraQueryParameters || {}), RRA.getAuthorizeUrl(Q, Z, A.auth.encodeExtraQueryParams, B.extraQueryParameters)
}
