var FdQ = U((nAG, DdQ) => {
    var {
        kClients: tAA
    } = bJ(), WI8 = pGA(), {
        kAgent: vh1,
        kMockAgentSet: UoA,
        kMockAgentGet: KdQ,
        kDispatches: kh1,
        kIsMockActive: woA,
        kNetConnect: eAA,
        kGetNetConnect: KI8,
        kOptions: qoA,
        kFactory: NoA
    } = rGA(), VI8 = Sh1(), HI8 = yh1(), {
        matchValue: DI8,
        buildMockOptions: FI8
    } = cwA(), {
        InvalidArgumentError: VdQ,
        UndiciError: EI8
    } = o7(), zI8 = VwA(), CI8 = XdQ(), $I8 = WdQ();
    class HdQ extends zI8 {
        constructor(A) {
            super(A);
            if (this[eAA] = !0, this[woA] = !0, A?.agent && typeof A.agent.dispatch !== "function") throw new VdQ("Argument opts.agent must implement Agent");
            let Q = A?.agent ? A.agent : new WI8(A);
            this[vh1] = Q, this[tAA] = Q[tAA], this[qoA] = FI8(A)
        }
        get(A) {
            let Q = this[KdQ](A);
            if (!Q) Q = this[NoA](A), this[UoA](A, Q);
            return Q
        }
        dispatch(A, Q) {
            return this.get(A.origin), this[vh1].dispatch(A, Q)
        }
        async close() {
            await this[vh1].close(), this[tAA].clear()
        }
        deactivate() {
            this[woA] = !1
        }
        activate() {
            this[woA] = !0
        }
        enableNetConnect(A) {
            if (typeof A === "string" || typeof A === "function" || A instanceof RegExp)
                if (Array.isArray(this[eAA])) this[eAA].push(A);
                else this[eAA] = [A];
            else if (typeof A > "u") this[eAA] = !0;
            else throw new VdQ("Unsupported matcher. Must be one of String|Function|RegExp.")
        }
        disableNetConnect() {
            this[eAA] = !1
        }
        get isMockActive() {
            return this[woA]
        } [UoA](A, Q) {
            this[tAA].set(A, Q)
        } [NoA](A) {
            let Q = Object.assign({
                agent: this
            }, this[qoA]);
            return this[qoA] && this[qoA].connections === 1 ? new VI8(A, Q) : new HI8(A, Q)
        } [KdQ](A) {
            let Q = this[tAA].get(A);
            if (Q) return Q;
            if (typeof A !== "string") {
                let B = this[NoA]("http://localhost:9999");
                return this[UoA](A, B), B
            }
            for (let [B, G] of Array.from(this[tAA]))
                if (G && typeof B !== "string" && DI8(B, A)) {
                    let Z = this[NoA](A);
                    return this[UoA](A, Z), Z[kh1] = G[kh1], Z
                }
        } [KI8]() {
            return this[eAA]
        }
        pendingInterceptors() {
            let A = this[tAA];
            return Array.from(A.entries()).flatMap(([Q, B]) => B[kh1].map((G) => ({
                ...G,
                origin: Q
            }))).filter(({
                pending: Q
            }) => Q)
        }
        assertNoPendingInterceptors({
            pendingInterceptorsFormatter: A = new $I8
        } = {}) {
            let Q = this.pendingInterceptors();
            if (Q.length === 0) return;
            let B = new CI8("interceptor", "interceptors").pluralize(Q.length);
            throw new EI8(`
${B.count} ${B.noun} ${B.is} pending:

${A.format(Q)}
`.trim())
        }
    }
    DdQ.exports = HdQ
});
