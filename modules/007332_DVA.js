var DVA = U((KF2) => {
    Object.defineProperty(KF2, "__esModule", {
        value: !0
    });
    KF2.ChannelCredentials = void 0;
    KF2.createCertificateProviderChannelCredentials = xz5;
    var fSA = LA("tls"),
        oG1 = iG1(),
        BI0 = tX0(),
        XF2 = L$(),
        Tz5 = mP(),
        Pz5 = eZ(),
        Sz5 = E3();

    function QI0(A, Q) {
        if (A && !(A instanceof Buffer)) throw TypeError(`${Q}, if provided, must be a Buffer.`)
    }
    class HVA {
        compose(A) {
            return new aG1(this, A)
        }
        static createSsl(A, Q, B, G) {
            var Z;
            if (QI0(A, "Root certificate"), QI0(Q, "Private key"), QI0(B, "Certificate chain"), Q && !B) throw Error("Private key must be given with accompanying certificate chain");
            if (!Q && B) throw Error("Certificate chain must be given with accompanying private key");
            let Y = (0, fSA.createSecureContext)({
                ca: (Z = A !== null && A !== void 0 ? A : (0, BI0.getDefaultRootsData)()) !== null && Z !== void 0 ? Z : void 0,
                key: Q !== null && Q !== void 0 ? Q : void 0,
                cert: B !== null && B !== void 0 ? B : void 0,
                ciphers: BI0.CIPHER_SUITES
            });
            return new nG1(Y, G !== null && G !== void 0 ? G : {})
        }
        static createFromSecureContext(A, Q) {
            return new nG1(A, Q !== null && Q !== void 0 ? Q : {})
        }
        static createInsecure() {
            return new GI0
        }
    }
    KF2.ChannelCredentials = HVA;
    class GI0 extends HVA {
        constructor() {
            super()
        }
        compose(A) {
            throw Error("Cannot compose insecure credentials")
        }
        _isSecure() {
            return !1
        }
        _equals(A) {
            return A instanceof GI0
        }
        _createSecureConnector(A, Q, B) {
            return {
                connect(G) {
                    return Promise.resolve({
                        socket: G,
                        secure: !1
                    })
                },
                waitForReady: () => {
                    return Promise.resolve()
                },
                getCallCredentials: () => {
                    return B !== null && B !== void 0 ? B : oG1.CallCredentials.createEmpty()
                },
                destroy() {}
            }
        }
    }

    function IF2(A, Q, B, G) {
        var Z, Y;
        let J = {
                secureContext: A
            },
            X = B;
        if ("grpc.http_connect_target" in G) {
            let V = (0, XF2.parseUri)(G["grpc.http_connect_target"]);
            if (V) X = V
        }
        let I = (0, Tz5.getDefaultAuthority)(X),
            W = (0, XF2.splitHostPort)(I),
            K = (Z = W === null || W === void 0 ? void 0 : W.host) !== null && Z !== void 0 ? Z : I;
        if (J.host = K, Q.checkServerIdentity) J.checkServerIdentity = Q.checkServerIdentity;
        if (Q.rejectUnauthorized !== void 0) J.rejectUnauthorized = Q.rejectUnauthorized;
        if (J.ALPNProtocols = ["h2"], G["grpc.ssl_target_name_override"]) {
            let V = G["grpc.ssl_target_name_override"],
                H = (Y = J.checkServerIdentity) !== null && Y !== void 0 ? Y : fSA.checkServerIdentity;
            J.checkServerIdentity = (D, F) => {
                return H(V, F)
            }, J.servername = V
        } else J.servername = K;
        if (G["grpc-node.tls_enable_trace"]) J.enableTrace = !0;
        return J
    }
    class WF2 {
        constructor(A, Q) {
            this.connectionOptions = A, this.callCredentials = Q
        }
        connect(A) {
            let Q = Object.assign({
                socket: A
            }, this.connectionOptions);
            return new Promise((B, G) => {
                let Z = (0, fSA.connect)(Q, () => {
                    var Y;
                    if (((Y = this.connectionOptions.rejectUnauthorized) !== null && Y !== void 0 ? Y : !0) && !Z.authorized) {
                        G(Z.authorizationError);
                        return
                    }
                    B({
                        socket: Z,
                        secure: !0
                    })
                });
                Z.on("error", (Y) => {
                    G(Y)
                })
            })
        }
        waitForReady() {
            return Promise.resolve()
        }
        getCallCredentials() {
            return this.callCredentials
        }
        destroy() {}
    }
    class nG1 extends HVA {
        constructor(A, Q) {
            super();
            this.secureContext = A, this.verifyOptions = Q
        }
        _isSecure() {
            return !0
        }
        _equals(A) {
            if (this === A) return !0;
            if (A instanceof nG1) return this.secureContext === A.secureContext && this.verifyOptions.checkServerIdentity === A.verifyOptions.checkServerIdentity;
            else return !1
        }
        _createSecureConnector(A, Q, B) {
            let G = IF2(this.secureContext, this.verifyOptions, A, Q);
            return new WF2(G, B !== null && B !== void 0 ? B : oG1.CallCredentials.createEmpty())
        }
    }
    class bSA extends HVA {
        constructor(A, Q, B) {
            super();
            this.caCertificateProvider = A, this.identityCertificateProvider = Q, this.verifyOptions = B, this.refcount = 0, this.latestCaUpdate = void 0, this.latestIdentityUpdate = void 0, this.caCertificateUpdateListener = this.handleCaCertificateUpdate.bind(this), this.identityCertificateUpdateListener = this.handleIdentityCertitificateUpdate.bind(this), this.secureContextWatchers = []
        }
        _isSecure() {
            return !0
        }
        _equals(A) {
            var Q, B;
            if (this === A) return !0;
            if (A instanceof bSA) return this.caCertificateProvider === A.caCertificateProvider && this.identityCertificateProvider === A.identityCertificateProvider && ((Q = this.verifyOptions) === null || Q === void 0 ? void 0 : Q.checkServerIdentity) === ((B = A.verifyOptions) === null || B === void 0 ? void 0 : B.checkServerIdentity);
            else return !1
        }
        ref() {
            var A;
            if (this.refcount === 0) this.caCertificateProvider.addCaCertificateListener(this.caCertificateUpdateListener), (A = this.identityCertificateProvider) === null || A === void 0 || A.addIdentityCertificateListener(this.identityCertificateUpdateListener);
            this.refcount += 1
        }
        unref() {
            var A;
            if (this.refcount -= 1, this.refcount === 0) this.caCertificateProvider.removeCaCertificateListener(this.caCertificateUpdateListener), (A = this.identityCertificateProvider) === null || A === void 0 || A.removeIdentityCertificateListener(this.identityCertificateUpdateListener)
        }
        _createSecureConnector(A, Q, B) {
            return this.ref(), new bSA.SecureConnectorImpl(this, A, Q, B !== null && B !== void 0 ? B : oG1.CallCredentials.createEmpty())
        }
        maybeUpdateWatchers() {
            if (this.hasReceivedUpdates()) {
                for (let A of this.secureContextWatchers) A(this.getLatestSecureContext());
                this.secureContextWatchers = []
            }
        }
        handleCaCertificateUpdate(A) {
            this.latestCaUpdate = A, this.maybeUpdateWatchers()
        }
        handleIdentityCertitificateUpdate(A) {
            this.latestIdentityUpdate = A, this.maybeUpdateWatchers()
        }
        hasReceivedUpdates() {
            if (this.latestCaUpdate === void 0) return !1;
            if (this.identityCertificateProvider && this.latestIdentityUpdate === void 0) return !1;
            return !0
        }
        getSecureContext() {
            if (this.hasReceivedUpdates()) return Promise.resolve(this.getLatestSecureContext());
            else return new Promise((A) => {
                this.secureContextWatchers.push(A)
            })
        }
        getLatestSecureContext() {
            var A, Q;
            if (!this.latestCaUpdate) return null;
            if (this.identityCertificateProvider !== null && !this.latestIdentityUpdate) return null;
            try {
                return (0, fSA.createSecureContext)({
                    ca: this.latestCaUpdate.caCertificate,
                    key: (A = this.latestIdentityUpdate) === null || A === void 0 ? void 0 : A.privateKey,
                    cert: (Q = this.latestIdentityUpdate) === null || Q === void 0 ? void 0 : Q.certificate,
                    ciphers: BI0.CIPHER_SUITES
                })
            } catch (B) {
                return (0, Pz5.log)(Sz5.LogVerbosity.ERROR, "Failed to createSecureContext with error " + B.message), null
            }
        }
    }
    bSA.SecureConnectorImpl = class {
        constructor(A, Q, B, G) {
            this.parent = A, this.channelTarget = Q, this.options = B, this.callCredentials = G
        }
        connect(A) {
            return new Promise((Q, B) => {
                let G = this.parent.getLatestSecureContext();
                if (!G) {
                    B(Error("Failed to load credentials"));
                    return
                }
                if (A.closed) B(Error("Socket closed while loading credentials"));
                let Z = IF2(G, this.parent.verifyOptions, this.channelTarget, this.options),
                    Y = Object.assign({
                        socket: A
                    }, Z),
                    J = () => {
                        B(Error("Socket closed"))
                    },
                    X = (W) => {
                        B(W)
                    },
                    I = (0, fSA.connect)(Y, () => {
                        var W;
                        if (I.removeListener("close", J), I.removeListener("error", X), ((W = this.parent.verifyOptions.rejectUnauthorized) !== null && W !== void 0 ? W : !0) && !I.authorized) {
                            B(I.authorizationError);
                            return
                        }
                        Q({
                            socket: I,
                            secure: !0
                        })
                    });
                I.once("close", J), I.once("error", X)
            })
        }
        async waitForReady() {
            await this.parent.getSecureContext()
        }
        getCallCredentials() {
            return this.callCredentials
        }
        destroy() {
            this.parent.unref()
        }
    };

    function xz5(A, Q, B) {
        return new bSA(A, Q, B !== null && B !== void 0 ? B : {})
    }
    class aG1 extends HVA {
        constructor(A, Q) {
            super();
            if (this.channelCredentials = A, this.callCredentials = Q, !A._isSecure()) throw Error("Cannot compose insecure credentials")
        }
        compose(A) {
            let Q = this.callCredentials.compose(A);
            return new aG1(this.channelCredentials, Q)
        }
        _isSecure() {
            return !0
        }
        _equals(A) {
            if (this === A) return !0;
            if (A instanceof aG1) return this.channelCredentials._equals(A.channelCredentials) && this.callCredentials._equals(A.callCredentials);
            else return !1
        }
        _createSecureConnector(A, Q, B) {
            let G = this.callCredentials.compose(B !== null && B !== void 0 ? B : oG1.CallCredentials.createEmpty());
            return this.channelCredentials._createSecureConnector(A, Q, G)
        }
    }
});
