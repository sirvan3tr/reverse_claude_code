var Ky = U((VAA) => {
    var t$A = aj1(),
        F$Q = oj1(),
        ZT1 = W$Q(),
        llA = LA("path"),
        ilA = K$Q(),
        T7A = D$Q(),
        z$Q = "AWS_PROFILE",
        C$Q = "default",
        te4 = (A) => A.profile || process.env[z$Q] || C$Q,
        KAA = ".",
        ee4 = (A) => Object.entries(A).filter(([Q]) => {
            let B = Q.indexOf(KAA);
            if (B === -1) return !1;
            return Object.values(ilA.IniSectionType).includes(Q.substring(0, B))
        }).reduce((Q, [B, G]) => {
            let Z = B.indexOf(KAA),
                Y = B.substring(0, Z) === ilA.IniSectionType.PROFILE ? B.substring(Z + 1) : B;
            return Q[Y] = G, Q
        }, {
            ...A.default && {
                default: A.default
            }
        }),
        AA6 = "AWS_CONFIG_FILE",
        $$Q = () => process.env[AA6] || llA.join(t$A.getHomeDir(), ".aws", "config"),
        QA6 = "AWS_SHARED_CREDENTIALS_FILE",
        BA6 = () => process.env[QA6] || llA.join(t$A.getHomeDir(), ".aws", "credentials"),
        GA6 = /^([\w-]+)\s(["'])?([\w-@\+\.%:/]+)\2$/,
        ZA6 = ["__proto__", "profile __proto__"],
        YT1 = (A) => {
            let Q = {},
                B, G;
            for (let Z of A.split(/\r?\n/)) {
                let Y = Z.split(/(^|\s)[;#]/)[0].trim();
                if (Y[0] === "[" && Y[Y.length - 1] === "]") {
                    B = void 0, G = void 0;
                    let X = Y.substring(1, Y.length - 1),
                        I = GA6.exec(X);
                    if (I) {
                        let [, W, , K] = I;
                        if (Object.values(ilA.IniSectionType).includes(W)) B = [W, K].join(KAA)
                    } else B = X;
                    if (ZA6.includes(X)) throw Error(`Found invalid profile name "${X}"`)
                } else if (B) {
                    let X = Y.indexOf("=");
                    if (![0, -1].includes(X)) {
                        let [I, W] = [Y.substring(0, X).trim(), Y.substring(X + 1).trim()];
                        if (W === "") G = I;
                        else {
                            if (G && Z.trimStart() === Z) G = void 0;
                            Q[B] = Q[B] || {};
                            let K = G ? [G, I].join(KAA) : I;
                            Q[B][K] = W
                        }
                    }
                }
            }
            return Q
        },
        E$Q = () => ({}),
        U$Q = async (A = {}) => {
            let {
                filepath: Q = BA6(),
                configFilepath: B = $$Q()
            } = A, G = t$A.getHomeDir(), Z = "~/", Y = Q;
            if (Q.startsWith("~/")) Y = llA.join(G, Q.slice(2));
            let J = B;
            if (B.startsWith("~/")) J = llA.join(G, B.slice(2));
            let X = await Promise.all([T7A.readFile(J, {
                ignoreCache: A.ignoreCache
            }).then(YT1).then(ee4).catch(E$Q), T7A.readFile(Y, {
                ignoreCache: A.ignoreCache
            }).then(YT1).catch(E$Q)]);
            return {
                configFile: X[0],
                credentialsFile: X[1]
            }
        }, YA6 = (A) => Object.entries(A).filter(([Q]) => Q.startsWith(ilA.IniSectionType.SSO_SESSION + KAA)).reduce((Q, [B, G]) => ({
            ...Q,
            [B.substring(B.indexOf(KAA) + 1)]: G
        }), {}), JA6 = () => ({}), XA6 = async (A = {}) => T7A.readFile(A.configFilepath ?? $$Q()).then(YT1).then(YA6).catch(JA6), IA6 = (...A) => {
            let Q = {};
            for (let B of A)
                for (let [G, Z] of Object.entries(B))
                    if (Q[G] !== void 0) Object.assign(Q[G], Z);
                    else Q[G] = Z;
            return Q
        }, WA6 = async (A) => {
            let Q = await U$Q(A);
            return IA6(Q.configFile, Q.credentialsFile)
        }, KA6 = {
            getFileRecord() {
                return T7A.fileIntercept
            },
            interceptFile(A, Q) {
                T7A.fileIntercept[A] = Promise.resolve(Q)
            },
            getTokenRecord() {
                return ZT1.tokenIntercept
            },
            interceptToken(A, Q) {
                ZT1.tokenIntercept[A] = Q
            }
        };
    Object.defineProperty(VAA, "getSSOTokenFromFile", {
        enumerable: !0,
        get: function() {
            return ZT1.getSSOTokenFromFile
        }
    });
    Object.defineProperty(VAA, "readFile", {
        enumerable: !0,
        get: function() {
            return T7A.readFile
        }
    });
    VAA.CONFIG_PREFIX_SEPARATOR = KAA;
    VAA.DEFAULT_PROFILE = C$Q;
    VAA.ENV_PROFILE = z$Q;
    VAA.externalDataInterceptor = KA6;
    VAA.getProfileName = te4;
    VAA.loadSharedConfigFiles = U$Q;
    VAA.loadSsoSessionData = XA6;
    VAA.parseKnownFiles = WA6;
    Object.keys(t$A).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(VAA, A)) Object.defineProperty(VAA, A, {
            enumerable: !0,
            get: function() {
                return t$A[A]
            }
        })
    });
    Object.keys(F$Q).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(VAA, A)) Object.defineProperty(VAA, A, {
            enumerable: !0,
            get: function() {
                return F$Q[A]
            }
        })
    })
});
