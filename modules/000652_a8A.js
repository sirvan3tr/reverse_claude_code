var a8A = U((n8A) => {
    var YL9 = n8A && n8A.__extends || function() {
        var A = function(Q, B) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(G, Z) {
                G.__proto__ = Z
            } || function(G, Z) {
                for (var Y in Z)
                    if (Object.prototype.hasOwnProperty.call(Z, Y)) G[Y] = Z[Y]
            }, A(Q, B)
        };
        return function(Q, B) {
            if (typeof B !== "function" && B !== null) throw TypeError("Class extends value " + String(B) + " is not a constructor or null");
            A(Q, B);

            function G() {
                this.constructor = Q
            }
            Q.prototype = B === null ? Object.create(B) : (G.prototype = B.prototype, new G)
        }
    }();
    Object.defineProperty(n8A, "__esModule", {
        value: !0
    });
    n8A.AsyncAction = void 0;
    var JL9 = Lx0(),
        _x0 = Rx0(),
        XL9 = pf(),
        IL9 = function(A) {
            YL9(Q, A);

            function Q(B, G) {
                var Z = A.call(this, B, G) || this;
                return Z.scheduler = B, Z.work = G, Z.pending = !1, Z
            }
            return Q.prototype.schedule = function(B, G) {
                var Z;
                if (G === void 0) G = 0;
                if (this.closed) return this;
                this.state = B;
                var Y = this.id,
                    J = this.scheduler;
                if (Y != null) this.id = this.recycleAsyncId(J, Y, G);
                return this.pending = !0, this.delay = G, this.id = (Z = this.id) !== null && Z !== void 0 ? Z : this.requestAsyncId(J, this.id, G), this
            }, Q.prototype.requestAsyncId = function(B, G, Z) {
                if (Z === void 0) Z = 0;
                return _x0.intervalProvider.setInterval(B.flush.bind(B, this), Z)
            }, Q.prototype.recycleAsyncId = function(B, G, Z) {
                if (Z === void 0) Z = 0;
                if (Z != null && this.delay === Z && this.pending === !1) return G;
                if (G != null) _x0.intervalProvider.clearInterval(G);
                return
            }, Q.prototype.execute = function(B, G) {
                if (this.closed) return Error("executing a cancelled action");
                this.pending = !1;
                var Z = this._execute(B, G);
                if (Z) return Z;
                else if (this.pending === !1 && this.id != null) this.id = this.recycleAsyncId(this.scheduler, this.id, null)
            }, Q.prototype._execute = function(B, G) {
                var Z = !1,
                    Y;
                try {
                    this.work(B)
                } catch (J) {
                    Z = !0, Y = J ? J : Error("Scheduled action threw falsy error")
                }
                if (Z) return this.unsubscribe(), Y
            }, Q.prototype.unsubscribe = function() {
                if (!this.closed) {
                    var B = this,
                        G = B.id,
                        Z = B.scheduler,
                        Y = Z.actions;
                    if (this.work = this.state = this.scheduler = null, this.pending = !1, XL9.arrRemove(Y, this), G != null) this.id = this.recycleAsyncId(Z, G, null);
                    this.delay = null, A.prototype.unsubscribe.call(this)
                }
            }, Q
        }(JL9.Action);
    n8A.AsyncAction = IL9
});
