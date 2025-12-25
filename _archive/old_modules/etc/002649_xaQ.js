var xaQ = U((SaQ) => {
    Object.defineProperty(SaQ, "__esModule", {
        value: !0
    });
    SaQ.propertyProviderChain = SaQ.createCredentialChain = void 0;
    var hU8 = KK(),
        gU8 = (...A) => {
            let Q = -1,
                G = Object.assign(async (Z) => {
                    let Y = await SaQ.propertyProviderChain(...A)(Z);
                    if (!Y.expiration && Q !== -1) Y.expiration = new Date(Date.now() + Q);
                    return Y
                }, {
                    expireAfter(Z) {
                        if (Z < 300000) throw Error("@aws-sdk/credential-providers - createCredentialChain(...).expireAfter(ms) may not be called with a duration lower than five minutes.");
                        return Q = Z, G
                    }
                });
            return G
        };
    SaQ.createCredentialChain = gU8;
    var uU8 = (...A) => async (Q) => {
        if (A.length === 0) throw new hU8.ProviderError("No providers in chain", {
            tryNextLink: !1
        });
        let B;
        for (let G of A) try {
            return await G(Q)
        } catch (Z) {
            if (B = Z, Z?.tryNextLink) continue;
            throw Z
        }
        throw B
    };
    SaQ.propertyProviderChain = uU8
});
