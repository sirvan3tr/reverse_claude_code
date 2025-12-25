var Gn2 = U((Qn2) => {
    Object.defineProperty(Qn2, "__esModule", {
        value: !0
    });
    Qn2.Emitter = void 0;
    var St5 = function() {
        function A(Q) {
            var B;
            this.callbacks = {}, this.warned = !1, this.maxListeners = (B = Q === null || Q === void 0 ? void 0 : Q.maxListeners) !== null && B !== void 0 ? B : 10
        }
        return A.prototype.warnIfPossibleMemoryLeak = function(Q) {
            if (this.warned) return;
            if (this.maxListeners && this.callbacks[Q].length > this.maxListeners) console.warn("Event Emitter: Possible memory leak detected; ".concat(String(Q), " has exceeded ").concat(this.maxListeners, " listeners.")), this.warned = !0
        }, A.prototype.on = function(Q, B) {
            if (!this.callbacks[Q]) this.callbacks[Q] = [B];
            else this.callbacks[Q].push(B), this.warnIfPossibleMemoryLeak(Q);
            return this
        }, A.prototype.once = function(Q, B) {
            var G = this,
                Z = function() {
                    var Y = [];
                    for (var J = 0; J < arguments.length; J++) Y[J] = arguments[J];
                    G.off(Q, Z), B.apply(G, Y)
                };
            return this.on(Q, Z), this
        }, A.prototype.off = function(Q, B) {
            var G, Z = (G = this.callbacks[Q]) !== null && G !== void 0 ? G : [],
                Y = Z.filter(function(J) {
                    return J !== B
                });
            return this.callbacks[Q] = Y, this
        }, A.prototype.emit = function(Q) {
            var B = this,
                G, Z = [];
            for (var Y = 1; Y < arguments.length; Y++) Z[Y - 1] = arguments[Y];
            var J = (G = this.callbacks[Q]) !== null && G !== void 0 ? G : [];
            return J.forEach(function(X) {
                X.apply(B, Z)
            }), this
        }, A
    }();
    Qn2.Emitter = St5
});
