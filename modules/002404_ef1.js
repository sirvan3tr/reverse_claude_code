var ef1 = U((OAG, sgQ) => {
    var _Y8 = RGA(),
        jY8 = af1(),
        {
            kConnected: of1,
            kSize: mgQ,
            kRunning: dgQ,
            kPending: pgQ,
            kQueued: ywA,
            kBusy: TY8,
            kFree: PY8,
            kUrl: SY8,
            kClose: xY8,
            kDestroy: yY8,
            kDispatch: vY8
        } = bJ(),
        kY8 = ugQ(),
        bU = Symbol("clients"),
        UC = Symbol("needDrain"),
        vwA = Symbol("queue"),
        rf1 = Symbol("closed resolve"),
        sf1 = Symbol("onDrain"),
        cgQ = Symbol("onConnect"),
        lgQ = Symbol("onDisconnect"),
        igQ = Symbol("onConnectionError"),
        tf1 = Symbol("get dispatcher"),
        agQ = Symbol("add client"),
        ogQ = Symbol("remove client"),
        ngQ = Symbol("stats");
    class rgQ extends _Y8 {
        constructor() {
            super();
            this[vwA] = new jY8, this[bU] = [], this[ywA] = 0;
            let A = this;
            this[sf1] = function(B, G) {
                let Z = A[vwA],
                    Y = !1;
                while (!Y) {
                    let J = Z.shift();
                    if (!J) break;
                    A[ywA]--, Y = !this.dispatch(J.opts, J.handler)
                }
                if (this[UC] = Y, !this[UC] && A[UC]) A[UC] = !1, A.emit("drain", B, [A, ...G]);
                if (A[rf1] && Z.isEmpty()) Promise.all(A[bU].map((J) => J.close())).then(A[rf1])
            }, this[cgQ] = (Q, B) => {
                A.emit("connect", Q, [A, ...B])
            }, this[lgQ] = (Q, B, G) => {
                A.emit("disconnect", Q, [A, ...B], G)
            }, this[igQ] = (Q, B, G) => {
                A.emit("connectionError", Q, [A, ...B], G)
            }, this[ngQ] = new kY8(this)
        }
        get[TY8]() {
            return this[UC]
        }
        get[of1]() {
            return this[bU].filter((A) => A[of1]).length
        }
        get[PY8]() {
            return this[bU].filter((A) => A[of1] && !A[UC]).length
        }
        get[pgQ]() {
            let A = this[ywA];
            for (let {
                    [pgQ]: Q
                }
                of this[bU]) A += Q;
            return A
        }
        get[dgQ]() {
            let A = 0;
            for (let {
                    [dgQ]: Q
                }
                of this[bU]) A += Q;
            return A
        }
        get[mgQ]() {
            let A = this[ywA];
            for (let {
                    [mgQ]: Q
                }
                of this[bU]) A += Q;
            return A
        }
        get stats() {
            return this[ngQ]
        }
        async [xY8]() {
            if (this[vwA].isEmpty()) await Promise.all(this[bU].map((A) => A.close()));
            else await new Promise((A) => {
                this[rf1] = A
            })
        }
        async [yY8](A) {
            while (!0) {
                let Q = this[vwA].shift();
                if (!Q) break;
                Q.handler.onError(A)
            }
            await Promise.all(this[bU].map((Q) => Q.destroy(A)))
        } [vY8](A, Q) {
            let B = this[tf1]();
            if (!B) this[UC] = !0, this[vwA].push({
                opts: A,
                handler: Q
            }), this[ywA]++;
            else if (!B.dispatch(A, Q)) B[UC] = !0, this[UC] = !this[tf1]();
            return !this[UC]
        } [agQ](A) {
            if (A.on("drain", this[sf1]).on("connect", this[cgQ]).on("disconnect", this[lgQ]).on("connectionError", this[igQ]), this[bU].push(A), this[UC]) queueMicrotask(() => {
                if (this[UC]) this[sf1](A[SY8], [this, A])
            });
            return this
        } [ogQ](A) {
            A.close(() => {
                let Q = this[bU].indexOf(A);
                if (Q !== -1) this[bU].splice(Q, 1)
            }), this[UC] = this[bU].some((Q) => !Q[UC] && Q.closed !== !0 && Q.destroyed !== !0)
        }
    }
    sgQ.exports = {
        PoolBase: rgQ,
        kClients: bU,
        kNeedDrain: UC,
        kAddClient: agQ,
        kRemoveClient: ogQ,
        kGetDispatcher: tf1
    }
});
