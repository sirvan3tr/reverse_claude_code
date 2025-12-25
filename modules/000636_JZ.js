var JZ = U((eS0) => {
    Object.defineProperty(eS0, "__esModule", {
        value: !0
    });
    eS0.Observable = void 0;
    var vE1 = m8A(),
        FN9 = uq(),
        EN9 = hEA(),
        zN9 = gEA(),
        CN9 = u8A(),
        yE1 = vG(),
        $N9 = KgA(),
        UN9 = function() {
            function A(Q) {
                if (Q) this._subscribe = Q
            }
            return A.prototype.lift = function(Q) {
                var B = new A;
                return B.source = this, B.operator = Q, B
            }, A.prototype.subscribe = function(Q, B, G) {
                var Z = this,
                    Y = qN9(Q) ? Q : new vE1.SafeSubscriber(Q, B, G);
                return $N9.errorContext(function() {
                    var J = Z,
                        X = J.operator,
                        I = J.source;
                    Y.add(X ? X.call(Y, I) : I ? Z._subscribe(Y) : Z._trySubscribe(Y))
                }), Y
            }, A.prototype._trySubscribe = function(Q) {
                try {
                    return this._subscribe(Q)
                } catch (B) {
                    Q.error(B)
                }
            }, A.prototype.forEach = function(Q, B) {
                var G = this;
                return B = tS0(B), new B(function(Z, Y) {
                    var J = new vE1.SafeSubscriber({
                        next: function(X) {
                            try {
                                Q(X)
                            } catch (I) {
                                Y(I), J.unsubscribe()
                            }
                        },
                        error: Y,
                        complete: Z
                    });
                    G.subscribe(J)
                })
            }, A.prototype._subscribe = function(Q) {
                var B;
                return (B = this.source) === null || B === void 0 ? void 0 : B.subscribe(Q)
            }, A.prototype[EN9.observable] = function() {
                return this
            }, A.prototype.pipe = function() {
                var Q = [];
                for (var B = 0; B < arguments.length; B++) Q[B] = arguments[B];
                return zN9.pipeFromArray(Q)(this)
            }, A.prototype.toPromise = function(Q) {
                var B = this;
                return Q = tS0(Q), new Q(function(G, Z) {
                    var Y;
                    B.subscribe(function(J) {
                        return Y = J
                    }, function(J) {
                        return Z(J)
                    }, function() {
                        return G(Y)
                    })
                })
            }, A.create = function(Q) {
                return new A(Q)
            }, A
        }();
    eS0.Observable = UN9;

    function tS0(A) {
        var Q;
        return (Q = A !== null && A !== void 0 ? A : CN9.config.Promise) !== null && Q !== void 0 ? Q : Promise
    }

    function wN9(A) {
        return A && yE1.isFunction(A.next) && yE1.isFunction(A.error) && yE1.isFunction(A.complete)
    }

    function qN9(A) {
        return A && A instanceof vE1.Subscriber || wN9(A) && FN9.isSubscription(A)
    }
});
