class Jw {
    constructor(A, Q, B) {
        this.level = _X.Info;
        let G = () => {
                return
            },
            Z = A || Jw.createDefaultLoggerOptions();
        this.localCallback = Z.loggerCallback || G, this.piiLoggingEnabled = Z.piiLoggingEnabled || !1, this.level = typeof Z.logLevel === "number" ? Z.logLevel : _X.Info, this.correlationId = Z.correlationId || c0.EMPTY_STRING, this.packageName = Q || c0.EMPTY_STRING, this.packageVersion = B || c0.EMPTY_STRING
    }
    static createDefaultLoggerOptions() {
        return {
            loggerCallback: () => {},
            piiLoggingEnabled: !1,
            logLevel: _X.Info
        }
    }
    clone(A, Q, B) {
        return new Jw({
            loggerCallback: this.localCallback,
            piiLoggingEnabled: this.piiLoggingEnabled,
            logLevel: this.level,
            correlationId: B || this.correlationId
        }, A, Q)
    }
    logMessage(A, Q) {
        if (Q.logLevel > this.level || !this.piiLoggingEnabled && Q.containsPii) return;
        let Z = `${`[${new Date().toUTCString()}] : [${Q.correlationId||this.correlationId||""}]`} : ${this.packageName}@${this.packageVersion} : ${_X[Q.logLevel]} - ${A}`;
        this.executeCallback(Q.logLevel, Z, Q.containsPii || !1)
    }
    executeCallback(A, Q, B) {
        if (this.localCallback) this.localCallback(A, Q, B)
    }
    error(A, Q) {
        this.logMessage(A, {
            logLevel: _X.Error,
            containsPii: !1,
            correlationId: Q || c0.EMPTY_STRING
        })
    }
    errorPii(A, Q) {
        this.logMessage(A, {
            logLevel: _X.Error,
            containsPii: !0,
            correlationId: Q || c0.EMPTY_STRING
        })
    }
    warning(A, Q) {
        this.logMessage(A, {
            logLevel: _X.Warning,
            containsPii: !1,
            correlationId: Q || c0.EMPTY_STRING
        })
    }
    warningPii(A, Q) {
        this.logMessage(A, {
            logLevel: _X.Warning,
            containsPii: !0,
            correlationId: Q || c0.EMPTY_STRING
        })
    }
    info(A, Q) {
        this.logMessage(A, {
            logLevel: _X.Info,
            containsPii: !1,
            correlationId: Q || c0.EMPTY_STRING
        })
    }
    infoPii(A, Q) {
        this.logMessage(A, {
            logLevel: _X.Info,
            containsPii: !0,
            correlationId: Q || c0.EMPTY_STRING
        })
    }
    verbose(A, Q) {
        this.logMessage(A, {
            logLevel: _X.Verbose,
            containsPii: !1,
            correlationId: Q || c0.EMPTY_STRING
        })
    }
    verbosePii(A, Q) {
        this.logMessage(A, {
            logLevel: _X.Verbose,
            containsPii: !0,
            correlationId: Q || c0.EMPTY_STRING
        })
    }
    trace(A, Q) {
        this.logMessage(A, {
            logLevel: _X.Trace,
            containsPii: !1,
            correlationId: Q || c0.EMPTY_STRING
        })
    }
    tracePii(A, Q) {
        this.logMessage(A, {
            logLevel: _X.Trace,
            containsPii: !0,
            correlationId: Q || c0.EMPTY_STRING
        })
    }
    isPiiLoggingEnabled() {
        return this.piiLoggingEnabled || !1
    }
}
