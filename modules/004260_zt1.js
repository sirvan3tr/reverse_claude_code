var zt1 = O(() => {
    og();
    $OA();
    Et1();
    _SB();
    og();
    jSB = l(Ht1(), 1), fC3 = new Set(["/v1/messages", "/v1/messages?beta=true"]);
    yQ1 = class yQ1 extends lG {
        constructor({
            baseURL: A = SQ1("ANTHROPIC_VERTEX_BASE_URL"),
            region: Q = SQ1("CLOUD_ML_REGION") ?? null,
            projectId: B = SQ1("ANTHROPIC_VERTEX_PROJECT_ID") ?? null,
            ...G
        } = {}) {
            if (!Q) throw Error("No region was given. The client should be instantiated with the `region` option or the `CLOUD_ML_REGION` environment variable should be set.");
            super({
                baseURL: A || (Q === "global" ? "https://aiplatform.googleapis.com/v1" : `https://${Q}-aiplatform.googleapis.com/v1`),
                ...G
            });
            if (this.messages = hC3(this), this.beta = gC3(this), this.region = Q, this.projectId = B, this.accessToken = G.accessToken ?? null, G.authClient && G.googleAuth) throw Error("You cannot provide both `authClient` and `googleAuth`. Please provide only one of them.");
            else if (G.authClient) this._authClientPromise = Promise.resolve(G.authClient);
            else this._auth = G.googleAuth ?? new jSB.GoogleAuth({
                scopes: "https://www.googleapis.com/auth/cloud-platform"
            }), this._authClientPromise = this._auth.getClient()
        }
        validateHeaders() {}
        async prepareOptions(A) {
            let Q = await this._authClientPromise,
                B = await Q.getRequestHeaders(),
                G = Q.projectId ?? B["x-goog-user-project"];
            if (!this.projectId && G) this.projectId = G;
            A.headers = RSB([B, A.headers])
        }
        async buildRequest(A) {
            if (xQ1(A.body)) A.body = {
                ...A.body
            };
            if (xQ1(A.body)) {
                if (!A.body.anthropic_version) A.body.anthropic_version = bC3
            }
            if (fC3.has(A.path) && A.method === "post") {
                if (!this.projectId) throw Error("No projectId was given and it could not be resolved from credentials. The client should be instantiated with the `projectId` option or the `ANTHROPIC_VERTEX_PROJECT_ID` environment variable should be set.");
                if (!xQ1(A.body)) throw Error("Expected request body to be an object for post /v1/messages");
                let Q = A.body.model;
                A.body.model = void 0;
                let G = A.body.stream ?? !1 ? "streamRawPredict" : "rawPredict";
                A.path = `/projects/${this.projectId}/locations/${this.region}/publishers/anthropic/models/${Q}:${G}`
            }
            if (A.path === "/v1/messages/count_tokens" || A.path == "/v1/messages/count_tokens?beta=true" && A.method === "post") {
                if (!this.projectId) throw Error("No projectId was given and it could not be resolved from credentials. The client should be instantiated with the `projectId` option or the `ANTHROPIC_VERTEX_PROJECT_ID` environment variable should be set.");
                A.path = `/projects/${this.projectId}/locations/${this.region}/publishers/anthropic/models/count-tokens:rawPredict`
            }
            return super.buildRequest(A)
        }
    }
});
