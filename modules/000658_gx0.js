var gx0 = U((t8A) => {
    var NL9 = t8A && t8A.__extends || function() {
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
    Object.defineProperty(t8A, "__esModule", {
        value: !0
    });
    t8A.AsapScheduler = void 0;
    var LL9 = s8A(),
        OL9 = function(A) {
            NL9(Q, A);

            function Q() {
                return A !== null && A.apply(this, arguments) || this
            }
            return Q.prototype.flush = function(B) {
                this._active = !0;
                var G = this._scheduled;
                this._scheduled = void 0;
                var Z = this.actions,
                    Y;
                B = B || Z.shift();
                do
                    if (Y = B.execute(B.state, B.delay)) break; while ((B = Z[0]) && B.id === G && Z.shift());
                if (this._active = !1, Y) {
                    while ((B = Z[0]) && B.id === G && Z.shift()) B.unsubscribe();
                    throw Y
                }
            }, Q
        }(LL9.AsyncScheduler);
    t8A.AsapScheduler = OL9
});
