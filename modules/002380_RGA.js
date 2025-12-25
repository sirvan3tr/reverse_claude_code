var RGA = U((AAG, qfQ) => {
    var e38 = VwA(),
        {
            ClientDestroyedError: Af1,
            ClientClosedError: A58,
            InvalidArgumentError: LGA
        } = o7(),
        {
            kDestroy: Q58,
            kClose: B58,
            kClosed: HwA,
            kDestroyed: OGA,
            kDispatch: Qf1,
            kInterceptors: mAA
        } = bJ(),
        ah = Symbol("onDestroyed"),
        MGA = Symbol("onClosed"),
        yaA = Symbol("Intercepted Dispatch");
    class wfQ extends e38 {
        constructor() {
            super();
            this[OGA] = !1, this[ah] = null, this[HwA] = !1, this[MGA] = []
        }
        get destroyed() {
            return this[OGA]
        }
        get closed() {
            return this[HwA]
        }
        get interceptors() {
            return this[mAA]
        }
        set interceptors(A) {
            if (A) {
                for (let Q = A.length - 1; Q >= 0; Q--)
                    if (typeof this[mAA][Q] !== "function") throw new LGA("interceptor must be an function")
            }
            this[mAA] = A
        }
        close(A) {
            if (A === void 0) return new Promise((B, G) => {
                this.close((Z, Y) => {
                    return Z ? G(Z) : B(Y)
                })
            });
            if (typeof A !== "function") throw new LGA("invalid callback");
            if (this[OGA]) {
                queueMicrotask(() => A(new Af1, null));
                return
            }
            if (this[HwA]) {
                if (this[MGA]) this[MGA].push(A);
                else queueMicrotask(() => A(null, null));
                return
            }
            this[HwA] = !0, this[MGA].push(A);
            let Q = () => {
                let B = this[MGA];
                this[MGA] = null;
                for (let G = 0; G < B.length; G++) B[G](null, null)
            };
            this[B58]().then(() => this.destroy()).then(() => {
                queueMicrotask(Q)
            })
        }
        destroy(A, Q) {
            if (typeof A === "function") Q = A, A = null;
            if (Q === void 0) return new Promise((G, Z) => {
                this.destroy(A, (Y, J) => {
                    return Y ? Z(Y) : G(J)
                })
            });
            if (typeof Q !== "function") throw new LGA("invalid callback");
            if (this[OGA]) {
                if (this[ah]) this[ah].push(Q);
                else queueMicrotask(() => Q(null, null));
                return
            }
            if (!A) A = new Af1;
            this[OGA] = !0, this[ah] = this[ah] || [], this[ah].push(Q);
            let B = () => {
                let G = this[ah];
                this[ah] = null;
                for (let Z = 0; Z < G.length; Z++) G[Z](null, null)
            };
            this[Q58](A).then(() => {
                queueMicrotask(B)
            })
        } [yaA](A, Q) {
            if (!this[mAA] || this[mAA].length === 0) return this[yaA] = this[Qf1], this[Qf1](A, Q);
            let B = this[Qf1].bind(this);
            for (let G = this[mAA].length - 1; G >= 0; G--) B = this[mAA][G](B);
            return this[yaA] = B, B(A, Q)
        }
        dispatch(A, Q) {
            if (!Q || typeof Q !== "object") throw new LGA("handler must be an object");
            try {
                if (!A || typeof A !== "object") throw new LGA("opts must be an object.");
                if (this[OGA] || this[ah]) throw new Af1;
                if (this[HwA]) throw new A58;
                return this[yaA](A, Q)
            } catch (B) {
                if (typeof Q.onError !== "function") throw new LGA("invalid onError method");
                return Q.onError(B), !1
            }
        }
    }
    qfQ.exports = wfQ
});
