var Ua1 = O(() => {
    Rv();
    nM();
    wJA();
    Yn();
    KOA = class KOA extends RX {
        create(A, Q = {}, B) {
            let {
                betas: G,
                ...Z
            } = Q ?? {};
            return this._client.post(lJ`/v1/skills/${A}/versions?beta=true`, UJA({
                body: Z,
                ...B,
                headers: M6([{
                    "anthropic-beta": [...G ?? [], "skills-2025-10-02"].toString()
                }, B?.headers])
            }, this._client))
        }
        retrieve(A, Q, B) {
            let {
                skill_id: G,
                betas: Z
            } = Q;
            return this._client.get(lJ`/v1/skills/${G}/versions/${A}?beta=true`, {
                ...B,
                headers: M6([{
                    "anthropic-beta": [...Z ?? [], "skills-2025-10-02"].toString()
                }, B?.headers])
            })
        }
        list(A, Q = {}, B) {
            let {
                betas: G,
                ...Z
            } = Q ?? {};
            return this._client.getAPIList(lJ`/v1/skills/${A}/versions?beta=true`, BOA, {
                query: Z,
                ...B,
                headers: M6([{
                    "anthropic-beta": [...G ?? [], "skills-2025-10-02"].toString()
                }, B?.headers])
            })
        }
        delete(A, Q, B) {
            let {
                skill_id: G,
                betas: Z
            } = Q;
            return this._client.delete(lJ`/v1/skills/${G}/versions/${A}?beta=true`, {
                ...B,
                headers: M6([{
                    "anthropic-beta": [...Z ?? [], "skills-2025-10-02"].toString()
                }, B?.headers])
            })
        }
    }
});
