function vkB({
    auth: A,
    broker: Q,
    cache: B,
    system: G,
    telemetry: Z
}) {
    let Y = {
        ...Aq3,
        networkClient: new jRA(G?.proxyUrl, G?.customAgentOptions),
        loggerOptions: G?.loggerOptions || Y10,
        disableInternalRetries: G?.disableInternalRetries || !1
    };
    if (!!A.clientCertificate && !A.clientCertificate.thumbprint && !A.clientCertificate.thumbprintSha256) throw aJ.createStateNotFoundError();
    return {
        auth: {
            ...tw3,
            ...A
        },
        broker: {
            ...Q
        },
        cache: {
            ...ew3,
            ...B
        },
        system: {
            ...Y,
            ...G
        },
        telemetry: {
            ...Qq3,
            ...Z
        }
    }
}

