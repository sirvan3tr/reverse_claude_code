var vX0 = U((WD2) => {
    Object.defineProperty(WD2, "__esModule", {
        value: !0
    });
    WD2.getSharedConfigurationFromEnvironment = void 0;
    var XD2 = O3(),
        ID2 = y9();

    function YD2(A) {
        let Q = (0, XD2.getNumberFromEnv)(A);
        if (Q != null) {
            if (Number.isFinite(Q) && Q > 0) return Q;
            ID2.diag.warn(`Configuration: ${A} is invalid, expected number greater than 0 (actual: ${Q})`)
        }
        return
    }

    function yF5(A) {
        let Q = YD2(`OTEL_EXPORTER_OTLP_${A}_TIMEOUT`),
            B = YD2("OTEL_EXPORTER_OTLP_TIMEOUT");
        return Q ?? B
    }

    function JD2(A) {
        let Q = (0, XD2.getStringFromEnv)(A)?.trim();
        if (Q == null || Q === "none" || Q === "gzip") return Q;
        ID2.diag.warn(`Configuration: ${A} is invalid, expected 'none' or 'gzip' (actual: '${Q}')`);
        return
    }

    function vF5(A) {
        let Q = JD2(`OTEL_EXPORTER_OTLP_${A}_COMPRESSION`),
            B = JD2("OTEL_EXPORTER_OTLP_COMPRESSION");
        return Q ?? B
    }

    function kF5(A) {
        return {
            timeoutMillis: yF5(A),
            compression: vF5(A)
        }
    }
    WD2.getSharedConfigurationFromEnvironment = kF5
});
