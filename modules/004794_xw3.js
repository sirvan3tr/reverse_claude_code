function xw3(A, Q) {
    if (!Q) return !1;
    return A.indexOf(NXA.CACHE_KEY) === 0 && Q.hasOwnProperty("aliases") && Q.hasOwnProperty("preferred_cache") && Q.hasOwnProperty("preferred_network") && Q.hasOwnProperty("canonical_authority") && Q.hasOwnProperty("authorization_endpoint") && Q.hasOwnProperty("token_endpoint") && Q.hasOwnProperty("issuer") && Q.hasOwnProperty("aliasesFromNetwork") && Q.hasOwnProperty("endpointsFromNetwork") && Q.hasOwnProperty("expiresAt") && Q.hasOwnProperty("jwks_uri")
}

