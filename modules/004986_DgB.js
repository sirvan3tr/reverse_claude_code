var DgB = U((uhG, HgB) => {
    var _Y = uRA(),
        aM3 = O10(),
        VgB = M10(),
        oM3 = L10(),
        rM3 = R10(),
        sM3 = m10(),
        tM3 = d10(),
        eM3 = q21(),
        {
            KeyObject: AR3,
            createSecretKey: QR3,
            createPublicKey: BR3
        } = LA("crypto"),
        p10 = ["RS256", "RS384", "RS512"],
        GR3 = ["ES256", "ES384", "ES512"],
        c10 = ["RS256", "RS384", "RS512"],
        ZR3 = ["HS256", "HS384", "HS512"];
    if (tM3) p10.splice(p10.length, 0, "PS256", "PS384", "PS512"), c10.splice(c10.length, 0, "PS256", "PS384", "PS512");
    HgB.exports = function(A, Q, B, G) {
        if (typeof B === "function" && !G) G = B, B = {};
        if (!B) B = {};
        B = Object.assign({}, B);
        let Z;
        if (G) Z = G;
        else Z = function(K, V) {
            if (K) throw K;
            return V
        };
        if (B.clockTimestamp && typeof B.clockTimestamp !== "number") return Z(new _Y("clockTimestamp must be a number"));
        if (B.nonce !== void 0 && (typeof B.nonce !== "string" || B.nonce.trim() === "")) return Z(new _Y("nonce must be a non-empty string"));
        if (B.allowInvalidAsymmetricKeyTypes !== void 0 && typeof B.allowInvalidAsymmetricKeyTypes !== "boolean") return Z(new _Y("allowInvalidAsymmetricKeyTypes must be a boolean"));
        let Y = B.clockTimestamp || Math.floor(Date.now() / 1000);
        if (!A) return Z(new _Y("jwt must be provided"));
        if (typeof A !== "string") return Z(new _Y("jwt must be a string"));
        let J = A.split(".");
        if (J.length !== 3) return Z(new _Y("jwt malformed"));
        let X;
        try {
            X = oM3(A, {
                complete: !0
            })
        } catch (K) {
            return Z(K)
        }
        if (!X) return Z(new _Y("invalid token"));
        let I = X.header,
            W;
        if (typeof Q === "function") {
            if (!G) return Z(new _Y("verify must be called asynchronous if secret or public key is provided as a callback"));
            W = Q
        } else W = function(K, V) {
            return V(null, Q)
        };
        return W(I, function(K, V) {
            if (K) return Z(new _Y("error in secret or public key callback: " + K.message));
            let H = J[2].trim() !== "";
            if (!H && V) return Z(new _Y("jwt signature is required"));
            if (H && !V) return Z(new _Y("secret or public key must be provided"));
            if (!H && !B.algorithms) return Z(new _Y('please specify "none" in "algorithms" to verify unsigned tokens'));
            if (V != null && !(V instanceof AR3)) try {
                V = BR3(V)
            } catch (E) {
                try {
                    V = QR3(typeof V === "string" ? Buffer.from(V) : V)
                } catch (z) {
                    return Z(new _Y("secretOrPublicKey is not valid key material"))
                }
            }
            if (!B.algorithms)
                if (V.type === "secret") B.algorithms = ZR3;
                else if (["rsa", "rsa-pss"].includes(V.asymmetricKeyType)) B.algorithms = c10;
            else if (V.asymmetricKeyType === "ec") B.algorithms = GR3;
            else B.algorithms = p10;
            if (B.algorithms.indexOf(X.header.alg) === -1) return Z(new _Y("invalid algorithm"));
            if (I.alg.startsWith("HS") && V.type !== "secret") return Z(new _Y(`secretOrPublicKey must be a symmetric key when using ${I.alg}`));
            else if (/^(?:RS|PS|ES)/.test(I.alg) && V.type !== "public") return Z(new _Y(`secretOrPublicKey must be an asymmetric key when using ${I.alg}`));
            if (!B.allowInvalidAsymmetricKeyTypes) try {
                sM3(I.alg, V)
            } catch (E) {
                return Z(E)
            }
            let D;
            try {
                D = eM3.verify(A, X.header.alg, V)
            } catch (E) {
                return Z(E)
            }
            if (!D) return Z(new _Y("invalid signature"));
            let F = X.payload;
            if (typeof F.nbf < "u" && !B.ignoreNotBefore) {
                if (typeof F.nbf !== "number") return Z(new _Y("invalid nbf value"));
                if (F.nbf > Y + (B.clockTolerance || 0)) return Z(new aM3("jwt not active", new Date(F.nbf * 1000)))
            }
            if (typeof F.exp < "u" && !B.ignoreExpiration) {
                if (typeof F.exp !== "number") return Z(new _Y("invalid exp value"));
                if (Y >= F.exp + (B.clockTolerance || 0)) return Z(new VgB("jwt expired", new Date(F.exp * 1000)))
            }
            if (B.audience) {
                let E = Array.isArray(B.audience) ? B.audience : [B.audience];
                if (!(Array.isArray(F.aud) ? F.aud : [F.aud]).some(function(L) {
                        return E.some(function(N) {
                            return N instanceof RegExp ? N.test(L) : N === L
                        })
                    })) return Z(new _Y("jwt audience invalid. expected: " + E.join(" or ")))
            }
            if (B.issuer) {
                if (typeof B.issuer === "string" && F.iss !== B.issuer || Array.isArray(B.issuer) && B.issuer.indexOf(F.iss) === -1) return Z(new _Y("jwt issuer invalid. expected: " + B.issuer))
            }
            if (B.subject) {
                if (F.sub !== B.subject) return Z(new _Y("jwt subject invalid. expected: " + B.subject))
            }
            if (B.jwtid) {
                if (F.jti !== B.jwtid) return Z(new _Y("jwt jwtid invalid. expected: " + B.jwtid))
            }
            if (B.nonce) {
                if (F.nonce !== B.nonce) return Z(new _Y("jwt nonce invalid. expected: " + B.nonce))
            }
            if (B.maxAge) {
                if (typeof F.iat !== "number") return Z(new _Y("iat required when maxAge is specified"));
                let E = rM3(B.maxAge, F.iat);
                if (typeof E > "u") return Z(new _Y('"maxAge" should be a number of seconds or string representing a timespan eg: "1d", "20h", 60'));
                if (Y >= E + (B.clockTolerance || 0)) return Z(new VgB("maxAge exceeded", new Date(E * 1000)))
            }
            if (B.complete === !0) {
                let E = X.signature;
                return Z(null, {
                    header: I,
                    payload: F,
                    signature: E
                })
            }
            return Z(null, F)
        })
    }
});
