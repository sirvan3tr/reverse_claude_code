var Lx0 = U((i8A) => {
    var BL9 = i8A && i8A.__extends || function() {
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
    Object.defineProperty(i8A, "__esModule", {
        value: !0
    });
    i8A.Action = void 0;
    var GL9 = uq(),
        ZL9 = function(A) {
            BL9(Q, A);

            function Q(B, G) {
                return A.call(this) || this
            }
            return Q.prototype.schedule = function(B, G) {
                if (G === void 0) G = 0;
                return this
            }, Q
        }(GL9.Subscription);
    i8A.Action = ZL9
});
