var agB = U((ahG, ngB) => {
    var ugB = R10(),
        n_3 = d10(),
        a_3 = m10(),
        mgB = q21(),
        o_3 = UgB(),
        u21 = qgB(),
        dgB = RgB(),
        o10 = jgB(),
        cgB = xgB(),
        en = vgB(),
        r_3 = ggB(),
        {
            KeyObject: s_3,
            createSecretKey: t_3,
            createPrivateKey: e_3
        } = LA("crypto"),
        lgB = ["RS256", "RS384", "RS512", "ES256", "ES384", "ES512", "HS256", "HS384", "HS512", "none"];
    if (n_3) lgB.splice(3, 0, "PS256", "PS384", "PS512");
    var Aj3 = {
            expiresIn: {
                isValid: function(A) {
                    return dgB(A) || en(A) && A
                },
                message: '"expiresIn" should be a number of seconds or string representing a timespan'
            },
            notBefore: {
                isValid: function(A) {
                    return dgB(A) || en(A) && A
                },
                message: '"notBefore" should be a number of seconds or string representing a timespan'
            },
            audience: {
                isValid: function(A) {
                    return en(A) || Array.isArray(A)
                },
                message: '"audience" must be a string or array'
            },
            algorithm: {
                isValid: o_3.bind(null, lgB),
                message: '"algorithm" must be a valid string enum value'
            },
            header: {
                isValid: cgB,
                message: '"header" must be an object'
            },
            encoding: {
                isValid: en,
                message: '"encoding" must be a string'
            },
            issuer: {
                isValid: en,
                message: '"issuer" must be a string'
            },
            subject: {
                isValid: en,
                message: '"subject" must be a string'
            },
            jwtid: {
                isValid: en,
                message: '"jwtid" must be a string'
            },
            noTimestamp: {
                isValid: u21,
                message: '"noTimestamp" must be a boolean'
            },
            keyid: {
                isValid: en,
                message: '"keyid" must be a string'
            },
            mutatePayload: {
                isValid: u21,
                message: '"mutatePayload" must be a boolean'
            },
            allowInsecureKeySizes: {
                isValid: u21,
                message: '"allowInsecureKeySizes" must be a boolean'
            },
            allowInvalidAsymmetricKeyTypes: {
                isValid: u21,
                message: '"allowInvalidAsymmetricKeyTypes" must be a boolean'
            }
        },
        Qj3 = {
            iat: {
                isValid: o10,
                message: '"iat" should be a number of seconds'
            },
            exp: {
                isValid: o10,
                message: '"exp" should be a number of seconds'
            },
            nbf: {
                isValid: o10,
                message: '"nbf" should be a number of seconds'
            }
        };

    function igB(A, Q, B, G) {
        if (!cgB(B)) throw Error('Expected "' + G + '" to be a plain object.');
        Object.keys(B).forEach(function(Z) {
            let Y = A[Z];
            if (!Y) {
                if (!Q) throw Error('"' + Z + '" is not allowed in "' + G + '"');
                return
            }
            if (!Y.isValid(B[Z])) throw Error(Y.message)
        })
    }

    function Bj3(A) {
        return igB(Aj3, !1, A, "options")
    }

    function Gj3(A) {
        return igB(Qj3, !0, A, "payload")
    }
    var pgB = {
            audience: "aud",
            issuer: "iss",
            subject: "sub",
            jwtid: "jti"
        },
        Zj3 = ["expiresIn", "notBefore", "noTimestamp", "audience", "issuer", "subject", "jwtid"];
    ngB.exports = function(A, Q, B, G) {
        if (typeof B === "function") G = B, B = {};
        else B = B || {};
        let Z = typeof A === "object" && !Buffer.isBuffer(A),
            Y = Object.assign({
                alg: B.algorithm || "HS256",
                typ: Z ? "JWT" : void 0,
                kid: B.keyid
            }, B.header);

        function J(W) {
            if (G) return G(W);
            throw W
        }
        if (!Q && B.algorithm !== "none") return J(Error("secretOrPrivateKey must have a value"));
        if (Q != null && !(Q instanceof s_3)) try {
            Q = e_3(Q)
        } catch (W) {
            try {
                Q = t_3(typeof Q === "string" ? Buffer.from(Q) : Q)
            } catch (K) {
                return J(Error("secretOrPrivateKey is not valid key material"))
            }
        }
        if (Y.alg.startsWith("HS") && Q.type !== "secret") return J(Error(`secretOrPrivateKey must be a symmetric key when using ${Y.alg}`));
        else if (/^(?:RS|PS|ES)/.test(Y.alg)) {
            if (Q.type !== "private") return J(Error(`secretOrPrivateKey must be an asymmetric key when using ${Y.alg}`));
            if (!B.allowInsecureKeySizes && !Y.alg.startsWith("ES") && Q.asymmetricKeyDetails !== void 0 && Q.asymmetricKeyDetails.modulusLength < 2048) return J(Error(`secretOrPrivateKey has a minimum key size of 2048 bits for ${Y.alg}`))
        }
        if (typeof A > "u") return J(Error("payload is required"));
        else if (Z) {
            try {
                Gj3(A)
            } catch (W) {
                return J(W)
            }
            if (!B.mutatePayload) A = Object.assign({}, A)
        } else {
            let W = Zj3.filter(function(K) {
                return typeof B[K] < "u"
            });
            if (W.length > 0) return J(Error("invalid " + W.join(",") + " option for " + typeof A + " payload"))
        }
        if (typeof A.exp < "u" && typeof B.expiresIn < "u") return J(Error('Bad "options.expiresIn" option the payload already has an "exp" property.'));
        if (typeof A.nbf < "u" && typeof B.notBefore < "u") return J(Error('Bad "options.notBefore" option the payload already has an "nbf" property.'));
        try {
            Bj3(B)
        } catch (W) {
            return J(W)
        }
        if (!B.allowInvalidAsymmetricKeyTypes) try {
            a_3(Y.alg, Q)
        } catch (W) {
            return J(W)
        }
        let X = A.iat || Math.floor(Date.now() / 1000);
        if (B.noTimestamp) delete A.iat;
        else if (Z) A.iat = X;
        if (typeof B.notBefore < "u") {
            try {
                A.nbf = ugB(B.notBefore, X)
            } catch (W) {
                return J(W)
            }
            if (typeof A.nbf > "u") return J(Error('"notBefore" should be a number of seconds or string representing a timespan eg: "1d", "20h", 60'))
        }
        if (typeof B.expiresIn < "u" && typeof A === "object") {
            try {
                A.exp = ugB(B.expiresIn, X)
            } catch (W) {
                return J(W)
            }
            if (typeof A.exp > "u") return J(Error('"expiresIn" should be a number of seconds or string representing a timespan eg: "1d", "20h", 60'))
        }
        Object.keys(pgB).forEach(function(W) {
            let K = pgB[W];
            if (typeof B[W] < "u") {
                if (typeof A[K] < "u") return J(Error('Bad "options.' + W + '" option. The payload already has an "' + K + '" property.'));
                A[K] = B[W]
            }
        });
        let I = B.encoding || "utf8";
        if (typeof G === "function") G = G && r_3(G), mgB.createSign({
            header: Y,
            privateKey: Q,
            payload: A,
            encoding: I
        }).once("error", G).once("done", function(W) {
            if (!B.allowInsecureKeySizes && /^(?:RS|PS)/.test(Y.alg) && W.length < 256) return G(Error(`secretOrPrivateKey has a minimum key size of 2048 bits for ${Y.alg}`));
            G(null, W)
        });
        else {
            let W = mgB.sign({
                header: Y,
                payload: A,
                secret: Q,
                encoding: I
            });
            if (!B.allowInsecureKeySizes && /^(?:RS|PS)/.test(Y.alg) && W.length < 256) throw Error(`secretOrPrivateKey has a minimum key size of 2048 bits for ${Y.alg}`);
            return W
        }
    }
});
