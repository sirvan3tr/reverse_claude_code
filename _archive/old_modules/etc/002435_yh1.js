var yh1 = U((cAG, YdQ) => {
    var {
        promisify: sX8
    } = LA("node:util"), tX8 = dGA(), {
        buildMockDispatch: eX8
    } = cwA(), {
        kDispatches: tmQ,
        kMockAgent: emQ,
        kClose: AdQ,
        kOriginalClose: QdQ,
        kOrigin: BdQ,
        kOriginalDispatch: AI8,
        kConnected: xh1
    } = rGA(), {
        MockInterceptor: QI8
    } = Th1(), GdQ = bJ(), {
        InvalidArgumentError: BI8
    } = o7();
    class ZdQ extends tX8 {
        constructor(A, Q) {
            super(A, Q);
            if (!Q || !Q.agent || typeof Q.agent.dispatch !== "function") throw new BI8("Argument opts.agent must implement Agent");
            this[emQ] = Q.agent, this[BdQ] = A, this[tmQ] = [], this[xh1] = 1, this[AI8] = this.dispatch, this[QdQ] = this.close.bind(this), this.dispatch = eX8.call(this), this.close = this[AdQ]
        }
        get[GdQ.kConnected]() {
            return this[xh1]
        }
        intercept(A) {
            return new QI8(A, this[tmQ])
        }
        async [AdQ]() {
            await sX8(this[QdQ])(), this[xh1] = 0, this[emQ][GdQ.kClients].delete(this[BdQ])
        }
    }
    YdQ.exports = ZdQ
});
