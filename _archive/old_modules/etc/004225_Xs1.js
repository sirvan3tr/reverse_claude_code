var Xs1 = U((GTB) => {
    Object.defineProperty(GTB, "__esModule", {
        value: !0
    });
    GTB.Compute = void 0;
    var bF3 = TT(),
        QTB = dOA(),
        fF3 = i0A();
    class BTB extends fF3.OAuth2Client {
        constructor(A = {}) {
            super(A);
            this.credentials = {
                expiry_date: 1,
                refresh_token: "compute-placeholder"
            }, this.serviceAccountEmail = A.serviceAccountEmail || "default", this.scopes = Array.isArray(A.scopes) ? A.scopes : A.scopes ? [A.scopes] : []
        }
        async refreshTokenNoCache(A) {
            let Q = `service-accounts/${this.serviceAccountEmail}/token`,
                B;
            try {
                let Z = {
                    property: Q
                };
                if (this.scopes.length > 0) Z.params = {
                    scopes: this.scopes.join(",")
                };
                B = await QTB.instance(Z)
            } catch (Z) {
                if (Z instanceof bF3.GaxiosError) Z.message = `Could not refresh access token: ${Z.message}`, this.wrapError(Z);
                throw Z
            }
            let G = B;
            if (B && B.expires_in) G.expiry_date = new Date().getTime() + B.expires_in * 1000, delete G.expires_in;
            return this.emit("tokens", G), {
                tokens: G,
                res: null
            }
        }
        async fetchIdToken(A) {
            let Q = `service-accounts/${this.serviceAccountEmail}/identity?format=full&audience=${A}`,
                B;
            try {
                let G = {
                    property: Q
                };
                B = await QTB.instance(G)
            } catch (G) {
                if (G instanceof Error) G.message = `Could not fetch ID token: ${G.message}`;
                throw G
            }
            return B
        }
        wrapError(A) {
            let Q = A.response;
            if (Q && Q.status) {
                if (A.status = Q.status, Q.status === 403) A.message = "A Forbidden error was returned while attempting to retrieve an access token for the Compute Engine built-in service account. This may be because the Compute Engine instance does not have the correct permission scopes specified: " + A.message;
                else if (Q.status === 404) A.message = "A Not Found error was returned while attempting to retrieve an accesstoken for the Compute Engine built-in service account. This may be because the Compute Engine instance does not have any permission scopes specified: " + A.message
            }
        }
    }
    GTB.Compute = BTB
});
