var Sh1 = U((pAG, smQ) => {
    var {
        promisify: lX8
    } = LA("node:util"), iX8 = xwA(), {
        buildMockDispatch: nX8
    } = cwA(), {
        kDispatches: cmQ,
        kMockAgent: lmQ,
        kClose: imQ,
        kOriginalClose: nmQ,
        kOrigin: amQ,
        kOriginalDispatch: aX8,
        kConnected: Ph1
    } = rGA(), {
        MockInterceptor: oX8
    } = Th1(), omQ = bJ(), {
        InvalidArgumentError: rX8
    } = o7();
    class rmQ extends iX8 {
        constructor(A, Q) {
            super(A, Q);
            if (!Q || !Q.agent || typeof Q.agent.dispatch !== "function") throw new rX8("Argument opts.agent must implement Agent");
            this[lmQ] = Q.agent, this[amQ] = A, this[cmQ] = [], this[Ph1] = 1, this[aX8] = this.dispatch, this[nmQ] = this.close.bind(this), this.dispatch = nX8.call(this), this.close = this[imQ]
        }
        get[omQ.kConnected]() {
            return this[Ph1]
        }
        intercept(A) {
            return new oX8(A, this[cmQ])
        }
        async [imQ]() {
            await lX8(this[nmQ])(), this[Ph1] = 0, this[lmQ][omQ.kClients].delete(this[amQ])
        }
    }
    smQ.exports = rmQ
});
