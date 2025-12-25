var Ca1 = O(() => {
    Rv();
    nM();
    za1();
    M0A();
    Yn();
    WOA = class WOA extends RX {
        create(A, Q) {
            let {
                betas: B,
                ...G
            } = A;
            return this._client.post("/v1/messages/batches?beta=true", {
                body: G,
                ...Q,
                headers: M6([{
                    "anthropic-beta": [...B ?? [], "message-batches-2024-09-24"].toString()
                }, Q?.headers])
            })
        }
        retrieve(A, Q = {}, B) {
            let {
                betas: G
            } = Q ?? {};
            return this._client.get(lJ`/v1/messages/batches/${A}?beta=true`, {
                ...B,
                headers: M6([{
                    "anthropic-beta": [...G ?? [], "message-batches-2024-09-24"].toString()
                }, B?.headers])
            })
        }
        list(A = {}, Q) {
            let {
                betas: B,
                ...G
            } = A ?? {};
            return this._client.getAPIList("/v1/messages/batches?beta=true", NT, {
                query: G,
                ...Q,
                headers: M6([{
                    "anthropic-beta": [...B ?? [], "message-batches-2024-09-24"].toString()
                }, Q?.headers])
            })
        }
        delete(A, Q = {}, B) {
            let {
                betas: G
            } = Q ?? {};
            return this._client.delete(lJ`/v1/messages/batches/${A}?beta=true`, {
                ...B,
                headers: M6([{
                    "anthropic-beta": [...G ?? [], "message-batches-2024-09-24"].toString()
                }, B?.headers])
            })
        }
        cancel(A, Q = {}, B) {
            let {
                betas: G
            } = Q ?? {};
            return this._client.post(lJ`/v1/messages/batches/${A}/cancel?beta=true`, {
                ...B,
                headers: M6([{
                    "anthropic-beta": [...G ?? [], "message-batches-2024-09-24"].toString()
                }, B?.headers])
            })
        }
        async results(A, Q = {}, B) {
            let G = await this.retrieve(A);
            if (!G.results_url) throw new U2(`No batch \`results_url\`; Has it finished processing? ${G.processing_status} - ${G.id}`);
            let {
                betas: Z
            } = Q ?? {};
            return this._client.get(G.results_url, {
                ...B,
                headers: M6([{
                    "anthropic-beta": [...Z ?? [], "message-batches-2024-09-24"].toString(),
                    Accept: "application/binary"
                }, B?.headers]),
                stream: !0,
                __binaryResponse: !0
            })._thenUnwrap((Y, J) => NJA.fromResponse(J.response, J.controller))
        }
    }
});
