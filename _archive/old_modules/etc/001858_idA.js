var idA = U((w8Q) => {
    Object.defineProperty(w8Q, "__esModule", {
        value: !0
    });
    var XL1 = CQ(),
        tK4 = "7";

    function U8Q(A) {
        let Q = A.protocol ? `${A.protocol}:` : "",
            B = A.port ? `:${A.port}` : "";
        return `${Q}//${A.host}${B}${A.path?`/${A.path}`:""}/api/`
    }

    function eK4(A) {
        return `${U8Q(A)}${A.projectId}/envelope/`
    }

    function AV4(A, Q) {
        return XL1.urlEncode({
            sentry_key: A.publicKey,
            sentry_version: tK4,
            ...Q && {
                sentry_client: `${Q.name}/${Q.version}`
            }
        })
    }

    function QV4(A, Q = {}) {
        let B = typeof Q === "string" ? Q : Q.tunnel,
            G = typeof Q === "string" || !Q._metadata ? void 0 : Q._metadata.sdk;
        return B ? B : `${eK4(A)}?${AV4(A,G)}`
    }

    function BV4(A, Q) {
        let B = XL1.makeDsn(A);
        if (!B) return "";
        let G = `${U8Q(B)}embed/error-page/`,
            Z = `dsn=${XL1.dsnToString(B)}`;
        for (let Y in Q) {
            if (Y === "dsn") continue;
            if (Y === "onClose") continue;
            if (Y === "user") {
                let J = Q.user;
                if (!J) continue;
                if (J.name) Z += `&name=${encodeURIComponent(J.name)}`;
                if (J.email) Z += `&email=${encodeURIComponent(J.email)}`
            } else Z += `&${encodeURIComponent(Y)}=${encodeURIComponent(Q[Y])}`
        }
        return `${G}?${Z}`
    }
    w8Q.getEnvelopeEndpointWithUrlEncodedAuth = QV4;
    w8Q.getReportDialogEndpoint = BV4
});
