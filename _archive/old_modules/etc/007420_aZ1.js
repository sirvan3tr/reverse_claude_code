var aZ1 = U((LU2) => {
    Object.defineProperty(LU2, "__esModule", {
        value: !0
    });
    LU2.ServerCredentials = void 0;
    LU2.createCertificateProviderServerCredentials = CO5;
    LU2.createServerCredentialsWithInterceptors = $O5;
    var fW0 = tX0();
    class yVA {
        constructor(A, Q) {
            this.serverConstructorOptions = A, this.watchers = new Set, this.latestContextOptions = null, this.latestContextOptions = Q !== null && Q !== void 0 ? Q : null
        }
        _addWatcher(A) {
            this.watchers.add(A)
        }
        _removeWatcher(A) {
            this.watchers.delete(A)
        }
        getWatcherCount() {
            return this.watchers.size
        }
        updateSecureContextOptions(A) {
            this.latestContextOptions = A;
            for (let Q of this.watchers) Q(this.latestContextOptions)
        }
        _isSecure() {
            return this.serverConstructorOptions !== null
        }
        _getSecureContextOptions() {
            return this.latestContextOptions
        }
        _getConstructorOptions() {
            return this.serverConstructorOptions
        }
        _getInterceptors() {
            return []
        }
        static createInsecure() {
            return new hW0
        }
        static createSsl(A, Q, B = !1) {
            var G;
            if (A !== null && !Buffer.isBuffer(A)) throw TypeError("rootCerts must be null or a Buffer");
            if (!Array.isArray(Q)) throw TypeError("keyCertPairs must be an array");
            if (typeof B !== "boolean") throw TypeError("checkClientCertificate must be a boolean");
            let Z = [],
                Y = [];
            for (let J = 0; J < Q.length; J++) {
                let X = Q[J];
                if (X === null || typeof X !== "object") throw TypeError(`keyCertPair[${J}] must be an object`);
                if (!Buffer.isBuffer(X.private_key)) throw TypeError(`keyCertPair[${J}].private_key must be a Buffer`);
                if (!Buffer.isBuffer(X.cert_chain)) throw TypeError(`keyCertPair[${J}].cert_chain must be a Buffer`);
                Z.push(X.cert_chain), Y.push(X.private_key)
            }
            return new gW0({
                requestCert: B,
                ciphers: fW0.CIPHER_SUITES
            }, {
                ca: (G = A !== null && A !== void 0 ? A : (0, fW0.getDefaultRootsData)()) !== null && G !== void 0 ? G : void 0,
                cert: Z,
                key: Y
            })
        }
    }
    LU2.ServerCredentials = yVA;
    class hW0 extends yVA {
        constructor() {
            super(null)
        }
        _getSettings() {
            return null
        }
        _equals(A) {
            return A instanceof hW0
        }
    }
    class gW0 extends yVA {
        constructor(A, Q) {
            super(A, Q);
            this.options = Object.assign(Object.assign({}, A), Q)
        }
        _equals(A) {
            if (this === A) return !0;
            if (!(A instanceof gW0)) return !1;
            if (Buffer.isBuffer(this.options.ca) && Buffer.isBuffer(A.options.ca)) {
                if (!this.options.ca.equals(A.options.ca)) return !1
            } else if (this.options.ca !== A.options.ca) return !1;
            if (Array.isArray(this.options.cert) && Array.isArray(A.options.cert)) {
                if (this.options.cert.length !== A.options.cert.length) return !1;
                for (let Q = 0; Q < this.options.cert.length; Q++) {
                    let B = this.options.cert[Q],
                        G = A.options.cert[Q];
                    if (Buffer.isBuffer(B) && Buffer.isBuffer(G)) {
                        if (!B.equals(G)) return !1
                    } else if (B !== G) return !1
                }
            } else if (this.options.cert !== A.options.cert) return !1;
            if (Array.isArray(this.options.key) && Array.isArray(A.options.key)) {
                if (this.options.key.length !== A.options.key.length) return !1;
                for (let Q = 0; Q < this.options.key.length; Q++) {
                    let B = this.options.key[Q],
                        G = A.options.key[Q];
                    if (Buffer.isBuffer(B) && Buffer.isBuffer(G)) {
                        if (!B.equals(G)) return !1
                    } else if (B !== G) return !1
                }
            } else if (this.options.key !== A.options.key) return !1;
            if (this.options.requestCert !== A.options.requestCert) return !1;
            return !0
        }
    }
    class uW0 extends yVA {
        constructor(A, Q, B) {
            super({
                requestCert: Q !== null,
                rejectUnauthorized: B,
                ciphers: fW0.CIPHER_SUITES
            });
            this.identityCertificateProvider = A, this.caCertificateProvider = Q, this.requireClientCertificate = B, this.latestCaUpdate = null, this.latestIdentityUpdate = null, this.caCertificateUpdateListener = this.handleCaCertificateUpdate.bind(this), this.identityCertificateUpdateListener = this.handleIdentityCertitificateUpdate.bind(this)
        }
        _addWatcher(A) {
            var Q;
            if (this.getWatcherCount() === 0)(Q = this.caCertificateProvider) === null || Q === void 0 || Q.addCaCertificateListener(this.caCertificateUpdateListener), this.identityCertificateProvider.addIdentityCertificateListener(this.identityCertificateUpdateListener);
            super._addWatcher(A)
        }
        _removeWatcher(A) {
            var Q;
            if (super._removeWatcher(A), this.getWatcherCount() === 0)(Q = this.caCertificateProvider) === null || Q === void 0 || Q.removeCaCertificateListener(this.caCertificateUpdateListener), this.identityCertificateProvider.removeIdentityCertificateListener(this.identityCertificateUpdateListener)
        }
        _equals(A) {
            if (this === A) return !0;
            if (!(A instanceof uW0)) return !1;
            return this.caCertificateProvider === A.caCertificateProvider && this.identityCertificateProvider === A.identityCertificateProvider && this.requireClientCertificate === A.requireClientCertificate
        }
        calculateSecureContextOptions() {
            var A;
            if (this.latestIdentityUpdate === null) return null;
            if (this.caCertificateProvider !== null && this.latestCaUpdate === null) return null;
            return {
                ca: (A = this.latestCaUpdate) === null || A === void 0 ? void 0 : A.caCertificate,
                cert: [this.latestIdentityUpdate.certificate],
                key: [this.latestIdentityUpdate.privateKey]
            }
        }
        finalizeUpdate() {
            let A = this.calculateSecureContextOptions();
            this.updateSecureContextOptions(A)
        }
        handleCaCertificateUpdate(A) {
            this.latestCaUpdate = A, this.finalizeUpdate()
        }
        handleIdentityCertitificateUpdate(A) {
            this.latestIdentityUpdate = A, this.finalizeUpdate()
        }
    }

    function CO5(A, Q, B) {
        return new uW0(A, Q, B)
    }
    class mW0 extends yVA {
        constructor(A, Q) {
            super({});
            this.childCredentials = A, this.interceptors = Q
        }
        _isSecure() {
            return this.childCredentials._isSecure()
        }
        _equals(A) {
            if (!(A instanceof mW0)) return !1;
            if (!this.childCredentials._equals(A.childCredentials)) return !1;
            if (this.interceptors.length !== A.interceptors.length) return !1;
            for (let Q = 0; Q < this.interceptors.length; Q++)
                if (this.interceptors[Q] !== A.interceptors[Q]) return !1;
            return !0
        }
        _getInterceptors() {
            return this.interceptors
        }
        _addWatcher(A) {
            this.childCredentials._addWatcher(A)
        }
        _removeWatcher(A) {
            this.childCredentials._removeWatcher(A)
        }
        _getConstructorOptions() {
            return this.childCredentials._getConstructorOptions()
        }
        _getSecureContextOptions() {
            return this.childCredentials._getSecureContextOptions()
        }
    }

    function $O5(A, Q) {
        return new mW0(A, Q)
    }
});
