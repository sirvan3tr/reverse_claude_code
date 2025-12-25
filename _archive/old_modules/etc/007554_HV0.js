function HV0() {
    let A = Qi(),
        Q = dj(),
        B = zQ(),
        G = {},
        Z = KP5();
    if (B?.otelHeadersHelper) G.headers = async () => {
        let X = ysQ();
        return {
            ...Z,
            ...X
        }
    };
    else if (Object.keys(Z).length > 0) G.headers = async () => Z;
    let Y = process.env.OTEL_EXPORTER_OTLP_ENDPOINT;
    if (!A || Y && XrA(Y)) {
        if (Q) G.httpAgentOptions = Q;
        return G
    }
    let J = (X) => {
        return Q ? new IV0.HttpsProxyAgent(A, {
            cert: Q.cert,
            key: Q.key,
            passphrase: Q.passphrase
        }) : new IV0.HttpsProxyAgent(A)
    };
    return G.httpAgentOptions = J, G
}
