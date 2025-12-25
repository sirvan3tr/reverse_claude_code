var kx0 = U((o8A) => {
    var EL9 = o8A && o8A.__extends || function() {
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
    Object.defineProperty(o8A, "__esModule", {
        value: !0
    });
    o8A.AsapAction = void 0;
    var zL9 = a8A(),
        vx0 = yx0(),
        CL9 = function(A) {
            EL9(Q, A);

            function Q(B, G) {
                var Z = A.call(this, B, G) || this;
                return Z.scheduler = B, Z.work = G, Z
            }
            return Q.prototype.requestAsyncId = function(B, G, Z) {
                if (Z === void 0) Z = 0;
                if (Z !== null && Z > 0) return A.prototype.requestAsyncId.call(this, B, G, Z);
                return B.actions.push(this), B._scheduled || (B._scheduled = vx0.immediateProvider.setImmediate(B.flush.bind(B, void 0)))
            }, Q.prototype.recycleAsyncId = function(B, G, Z) {
                var Y;
                if (Z === void 0) Z = 0;
                if (Z != null ? Z > 0 : this.delay > 0) return A.prototype.recycleAsyncId.call(this, B, G, Z);
                var J = B.actions;
                if (G != null && ((Y = J[J.length - 1]) === null || Y === void 0 ? void 0 : Y.id) !== G) {
                    if (vx0.immediateProvider.clearImmediate(G), B._scheduled === G) B._scheduled = void 0
                }
                return
            }, Q
        }(zL9.AsyncAction);
    o8A.AsapAction = CL9
});
