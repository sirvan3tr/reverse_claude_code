function uXA(A, Q, B) {
    return {
        clientId: A,
        authority: Q.authority,
        scopes: Q.scopes,
        homeAccountIdentifier: B,
        claims: Q.claims,
        authenticationScheme: Q.authenticationScheme,
        resourceRequestMethod: Q.resourceRequestMethod,
        resourceRequestUri: Q.resourceRequestUri,
        shrClaims: Q.shrClaims,
        sshKid: Q.sshKid,
        embeddedClientId: Q.embeddedClientId || Q.tokenBodyParameters?.clientId
    }
}
