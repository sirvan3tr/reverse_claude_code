var uq = U((IU) => {
    var qS0 = IU && IU.__values || function(A) {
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
        },
        NS0 = IU && IU.__read || function(A, Q) {
            var B = typeof Symbol === "function" && A[Symbol.iterator];
            if (!B) return A;
            var G = B.call(A),
                Z, Y = [],
                J;
            try {
                while ((Q === void 0 || Q-- > 0) && !(Z = G.next()).done) Y.push(Z.value)
            } catch (X) {
                J = {
                    error: X
                }
            } finally {
                try {
                    if (Z && !Z.done && (B = G.return)) B.call(G)
                } finally {
                    if (J) throw J.error
                }
            }
            return Y
        },
        LS0 = IU && IU.__spreadArray || function(A, Q) {
            for (var B = 0, G = Q.length, Z = A.length; B < G; B++, Z++) A[Z] = Q[B];
            return A
        };
    Object.defineProperty(IU, "__esModule", {
        value: !0
    });
    IU.isSubscription = IU.EMPTY_SUBSCRIPTION = IU.Subscription = void 0;
    var fEA = vG(),
        ME1 = OE1(),
        OS0 = pf(),
        RE1 = function() {
            function A(Q) {
                this.initialTeardown = Q, this.closed = !1, this._parentage = null, this._finalizers = null
            }
            return A.prototype.unsubscribe = function() {
                var Q, B, G, Z, Y;
                if (!this.closed) {
                    this.closed = !0;
                    var J = this._parentage;
                    if (J)
                        if (this._parentage = null, Array.isArray(J)) try {
                            for (var X = qS0(J), I = X.next(); !I.done; I = X.next()) {
                                var W = I.value;
                                W.remove(this)
                            }
                        } catch (E) {
                            Q = {
                                error: E
                            }
                        } finally {
                            try {
                                if (I && !I.done && (B = X.return)) B.call(X)
                            } finally {
                                if (Q) throw Q.error
                            }
                        } else J.remove(this);
                    var K = this.initialTeardown;
                    if (fEA.isFunction(K)) try {
                        K()
                    } catch (E) {
                        Y = E instanceof ME1.UnsubscriptionError ? E.errors : [E]
                    }
                    var V = this._finalizers;
                    if (V) {
                        this._finalizers = null;
                        try {
                            for (var H = qS0(V), D = H.next(); !D.done; D = H.next()) {
                                var F = D.value;
                                try {
                                    MS0(F)
                                } catch (E) {
                                    if (Y = Y !== null && Y !== void 0 ? Y : [], E instanceof ME1.UnsubscriptionError) Y = LS0(LS0([], NS0(Y)), NS0(E.errors));
                                    else Y.push(E)
                                }
                            }
                        } catch (E) {
                            G = {
                                error: E
                            }
                        } finally {
                            try {
                                if (D && !D.done && (Z = H.return)) Z.call(H)
                            } finally {
                                if (G) throw G.error
                            }
                        }
                    }
                    if (Y) throw new ME1.UnsubscriptionError(Y)
                }
            }, A.prototype.add = function(Q) {
                var B;
                if (Q && Q !== this)
                    if (this.closed) MS0(Q);
                    else {
                        if (Q instanceof A) {
                            if (Q.closed || Q._hasParent(this)) return;
                            Q._addParent(this)
                        }(this._finalizers = (B = this._finalizers) !== null && B !== void 0 ? B : []).push(Q)
                    }
            }, A.prototype._hasParent = function(Q) {
                var B = this._parentage;
                return B === Q || Array.isArray(B) && B.includes(Q)
            }, A.prototype._addParent = function(Q) {
                var B = this._parentage;
                this._parentage = Array.isArray(B) ? (B.push(Q), B) : B ? [B, Q] : Q
            }, A.prototype._removeParent = function(Q) {
                var B = this._parentage;
                if (B === Q) this._parentage = null;
                else if (Array.isArray(B)) OS0.arrRemove(B, Q)
            }, A.prototype.remove = function(Q) {
                var B = this._finalizers;
                if (B && OS0.arrRemove(B, Q), Q instanceof A) Q._removeParent(this)
            }, A.EMPTY = function() {
                var Q = new A;
                return Q.closed = !0, Q
            }(), A
        }();
    IU.Subscription = RE1;
    IU.EMPTY_SUBSCRIPTION = RE1.EMPTY;

    function cq9(A) {
        return A instanceof RE1 || A && "closed" in A && fEA.isFunction(A.remove) && fEA.isFunction(A.add) && fEA.isFunction(A.unsubscribe)
    }
    IU.isSubscription = cq9;

    function MS0(A) {
        if (fEA.isFunction(A)) A();
        else A.unsubscribe()
    }
});
