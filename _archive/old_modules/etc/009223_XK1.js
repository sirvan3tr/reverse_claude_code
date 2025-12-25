var XK1 = U((Cn2) => {
    Object.defineProperty(Cn2, "__esModule", {
        value: !0
    });
    Cn2.CoreContext = Cn2.ContextCancelation = void 0;
    var lt5 = XU0(),
        it5 = o$0(),
        nt5 = IU0(),
        at5 = KU0(),
        zn2 = function() {
            function A(Q) {
                var B, G, Z;
                this.retry = (B = Q.retry) !== null && B !== void 0 ? B : !0, this.type = (G = Q.type) !== null && G !== void 0 ? G : "plugin Error", this.reason = (Z = Q.reason) !== null && Z !== void 0 ? Z : ""
            }
            return A
        }();
    Cn2.ContextCancelation = zn2;
    var ot5 = function() {
        function A(Q, B, G, Z) {
            if (B === void 0) B = (0, lt5.v4)();
            if (G === void 0) G = new at5.NullStats;
            if (Z === void 0) Z = new nt5.CoreLogger;
            this.attempts = 0, this.event = Q, this._id = B, this.logger = Z, this.stats = G
        }
        return A.system = function() {}, A.prototype.isSame = function(Q) {
            return Q.id === this.id
        }, A.prototype.cancel = function(Q) {
            if (Q) throw Q;
            throw new zn2({
                reason: "Context Cancel"
            })
        }, A.prototype.log = function(Q, B, G) {
            this.logger.log(Q, B, G)
        }, Object.defineProperty(A.prototype, "id", {
            get: function() {
                return this._id
            },
            enumerable: !1,
            configurable: !0
        }), A.prototype.updateEvent = function(Q, B) {
            var G;
            if (Q.split(".")[0] === "integrations") {
                var Z = Q.split(".")[1];
                if (((G = this.event.integrations) === null || G === void 0 ? void 0 : G[Z]) === !1) return this.event
            }
            return (0, it5.dset)(this.event, Q, B), this.event
        }, A.prototype.failedDelivery = function() {
            return this._failedDelivery
        }, A.prototype.setFailedDelivery = function(Q) {
            this._failedDelivery = Q
        }, A.prototype.logs = function() {
            return this.logger.logs
        }, A.prototype.flush = function() {
            this.logger.flush(), this.stats.flush()
        }, A.prototype.toJSON = function() {
            return {
                id: this._id,
                event: this.event,
                logs: this.logger.logs,
                metrics: this.stats.metrics
            }
        }, A
    }();
    Cn2.CoreContext = ot5
});
