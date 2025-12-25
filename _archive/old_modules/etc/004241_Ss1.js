var Ss1 = U((VPB) => {
    Object.defineProperty(VPB, "__esModule", {
        value: !0
    });
    VPB.StsCredentials = void 0;
    var tE3 = TT(),
        eE3 = LA("querystring"),
        Az3 = cOA(),
        KPB = Ts1();
    class Ps1 extends KPB.OAuthClientAuthHandler {
        constructor(A, Q) {
            super(Q);
            this.tokenExchangeEndpoint = A, this.transporter = new Az3.DefaultTransporter
        }
        async exchangeToken(A, Q, B) {
            var G, Z, Y;
            let J = {
                grant_type: A.grantType,
                resource: A.resource,
                audience: A.audience,
                scope: (G = A.scope) === null || G === void 0 ? void 0 : G.join(" "),
                requested_token_type: A.requestedTokenType,
                subject_token: A.subjectToken,
                subject_token_type: A.subjectTokenType,
                actor_token: (Z = A.actingParty) === null || Z === void 0 ? void 0 : Z.actorToken,
                actor_token_type: (Y = A.actingParty) === null || Y === void 0 ? void 0 : Y.actorTokenType,
                options: B && JSON.stringify(B)
            };
            Object.keys(J).forEach((W) => {
                if (typeof J[W] > "u") delete J[W]
            });
            let X = {
                "Content-Type": "application/x-www-form-urlencoded"
            };
            Object.assign(X, Q || {});
            let I = {
                ...Ps1.RETRY_CONFIG,
                url: this.tokenExchangeEndpoint.toString(),
                method: "POST",
                headers: X,
                data: eE3.stringify(J),
                responseType: "json"
            };
            this.applyClientAuthenticationOptions(I);
            try {
                let W = await this.transporter.request(I),
                    K = W.data;
                return K.res = W, K
            } catch (W) {
                if (W instanceof tE3.GaxiosError && W.response) throw (0, KPB.getErrorFromOAuthErrorResponse)(W.response.data, W);
                throw W
            }
        }
    }
    VPB.StsCredentials = Ps1
});
