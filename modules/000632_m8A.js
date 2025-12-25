var m8A = U((Xj) => {
    var dS0 = Xj && Xj.__extends || function() {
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
    Object.defineProperty(Xj, "__esModule", {
        value: !0
    });
    Xj.EMPTY_OBSERVER = Xj.SafeSubscriber = Xj.Subscriber = void 0;
    var GN9 = vG(),
        uS0 = uq(),
        xE1 = u8A(),
        ZN9 = jE1(),
        mS0 = dD(),
        TE1 = bS0(),
        YN9 = _E1(),
        JN9 = KgA(),
        pS0 = function(A) {
            dS0(Q, A);

            function Q(B) {
                var G = A.call(this) || this;
                if (G.isStopped = !1, B) {
                    if (G.destination = B, uS0.isSubscription(B)) B.add(G)
                } else G.destination = Xj.EMPTY_OBSERVER;
                return G
            }
            return Q.create = function(B, G, Z) {
                return new cS0(B, G, Z)
            }, Q.prototype.next = function(B) {
                if (this.isStopped) SE1(TE1.nextNotification(B), this);
                else this._next(B)
            }, Q.prototype.error = function(B) {
                if (this.isStopped) SE1(TE1.errorNotification(B), this);
                else this.isStopped = !0, this._error(B)
            }, Q.prototype.complete = function() {
                if (this.isStopped) SE1(TE1.COMPLETE_NOTIFICATION, this);
                else this.isStopped = !0, this._complete()
            }, Q.prototype.unsubscribe = function() {
                if (!this.closed) this.isStopped = !0, A.prototype.unsubscribe.call(this), this.destination = null
            }, Q.prototype._next = function(B) {
                this.destination.next(B)
            }, Q.prototype._error = function(B) {
                try {
                    this.destination.error(B)
                } finally {
                    this.unsubscribe()
                }
            }, Q.prototype._complete = function() {
                try {
                    this.destination.complete()
                } finally {
                    this.unsubscribe()
                }
            }, Q
        }(uS0.Subscription);
    Xj.Subscriber = pS0;
    var XN9 = Function.prototype.bind;

    function PE1(A, Q) {
        return XN9.call(A, Q)
    }
    var IN9 = function() {
            function A(Q) {
                this.partialObserver = Q
            }
            return A.prototype.next = function(Q) {
                var B = this.partialObserver;
                if (B.next) try {
                    B.next(Q)
                } catch (G) {
                    VgA(G)
                }
            }, A.prototype.error = function(Q) {
                var B = this.partialObserver;
                if (B.error) try {
                    B.error(Q)
                } catch (G) {
                    VgA(G)
                } else VgA(Q)
            }, A.prototype.complete = function() {
                var Q = this.partialObserver;
                if (Q.complete) try {
                    Q.complete()
                } catch (B) {
                    VgA(B)
                }
            }, A
        }(),
        cS0 = function(A) {
            dS0(Q, A);

            function Q(B, G, Z) {
                var Y = A.call(this) || this,
                    J;
                if (GN9.isFunction(B) || !B) J = {
                    next: B !== null && B !== void 0 ? B : void 0,
                    error: G !== null && G !== void 0 ? G : void 0,
                    complete: Z !== null && Z !== void 0 ? Z : void 0
                };
                else {
                    var X;
                    if (Y && xE1.config.useDeprecatedNextContext) X = Object.create(B), X.unsubscribe = function() {
                        return Y.unsubscribe()
                    }, J = {
                        next: B.next && PE1(B.next, X),
                        error: B.error && PE1(B.error, X),
                        complete: B.complete && PE1(B.complete, X)
                    };
                    else J = B
                }
                return Y.destination = new IN9(J), Y
            }
            return Q
        }(pS0);
    Xj.SafeSubscriber = cS0;

    function VgA(A) {
        if (xE1.config.useDeprecatedSynchronousErrorHandling) JN9.captureError(A);
        else ZN9.reportUnhandledError(A)
    }

    function WN9(A) {
        throw A
    }

    function SE1(A, Q) {
        var B = xE1.config.onStoppedNotification;
        B && YN9.timeoutProvider.setTimeout(function() {
            return B(A, Q)
        })
    }
    Xj.EMPTY_OBSERVER = {
        closed: !0,
        next: mS0.noop,
        error: WN9,
        complete: mS0.noop
    }
});
