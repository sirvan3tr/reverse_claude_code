var EgA = U((l8A) => {
    var eN9 = l8A && l8A.__extends || function() {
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
    Object.defineProperty(l8A, "__esModule", {
        value: !0
    });
    l8A.AsyncSubject = void 0;
    var AL9 = cD(),
        QL9 = function(A) {
            eN9(Q, A);

            function Q() {
                var B = A !== null && A.apply(this, arguments) || this;
                return B._value = null, B._hasValue = !1, B._isComplete = !1, B
            }
            return Q.prototype._checkFinalizedStatuses = function(B) {
                var G = this,
                    Z = G.hasError,
                    Y = G._hasValue,
                    J = G._value,
                    X = G.thrownError,
                    I = G.isStopped,
                    W = G._isComplete;
                if (Z) B.error(X);
                else if (I || W) Y && B.next(J), B.complete()
            }, Q.prototype.next = function(B) {
                if (!this.isStopped) this._value = B, this._hasValue = !0
            }, Q.prototype.complete = function() {
                var B = this,
                    G = B._hasValue,
                    Z = B._value,
                    Y = B._isComplete;
                if (!Y) this._isComplete = !0, G && A.prototype.next.call(this, Z), A.prototype.complete.call(this)
            }, Q
        }(AL9.Subject);
    l8A.AsyncSubject = QL9
});
