var ao1 = O(() => {
    og();
    $OA();
    WqB();
    zOB();
    POA();
    $OB();
    qOB();
    og();
    jX3 = new Set(["/v1/complete", "/v1/messages", "/v1/messages?beta=true"]);
    k01 = class k01 extends lG {
        constructor({
            awsRegion: A = lo1("AWS_REGION") ?? "us-east-1",
            baseURL: Q = lo1("ANTHROPIC_BEDROCK_BASE_URL") ?? `https://bedrock-runtime.${A}.amazonaws.com`,
            awsSecretKey: B = null,
            awsAccessKey: G = null,
            awsSessionToken: Z = null,
            providerChainResolver: Y = null,
            ...J
        } = {}) {
            super({
                baseURL: Q,
                ...J
            });
            this.skipAuth = !1, this.messages = TX3(this), this.completions = new Xn(this), this.beta = PX3(this), this.awsSecretKey = B, this.awsAccessKey = G, this.awsRegion = A, this.awsSessionToken = Z, this.skipAuth = J.skipAuth ?? !1, this.providerChainResolver = Y
        }
        validateHeaders() {}
        async prepareRequest(A, {
            url: Q,
            options: B
        }) {
            if (this.skipAuth) return;
            let G = this.awsRegion;
            if (!G) throw Error("Expected `awsRegion` option to be passed to the client or the `AWS_REGION` environment variable to be present");
            let Z = await IqB(A, {
                url: Q,
                regionName: G,
                awsAccessKey: this.awsAccessKey,
                awsSecretKey: this.awsSecretKey,
                awsSessionToken: this.awsSessionToken,
                fetchOptions: this.fetchOptions,
                providerChainResolver: this.providerChainResolver
            });
            A.headers = io1([Z, A.headers]).values
        }
        async buildRequest(A) {
            if (A.__streamClass = v01, S01(A.body)) A.body = {
                ...A.body
            };
            if (S01(A.body)) {
                if (!A.body.anthropic_version) A.body.anthropic_version = _X3;
                if (A.headers && !A.body.anthropic_beta) {
                    let Q = io1([A.headers]).values.get("anthropic-beta");
                    if (Q != null) A.body.anthropic_beta = Q.split(",")
                }
            }
            if (jX3.has(A.path) && A.method === "post") {
                if (!S01(A.body)) throw Error("Expected request body to be an object for post /v1/messages");
                let Q = A.body.model;
                A.body.model = void 0;
                let B = A.body.stream;
                if (A.body.stream = void 0, B) A.path = no1`/model/${Q}/invoke-with-response-stream`;
                else A.path = no1`/model/${Q}/invoke`
            }
            return super.buildRequest(A)
        }
    }
});
