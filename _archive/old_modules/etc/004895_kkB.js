function kkB({
    clientCapabilities: A,
    managedIdentityIdParams: Q,
    system: B
}) {
    let G = new Z10(Q),
        Z = B?.loggerOptions || Y10,
        Y;
    if (B?.networkClient) Y = B.networkClient;
    else Y = new jRA(B?.proxyUrl, B?.customAgentOptions);
    return {
        clientCapabilities: A || [],
        managedIdentityId: G,
        system: {
            loggerOptions: Z,
            networkClient: Y
        },
        disableInternalRetries: B?.disableInternalRetries || !1
    }
}
