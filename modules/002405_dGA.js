var dGA = U((MAG, GuQ) => {
    var {
        PoolBase: bY8,
        kClients: tgQ,
        kNeedDrain: fY8,
        kAddClient: hY8,
        kGetDispatcher: gY8
    } = ef1(), uY8 = xwA(), {
        InvalidArgumentError: Ah1
    } = o7(), egQ = N3(), {
        kUrl: AuQ,
        kInterceptors: mY8
    } = bJ(), dY8 = DwA(), Qh1 = Symbol("options"), Bh1 = Symbol("connections"), QuQ = Symbol("factory");

    function pY8(A, Q) {
        return new uY8(A, Q)
    }
    class BuQ extends bY8 {
        constructor(A, {
            connections: Q,
            factory: B = pY8,
            connect: G,
            connectTimeout: Z,
            tls: Y,
            maxCachedSessions: J,
            socketPath: X,
            autoSelectFamily: I,
            autoSelectFamilyAttemptTimeout: W,
            allowH2: K,
            ...V
        } = {}) {
            super();
            if (Q != null && (!Number.isFinite(Q) || Q < 0)) throw new Ah1("invalid connections");
            if (typeof B !== "function") throw new Ah1("factory must be a function.");
            if (G != null && typeof G !== "function" && typeof G !== "object") throw new Ah1("connect must be a function or an object");
            if (typeof G !== "function") G = dY8({
                ...Y,
                maxCachedSessions: J,
                allowH2: K,
                socketPath: X,
                timeout: Z,
                ...I ? {
                    autoSelectFamily: I,
                    autoSelectFamilyAttemptTimeout: W
                } : void 0,
                ...G
            });
            this[mY8] = V.interceptors?.Pool && Array.isArray(V.interceptors.Pool) ? V.interceptors.Pool : [], this[Bh1] = Q || null, this[AuQ] = egQ.parseOrigin(A), this[Qh1] = {
                ...egQ.deepClone(V),
                connect: G,
                allowH2: K
            }, this[Qh1].interceptors = V.interceptors ? {
                ...V.interceptors
            } : void 0, this[QuQ] = B
        } [gY8]() {
            for (let A of this[tgQ])
                if (!A[fY8]) return A;
            if (!this[Bh1] || this[tgQ].length < this[Bh1]) {
                let A = this[QuQ](this[AuQ], this[Qh1]);
                return this[hY8](A), A
            }
        }
    }
    GuQ.exports = BuQ
});
