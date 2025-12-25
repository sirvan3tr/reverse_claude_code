var pGA = U((_AG, CuQ) => {
    var {
        InvalidArgumentError: KoA
    } = o7(), {
        kClients: ll,
        kRunning: KuQ,
        kClose: AJ8,
        kDestroy: QJ8,
        kDispatch: BJ8,
        kInterceptors: GJ8
    } = bJ(), ZJ8 = RGA(), YJ8 = dGA(), JJ8 = xwA(), XJ8 = N3(), IJ8 = YoA(), VuQ = Symbol("onConnect"), HuQ = Symbol("onDisconnect"), DuQ = Symbol("onConnectionError"), WJ8 = Symbol("maxRedirections"), FuQ = Symbol("onDrain"), EuQ = Symbol("factory"), Zh1 = Symbol("options");

    function KJ8(A, Q) {
        return Q && Q.connections === 1 ? new JJ8(A, Q) : new YJ8(A, Q)
    }
    class zuQ extends ZJ8 {
        constructor({
            factory: A = KJ8,
            maxRedirections: Q = 0,
            connect: B,
            ...G
        } = {}) {
            super();
            if (typeof A !== "function") throw new KoA("factory must be a function.");
            if (B != null && typeof B !== "function" && typeof B !== "object") throw new KoA("connect must be a function or an object");
            if (!Number.isInteger(Q) || Q < 0) throw new KoA("maxRedirections must be a positive number");
            if (B && typeof B !== "function") B = {
                ...B
            };
            this[GJ8] = G.interceptors?.Agent && Array.isArray(G.interceptors.Agent) ? G.interceptors.Agent : [IJ8({
                maxRedirections: Q
            })], this[Zh1] = {
                ...XJ8.deepClone(G),
                connect: B
            }, this[Zh1].interceptors = G.interceptors ? {
                ...G.interceptors
            } : void 0, this[WJ8] = Q, this[EuQ] = A, this[ll] = new Map, this[FuQ] = (Z, Y) => {
                this.emit("drain", Z, [this, ...Y])
            }, this[VuQ] = (Z, Y) => {
                this.emit("connect", Z, [this, ...Y])
            }, this[HuQ] = (Z, Y, J) => {
                this.emit("disconnect", Z, [this, ...Y], J)
            }, this[DuQ] = (Z, Y, J) => {
                this.emit("connectionError", Z, [this, ...Y], J)
            }
        }
        get[KuQ]() {
            let A = 0;
            for (let Q of this[ll].values()) A += Q[KuQ];
            return A
        } [BJ8](A, Q) {
            let B;
            if (A.origin && (typeof A.origin === "string" || A.origin instanceof URL)) B = String(A.origin);
            else throw new KoA("opts.origin must be a non-empty string or URL.");
            let G = this[ll].get(B);
            if (!G) G = this[EuQ](A.origin, this[Zh1]).on("drain", this[FuQ]).on("connect", this[VuQ]).on("disconnect", this[HuQ]).on("connectionError", this[DuQ]), this[ll].set(B, G);
            return G.dispatch(A, Q)
        }
        async [AJ8]() {
            let A = [];
            for (let Q of this[ll].values()) A.push(Q.close());
            this[ll].clear(), await Promise.all(A)
        }
        async [QJ8](A) {
            let Q = [];
            for (let B of this[ll].values()) Q.push(B.destroy(A));
            this[ll].clear(), await Promise.all(Q)
        }
    }
    CuQ.exports = zuQ
});
