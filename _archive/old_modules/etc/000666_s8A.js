var s8A = U((r8A) => {
    var wL9 = r8A && r8A.__extends || function() {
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
    Object.defineProperty(r8A, "__esModule", {
        value: !0
    });
    r8A.AsyncScheduler = void 0;
    var hx0 = cE1(),
        qL9 = function(A) {
            wL9(Q, A);

            function Q(B, G) {
                if (G === void 0) G = hx0.Scheduler.now;
                var Z = A.call(this, B, G) || this;
                return Z.actions = [], Z._active = !1, Z
            }
            return Q.prototype.flush = function(B) {
                var G = this.actions;
                if (this._active) {
                    G.push(B);
                    return
                }
                var Z;
                this._active = !0;
                do
                    if (Z = B.execute(B.state, B.delay)) break; while (B = G.shift());
                if (this._active = !1, Z) {
                    while (B = G.shift()) B.unsubscribe();
                    throw Z
                }
            }, Q
        }(hx0.Scheduler);
    r8A.AsyncScheduler = qL9
});
