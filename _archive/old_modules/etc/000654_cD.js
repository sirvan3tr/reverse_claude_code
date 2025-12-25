var cD = U((_x) => {
    var wx0 = _x && _x.__extends || function() {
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
        }(),
        pN9 = _x && _x.__values || function(A) {
            var Q = typeof Symbol === "function" && Symbol.iterator,
                B = Q && A[Q],
                G = 0;
            if (B) return B.call(A);
            if (A && typeof A.length === "number") return {
                next: function() {
                    if (A && G >= A.length) A = void 0;
                    return {
                        value: A && A[G++],
                        done: !A
                    }
                }
            };
            throw TypeError(Q ? "Object is not iterable." : "Symbol.iterator is not defined.")
        };
    Object.defineProperty(_x, "__esModule", {
        value: !0
    });
    _x.AnonymousSubject = _x.Subject = void 0;
    var Ux0 = JZ(),
        gE1 = uq(),
        cN9 = fE1(),
        lN9 = pf(),
        hE1 = KgA(),
        qx0 = function(A) {
            wx0(Q, A);

            function Q() {
                var B = A.call(this) || this;
                return B.closed = !1, B.currentObservers = null, B.observers = [], B.isStopped = !1, B.hasError = !1, B.thrownError = null, B
            }
            return Q.prototype.lift = function(B) {
                var G = new uE1(this, this);
                return G.operator = B, G
            }, Q.prototype._throwIfClosed = function() {
                if (this.closed) throw new cN9.ObjectUnsubscribedError
            }, Q.prototype.next = function(B) {
                var G = this;
                hE1.errorContext(function() {
                    var Z, Y;
                    if (G._throwIfClosed(), !G.isStopped) {
                        if (!G.currentObservers) G.currentObservers = Array.from(G.observers);
                        try {
                            for (var J = pN9(G.currentObservers), X = J.next(); !X.done; X = J.next()) {
                                var I = X.value;
                                I.next(B)
                            }
                        } catch (W) {
                            Z = {
                                error: W
                            }
                        } finally {
                            try {
                                if (X && !X.done && (Y = J.return)) Y.call(J)
                            } finally {
                                if (Z) throw Z.error
                            }
                        }
                    }
                })
            }, Q.prototype.error = function(B) {
                var G = this;
                hE1.errorContext(function() {
                    if (G._throwIfClosed(), !G.isStopped) {
                        G.hasError = G.isStopped = !0, G.thrownError = B;
                        var Z = G.observers;
                        while (Z.length) Z.shift().error(B)
                    }
                })
            }, Q.prototype.complete = function() {
                var B = this;
                hE1.errorContext(function() {
                    if (B._throwIfClosed(), !B.isStopped) {
                        B.isStopped = !0;
                        var G = B.observers;
                        while (G.length) G.shift().complete()
                    }
                })
            }, Q.prototype.unsubscribe = function() {
                this.isStopped = this.closed = !0, this.observers = this.currentObservers = null
            }, Object.defineProperty(Q.prototype, "observed", {
                get: function() {
                    var B;
                    return ((B = this.observers) === null || B === void 0 ? void 0 : B.length) > 0
                },
                enumerable: !1,
                configurable: !0
            }), Q.prototype._trySubscribe = function(B) {
                return this._throwIfClosed(), A.prototype._trySubscribe.call(this, B)
            }, Q.prototype._subscribe = function(B) {
                return this._throwIfClosed(), this._checkFinalizedStatuses(B), this._innerSubscribe(B)
            }, Q.prototype._innerSubscribe = function(B) {
                var G = this,
                    Z = this,
                    Y = Z.hasError,
                    J = Z.isStopped,
                    X = Z.observers;
                if (Y || J) return gE1.EMPTY_SUBSCRIPTION;
                return this.currentObservers = null, X.push(B), new gE1.Subscription(function() {
                    G.currentObservers = null, lN9.arrRemove(X, B)
                })
            }, Q.prototype._checkFinalizedStatuses = function(B) {
                var G = this,
                    Z = G.hasError,
                    Y = G.thrownError,
                    J = G.isStopped;
                if (Z) B.error(Y);
                else if (J) B.complete()
            }, Q.prototype.asObservable = function() {
                var B = new Ux0.Observable;
                return B.source = this, B
            }, Q.create = function(B, G) {
                return new uE1(B, G)
            }, Q
        }(Ux0.Observable);
    _x.Subject = qx0;
    var uE1 = function(A) {
        wx0(Q, A);

        function Q(B, G) {
            var Z = A.call(this) || this;
            return Z.destination = B, Z.source = G, Z
        }
        return Q.prototype.next = function(B) {
            var G, Z;
            (Z = (G = this.destination) === null || G === void 0 ? void 0 : G.next) === null || Z === void 0 || Z.call(G, B)
        }, Q.prototype.error = function(B) {
            var G, Z;
            (Z = (G = this.destination) === null || G === void 0 ? void 0 : G.error) === null || Z === void 0 || Z.call(G, B)
        }, Q.prototype.complete = function() {
            var B, G;
            (G = (B = this.destination) === null || B === void 0 ? void 0 : B.complete) === null || G === void 0 || G.call(B)
        }, Q.prototype._subscribe = function(B) {
            var G, Z;
            return (Z = (G = this.source) === null || G === void 0 ? void 0 : G.subscribe(B)) !== null && Z !== void 0 ? Z : gE1.EMPTY_SUBSCRIPTION
        }, Q
    }(qx0);
    _x.AnonymousSubject = uE1
});
