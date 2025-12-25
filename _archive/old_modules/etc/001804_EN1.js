var EN1 = U((l9Q) => {
    Object.defineProperty(l9Q, "__esModule", {
        value: !0
    });
    var M34 = SO(),
        Gh;
    (function(A) {
        A[A.PENDING = 0] = "PENDING";
        let B = 1;
        A[A.RESOLVED = B] = "RESOLVED";
        let G = 2;
        A[A.REJECTED = G] = "REJECTED"
    })(Gh || (Gh = {}));

    function R34(A) {
        return new dx((Q) => {
            Q(A)
        })
    }

    function _34(A) {
        return new dx((Q, B) => {
            B(A)
        })
    }
    class dx {
        constructor(A) {
            dx.prototype.__init.call(this), dx.prototype.__init2.call(this), dx.prototype.__init3.call(this), dx.prototype.__init4.call(this), this._state = Gh.PENDING, this._handlers = [];
            try {
                A(this._resolve, this._reject)
            } catch (Q) {
                this._reject(Q)
            }
        }
        then(A, Q) {
            return new dx((B, G) => {
                this._handlers.push([!1, (Z) => {
                    if (!A) B(Z);
                    else try {
                        B(A(Z))
                    } catch (Y) {
                        G(Y)
                    }
                }, (Z) => {
                    if (!Q) G(Z);
                    else try {
                        B(Q(Z))
                    } catch (Y) {
                        G(Y)
                    }
                }]), this._executeHandlers()
            })
        } catch (A) {
            return this.then((Q) => Q, A)
        } finally(A) {
            return new dx((Q, B) => {
                let G, Z;
                return this.then((Y) => {
                    if (Z = !1, G = Y, A) A()
                }, (Y) => {
                    if (Z = !0, G = Y, A) A()
                }).then(() => {
                    if (Z) {
                        B(G);
                        return
                    }
                    Q(G)
                })
            })
        }
        __init() {
            this._resolve = (A) => {
                this._setResult(Gh.RESOLVED, A)
            }
        }
        __init2() {
            this._reject = (A) => {
                this._setResult(Gh.REJECTED, A)
            }
        }
        __init3() {
            this._setResult = (A, Q) => {
                if (this._state !== Gh.PENDING) return;
                if (M34.isThenable(Q)) {
                    Q.then(this._resolve, this._reject);
                    return
                }
                this._state = A, this._value = Q, this._executeHandlers()
            }
        }
        __init4() {
            this._executeHandlers = () => {
                if (this._state === Gh.PENDING) return;
                let A = this._handlers.slice();
                this._handlers = [], A.forEach((Q) => {
                    if (Q[0]) return;
                    if (this._state === Gh.RESOLVED) Q[1](this._value);
                    if (this._state === Gh.REJECTED) Q[2](this._value);
                    Q[0] = !0
                })
            }
        }
    }
    l9Q.SyncPromise = dx;
    l9Q.rejectedSyncPromise = _34;
    l9Q.resolvedSyncPromise = R34
});
