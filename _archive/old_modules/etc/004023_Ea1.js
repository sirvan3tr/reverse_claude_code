var Ea1 = O(() => {
    hg();
    xC();
    nM();
    IOA = class IOA {
        constructor(A, Q, B) {
            R11.add(this), this.client = A, qJA.set(this, !1), b0A.set(this, !1), tU.set(this, void 0), JOA.set(this, void 0), LT.set(this, void 0), ng.set(this, void 0), Jn.set(this, void 0), XOA.set(this, 0), M2(this, tU, {
                params: {
                    ...Q,
                    messages: structuredClone(Q.messages)
                }
            }, "f"), M2(this, JOA, {
                ...B,
                headers: M6([{
                    "x-stainless-helper": "BetaToolRunner"
                }, B?.headers])
            }, "f"), M2(this, Jn, mCB(), "f")
        }
        async * [(qJA = new WeakMap, b0A = new WeakMap, tU = new WeakMap, JOA = new WeakMap, LT = new WeakMap, ng = new WeakMap, Jn = new WeakMap, XOA = new WeakMap, R11 = new WeakSet, Symbol.asyncIterator)]() {
            var A;
            if (p0(this, qJA, "f")) throw new U2("Cannot iterate over a consumed stream");
            M2(this, qJA, !0, "f"), M2(this, b0A, !0, "f"), M2(this, ng, void 0, "f");
            try {
                while (!0) {
                    let Q;
                    try {
                        if (p0(this, tU, "f").params.max_iterations && p0(this, XOA, "f") >= p0(this, tU, "f").params.max_iterations) break;
                        M2(this, b0A, !1, "f"), M2(this, LT, void 0, "f"), M2(this, ng, void 0, "f"), M2(this, XOA, (A = p0(this, XOA, "f"), A++, A), "f");
                        let {
                            max_iterations: B,
                            ...G
                        } = p0(this, tU, "f").params;
                        if (G.stream) Q = this.client.beta.messages.stream({
                            ...G
                        }, p0(this, JOA, "f")), M2(this, LT, Q.finalMessage(), "f"), p0(this, LT, "f").catch(() => {}), yield Q;
                        else M2(this, LT, this.client.beta.messages.create({
                            ...G,
                            stream: !1
                        }, p0(this, JOA, "f")), "f"), yield p0(this, LT, "f");
                        if (!p0(this, b0A, "f")) {
                            let {
                                role: Y,
                                content: J
                            } = await p0(this, LT, "f");
                            p0(this, tU, "f").params.messages.push({
                                role: Y,
                                content: J
                            })
                        }
                        let Z = await p0(this, R11, "m", Fa1).call(this, p0(this, tU, "f").params.messages.at(-1));
                        if (Z) p0(this, tU, "f").params.messages.push(Z);
                        if (!Z && !p0(this, b0A, "f")) break
                    } finally {
                        if (Q) Q.abort()
                    }
                }
                if (!p0(this, LT, "f")) throw new U2("ToolRunner concluded without a message from the server");
                p0(this, Jn, "f").resolve(await p0(this, LT, "f"))
            } catch (Q) {
                throw M2(this, qJA, !1, "f"), p0(this, Jn, "f").promise.catch(() => {}), p0(this, Jn, "f").reject(Q), M2(this, Jn, mCB(), "f"), Q
            }
        }
        setMessagesParams(A) {
            if (typeof A === "function") p0(this, tU, "f").params = A(p0(this, tU, "f").params);
            else p0(this, tU, "f").params = A;
            M2(this, b0A, !0, "f"), M2(this, ng, void 0, "f")
        }
        async generateToolResponse() {
            let A = await p0(this, LT, "f") ?? this.params.messages.at(-1);
            if (!A) return null;
            return p0(this, R11, "m", Fa1).call(this, A)
        }
        done() {
            return p0(this, Jn, "f").promise
        }
        async runUntilDone() {
            if (!p0(this, qJA, "f"))
                for await (let A of this);
            return this.done()
        }
        get params() {
            return p0(this, tU, "f").params
        }
        pushMessages(...A) {
            this.setMessagesParams((Q) => ({
                ...Q,
                messages: [...Q.messages, ...A]
            }))
        }
        then(A, Q) {
            return this.runUntilDone().then(A, Q)
        }
    };
    Fa1 = async function(Q) {
        if (p0(this, ng, "f") !== void 0) return p0(this, ng, "f");
        return M2(this, ng, E83(p0(this, tU, "f").params, Q), "f"), p0(this, ng, "f")
    }
});
