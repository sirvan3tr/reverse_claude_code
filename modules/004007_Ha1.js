var Ha1 = O(() => {
    Rv();
    nM();
    Yn();
    YOA = class YOA extends RX {
        retrieve(A, Q = {}, B) {
            let {
                betas: G
            } = Q ?? {};
            return this._client.get(lJ`/v1/models/${A}?beta=true`, {
                ...B,
                headers: M6([{
                    ...G?.toString() != null ? {
                        "anthropic-beta": G?.toString()
                    } : void 0
                }, B?.headers])
            })
        }
        list(A = {}, Q) {
            let {
                betas: B,
                ...G
            } = A ?? {};
            return this._client.getAPIList("/v1/models?beta=true", NT, {
                query: G,
                ...Q,
                headers: M6([{
                    ...B?.toString() != null ? {
                        "anthropic-beta": B?.toString()
                    } : void 0
                }, Q?.headers])
            })
        }
    }
});
