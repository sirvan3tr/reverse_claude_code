var _s1 = U((QPB) => {
    Object.defineProperty(QPB, "__esModule", {
        value: !0
    });
    QPB.UserRefreshClient = QPB.USER_REFRESH_ACCOUNT_TYPE = void 0;
    var dE3 = i0A(),
        pE3 = LA("querystring");
    QPB.USER_REFRESH_ACCOUNT_TYPE = "authorized_user";
    class OQ1 extends dE3.OAuth2Client {
        constructor(A, Q, B, G, Z) {
            let Y = A && typeof A === "object" ? A : {
                clientId: A,
                clientSecret: Q,
                refreshToken: B,
                eagerRefreshThresholdMillis: G,
                forceRefreshOnFailure: Z
            };
            super(Y);
            this._refreshToken = Y.refreshToken, this.credentials.refresh_token = Y.refreshToken
        }
        async refreshTokenNoCache(A) {
            return super.refreshTokenNoCache(this._refreshToken)
        }
        async fetchIdToken(A) {
            return (await this.transporter.request({
                ...OQ1.RETRY_CONFIG,
                url: this.endpoints.oauth2TokenUrl,
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                method: "POST",
                data: (0, pE3.stringify)({
                    client_id: this._clientId,
                    client_secret: this._clientSecret,
                    grant_type: "refresh_token",
                    refresh_token: this._refreshToken,
                    target_audience: A
                })
            })).data.id_token
        }
        fromJSON(A) {
            if (!A) throw Error("Must pass in a JSON object containing the user refresh token");
            if (A.type !== "authorized_user") throw Error('The incoming JSON object does not have the "authorized_user" type');
            if (!A.client_id) throw Error("The incoming JSON object does not contain a client_id field");
            if (!A.client_secret) throw Error("The incoming JSON object does not contain a client_secret field");
            if (!A.refresh_token) throw Error("The incoming JSON object does not contain a refresh_token field");
            this._clientId = A.client_id, this._clientSecret = A.client_secret, this._refreshToken = A.refresh_token, this.credentials.refresh_token = A.refresh_token, this.quotaProjectId = A.quota_project_id, this.universeDomain = A.universe_domain || this.universeDomain
        }
        fromStream(A, Q) {
            if (Q) this.fromStreamAsync(A).then(() => Q(), Q);
            else return this.fromStreamAsync(A)
        }
        async fromStreamAsync(A) {
            return new Promise((Q, B) => {
                if (!A) return B(Error("Must pass in a stream containing the user refresh token."));
                let G = "";
                A.setEncoding("utf8").on("error", B).on("data", (Z) => G += Z).on("end", () => {
                    try {
                        let Z = JSON.parse(G);
                        return this.fromJSON(Z), Q()
                    } catch (Z) {
                        return B(Z)
                    }
                })
            })
        }
        static fromJSON(A) {
            let Q = new OQ1;
            return Q.fromJSON(A), Q
        }
    }
    QPB.UserRefreshClient = OQ1
});
