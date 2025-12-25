function dU3(A) {
    if (A.credentialScopes) return A.credentialScopes;
    if (A.endpoint) return `${A.endpoint}/.default`;
    if (A.baseUri) return `${A.baseUri}/.default`;
    if (A.credential && !A.credentialScopes) throw Error("When using credentials, the ServiceClientOptions must contain either a endpoint or a credentialScopes. Unable to create a bearerTokenAuthenticationPolicy");
    return
}
