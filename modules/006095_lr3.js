async function lr3(A, Q, {
    metadata: B,
    resource: G,
    authorizationCode: Z,
    fetchFn: Y
} = {}) {
    let J = A.clientMetadata.scope,
        X;
    if (A.prepareTokenRequest) X = await A.prepareTokenRequest(J);
    if (!X) {
        if (!Z) throw Error("Either provider.prepareTokenRequest() or authorizationCode is required");
        if (!A.redirectUrl) throw Error("redirectUrl is required for authorization_code flow");
        let W = await A.codeVerifier();
        X = cr3(Z, W, A.redirectUrl)
    }
    let I = await A.clientInformation();
    return DA2(Q, {
        metadata: B,
        tokenRequestParams: X,
        clientInformation: I !== null && I !== void 0 ? I : void 0,
        addClientAuthentication: A.addClientAuthentication,
        resource: G,
        fetchFn: Y
    })
}
