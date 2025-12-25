function nvB({
    authOptions: A,
    systemOptions: Q,
    loggerOptions: B,
    cacheOptions: G,
    storageInterface: Z,
    networkInterface: Y,
    cryptoInterface: J,
    clientCredentials: X,
    libraryInfo: I,
    telemetry: W,
    serverTelemetryManager: K,
    persistencePlugin: V,
    serializableCache: H
}) {
    let D = {
        ...iU3,
        ...B
    };
    return {
        authOptions: eU3(A),
        systemOptions: {
            ...lU3,
            ...Q
        },
        loggerOptions: D,
        cacheOptions: {
            ...nU3,
            ...G
        },
        storageInterface: Z || new OB1(A.clientId, MXA, new Jw(D), new xXA),
        networkInterface: Y || aU3,
        cryptoInterface: J || MXA,
        clientCredentials: X || rU3,
        libraryInfo: {
            ...oU3,
            ...I
        },
        telemetry: {
            ...tU3,
            ...W
        },
        serverTelemetryManager: K || null,
        persistencePlugin: V || null,
        serializableCache: H || null
    }
}

