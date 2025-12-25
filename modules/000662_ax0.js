var ax0 = U((A3A) => {
    var xL9 = A3A && A3A.__extends || function() {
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
    Object.defineProperty(A3A, "__esModule", {
        value: !0
    });
    A3A.QueueScheduler = void 0;
    var yL9 = s8A(),
        vL9 = function(A) {
            xL9(Q, A);

            function Q() {
                return A !== null && A.apply(this, arguments) || this
            }
            return Q
        }(yL9.AsyncScheduler);
    A3A.QueueScheduler = vL9
});
