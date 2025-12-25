var $a1 = O(() => {
    Da1();
    nM();
    yn1();
    hn1();
    Ea1();
    Ca1();
    Ca1();
    Ea1();
    dCB = {
        "claude-1.3": "November 6th, 2024",
        "claude-1.3-100k": "November 6th, 2024",
        "claude-instant-1.1": "November 6th, 2024",
        "claude-instant-1.1-100k": "November 6th, 2024",
        "claude-instant-1.2": "November 6th, 2024",
        "claude-3-sonnet-20240229": "July 21st, 2025",
        "claude-3-opus-20240229": "January 5th, 2026",
        "claude-2.1": "July 21st, 2025",
        "claude-2.0": "July 21st, 2025",
        "claude-3-7-sonnet-latest": "February 19th, 2026",
        "claude-3-7-sonnet-20250219": "February 19th, 2026"
    };
    f0A = class f0A extends RX {
        constructor() {
            super(...arguments);
            this.batches = new WOA(this._client)
        }
        create(A, Q) {
            let {
                betas: B,
                ...G
            } = A;
            if (G.model in dCB) console.warn(`The model '${G.model}' is deprecated and will reach end-of-life on ${dCB[G.model]}
Please migrate to a newer model. Visit https://docs.anthropic.com/en/docs/resources/model-deprecations for more information.`);
            let Z = this._client._options.timeout;
            if (!G.stream && Z == null) {
                let Y = M11[G.model] ?? void 0;
                Z = this._client.calculateNonstreamingTimeout(G.max_tokens, Y)
            }
            return this._client.post("/v1/messages?beta=true", {
                body: G,
                timeout: Z ?? 600000,
                ...Q,
                headers: M6([{
                    ...B?.toString() != null ? {
                        "anthropic-beta": B?.toString()
                    } : void 0
                }, Q?.headers]),
                stream: A.stream ?? !1
            })
        }
        parse(A, Q) {
            return Q = {
                ...Q,
                headers: M6([{
                    "anthropic-beta": [...A.betas ?? [], "structured-outputs-2025-09-17"].toString()
                }, Q?.headers])
            }, this.create(A, Q).then((B) => xn1(B, A))
        }
        stream(A, Q) {
            return _0A.createMessage(this, A, Q)
        }
        countTokens(A, Q) {
            let {
                betas: B,
                ...G
            } = A;
            return this._client.post("/v1/messages/count_tokens?beta=true", {
                body: G,
                ...Q,
                headers: M6([{
                    "anthropic-beta": [...B ?? [], "token-counting-2024-11-01"].toString()
                }, Q?.headers])
            })
        }
        toolRunner(A, Q) {
            return new IOA(this._client, A, Q)
        }
    };
    f0A.Batches = WOA;
    f0A.BetaToolRunner = IOA
});
