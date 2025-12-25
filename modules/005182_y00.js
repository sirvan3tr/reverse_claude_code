class y00 {
    constructor(...A) {
        this._sources = [], this._sources = A
    }
    async getToken(A, Q = {}) {
        let {
            token: B
        } = await this.getTokenInternal(A, Q);
        return B
    }
    async getTokenInternal(A, Q = {}) {
        let B = null,
            G, Z = [];
        return iJ.withSpan("ChainedTokenCredential.getToken", Q, async (Y) => {
            for (let J = 0; J < this._sources.length && B === null; J++) try {
                B = await this._sources[J].getToken(A, Y), G = this._sources[J]
            } catch (X) {
                if (X.name === "CredentialUnavailableError" || X.name === "AuthenticationRequiredError") Z.push(X);
                else throw x00.getToken.info(UG(A, X)), X
            }
            if (!B && Z.length > 0) {
                let J = new _t1(Z, "ChainedTokenCredential authentication failed.");
                throw x00.getToken.info(UG(A, J)), J
            }
            if (x00.getToken.info(`Result for ${G.constructor.name}: ${cH(A)}`), B === null) throw new F4("Failed to retrieve a valid token");
            return {
                token: B,
                successfulCredential: G
            }
        })
    }
}
