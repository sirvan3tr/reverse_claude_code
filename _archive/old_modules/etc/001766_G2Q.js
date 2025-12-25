var G2Q = U((kd7, B2Q) => {
    function PO(A, Q) {
        if (typeof Q === "boolean") Q = {
            forever: Q
        };
        if (this._originalTimeouts = JSON.parse(JSON.stringify(A)), this._timeouts = A, this._options = Q || {}, this._maxRetryTime = Q && Q.maxRetryTime || 1 / 0, this._fn = null, this._errors = [], this._attempts = 1, this._operationTimeout = null, this._operationTimeoutCb = null, this._timeout = null, this._operationStart = null, this._options.forever) this._cachedTimeouts = this._timeouts.slice(0)
    }
    B2Q.exports = PO;
    PO.prototype.reset = function() {
        this._attempts = 1, this._timeouts = this._originalTimeouts
    };
    PO.prototype.stop = function() {
        if (this._timeout) clearTimeout(this._timeout);
        this._timeouts = [], this._cachedTimeouts = null
    };
    PO.prototype.retry = function(A) {
        if (this._timeout) clearTimeout(this._timeout);
        if (!A) return !1;
        var Q = new Date().getTime();
        if (A && Q - this._operationStart >= this._maxRetryTime) return this._errors.unshift(Error("RetryOperation timeout occurred")), !1;
        this._errors.push(A);
        var B = this._timeouts.shift();
        if (B === void 0)
            if (this._cachedTimeouts) this._errors.splice(this._errors.length - 1, this._errors.length), this._timeouts = this._cachedTimeouts.slice(0), B = this._timeouts.shift();
            else return !1;
        var G = this,
            Z = setTimeout(function() {
                if (G._attempts++, G._operationTimeoutCb) {
                    if (G._timeout = setTimeout(function() {
                            G._operationTimeoutCb(G._attempts)
                        }, G._operationTimeout), G._options.unref) G._timeout.unref()
                }
                G._fn(G._attempts)
            }, B);
        if (this._options.unref) Z.unref();
        return !0
    };
    PO.prototype.attempt = function(A, Q) {
        if (this._fn = A, Q) {
            if (Q.timeout) this._operationTimeout = Q.timeout;
            if (Q.cb) this._operationTimeoutCb = Q.cb
        }
        var B = this;
        if (this._operationTimeoutCb) this._timeout = setTimeout(function() {
            B._operationTimeoutCb()
        }, B._operationTimeout);
        this._operationStart = new Date().getTime(), this._fn(this._attempts)
    };
    PO.prototype.try = function(A) {
        console.log("Using RetryOperation.try() is deprecated"), this.attempt(A)
    };
    PO.prototype.start = function(A) {
        console.log("Using RetryOperation.start() is deprecated"), this.attempt(A)
    };
    PO.prototype.start = PO.prototype.try;
    PO.prototype.errors = function() {
        return this._errors
    };
    PO.prototype.attempts = function() {
        return this._attempts
    };
    PO.prototype.mainError = function() {
        if (this._errors.length === 0) return null;
        var A = {},
            Q = null,
            B = 0;
        for (var G = 0; G < this._errors.length; G++) {
            var Z = this._errors[G],
                Y = Z.message,
                J = (A[Y] || 0) + 1;
            if (A[Y] = J, J >= B) Q = Z, B = J
        }
        return Q
    }
});
