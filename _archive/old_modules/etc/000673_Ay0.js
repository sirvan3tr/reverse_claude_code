var Ay0 = U((Q3A) => {
    var fL9 = Q3A && Q3A.__extends || function() {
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
    Object.defineProperty(Q3A, "__esModule", {
        value: !0
    });
    Q3A.AnimationFrameAction = void 0;
    var hL9 = a8A(),
        ex0 = bE1(),
        gL9 = function(A) {
            fL9(Q, A);

            function Q(B, G) {
                var Z = A.call(this, B, G) || this;
                return Z.scheduler = B, Z.work = G, Z
            }
            return Q.prototype.requestAsyncId = function(B, G, Z) {
                if (Z === void 0) Z = 0;
                if (Z !== null && Z > 0) return A.prototype.requestAsyncId.call(this, B, G, Z);
                return B.actions.push(this), B._scheduled || (B._scheduled = ex0.animationFrameProvider.requestAnimationFrame(function() {
                    return B.flush(void 0)
                }))
            }, Q.prototype.recycleAsyncId = function(B, G, Z) {
                var Y;
                if (Z === void 0) Z = 0;
                if (Z != null ? Z > 0 : this.delay > 0) return A.prototype.recycleAsyncId.call(this, B, G, Z);
                var J = B.actions;
                if (G != null && G === B._scheduled && ((Y = J[J.length - 1]) === null || Y === void 0 ? void 0 : Y.id) !== G) ex0.animationFrameProvider.cancelAnimationFrame(G), B._scheduled = void 0;
                return
            }, Q
        }(hL9.AsyncAction);
    Q3A.AnimationFrameAction = gL9
});
