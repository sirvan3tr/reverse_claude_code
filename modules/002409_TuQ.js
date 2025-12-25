var TuQ = U((TAG, juQ) => {
    var MJ8 = RGA(),
        {
            kClose: RJ8,
            kDestroy: _J8,
            kClosed: LuQ,
            kDestroyed: OuQ,
            kDispatch: jJ8,
            kNoProxyAgent: hwA,
            kHttpProxyAgent: il,
            kHttpsProxyAgent: rAA
        } = bJ(),
        MuQ = Jh1(),
        TJ8 = pGA(),
        PJ8 = {
            "http:": 80,
            "https:": 443
        },
        RuQ = !1;
    class _uQ extends MJ8 {
        #A = null;
        #Q = null;
        #B = null;
        constructor(A = {}) {
            super();
            if (this.#B = A, !RuQ) RuQ = !0, process.emitWarning("EnvHttpProxyAgent is experimental, expect them to change at any time.", {
                code: "UNDICI-EHPA"
            });
            let {
                httpProxy: Q,
                httpsProxy: B,
                noProxy: G,
                ...Z
            } = A;
            this[hwA] = new TJ8(Z);
            let Y = Q ?? process.env.http_proxy ?? process.env.HTTP_PROXY;
            if (Y) this[il] = new MuQ({
                ...Z,
                uri: Y
            });
            else this[il] = this[hwA];
            let J = B ?? process.env.https_proxy ?? process.env.HTTPS_PROXY;
            if (J) this[rAA] = new MuQ({
                ...Z,
                uri: J
            });
            else this[rAA] = this[il];
            this.#X()
        } [jJ8](A, Q) {
            let B = new URL(A.origin);
            return this.#Z(B).dispatch(A, Q)
        }
        async [RJ8]() {
            if (await this[hwA].close(), !this[il][LuQ]) await this[il].close();
            if (!this[rAA][LuQ]) await this[rAA].close()
        }
        async [_J8](A) {
            if (await this[hwA].destroy(A), !this[il][OuQ]) await this[il].destroy(A);
            if (!this[rAA][OuQ]) await this[rAA].destroy(A)
        }
        #Z(A) {
            let {
                protocol: Q,
                host: B,
                port: G
            } = A;
            if (B = B.replace(/:\d*$/, "").toLowerCase(), G = Number.parseInt(G, 10) || PJ8[Q] || 0, !this.#G(B, G)) return this[hwA];
            if (Q === "https:") return this[rAA];
            return this[il]
        }
        #G(A, Q) {
            if (this.#Y) this.#X();
            if (this.#Q.length === 0) return !0;
            if (this.#A === "*") return !1;
            for (let B = 0; B < this.#Q.length; B++) {
                let G = this.#Q[B];
                if (G.port && G.port !== Q) continue;
                if (!/^[.*]/.test(G.hostname)) {
                    if (A === G.hostname) return !1
                } else if (A.endsWith(G.hostname.replace(/^\*/, ""))) return !1
            }
            return !0
        }
        #X() {
            let A = this.#B.noProxy ?? this.#K,
                Q = A.split(/[,\s]/),
                B = [];
            for (let G = 0; G < Q.length; G++) {
                let Z = Q[G];
                if (!Z) continue;
                let Y = Z.match(/^(.+):(\d+)$/);
                B.push({
                    hostname: (Y ? Y[1] : Z).toLowerCase(),
                    port: Y ? Number.parseInt(Y[2], 10) : 0
                })
            }
            this.#A = A, this.#Q = B
        }
        get #Y() {
            if (this.#B.noProxy !== void 0) return !1;
            return this.#A !== this.#K
        }
        get #K() {
            return process.env.no_proxy ?? process.env.NO_PROXY ?? ""
        }
    }
    juQ.exports = _uQ
});
