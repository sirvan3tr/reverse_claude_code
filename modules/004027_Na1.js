var Na1 = O(() => {
    nM();
    Xn = class Xn extends RX {
        create(A, Q) {
            let {
                betas: B,
                ...G
            } = A;
            return this._client.post("/v1/complete", {
                body: G,
                timeout: this._client._options.timeout ?? 600000,
                ...Q,
                headers: M6([{
                    ...B?.toString() != null ? {
                        "anthropic-beta": B?.toString()
                    } : void 0
                }, Q?.headers]),
                stream: A.stream ?? !1
            })
        }
    }
});

