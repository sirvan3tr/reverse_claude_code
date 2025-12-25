var aTB = U((On) => {
    var yT = On && On.__classPrivateFieldGet || function(A, Q, B, G) {
            if (B === "a" && !G) throw TypeError("Private accessor was defined without a getter");
            if (typeof Q === "function" ? A !== Q || !G : !Q.has(A)) throw TypeError("Cannot read private member from an object whose class did not declare it");
            return B === "m" ? G : B === "a" ? G.call(A) : G ? G.value : Q.get(A)
        },
        uTB = On && On.__classPrivateFieldSet || function(A, Q, B, G, Z) {
            if (G === "m") throw TypeError("Private method is not writable");
            if (G === "a" && !Z) throw TypeError("Private accessor was defined without a setter");
            if (typeof Q === "function" ? A !== Q || !Z : !Q.has(A)) throw TypeError("Cannot write private member to an object whose class did not declare it");
            return G === "a" ? Z.call(A, B) : Z ? Z.value = B : Q.set(A, B), B
        },
        vT, eJA, ws1, mTB, dTB, qs1, Ns1, pTB;
    Object.defineProperty(On, "__esModule", {
        value: !0
    });
    On.GoogleToken = void 0;
    var cTB = LA("fs"),
        yE3 = TT(),
        vE3 = Us1(),
        kE3 = LA("path"),
        bE3 = LA("util"),
        lTB = cTB.readFile ? (0, bE3.promisify)(cTB.readFile) : async () => {
            throw new AXA("use key rather than keyFile.", "MISSING_CREDENTIALS")
        }, iTB = "https://www.googleapis.com/oauth2/v4/token", fE3 = "https://accounts.google.com/o/oauth2/revoke?token=";
    class AXA extends Error {
        constructor(A, Q) {
            super(A);
            this.code = Q
        }
    }
    class nTB {
        get accessToken() {
            return this.rawToken ? this.rawToken.access_token : void 0
        }
        get idToken() {
            return this.rawToken ? this.rawToken.id_token : void 0
        }
        get tokenType() {
            return this.rawToken ? this.rawToken.token_type : void 0
        }
        get refreshToken() {
            return this.rawToken ? this.rawToken.refresh_token : void 0
        }
        constructor(A) {
            vT.add(this), this.transporter = {
                request: (Q) => (0, yE3.request)(Q)
            }, eJA.set(this, void 0), yT(this, vT, "m", Ns1).call(this, A)
        }
        hasExpired() {
            let A = new Date().getTime();
            if (this.rawToken && this.expiresAt) return A >= this.expiresAt;
            else return !0
        }
        isTokenExpiring() {
            var A;
            let Q = new Date().getTime(),
                B = (A = this.eagerRefreshThresholdMillis) !== null && A !== void 0 ? A : 0;
            if (this.rawToken && this.expiresAt) return this.expiresAt <= Q + B;
            else return !0
        }
        getToken(A, Q = {}) {
            if (typeof A === "object") Q = A, A = void 0;
            if (Q = Object.assign({
                    forceRefresh: !1
                }, Q), A) {
                let B = A;
                yT(this, vT, "m", ws1).call(this, Q).then((G) => B(null, G), A);
                return
            }
            return yT(this, vT, "m", ws1).call(this, Q)
        }
        async getCredentials(A) {
            switch (kE3.extname(A)) {
                case ".json": {
                    let B = await lTB(A, "utf8"),
                        G = JSON.parse(B),
                        Z = G.private_key,
                        Y = G.client_email;
                    if (!Z || !Y) throw new AXA("private_key and client_email are required.", "MISSING_CREDENTIALS");
                    return {
                        privateKey: Z,
                        clientEmail: Y
                    }
                }
                case ".der":
                case ".crt":
                case ".pem":
                    return {
                        privateKey: await lTB(A, "utf8")
                    };
                case ".p12":
                case ".pfx":
                    throw new AXA("*.p12 certificates are not supported after v6.1.2. Consider utilizing *.json format or converting *.p12 to *.pem using the OpenSSL CLI.", "UNKNOWN_CERTIFICATE_TYPE");
                default:
                    throw new AXA("Unknown certificate type. Type is determined based on file extension. Current supported extensions are *.json, and *.pem.", "UNKNOWN_CERTIFICATE_TYPE")
            }
        }
        revokeToken(A) {
            if (A) {
                yT(this, vT, "m", qs1).call(this).then(() => A(), A);
                return
            }
            return yT(this, vT, "m", qs1).call(this)
        }
    }
    On.GoogleToken = nTB;
    eJA = new WeakMap, vT = new WeakSet, ws1 = async function(Q) {
        if (yT(this, eJA, "f") && !Q.forceRefresh) return yT(this, eJA, "f");
        try {
            return await uTB(this, eJA, yT(this, vT, "m", mTB).call(this, Q), "f")
        } finally {
            uTB(this, eJA, void 0, "f")
        }
    }, mTB = async function(Q) {
        if (this.isTokenExpiring() === !1 && Q.forceRefresh === !1) return Promise.resolve(this.rawToken);
        if (!this.key && !this.keyFile) throw Error("No key or keyFile set.");
        if (!this.key && this.keyFile) {
            let B = await this.getCredentials(this.keyFile);
            if (this.key = B.privateKey, this.iss = B.clientEmail || this.iss, !B.clientEmail) yT(this, vT, "m", dTB).call(this)
        }
        return yT(this, vT, "m", pTB).call(this)
    }, dTB = function() {
        if (!this.iss) throw new AXA("email is required.", "MISSING_CREDENTIALS")
    }, qs1 = async function() {
        if (!this.accessToken) throw Error("No token to revoke.");
        let Q = fE3 + this.accessToken;
        await this.transporter.request({
            url: Q,
            retry: !0
        }), yT(this, vT, "m", Ns1).call(this, {
            email: this.iss,
            sub: this.sub,
            key: this.key,
            keyFile: this.keyFile,
            scope: this.scope,
            additionalClaims: this.additionalClaims
        })
    }, Ns1 = function(Q = {}) {
        if (this.keyFile = Q.keyFile, this.key = Q.key, this.rawToken = void 0, this.iss = Q.email || Q.iss, this.sub = Q.sub, this.additionalClaims = Q.additionalClaims, typeof Q.scope === "object") this.scope = Q.scope.join(" ");
        else this.scope = Q.scope;
        if (this.eagerRefreshThresholdMillis = Q.eagerRefreshThresholdMillis, Q.transporter) this.transporter = Q.transporter
    }, pTB = async function() {
        var Q, B;
        let G = Math.floor(new Date().getTime() / 1000),
            Z = this.additionalClaims || {},
            Y = Object.assign({
                iss: this.iss,
                scope: this.scope,
                aud: iTB,
                exp: G + 3600,
                iat: G,
                sub: this.sub
            }, Z),
            J = vE3.sign({
                header: {
                    alg: "RS256"
                },
                payload: Y,
                secret: this.key
            });
        try {
            let X = await this.transporter.request({
                method: "POST",
                url: iTB,
                data: {
                    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
                    assertion: J
                },
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                responseType: "json",
                retryConfig: {
                    httpMethodsToRetry: ["POST"]
                }
            });
            return this.rawToken = X.data, this.expiresAt = X.data.expires_in === null || X.data.expires_in === void 0 ? void 0 : (G + X.data.expires_in) * 1000, this.rawToken
        } catch (X) {
            this.rawToken = void 0, this.tokenExpires = void 0;
            let I = X.response && ((Q = X.response) === null || Q === void 0 ? void 0 : Q.data) ? (B = X.response) === null || B === void 0 ? void 0 : B.data : {};
            if (I.error) {
                let W = I.error_description ? `: ${I.error_description}` : "";
                X.message = `${I.error}${W}`
            }
            throw X
        }
    }
});
