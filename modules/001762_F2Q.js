var F2Q = U((S24, rzA) => {
    var M24 = LA("path"),
        _q1 = nD(),
        R24 = Y2Q(),
        _24 = X2Q(),
        K2Q = W2Q(),
        Qh = {};

    function ozA(A, Q) {
        return Q.lockfilePath || `${A}.lock`
    }

    function jq1(A, Q, B) {
        if (!Q.realpath) return B(null, M24.resolve(A));
        Q.fs.realpath(A, B)
    }

    function Rq1(A, Q, B) {
        let G = ozA(A, Q);
        Q.fs.mkdir(G, (Z) => {
            if (!Z) return K2Q.probe(G, Q.fs, (Y, J, X) => {
                if (Y) return Q.fs.rmdir(G, () => {}), B(Y);
                B(null, J, X)
            });
            if (Z.code !== "EEXIST") return B(Z);
            if (Q.stale <= 0) return B(Object.assign(Error("Lock file is already being held"), {
                code: "ELOCKED",
                file: A
            }));
            Q.fs.stat(G, (Y, J) => {
                if (Y) {
                    if (Y.code === "ENOENT") return Rq1(A, {
                        ...Q,
                        stale: 0
                    }, B);
                    return B(Y)
                }
                if (!V2Q(J, Q)) return B(Object.assign(Error("Lock file is already being held"), {
                    code: "ELOCKED",
                    file: A
                }));
                H2Q(A, Q, (X) => {
                    if (X) return B(X);
                    Rq1(A, {
                        ...Q,
                        stale: 0
                    }, B)
                })
            })
        })
    }

    function V2Q(A, Q) {
        return A.mtime.getTime() < Date.now() - Q.stale
    }

    function H2Q(A, Q, B) {
        Q.fs.rmdir(ozA(A, Q), (G) => {
            if (G && G.code !== "ENOENT") return B(G);
            B()
        })
    }

    function omA(A, Q) {
        let B = Qh[A];
        if (B.updateTimeout) return;
        if (B.updateDelay = B.updateDelay || Q.update, B.updateTimeout = setTimeout(() => {
                B.updateTimeout = null, Q.fs.stat(B.lockfilePath, (G, Z) => {
                    let Y = B.lastUpdate + Q.stale < Date.now();
                    if (G) {
                        if (G.code === "ENOENT" || Y) return Mq1(A, B, Object.assign(G, {
                            code: "ECOMPROMISED"
                        }));
                        return B.updateDelay = 1000, omA(A, Q)
                    }
                    if (B.mtime.getTime() !== Z.mtime.getTime()) return Mq1(A, B, Object.assign(Error("Unable to update lock within the stale threshold"), {
                        code: "ECOMPROMISED"
                    }));
                    let X = K2Q.getMtime(B.mtimePrecision);
                    Q.fs.utimes(B.lockfilePath, X, X, (I) => {
                        let W = B.lastUpdate + Q.stale < Date.now();
                        if (B.released) return;
                        if (I) {
                            if (I.code === "ENOENT" || W) return Mq1(A, B, Object.assign(I, {
                                code: "ECOMPROMISED"
                            }));
                            return B.updateDelay = 1000, omA(A, Q)
                        }
                        B.mtime = X, B.lastUpdate = Date.now(), B.updateDelay = null, omA(A, Q)
                    })
                })
            }, B.updateDelay), B.updateTimeout.unref) B.updateTimeout.unref()
    }

    function Mq1(A, Q, B) {
        if (Q.released = !0, Q.updateTimeout) clearTimeout(Q.updateTimeout);
        if (Qh[A] === Q) delete Qh[A];
        Q.options.onCompromised(B)
    }

    function j24(A, Q, B) {
        Q = {
            stale: 1e4,
            update: null,
            realpath: !0,
            retries: 0,
            fs: _q1,
            onCompromised: (G) => {
                throw G
            },
            ...Q
        }, Q.retries = Q.retries || 0, Q.retries = typeof Q.retries === "number" ? {
            retries: Q.retries
        } : Q.retries, Q.stale = Math.max(Q.stale || 0, 2000), Q.update = Q.update == null ? Q.stale / 2 : Q.update || 0, Q.update = Math.max(Math.min(Q.update, Q.stale / 2), 1000), jq1(A, Q, (G, Z) => {
            if (G) return B(G);
            let Y = R24.operation(Q.retries);
            Y.attempt(() => {
                Rq1(Z, Q, (J, X, I) => {
                    if (Y.retry(J)) return;
                    if (J) return B(Y.mainError());
                    let W = Qh[Z] = {
                        lockfilePath: ozA(Z, Q),
                        mtime: X,
                        mtimePrecision: I,
                        options: Q,
                        lastUpdate: Date.now()
                    };
                    omA(Z, Q), B(null, (K) => {
                        if (W.released) return K && K(Object.assign(Error("Lock is already released"), {
                            code: "ERELEASED"
                        }));
                        D2Q(Z, {
                            ...Q,
                            realpath: !1
                        }, K)
                    })
                })
            })
        })
    }

    function D2Q(A, Q, B) {
        Q = {
            fs: _q1,
            realpath: !0,
            ...Q
        }, jq1(A, Q, (G, Z) => {
            if (G) return B(G);
            let Y = Qh[Z];
            if (!Y) return B(Object.assign(Error("Lock is not acquired/owned by you"), {
                code: "ENOTACQUIRED"
            }));
            Y.updateTimeout && clearTimeout(Y.updateTimeout), Y.released = !0, delete Qh[Z], H2Q(Z, Q, B)
        })
    }

    function T24(A, Q, B) {
        Q = {
            stale: 1e4,
            realpath: !0,
            fs: _q1,
            ...Q
        }, Q.stale = Math.max(Q.stale || 0, 2000), jq1(A, Q, (G, Z) => {
            if (G) return B(G);
            Q.fs.stat(ozA(Z, Q), (Y, J) => {
                if (Y) return Y.code === "ENOENT" ? B(null, !1) : B(Y);
                return B(null, !V2Q(J, Q))
            })
        })
    }

    function P24() {
        return Qh
    }
    _24(() => {
        for (let A in Qh) {
            let Q = Qh[A].options;
            try {
                Q.fs.rmdirSync(ozA(A, Q))
            } catch (B) {}
        }
    });
    S24.lock = j24;
    S24.unlock = D2Q;
    S24.check = T24;
    S24.getLocks = P24
});
