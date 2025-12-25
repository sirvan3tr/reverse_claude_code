var DD2 = U((VD2) => {
    Object.defineProperty(VD2, "__esModule", {
        value: !0
    });
    VD2.getNodeHttpConfigurationFromEnvironment = void 0;
    var bF5 = LA("fs"),
        fF5 = LA("path"),
        lk = O3(),
        gG1 = y9(),
        hF5 = vX0(),
        gF5 = PSA(),
        uF5 = hG1();

    function mF5(A) {
        let Q = (0, lk.getStringFromEnv)(`OTEL_EXPORTER_OTLP_${A}_HEADERS`),
            B = (0, lk.getStringFromEnv)("OTEL_EXPORTER_OTLP_HEADERS"),
            G = (0, lk.parseKeyPairsIntoRecord)(Q),
            Z = (0, lk.parseKeyPairsIntoRecord)(B);
        if (Object.keys(G).length === 0 && Object.keys(Z).length === 0) return;
        return Object.assign({}, (0, lk.parseKeyPairsIntoRecord)(B), (0, lk.parseKeyPairsIntoRecord)(Q))
    }

    function dF5(A) {
        try {
            return new URL(A).toString()
        } catch {
            gG1.diag.warn(`Configuration: Could not parse environment-provided export URL: '${A}', falling back to undefined`);
            return
        }
    }

    function pF5(A, Q) {
        try {
            new URL(A)
        } catch {
            gG1.diag.warn(`Configuration: Could not parse environment-provided export URL: '${A}', falling back to undefined`);
            return
        }
        if (!A.endsWith("/")) A = A + "/";
        A += Q;
        try {
            new URL(A)
        } catch {
            gG1.diag.warn(`Configuration: Provided URL appended with '${Q}' is not a valid URL, using 'undefined' instead of '${A}'`);
            return
        }
        return A
    }

    function cF5(A) {
        let Q = (0, lk.getStringFromEnv)("OTEL_EXPORTER_OTLP_ENDPOINT");
        if (Q === void 0) return;
        return pF5(Q, A)
    }

    function lF5(A) {
        let Q = (0, lk.getStringFromEnv)(`OTEL_EXPORTER_OTLP_${A}_ENDPOINT`);
        if (Q === void 0) return;
        return dF5(Q)
    }

    function kX0(A, Q, B) {
        let G = (0, lk.getStringFromEnv)(A),
            Z = (0, lk.getStringFromEnv)(Q),
            Y = G ?? Z;
        if (Y != null) try {
            return bF5.readFileSync(fF5.resolve(process.cwd(), Y))
        } catch {
            gG1.diag.warn(B);
            return
        } else return
    }

    function iF5(A) {
        return kX0(`OTEL_EXPORTER_OTLP_${A}_CLIENT_CERTIFICATE`, "OTEL_EXPORTER_OTLP_CLIENT_CERTIFICATE", "Failed to read client certificate chain file")
    }

    function nF5(A) {
        return kX0(`OTEL_EXPORTER_OTLP_${A}_CLIENT_KEY`, "OTEL_EXPORTER_OTLP_CLIENT_KEY", "Failed to read client certificate private key file")
    }

    function aF5(A) {
        return kX0(`OTEL_EXPORTER_OTLP_${A}_CERTIFICATE`, "OTEL_EXPORTER_OTLP_CERTIFICATE", "Failed to read root certificate file")
    }

    function oF5(A, Q) {
        return {
            ...(0, hF5.getSharedConfigurationFromEnvironment)(A),
            url: lF5(A) ?? cF5(Q),
            headers: (0, gF5.wrapStaticHeadersInFunction)(mF5(A)),
            agentFactory: (0, uF5.httpAgentFactoryFromOptions)({
                keepAlive: !0,
                ca: aF5(A),
                cert: iF5(A),
                key: nF5(A)
            })
        }
    }
    VD2.getNodeHttpConfigurationFromEnvironment = oF5
});
