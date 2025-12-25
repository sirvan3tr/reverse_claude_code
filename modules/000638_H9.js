var H9 = U((Zc) => {
    var MN9 = Zc && Zc.__extends || function() {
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
    Object.defineProperty(Zc, "__esModule", {
        value: !0
    });
    Zc.OperatorSubscriber = Zc.createOperatorSubscriber = void 0;
    var RN9 = m8A();

    function _N9(A, Q, B, G, Z) {
        return new Zx0(A, Q, B, G, Z)
    }
    Zc.createOperatorSubscriber = _N9;
    var Zx0 = function(A) {
        MN9(Q, A);

        function Q(B, G, Z, Y, J, X) {
            var I = A.call(this, B) || this;
            return I.onFinalize = J, I.shouldUnsubscribe = X, I._next = G ? function(W) {
                try {
                    G(W)
                } catch (K) {
                    B.error(K)
                }
            } : A.prototype._next, I._error = Y ? function(W) {
                try {
                    Y(W)
                } catch (K) {
                    B.error(K)
                } finally {
                    this.unsubscribe()
                }
            } : A.prototype._error, I._complete = Z ? function() {
                try {
                    Z()
                } catch (W) {
                    B.error(W)
                } finally {
                    this.unsubscribe()
                }
            } : A.prototype._complete, I
        }
        return Q.prototype.unsubscribe = function() {
            var B;
            if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
                var G = this.closed;
                A.prototype.unsubscribe.call(this), !G && ((B = this.onFinalize) === null || B === void 0 || B.call(this))
            }
        }, Q
    }(RN9.Subscriber);
    Zc.OperatorSubscriber = Zx0
});
