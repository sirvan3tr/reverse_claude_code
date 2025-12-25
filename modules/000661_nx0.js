var nx0 = U((e8A) => {
    var TL9 = e8A && e8A.__extends || function() {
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
    Object.defineProperty(e8A, "__esModule", {
        value: !0
    });
    e8A.QueueAction = void 0;
    var PL9 = a8A(),
        SL9 = function(A) {
            TL9(Q, A);

            function Q(B, G) {
                var Z = A.call(this, B, G) || this;
                return Z.scheduler = B, Z.work = G, Z
            }
            return Q.prototype.schedule = function(B, G) {
                if (G === void 0) G = 0;
                if (G > 0) return A.prototype.schedule.call(this, B, G);
                return this.delay = G, this.state = B, this.scheduler.flush(this), this
            }, Q.prototype.execute = function(B, G) {
                return G > 0 || this.closed ? A.prototype.execute.call(this, B, G) : this._execute(B, G)
            }, Q.prototype.requestAsyncId = function(B, G, Z) {
                if (Z === void 0) Z = 0;
                if (Z != null && Z > 0 || Z == null && this.delay > 0) return A.prototype.requestAsyncId.call(this, B, G, Z);
                return B.flush(this), 0
            }, Q
        }(PL9.AsyncAction);
    e8A.QueueAction = SL9
});
