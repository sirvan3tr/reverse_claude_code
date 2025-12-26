var kn2 = U((yn2) => {
    Object.defineProperty(yn2, "__esModule", {
        value: !0
    });
    yn2.CoreEventQueue = void 0;
    var sF = XZ(),
        Ze5 = Nn2(),
        Ye5 = JU0(),
        DU0 = XK1(),
        Je5 = UDA(),
        Xe5 = jn2(),
        IK1 = HU0(),
        Ie5 = function(A) {
            sF.__extends(Q, A);

            function Q(B) {
                var G = A.call(this) || this;
                return G.criticalTasks = (0, Xe5.createTaskGroup)(), G.plugins = [], G.failedInitializations = [], G.flushing = !1, G.queue = B, G.queue.on(Ye5.ON_REMOVE_FROM_FUTURE, function() {
                    G.scheduleFlush(0)
                }), G
            }
            return Q.prototype.register = function(B, G, Z) {
                return sF.__awaiter(this, void 0, void 0, function() {
                    var Y = this;
                    return sF.__generator(this, function(J) {
                        switch (J.label) {
                            case 0:
                                return [4, Promise.resolve(G.load(B, Z)).then(function() {
                                    Y.plugins.push(G)
                                }).catch(function(X) {
                                    if (G.type === "destination") {
                                        Y.failedInitializations.push(G.name), console.warn(G.name, X), B.log("warn", "Failed to load destination", {
                                            plugin: G.name,
                                            error: X
                                        });
                                        return
                                    }
                                    throw X
                                })];
                            case 1:
                                return J.sent(), [2]
                        }
                    })
                })
            }, Q.prototype.deregister = function(B, G, Z) {
                return sF.__awaiter(this, void 0, void 0, function() {
                    var Y;
                    return sF.__generator(this, function(J) {
                        switch (J.label) {
                            case 0:
                                if (J.trys.push([0, 3, , 4]), !G.unload) return [3, 2];
                                return [4, Promise.resolve(G.unload(B, Z))];
                            case 1:
                                J.sent(), J.label = 2;
                            case 2:
                                return this.plugins = this.plugins.filter(function(X) {
                                    return X.name !== G.name
                                }), [3, 4];
                            case 3:
                                return Y = J.sent(), B.log("warn", "Failed to unload destination", {
                                    plugin: G.name,
                                    error: Y
                                }), [3, 4];
                            case 4:
                                return [2]
                        }
                    })
                })
            }, Q.prototype.dispatch = function(B) {
                return sF.__awaiter(this, void 0, void 0, function() {
                    var G;
                    return sF.__generator(this, function(Z) {
                        return B.log("debug", "Dispatching"), B.stats.increment("message_dispatched"), this.queue.push(B), G = this.subscribeToDelivery(B), this.scheduleFlush(0), [2, G]
                    })
                })
            }, Q.prototype.subscribeToDelivery = function(B) {
                return sF.__awaiter(this, void 0, void 0, function() {
                    var G = this;
                    return sF.__generator(this, function(Z) {
                        return [2, new Promise(function(Y) {
                            var J = function(X, I) {
                                if (X.isSame(B))
                                    if (G.off("flush", J), I) Y(X);
                                    else Y(X)
                            };
                            G.on("flush", J)
                        })]
                    })
                })
            }, Q.prototype.dispatchSingle = function(B) {
                return sF.__awaiter(this, void 0, void 0, function() {
                    var G = this;
                    return sF.__generator(this, function(Z) {
                        return B.log("debug", "Dispatching"), B.stats.increment("message_dispatched"), this.queue.updateAttempts(B), B.attempts = 1, [2, this.deliver(B).catch(function(Y) {
                            var J = G.enqueuRetry(Y, B);
                            if (!J) return B.setFailedDelivery({
                                reason: Y
                            }), B;
                            return G.subscribeToDelivery(B)
                        })]
                    })
                })
            }, Q.prototype.isEmpty = function() {
                return this.queue.length === 0
            }, Q.prototype.scheduleFlush = function(B) {
                var G = this;
                if (B === void 0) B = 500;
                if (this.flushing) return;
                this.flushing = !0, setTimeout(function() {
                    G.flush().then(function() {
                        setTimeout(function() {
                            if (G.flushing = !1, G.queue.length) G.scheduleFlush(0)
                        }, 0)
                    })
                }, B)
            }, Q.prototype.deliver = function(B) {
                return sF.__awaiter(this, void 0, void 0, function() {
                    var G, Z, Y, J;
                    return sF.__generator(this, function(X) {
                        switch (X.label) {
                            case 0:
                                return [4, this.criticalTasks.done()];
                            case 1:
                                X.sent(), G = Date.now(), X.label = 2;
                            case 2:
                                return X.trys.push([2, 4, , 5]), [4, this.flushOne(B)];
                            case 3:
                                return B = X.sent(), Z = Date.now() - G, this.emit("delivery_success", B), B.stats.gauge("delivered", Z), B.log("debug", "Delivered", B.event), [2, B];
                            case 4:
                                throw Y = X.sent(), J = Y, B.log("error", "Failed to deliver", J), this.emit("delivery_failure", B, J), B.stats.increment("delivery_failed"), Y;
                            case 5:
                                return [2]
                        }
                    })
                })
            }, Q.prototype.enqueuRetry = function(B, G) {
                var Z = !(B instanceof DU0.ContextCancelation) || B.retry;
                if (!Z) return !1;
                return this.queue.pushWithBackoff(G)
            }, Q.prototype.flush = function() {
                return sF.__awaiter(this, void 0, void 0, function() {
                    var B, G, Z;
                    return sF.__generator(this, function(Y) {
                        switch (Y.label) {
                            case 0:
                                if (this.queue.length === 0) return [2, []];
                                if (B = this.queue.pop(), !B) return [2, []];
                                B.attempts = this.queue.getAttempts(B), Y.label = 1;
                            case 1:
                                return Y.trys.push([1, 3, , 4]), [4, this.deliver(B)];
                            case 2:
                                return B = Y.sent(), this.emit("flush", B, !0), [3, 4];
                            case 3:
                                if (G = Y.sent(), Z = this.enqueuRetry(G, B), !Z) B.setFailedDelivery({
                                    reason: G
                                }), this.emit("flush", B, !1);
                                return [2, []];
                            case 4:
                                return [2, [B]]
                        }
                    })
                })
            }, Q.prototype.isReady = function() {
                return !0
            }, Q.prototype.availableExtensions = function(B) {
                var G = this.plugins.filter(function(D) {
                        var F, E, z;
                        if (D.type !== "destination" && D.name !== "Segment.io") return !0;
                        var $ = void 0;
                        return (F = D.alternativeNames) === null || F === void 0 || F.forEach(function(L) {
                            if (B[L] !== void 0) $ = B[L]
                        }), (z = (E = B[D.name]) !== null && E !== void 0 ? E : $) !== null && z !== void 0 ? z : (D.name === "Segment.io" ? !0 : B.All) !== !1
                    }),
                    Z = (0, Ze5.groupBy)(G, "type"),
                    Y = Z.before,
                    J = Y === void 0 ? [] : Y,
                    X = Z.enrichment,
                    I = X === void 0 ? [] : X,
                    W = Z.destination,
                    K = W === void 0 ? [] : W,
                    V = Z.after,
                    H = V === void 0 ? [] : V;
                return {
                    before: J,
                    enrichment: I,
                    destinations: K,
                    after: H
                }
            }, Q.prototype.flushOne = function(B) {
                var G, Z;
                return sF.__awaiter(this, void 0, void 0, function() {
                    var Y, J, X, I, W, K, F, V, H, D, F, E, z, $, L;
                    return sF.__generator(this, function(N) {
                        switch (N.label) {
                            case 0:
                                if (!this.isReady()) throw Error("Not ready");
                                if (B.attempts > 1) this.emit("delivery_retry", B);
                                Y = this.availableExtensions((G = B.event.integrations) !== null && G !== void 0 ? G : {}), J = Y.before, X = Y.enrichment, I = 0, W = J, N.label = 1;
                            case 1:
                                if (!(I < W.length)) return [3, 4];
                                return K = W[I], [4, (0, IK1.ensure)(B, K)];
                            case 2:
                                if (F = N.sent(), F instanceof DU0.CoreContext) B = F;
                                this.emit("message_enriched", B, K), N.label = 3;
                            case 3:
                                return I++, [3, 1];
                            case 4:
                                V = 0, H = X, N.label = 5;
                            case 5:
                                if (!(V < H.length)) return [3, 8];
                                return D = H[V], [4, (0, IK1.attempt)(B, D)];
                            case 6:
                                if (F = N.sent(), F instanceof DU0.CoreContext) B = F;
                                this.emit("message_enriched", B, D), N.label = 7;
                            case 7:
                                return V++, [3, 5];
                            case 8:
                                return E = this.availableExtensions((Z = B.event.integrations) !== null && Z !== void 0 ? Z : {}), z = E.destinations, $ = E.after, [4, new Promise(function(M, R) {
                                    setTimeout(function() {
                                        var j = z.map(function(P) {
                                            return (0, IK1.attempt)(B, P)
                                        });
                                        Promise.all(j).then(M).catch(R)
                                    }, 0)
                                })];
                            case 9:
                                return N.sent(), B.stats.increment("message_delivered"), this.emit("message_delivered", B), L = $.map(function(M) {
                                    return (0, IK1.attempt)(B, M)
                                }), [4, Promise.all(L)];
                            case 10:
                                return N.sent(), [2, B]
                        }
                    })
                })
            }, Q
        }(Je5.Emitter);
    yn2.CoreEventQueue = Ie5
});
