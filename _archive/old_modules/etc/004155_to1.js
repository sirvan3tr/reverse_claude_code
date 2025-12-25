var to1 = O(() => {
    OOB();
    b01();
    _OB();
    og();
    og();
    $OA();
    g01 = class g01 extends OT {
        constructor({
            baseURL: A = h01("ANTHROPIC_FOUNDRY_BASE_URL"),
            apiKey: Q = h01("ANTHROPIC_FOUNDRY_API_KEY"),
            resource: B = h01("ANTHROPIC_FOUNDRY_RESOURCE"),
            azureADTokenProvider: G,
            dangerouslyAllowBrowser: Z,
            ...Y
        } = {}) {
            if (typeof G === "function") Z = !0;
            if (!G && !Q) throw new U2("Missing credentials. Please pass one of `apiKey` and `azureTokenProvider`, or set the `ANTHROPIC_FOUNDRY_API_KEY` environment variable.");
            if (G && Q) throw new U2("The `apiKey` and `azureADTokenProvider` arguments are mutually exclusive; only one can be passed at a time.");
            if (!A) {
                if (!B) throw new U2("Must provide one of the `baseURL` or `resource` arguments, or the `ANTHROPIC_FOUNDRY_RESOURCE` environment variable");
                A = `https://${B}.services.ai.azure.com/anthropic/`
            } else if (B) throw new U2("baseURL and resource are mutually exclusive");
            super({
                apiKey: G ?? Q,
                baseURL: A,
                ...Y,
                ...Z !== void 0 ? {
                    dangerouslyAllowBrowser: Z
                } : {}
            });
            this.resource = null, this.messages = yX3(this), this.beta = vX3(this), this.models = void 0
        }
        async authHeaders() {
            if (typeof this._options.apiKey === "function") {
                let A;
                try {
                    A = await this._options.apiKey()
                } catch (Q) {
                    if (Q instanceof U2) throw Q;
                    throw new U2(`Failed to get token from azureADTokenProvider: ${Q.message}`, {
                        cause: Q
                    })
                }
                if (typeof A !== "string" || !A) throw new U2(`Expected azureADTokenProvider function argument to return a string but it returned ${A}`);
                return so1([{
                    Authorization: `Bearer ${A}`
                }])
            }
            if (typeof this._options.apiKey === "string") return so1([{
                "x-api-key": this.apiKey
            }]);
            return
        }
        validateHeaders() {
            return
        }
    }
});
