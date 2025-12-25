var bq2 = U((vq2) => {
    Object.defineProperty(vq2, "__esModule", {
        value: !0
    });
    vq2.getOtlpGrpcConfigurationFromEnv = void 0;
    var Pq2 = O3(),
        TxA = _xA(),
        k_5 = dm(),
        b_5 = LA("fs"),
        f_5 = LA("path"),
        xq2 = y9();

    function UK0(A, Q) {
        if (A != null && A !== "") return A;
        if (Q != null && Q !== "") return Q;
        return
    }

    function h_5(A) {
        let Q = process.env[`OTEL_EXPORTER_OTLP_${A}_HEADERS`]?.trim(),
            B = process.env.OTEL_EXPORTER_OTLP_HEADERS?.trim(),
            G = (0, Pq2.parseKeyPairsIntoRecord)(Q),
            Z = (0, Pq2.parseKeyPairsIntoRecord)(B);
        if (Object.keys(G).length === 0 && Object.keys(Z).length === 0) return;
        let Y = Object.assign({}, Z, G),
            J = (0, TxA.createEmptyMetadata)();
        for (let [X, I] of Object.entries(Y)) J.set(X, I);
        return J
    }

    function g_5(A) {
        let Q = h_5(A);
        if (Q == null) return;
        return () => Q
    }

    function u_5(A) {
        let Q = process.env[`OTEL_EXPORTER_OTLP_${A}_ENDPOINT`]?.trim(),
            B = process.env.OTEL_EXPORTER_OTLP_ENDPOINT?.trim();
        return UK0(Q, B)
    }

    function m_5(A) {
        let Q = process.env[`OTEL_EXPORTER_OTLP_${A}_INSECURE`]?.toLowerCase().trim(),
            B = process.env.OTEL_EXPORTER_OTLP_INSECURE?.toLowerCase().trim();
        return UK0(Q, B) === "true"
    }

    function wK0(A, Q, B) {
        let G = process.env[A]?.trim(),
            Z = process.env[Q]?.trim(),
            Y = UK0(G, Z);
        if (Y != null) try {
            return b_5.readFileSync(f_5.resolve(process.cwd(), Y))
        } catch {
            xq2.diag.warn(B);
            return
        } else return
    }

    function d_5(A) {
        return wK0(`OTEL_EXPORTER_OTLP_${A}_CLIENT_CERTIFICATE`, "OTEL_EXPORTER_OTLP_CLIENT_CERTIFICATE", "Failed to read client certificate chain file")
    }

    function p_5(A) {
        return wK0(`OTEL_EXPORTER_OTLP_${A}_CLIENT_KEY`, "OTEL_EXPORTER_OTLP_CLIENT_KEY", "Failed to read client certificate private key file")
    }

    function Sq2(A) {
        return wK0(`OTEL_EXPORTER_OTLP_${A}_CERTIFICATE`, "OTEL_EXPORTER_OTLP_CERTIFICATE", "Failed to read root certificate file")
    }

    function yq2(A) {
        let Q = p_5(A),
            B = d_5(A),
            G = Sq2(A),
            Z = Q != null && B != null;
        if (G != null && !Z) return xq2.diag.warn("Client key and certificate must both be provided, but one was missing - attempting to create credentials from just the root certificate"), (0, TxA.createSslCredentials)(Sq2(A));
        return (0, TxA.createSslCredentials)(G, Q, B)
    }

    function c_5(A) {
        if (m_5(A)) return (0, TxA.createInsecureCredentials)();
        return yq2(A)
    }

    function l_5(A) {
        return {
            ...(0, k_5.getSharedConfigurationFromEnvironment)(A),
            metadata: g_5(A),
            url: u_5(A),
            credentials: (Q) => {
                if (Q.startsWith("http://")) return () => {
                    return (0, TxA.createInsecureCredentials)()
                };
                else if (Q.startsWith("https://")) return () => {
                    return yq2(A)
                };
                return () => {
                    return c_5(A)
                }
            }
        }
    }
    vq2.getOtlpGrpcConfigurationFromEnv = l_5
});
