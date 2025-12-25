var fq1 = U((k2Q) => {
    Object.defineProperty(k2Q, "__esModule", {
        value: !0
    });
    var X44 = mx(),
        tzA = Fj(),
        I44 = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)([\w.-]+)(?::(\d+))?\/(.+)/;

    function W44(A) {
        return A === "http" || A === "https"
    }

    function K44(A, Q = !1) {
        let {
            host: B,
            path: G,
            pass: Z,
            port: Y,
            projectId: J,
            protocol: X,
            publicKey: I
        } = A;
        return `${X}://${I}${Q&&Z?`:${Z}`:""}@${B}${Y?`:${Y}`:""}/${G?`${G}/`:G}${J}`
    }

    function y2Q(A) {
        let Q = I44.exec(A);
        if (!Q) {
            tzA.consoleSandbox(() => {
                console.error(`Invalid Sentry Dsn: ${A}`)
            });
            return
        }
        let [B, G, Z = "", Y, J = "", X] = Q.slice(1), I = "", W = X, K = W.split("/");
        if (K.length > 1) I = K.slice(0, -1).join("/"), W = K.pop();
        if (W) {
            let V = W.match(/^\d+/);
            if (V) W = V[0]
        }
        return v2Q({
            host: Y,
            pass: Z,
            path: I,
            projectId: W,
            port: J,
            protocol: B,
            publicKey: G
        })
    }

    function v2Q(A) {
        return {
            protocol: A.protocol,
            publicKey: A.publicKey || "",
            pass: A.pass || "",
            host: A.host,
            port: A.port || "",
            path: A.path || "",
            projectId: A.projectId
        }
    }

    function V44(A) {
        if (!X44.DEBUG_BUILD) return !0;
        let {
            port: Q,
            projectId: B,
            protocol: G
        } = A;
        if (["protocol", "publicKey", "host", "projectId"].find((J) => {
                if (!A[J]) return tzA.logger.error(`Invalid Sentry Dsn: ${J} missing`), !0;
                return !1
            })) return !1;
        if (!B.match(/^\d+$/)) return tzA.logger.error(`Invalid Sentry Dsn: Invalid projectId ${B}`), !1;
        if (!W44(G)) return tzA.logger.error(`Invalid Sentry Dsn: Invalid protocol ${G}`), !1;
        if (Q && isNaN(parseInt(Q, 10))) return tzA.logger.error(`Invalid Sentry Dsn: Invalid port ${Q}`), !1;
        return !0
    }

    function H44(A) {
        let Q = typeof A === "string" ? y2Q(A) : v2Q(A);
        if (!Q || !V44(Q)) return;
        return Q
    }
    k2Q.dsnFromString = y2Q;
    k2Q.dsnToString = K44;
    k2Q.makeDsn = H44
});
