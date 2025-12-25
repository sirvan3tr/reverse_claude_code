var aeB = O(() => {
    P60();
    nH();
    U30();
    AjA();
    neB();
    I81 = class I81 extends qjA {
        constructor(A, Q) {
            var B, G;
            super(Q);
            this._clientInfo = A, this._cachedToolOutputValidators = new Map, this._cachedKnownTaskTools = new Set, this._cachedRequiredTaskTools = new Set, this._capabilities = (B = Q === null || Q === void 0 ? void 0 : Q.capabilities) !== null && B !== void 0 ? B : {}, this._jsonSchemaValidator = (G = Q === null || Q === void 0 ? void 0 : Q.jsonSchemaValidator) !== null && G !== void 0 ? G : new HTA
        }
        get experimental() {
            if (!this._experimental) this._experimental = {
                tasks: new w30(this)
            };
            return this._experimental
        }
        registerCapabilities(A) {
            if (this.transport) throw Error("Cannot register capabilities after connecting to transport");
            this._capabilities = d41(this._capabilities, A)
        }
        setRequestHandler(A, Q) {
            var B, G, Z;
            let Y = wIA(A),
                J = Y === null || Y === void 0 ? void 0 : Y.method;
            if (!J) throw Error("Schema is missing a method literal");
            let X;
            if (Ha(J)) {
                let W = J,
                    K = (B = W._zod) === null || B === void 0 ? void 0 : B.def;
                X = (G = K === null || K === void 0 ? void 0 : K.value) !== null && G !== void 0 ? G : W.value
            } else {
                let W = J,
                    K = W._def;
                X = (Z = K === null || K === void 0 ? void 0 : K.value) !== null && Z !== void 0 ? Z : W.value
            }
            if (typeof X !== "string") throw Error("Schema method literal must be a string");
            let I = X;
            if (I === "elicitation/create") {
                let W = async (K, V) => {
                    var H, D, F;
                    let E = eC(b41, K);
                    if (!E.success) {
                        let b = E.error instanceof Error ? E.error.message : String(E.error);
                        throw new w9(E4.InvalidParams, `Invalid elicitation request: ${b}`)
                    }
                    let {
                        params: z
                    } = E.data, $ = (H = z.mode) !== null && H !== void 0 ? H : "form", {
                        supportsFormMode: L,
                        supportsUrlMode: N
                    } = Fr3(this._capabilities.elicitation);
                    if ($ === "form" && !L) throw new w9(E4.InvalidParams, "Client does not support form-mode elicitation requests");
                    if ($ === "url" && !N) throw new w9(E4.InvalidParams, "Client does not support URL-mode elicitation requests");
                    let M = await Promise.resolve(Q(K, V));
                    if (z.task) {
                        let b = eC(lu, M);
                        if (!b.success) {
                            let S = b.error instanceof Error ? b.error.message : String(b.error);
                            throw new w9(E4.InvalidParams, `Invalid task creation result: ${S}`)
                        }
                        return b.data
                    }
                    let R = eC(_IA, M);
                    if (!R.success) {
                        let b = R.error instanceof Error ? R.error.message : String(R.error);
                        throw new w9(E4.InvalidParams, `Invalid elicitation result: ${b}`)
                    }
                    let j = R.data,
                        P = $ === "form" ? z.requestedSchema : void 0;
                    if ($ === "form" && j.action === "accept" && j.content && P) {
                        if ((F = (D = this._capabilities.elicitation) === null || D === void 0 ? void 0 : D.form) === null || F === void 0 ? void 0 : F.applyDefaults) try {
                            X81(P, j.content)
                        } catch (b) {}
                    }
                    return j
                };
                return super.setRequestHandler(A, W)
            }
            if (I === "sampling/createMessage") {
                let W = async (K, V) => {
                    let H = eC(A60, K);
                    if (!H.success) {
                        let z = H.error instanceof Error ? H.error.message : String(H.error);
                        throw new w9(E4.InvalidParams, `Invalid sampling request: ${z}`)
                    }
                    let {
                        params: D
                    } = H.data, F = await Promise.resolve(Q(K, V));
                    if (D.task) {
                        let z = eC(lu, F);
                        if (!z.success) {
                            let $ = z.error instanceof Error ? z.error.message : String(z.error);
                            throw new w9(E4.InvalidParams, `Invalid task creation result: ${$}`)
                        }
                        return z.data
                    }
                    let E = eC(UjA, F);
                    if (!E.success) {
                        let z = E.error instanceof Error ? E.error.message : String(E.error);
                        throw new w9(E4.InvalidParams, `Invalid sampling result: ${z}`)
                    }
                    return E.data
                };
                return super.setRequestHandler(A, W)
            }
            return super.setRequestHandler(A, Q)
        }
        assertCapability(A, Q) {
            var B;
            if (!((B = this._serverCapabilities) === null || B === void 0 ? void 0 : B[A])) throw Error(`Server does not support ${A} (required for ${Q})`)
        }
        async connect(A, Q) {
            if (await super.connect(A), A.sessionId !== void 0) return;
            try {
                let B = await this.request({
                    method: "initialize",
                    params: {
                        protocolVersion: Da,
                        capabilities: this._capabilities,
                        clientInfo: this._clientInfo
                    }
                }, c40, Q);
                if (B === void 0) throw Error(`Server sent invalid initialize result: ${B}`);
                if (!O41.includes(B.protocolVersion)) throw Error(`Server's protocol version is not supported: ${B.protocolVersion}`);
                if (this._serverCapabilities = B.capabilities, this._serverVersion = B.serverInfo, A.setProtocolVersion) A.setProtocolVersion(B.protocolVersion);
                this._instructions = B.instructions, await this.notification({
                    method: "notifications/initialized"
                })
            } catch (B) {
                throw this.close(), B
            }
        }
        getServerCapabilities() {
            return this._serverCapabilities
        }
        getServerVersion() {
            return this._serverVersion
        }
        getInstructions() {
            return this._instructions
        }
        assertCapabilityForMethod(A) {
            var Q, B, G, Z, Y;
            switch (A) {
                case "logging/setLevel":
                    if (!((Q = this._serverCapabilities) === null || Q === void 0 ? void 0 : Q.logging)) throw Error(`Server does not support logging (required for ${A})`);
                    break;
                case "prompts/get":
                case "prompts/list":
                    if (!((B = this._serverCapabilities) === null || B === void 0 ? void 0 : B.prompts)) throw Error(`Server does not support prompts (required for ${A})`);
                    break;
                case "resources/list":
                case "resources/templates/list":
                case "resources/read":
                case "resources/subscribe":
                case "resources/unsubscribe":
                    if (!((G = this._serverCapabilities) === null || G === void 0 ? void 0 : G.resources)) throw Error(`Server does not support resources (required for ${A})`);
                    if (A === "resources/subscribe" && !this._serverCapabilities.resources.subscribe) throw Error(`Server does not support resource subscriptions (required for ${A})`);
                    break;
                case "tools/call":
                case "tools/list":
                    if (!((Z = this._serverCapabilities) === null || Z === void 0 ? void 0 : Z.tools)) throw Error(`Server does not support tools (required for ${A})`);
                    break;
                case "completion/complete":
                    if (!((Y = this._serverCapabilities) === null || Y === void 0 ? void 0 : Y.completions)) throw Error(`Server does not support completions (required for ${A})`);
                    break;
                case "initialize":
                    break;
                case "ping":
                    break
            }
        }
        assertNotificationCapability(A) {
            var Q;
            switch (A) {
                case "notifications/roots/list_changed":
                    if (!((Q = this._capabilities.roots) === null || Q === void 0 ? void 0 : Q.listChanged)) throw Error(`Client does not support roots list changed notifications (required for ${A})`);
                    break;
                case "notifications/initialized":
                    break;
                case "notifications/cancelled":
                    break;
                case "notifications/progress":
                    break
            }
        }
        assertRequestHandlerCapability(A) {
            if (!this._capabilities) return;
            switch (A) {
                case "sampling/createMessage":
                    if (!this._capabilities.sampling) throw Error(`Client does not support sampling capability (required for ${A})`);
                    break;
                case "elicitation/create":
                    if (!this._capabilities.elicitation) throw Error(`Client does not support elicitation capability (required for ${A})`);
                    break;
                case "roots/list":
                    if (!this._capabilities.roots) throw Error(`Client does not support roots capability (required for ${A})`);
                    break;
                case "tasks/get":
                case "tasks/list":
                case "tasks/result":
                case "tasks/cancel":
                    if (!this._capabilities.tasks) throw Error(`Client does not support tasks capability (required for ${A})`);
                    break;
                case "ping":
                    break
            }
        }
        assertTaskCapability(A) {
            var Q, B;
            Y81((B = (Q = this._serverCapabilities) === null || Q === void 0 ? void 0 : Q.tasks) === null || B === void 0 ? void 0 : B.requests, A, "Server")
        }
        assertTaskHandlerCapability(A) {
            var Q;
            if (!this._capabilities) return;
            J81((Q = this._capabilities.tasks) === null || Q === void 0 ? void 0 : Q.requests, A, "Client")
        }
        async ping(A) {
            return this.request({
                method: "ping"
            }, cu, A)
        }
        async complete(A, Q) {
            return this.request({
                method: "completion/complete",
                params: A
            }, B60, Q)
        }
        async setLoggingLevel(A, Q) {
            return this.request({
                method: "logging/setLevel",
                params: {
                    level: A
                }
            }, cu, Q)
        }
        async getPrompt(A, Q) {
            return this.request({
                method: "prompts/get",
                params: A
            }, t40, Q)
        }
        async listPrompts(A, Q) {
            return this.request({
                method: "prompts/list",
                params: A
            }, EjA, Q)
        }
        async listResources(A, Q) {
            return this.request({
                method: "resources/list",
                params: A
            }, $BA, Q)
        }
        async listResourceTemplates(A, Q) {
            return this.request({
                method: "resources/templates/list",
                params: A
            }, i40, Q)
        }
        async readResource(A, Q) {
            return this.request({
                method: "resources/read",
                params: A
            }, UBA, Q)
        }
        async subscribeResource(A, Q) {
            return this.request({
                method: "resources/subscribe",
                params: A
            }, cu, Q)
        }
        async unsubscribeResource(A, Q) {
            return this.request({
                method: "resources/unsubscribe",
                params: A
            }, cu, Q)
        }
        async callTool(A, Q = A$, B) {
            if (this.isToolTaskRequired(A.name)) throw new w9(E4.InvalidRequest, `Tool "${A.name}" requires task-based execution. Use client.experimental.tasks.callToolStream() instead.`);
            let G = await this.request({
                    method: "tools/call",
                    params: A
                }, Q, B),
                Z = this.getToolOutputValidator(A.name);
            if (Z) {
                if (!G.structuredContent && !G.isError) throw new w9(E4.InvalidRequest, `Tool ${A.name} has an output schema but did not return structured content`);
                if (G.structuredContent) try {
                    let Y = Z(G.structuredContent);
                    if (!Y.valid) throw new w9(E4.InvalidParams, `Structured content does not match the tool's output schema: ${Y.errorMessage}`)
                } catch (Y) {
                    if (Y instanceof w9) throw Y;
                    throw new w9(E4.InvalidParams, `Failed to validate structured content: ${Y instanceof Error?Y.message:String(Y)}`)
                }
            }
            return G
        }
        isToolTask(A) {
            var Q, B, G, Z;
            if (!((Z = (G = (B = (Q = this._serverCapabilities) === null || Q === void 0 ? void 0 : Q.tasks) === null || B === void 0 ? void 0 : B.requests) === null || G === void 0 ? void 0 : G.tools) === null || Z === void 0 ? void 0 : Z.call)) return !1;
            return this._cachedKnownTaskTools.has(A)
        }
        isToolTaskRequired(A) {
            return this._cachedRequiredTaskTools.has(A)
        }
        cacheToolMetadata(A) {
            var Q;
            this._cachedToolOutputValidators.clear(), this._cachedKnownTaskTools.clear(), this._cachedRequiredTaskTools.clear();
            for (let B of A) {
                if (B.outputSchema) {
                    let Z = this._jsonSchemaValidator.getValidator(B.outputSchema);
                    this._cachedToolOutputValidators.set(B.name, Z)
                }
                let G = (Q = B.execution) === null || Q === void 0 ? void 0 : Q.taskSupport;
                if (G === "required" || G === "optional") this._cachedKnownTaskTools.add(B.name);
                if (G === "required") this._cachedRequiredTaskTools.add(B.name)
            }
        }
        getToolOutputValidator(A) {
            return this._cachedToolOutputValidators.get(A)
        }
        async listTools(A, Q) {
            let B = await this.request({
                method: "tools/list",
                params: A
            }, CjA, Q);
            return this.cacheToolMetadata(B.tools), B
        }
        async sendRootsListChanged() {
            return this.notification({
                method: "notifications/roots/list_changed"
            })
        }
    }
});
