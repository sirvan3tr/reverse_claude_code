class hQA {
    constructor(A, Q) {
        this.cryptoUtils = A, this.performanceClient = Q
    }
    async generateCnf(A, Q) {
        this.performanceClient?.addQueueMeasurement(O0.PopTokenGenerateCnf, A.correlationId);
        let B = await D5(this.generateKid.bind(this), O0.PopTokenGenerateCnf, Q, this.performanceClient, A.correlationId)(A),
            G = this.cryptoUtils.base64UrlEncode(JSON.stringify(B));
        return {
            kid: B.kid,
            reqCnfString: G
        }
    }
    async generateKid(A) {
        return this.performanceClient?.addQueueMeasurement(O0.PopTokenGenerateKid, A.correlationId), {
            kid: await this.cryptoUtils.getPublicKeyThumbprint(A),
            xms_ksl: vw3.SW
        }
    }
    async signPopToken(A, Q, B) {
        return this.signPayload(A, Q, B)
    }
    async signPayload(A, Q, B, G) {
        let {
            resourceRequestMethod: Z,
            resourceRequestUri: Y,
            shrClaims: J,
            shrNonce: X,
            shrOptions: I
        } = B, K = (Y ? new B8(Y) : void 0)?.getUrlComponents();
        return this.cryptoUtils.signJwt({
            at: A,
            ts: pN(),
            m: Z?.toUpperCase(),
            u: K?.HostNameAndPort,
            nonce: X || this.cryptoUtils.createNewGuid(),
            p: K?.AbsolutePath,
            q: K?.QueryString ? [
                [], K.QueryString
            ] : void 0,
            client_claims: J || void 0,
            ...G
        }, Q, I, B.correlationId)
    }
}
