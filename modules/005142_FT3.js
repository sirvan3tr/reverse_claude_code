function FT3(A, Q, B = {}) {
    var G, Z, Y;
    let J = QxB((G = B.logger) !== null && G !== void 0 ? G : Vw, Q, A),
        X = Y00(J, Z00(B)),
        I = new wXA(Object.assign(Object.assign({}, B.tokenCredentialOptions), {
            authorityHost: X,
            loggingOptions: B.loggingOptions
        }));
    return {
        auth: {
            clientId: A,
            authority: X,
            knownAuthorities: MuB(J, X, B.disableInstanceDiscovery)
        },
        system: {
            networkClient: I,
            loggerOptions: {
                loggerCallback: n21((Z = B.logger) !== null && Z !== void 0 ? Z : Vw),
                logLevel: a21(gQ1()),
                piiLoggingEnabled: (Y = B.loggingOptions) === null || Y === void 0 ? void 0 : Y.enableUnsafeSupportLogging
            }
        }
    }
}

