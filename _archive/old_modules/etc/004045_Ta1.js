var Ta1 = O(() => {
    aCB();
    ja1();
    ja1();
    Da1();
    uN = class uN extends RX {
        constructor() {
            super(...arguments);
            this.batches = new COA(this._client)
        }
        create(A, Q) {
            if (A.model in oCB) console.warn(`The model '${A.model}' is deprecated and will reach end-of-life on ${oCB[A.model]}
Please migrate to a newer model. Visit https://docs.anthropic.com/en/docs/resources/model-deprecations for more information.`);
            let B = this._client._options.timeout;
            if (!A.stream && B == null) {
                let G = M11[A.model] ?? void 0;
                B = this._client.calculateNonstreamingTimeout(A.max_tokens, G)
            }
            return this._client.post("/v1/messages", {
                body: A,
                timeout: B ?? 600000,
                ...Q,
                stream: A.stream ?? !1
            })
        }
        stream(A, Q) {
            return zOA.createMessage(this, A, Q)
        }
        countTokens(A, Q) {
            return this._client.post("/v1/messages/count_tokens", {
                body: A,
                ...Q
            })
        }
    };
    oCB = {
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
    uN.Batches = COA
});
