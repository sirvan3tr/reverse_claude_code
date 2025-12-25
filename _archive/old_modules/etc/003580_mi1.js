class mi1 {
    constructor(A) {
        this.fsw = A, this._boundHandleError = (Q) => A._handleError(Q)
    }
    _watchWithNodeFs(A, Q) {
        let B = this.fsw.options,
            G = dJ.dirname(A),
            Z = dJ.basename(A);
        this.fsw._getWatchedDir(G).add(Z);
        let J = dJ.resolve(A),
            X = {
                persistent: B.persistent
            };
        if (!Q) Q = zA1;
        let I;
        if (B.usePolling) {
            let W = B.interval !== B.binaryInterval;
            X.interval = W && Z23(Z) ? B.binaryInterval : B.interval, I = X23(A, J, X, {
                listener: Q,
                rawEmitter: this.fsw._emitRaw
            })
        } else I = J23(A, J, X, {
            listener: Q,
            errHandler: this._boundHandleError,
            rawEmitter: this.fsw._emitRaw
        });
        return I
    }
    _handleFile(A, Q, B) {
        if (this.fsw.closed) return;
        let G = dJ.dirname(A),
            Z = dJ.basename(A),
            Y = this.fsw._getWatchedDir(G),
            J = Q;
        if (Y.has(Z)) return;
        let X = async (W, K) => {
            if (!this.fsw._throttle(A23, A, 5)) return;
            if (!K || K.mtimeMs === 0) try {
                let V = await $FB(A);
                if (this.fsw.closed) return;
                let {
                    atimeMs: H,
                    mtimeMs: D
                } = V;
                if (!H || H <= D || D !== J.mtimeMs) this.fsw._emit(JT.CHANGE, A, V);
                if ((sB3 || tB3 || eB3) && J.ino !== V.ino) {
                    this.fsw._closeFile(W), J = V;
                    let F = this._watchWithNodeFs(A, X);
                    if (F) this.fsw._addPathCloser(W, F)
                } else J = V
            } catch (V) {
                this.fsw._remove(G, Z)
            } else if (Y.has(Z)) {
                let {
                    atimeMs: V,
                    mtimeMs: H
                } = K;
                if (!V || V <= H || H !== J.mtimeMs) this.fsw._emit(JT.CHANGE, A, K);
                J = K
            }
        }, I = this._watchWithNodeFs(A, X);
        if (!(B && this.fsw.options.ignoreInitial) && this.fsw._isntIgnored(A)) {
            if (!this.fsw._throttle(JT.ADD, A, 0)) return;
            this.fsw._emit(JT.ADD, A, Q)
        }
        return I
    }
    async _handleSymlink(A, Q, B, G) {
        if (this.fsw.closed) return;
        let Z = A.fullPath,
            Y = this.fsw._getWatchedDir(Q);
        if (!this.fsw.options.followSymlinks) {
            this.fsw._incrReadyCount();
            let J;
            try {
                J = await bi1(B)
            } catch (X) {
                return this.fsw._emitReady(), !0
            }
            if (this.fsw.closed) return;
            if (Y.has(G)) {
                if (this.fsw._symlinkPaths.get(Z) !== J) this.fsw._symlinkPaths.set(Z, J), this.fsw._emit(JT.CHANGE, B, A.stats)
            } else Y.add(G), this.fsw._symlinkPaths.set(Z, J), this.fsw._emit(JT.ADD, B, A.stats);
            return this.fsw._emitReady(), !0
        }
        if (this.fsw._symlinkPaths.has(Z)) return !0;
        this.fsw._symlinkPaths.set(Z, !0)
    }
    _handleRead(A, Q, B, G, Z, Y, J) {
        if (A = dJ.join(A, ""), J = this.fsw._throttle("readdir", A, 1000), !J) return;
        let X = this.fsw._getWatchedDir(B.path),
            I = new Set,
            W = this.fsw._readdirp(A, {
                fileFilter: (K) => B.filterPath(K),
                directoryFilter: (K) => B.filterDir(K)
            });
        if (!W) return;
        return W.on(rB3, async (K) => {
            if (this.fsw.closed) {
                W = void 0;
                return
            }
            let V = K.path,
                H = dJ.join(A, V);
            if (I.add(V), K.stats.isSymbolicLink() && await this._handleSymlink(K, A, H, V)) return;
            if (this.fsw.closed) {
                W = void 0;
                return
            }
            if (V === G || !G && !X.has(V)) this.fsw._incrReadyCount(), H = dJ.join(Z, dJ.relative(Z, H)), this._addToNodeFs(H, Q, B, Y + 1)
        }).on(JT.ERROR, this._boundHandleError), new Promise((K, V) => {
            if (!W) return V();
            W.once(gi1, () => {
                if (this.fsw.closed) {
                    W = void 0;
                    return
                }
                let H = J ? J.clear() : !1;
                if (K(void 0), X.getChildren().filter((D) => {
                        return D !== A && !I.has(D)
                    }).forEach((D) => {
                        this.fsw._remove(A, D)
                    }), W = void 0, H) this._handleRead(A, !1, B, G, Z, Y, J)
            })
        })
    }
    async _handleDir(A, Q, B, G, Z, Y, J) {
        let X = this.fsw._getWatchedDir(dJ.dirname(A)),
            I = X.has(dJ.basename(A));
        if (!(B && this.fsw.options.ignoreInitial) && !Z && !I) this.fsw._emit(JT.ADD_DIR, A, Q);
        X.add(dJ.basename(A)), this.fsw._getWatchedDir(A);
        let W, K, V = this.fsw.options.depth;
        if ((V == null || G <= V) && !this.fsw._symlinkPaths.has(J)) {
            if (!Z) {
                if (await this._handleRead(A, B, Y, Z, A, G, W), this.fsw.closed) return
            }
            K = this._watchWithNodeFs(A, (H, D) => {
                if (D && D.mtimeMs === 0) return;
                this._handleRead(H, !1, Y, Z, A, G, W)
            })
        }
        return K
    }
    async _addToNodeFs(A, Q, B, G, Z) {
        let Y = this.fsw._emitReady;
        if (this.fsw._isIgnored(A) || this.fsw.closed) return Y(), !1;
        let J = this.fsw._getWatchHelpers(A);
        if (B) J.filterPath = (X) => B.filterPath(X), J.filterDir = (X) => B.filterDir(X);
        try {
            let X = await Q23[J.statMethod](J.watchPath);
            if (this.fsw.closed) return;
            if (this.fsw._isIgnored(J.watchPath, X)) return Y(), !1;
            let I = this.fsw.options.followSymlinks,
                W;
            if (X.isDirectory()) {
                let K = dJ.resolve(A),
                    V = I ? await bi1(A) : A;
                if (this.fsw.closed) return;
                if (W = await this._handleDir(J.watchPath, X, Q, G, Z, J, V), this.fsw.closed) return;
                if (K !== V && V !== void 0) this.fsw._symlinkPaths.set(K, V)
            } else if (X.isSymbolicLink()) {
                let K = I ? await bi1(A) : A;
                if (this.fsw.closed) return;
                let V = dJ.dirname(J.watchPath);
                if (this.fsw._getWatchedDir(V).add(J.watchPath), this.fsw._emit(JT.ADD, J.watchPath, X), W = await this._handleDir(V, X, Q, G, A, J, K), this.fsw.closed) return;
                if (K !== void 0) this.fsw._symlinkPaths.set(dJ.resolve(A), K)
            } else W = this._handleFile(J.watchPath, X, Q);
            if (Y(), W) this.fsw._addPathCloser(A, W);
            return !1
        } catch (X) {
            if (this.fsw._handleError(X)) return Y(), A
        }
    }
}
