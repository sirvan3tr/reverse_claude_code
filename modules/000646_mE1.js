var mE1 = U((p8A) => {
    var iN9 = p8A && p8A.__extends || function() {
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
    Object.defineProperty(p8A, "__esModule", {
        value: !0
    });
    p8A.BehaviorSubject = void 0;
    var nN9 = cD(),
        aN9 = function(A) {
            iN9(Q, A);

            function Q(B) {
                var G = A.call(this) || this;
                return G._value = B, G
            }
            return Object.defineProperty(Q.prototype, "value", {
                get: function() {
                    return this.getValue()
                },
                enumerable: !1,
                configurable: !0
            }), Q.prototype._subscribe = function(B) {
                var G = A.prototype._subscribe.call(this, B);
                return !G.closed && B.next(this._value), G
            }, Q.prototype.getValue = function() {
                var B = this,
                    G = B.hasError,
                    Z = B.thrownError,
                    Y = B._value;
                if (G) throw Z;
                return this._throwIfClosed(), Y
            }, Q.prototype.next = function(B) {
                A.prototype.next.call(this, this._value = B)
            }, Q
        }(nN9.Subject);
    p8A.BehaviorSubject = aN9
});
