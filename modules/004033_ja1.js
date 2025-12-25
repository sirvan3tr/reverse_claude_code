var ja1 = O(() => {
    Rv();
    nM();
    za1();
    M0A();
    Yn();
    COA = class COA extends RX {
        create(A, Q) {
            return this._client.post("/v1/messages/batches", {
                body: A,
                ...Q
            })
        }
        retrieve(A, Q) {
            return this._client.get(lJ`/v1/messages/batches/${A}`, Q)
        }
        list(A = {}, Q) {
            return this._client.getAPIList("/v1/messages/batches", NT, {
                query: A,
                ...Q
            })
        }
        delete(A, Q) {
            return this._client.delete(lJ`/v1/messages/batches/${A}`, Q)
        }
        cancel(A, Q) {
            return this._client.post(lJ`/v1/messages/batches/${A}/cancel`, Q)
        }
        async results(A, Q) {
            let B = await this.retrieve(A);
            if (!B.results_url) throw new U2(`No batch \`results_url\`; Has it finished processing? ${B.processing_status} - ${B.id}`);
            return this._client.get(B.results_url, {
                ...Q,
                headers: M6([{
                    Accept: "application/binary"
                }, Q?.headers]),
                stream: !0,
                __binaryResponse: !0
            })._thenUnwrap((G, Z) => NJA.fromResponse(Z.response, Z.controller))
        }
    }
});
