var J10 = O(() => {
    qG();
    TkB();
    ykB();
    PRA(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    tw3 = {
        clientId: c0.EMPTY_STRING,
        authority: c0.DEFAULT_AUTHORITY,
        clientSecret: c0.EMPTY_STRING,
        clientAssertion: c0.EMPTY_STRING,
        clientCertificate: {
            thumbprint: c0.EMPTY_STRING,
            thumbprintSha256: c0.EMPTY_STRING,
            privateKey: c0.EMPTY_STRING,
            x5c: c0.EMPTY_STRING
        },
        knownAuthorities: [],
        cloudDiscoveryMetadata: c0.EMPTY_STRING,
        authorityMetadata: c0.EMPTY_STRING,
        clientCapabilities: [],
        protocolMode: Bz.AAD,
        azureCloudOptions: {
            azureCloudInstance: zu.None,
            tenant: c0.EMPTY_STRING
        },
        skipAuthorityMetadataCache: !1,
        encodeExtraQueryParams: !1
    }, ew3 = {
        claimsBasedCachingEnabled: !1
    }, Y10 = {
        loggerCallback: () => {},
        piiLoggingEnabled: !1,
        logLevel: _X.Info
    }, Aq3 = {
        loggerOptions: Y10,
        networkClient: new jRA,
        proxyUrl: c0.EMPTY_STRING,
        customAgentOptions: {},
        disableInternalRetries: !1
    }, Qq3 = {
        application: {
            appName: c0.EMPTY_STRING,
            appVersion: c0.EMPTY_STRING
        }
    }
});
