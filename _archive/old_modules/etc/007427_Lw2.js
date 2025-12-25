var Lw2 = U((qw2) => {
    Object.defineProperty(qw2, "__esModule", {
        value: !0
    });
    qw2.FileWatcherCertificateProvider = void 0;
    var xM5 = LA("fs"),
        yM5 = eZ(),
        vM5 = E3(),
        kM5 = LA("util"),
        bM5 = "certificate_provider";

    function QY1(A) {
        yM5.trace(vM5.LogVerbosity.DEBUG, bM5, A)
    }
    var sW0 = (0, kM5.promisify)(xM5.readFile);
    class ww2 {
        constructor(A) {
            if (this.config = A, this.refreshTimer = null, this.fileResultPromise = null, this.latestCaUpdate = void 0, this.caListeners = new Set, this.latestIdentityUpdate = void 0, this.identityListeners = new Set, this.lastUpdateTime = null, A.certificateFile === void 0 !== (A.privateKeyFile === void 0)) throw Error("certificateFile and privateKeyFile must be set or unset together");
            if (A.certificateFile === void 0 && A.caCertificateFile === void 0) throw Error("At least one of certificateFile and caCertificateFile must be set");
            QY1("File watcher constructed with config " + JSON.stringify(A))
        }
        updateCertificates() {
            if (this.fileResultPromise) return;
            this.fileResultPromise = Promise.allSettled([this.config.certificateFile ? sW0(this.config.certificateFile) : Promise.reject(), this.config.privateKeyFile ? sW0(this.config.privateKeyFile) : Promise.reject(), this.config.caCertificateFile ? sW0(this.config.caCertificateFile) : Promise.reject()]), this.fileResultPromise.then(([A, Q, B]) => {
                if (!this.refreshTimer) return;
                if (QY1("File watcher read certificates certificate " + A.status + ", privateKey " + Q.status + ", CA certificate " + B.status), this.lastUpdateTime = new Date, this.fileResultPromise = null, A.status === "fulfilled" && Q.status === "fulfilled") this.latestIdentityUpdate = {
                    certificate: A.value,
                    privateKey: Q.value
                };
                else this.latestIdentityUpdate = null;
                if (B.status === "fulfilled") this.latestCaUpdate = {
                    caCertificate: B.value
                };
                else this.latestCaUpdate = null;
                for (let G of this.identityListeners) G(this.latestIdentityUpdate);
                for (let G of this.caListeners) G(this.latestCaUpdate)
            }), QY1("File watcher initiated certificate update")
        }
        maybeStartWatchingFiles() {
            if (!this.refreshTimer) {
                let A = this.lastUpdateTime ? new Date().getTime() - this.lastUpdateTime.getTime() : 1 / 0;
                if (A > this.config.refreshIntervalMs) this.updateCertificates();
                if (A > this.config.refreshIntervalMs * 2) this.latestCaUpdate = void 0, this.latestIdentityUpdate = void 0;
                this.refreshTimer = setInterval(() => this.updateCertificates(), this.config.refreshIntervalMs), QY1("File watcher started watching")
            }
        }
        maybeStopWatchingFiles() {
            if (this.caListeners.size === 0 && this.identityListeners.size === 0) {
                if (this.fileResultPromise = null, this.refreshTimer) clearInterval(this.refreshTimer), this.refreshTimer = null
            }
        }
        addCaCertificateListener(A) {
            if (this.caListeners.add(A), this.maybeStartWatchingFiles(), this.latestCaUpdate !== void 0) process.nextTick(A, this.latestCaUpdate)
        }
        removeCaCertificateListener(A) {
            this.caListeners.delete(A), this.maybeStopWatchingFiles()
        }
        addIdentityCertificateListener(A) {
            if (this.identityListeners.add(A), this.maybeStartWatchingFiles(), this.latestIdentityUpdate !== void 0) process.nextTick(A, this.latestIdentityUpdate)
        }
        removeIdentityCertificateListener(A) {
            this.identityListeners.delete(A), this.maybeStopWatchingFiles()
        }
    }
    qw2.FileWatcherCertificateProvider = ww2
});
