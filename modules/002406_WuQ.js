var WuQ = U((RAG, IuQ) => {
    var {
        BalancedPoolMissingUpstreamError: cY8,
        InvalidArgumentError: lY8
    } = o7(), {
        PoolBase: iY8,
        kClients: hE,
        kNeedDrain: kwA,
        kAddClient: nY8,
        kRemoveClient: aY8,
        kGetDispatcher: oY8
    } = ef1(), rY8 = dGA(), {
        kUrl: Gh1,
        kInterceptors: sY8
    } = bJ(), {
        parseOrigin: ZuQ
    } = N3(), YuQ = Symbol("factory"), XoA = Symbol("options"), JuQ = Symbol("kGreatestCommonDivisor"), aAA = Symbol("kCurrentWeight"), oAA = Symbol("kIndex"), HM = Symbol("kWeight"), IoA = Symbol("kMaxWeightPerServer"), WoA = Symbol("kErrorPenalty");

    function tY8(A, Q) {
        if (A === 0) return Q;
        while (Q !== 0) {
            let B = Q;
            Q = A % Q, A = B
        }
        return A
    }

    function eY8(A, Q) {
        return new rY8(A, Q)
    }
    class XuQ extends iY8 {
        constructor(A = [], {
            factory: Q = eY8,
            ...B
        } = {}) {
            super();
            if (this[XoA] = B, this[oAA] = -1, this[aAA] = 0, this[IoA] = this[XoA].maxWeightPerServer || 100, this[WoA] = this[XoA].errorPenalty || 15, !Array.isArray(A)) A = [A];
            if (typeof Q !== "function") throw new lY8("factory must be a function.");
            this[sY8] = B.interceptors?.BalancedPool && Array.isArray(B.interceptors.BalancedPool) ? B.interceptors.BalancedPool : [], this[YuQ] = Q;
            for (let G of A) this.addUpstream(G);
            this._updateBalancedPoolStats()
        }
        addUpstream(A) {
            let Q = ZuQ(A).origin;
            if (this[hE].find((G) => G[Gh1].origin === Q && G.closed !== !0 && G.destroyed !== !0)) return this;
            let B = this[YuQ](Q, Object.assign({}, this[XoA]));
            this[nY8](B), B.on("connect", () => {
                B[HM] = Math.min(this[IoA], B[HM] + this[WoA])
            }), B.on("connectionError", () => {
                B[HM] = Math.max(1, B[HM] - this[WoA]), this._updateBalancedPoolStats()
            }), B.on("disconnect", (...G) => {
                let Z = G[2];
                if (Z && Z.code === "UND_ERR_SOCKET") B[HM] = Math.max(1, B[HM] - this[WoA]), this._updateBalancedPoolStats()
            });
            for (let G of this[hE]) G[HM] = this[IoA];
            return this._updateBalancedPoolStats(), this
        }
        _updateBalancedPoolStats() {
            let A = 0;
            for (let Q = 0; Q < this[hE].length; Q++) A = tY8(this[hE][Q][HM], A);
            this[JuQ] = A
        }
        removeUpstream(A) {
            let Q = ZuQ(A).origin,
                B = this[hE].find((G) => G[Gh1].origin === Q && G.closed !== !0 && G.destroyed !== !0);
            if (B) this[aY8](B);
            return this
        }
        get upstreams() {
            return this[hE].filter((A) => A.closed !== !0 && A.destroyed !== !0).map((A) => A[Gh1].origin)
        } [oY8]() {
            if (this[hE].length === 0) throw new cY8;
            if (!this[hE].find((Z) => !Z[kwA] && Z.closed !== !0 && Z.destroyed !== !0)) return;
            if (this[hE].map((Z) => Z[kwA]).reduce((Z, Y) => Z && Y, !0)) return;
            let B = 0,
                G = this[hE].findIndex((Z) => !Z[kwA]);
            while (B++ < this[hE].length) {
                this[oAA] = (this[oAA] + 1) % this[hE].length;
                let Z = this[hE][this[oAA]];
                if (Z[HM] > this[hE][G][HM] && !Z[kwA]) G = this[oAA];
                if (this[oAA] === 0) {
                    if (this[aAA] = this[aAA] - this[JuQ], this[aAA] <= 0) this[aAA] = this[IoA]
                }
                if (Z[HM] >= this[aAA] && !Z[kwA]) return Z
            }
            return this[aAA] = this[hE][G][HM], this[oAA] = G, this[hE][G]
        }
    }
    IuQ.exports = XuQ
});
