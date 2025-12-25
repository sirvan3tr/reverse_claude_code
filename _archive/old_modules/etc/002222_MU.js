var MU = U((OA6) => {
    var e$A = KK(),
        w$Q = Ky();

    function q$Q(A) {
        try {
            let Q = new Set(Array.from(A.match(/([A-Z_]){3,}/g) ?? []));
            return Q.delete("CONFIG"), Q.delete("CONFIG_PREFIX_SEPARATOR"), Q.delete("ENV"), [...Q].join(", ")
        } catch (Q) {
            return A
        }
    }
    var UA6 = (A, Q) => async () => {
        try {
            let B = A(process.env, Q);
            if (B === void 0) throw Error();
            return B
        } catch (B) {
            throw new e$A.CredentialsProviderError(B.message || `Not found in ENV: ${q$Q(A.toString())}`, {
                logger: Q?.logger
            })
        }
    }, wA6 = (A, {
        preferredFile: Q = "config",
        ...B
    } = {}) => async () => {
        let G = w$Q.getProfileName(B),
            {
                configFile: Z,
                credentialsFile: Y
            } = await w$Q.loadSharedConfigFiles(B),
            J = Y[G] || {},
            X = Z[G] || {},
            I = Q === "config" ? {
                ...J,
                ...X
            } : {
                ...X,
                ...J
            };
        try {
            let K = A(I, Q === "config" ? Z : Y);
            if (K === void 0) throw Error();
            return K
        } catch (W) {
            throw new e$A.CredentialsProviderError(W.message || `Not found in config files w/ profile [${G}]: ${q$Q(A.toString())}`, {
                logger: B.logger
            })
        }
    }, qA6 = (A) => typeof A === "function", NA6 = (A) => qA6(A) ? async () => await A(): e$A.fromStatic(A), LA6 = ({
        environmentVariableSelector: A,
        configFileSelector: Q,
        default: B
    }, G = {}) => {
        let {
            signingName: Z,
            logger: Y
        } = G, J = {
            signingName: Z,
            logger: Y
        };
        return e$A.memoize(e$A.chain(UA6(A, J), wA6(Q, G), NA6(B)))
    };
    OA6.loadConfig = LA6
});
