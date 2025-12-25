var xw0 = O(() => {
    P60();
    nH();
    U30();
    AjA();
    ikA = class ikA extends qjA {
        constructor(A, Q) {
            var B, G;
            super(Q);
            if (this._serverInfo = A, this._loggingLevels = new Map, this.LOG_LEVEL_SEVERITY = new Map($jA.options.map((Z, Y) => [Z, Y])), this.isMessageIgnored = (Z, Y) => {
                    let J = this._loggingLevels.get(Y);
                    return J ? this.LOG_LEVEL_SEVERITY.get(Z) < this.LOG_LEVEL_SEVERITY.get(J) : !1
                }, this._capabilities = (B = Q === null || Q === void 0 ? void 0 : Q.capabilities) !== null && B !== void 0 ? B : {}, this._instructions = Q === null || Q === void 0 ? void 0 : Q.instructions, this._jsonSchemaValidator = (G = Q === null || Q === void 0 ? void 0 : Q.jsonSchemaValidator) !== null && G !== void 0 ? G : new HTA, this.setRequestHandler(p40, (Z) => this._oninitialize(Z)), this.setNotificationHandler(j41, () => {
                    var Z;
                    return (Z = this.oninitialized) === null || Z === void 0 ? void 0 : Z.call(this)
                }), this._capabilities.logging) this.setRequestHandler(e40, async (Z, Y) => {
                var J;
                let X = Y.sessionId || ((J = Y.requestInfo) === null || J === void 0 ? void 0 : J.headers["mcp-session-id"]) || void 0,
                    {
                        level: I
                    } = Z.params,
                    W = $jA.safeParse(I);
                if (W.success) this._loggingLevels.set(X, W.data);
                return {}
            })
        }
        get experimental() {
            if (!this._experimental) this._experimental = {
                tasks: new Sw0(this)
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
            if (X === "tools/call") {
                let W = async (K, V) => {
                    let H = eC(wBA, K);
                    if (!H.success) {
                        let z = H.error instanceof Error ? H.error.message : String(H.error);
                        throw new w9(E4.InvalidParams, `Invalid tools/call request: ${z}`)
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
                    let E = eC(A$, F);
                    if (!E.success) {
                        let z = E.error instanceof Error ? E.error.message : String(E.error);
                        throw new w9(E4.InvalidParams, `Invalid tools/call result: ${z}`)
                    }
                    return E.data
                };
                return super.setRequestHandler(A, W)
            }
            return super.setRequestHandler(A, Q)
        }
        assertCapabilityForMethod(A) {
            var Q, B, G;
            switch (A) {
                case "sampling/createMessage":
                    if (!((Q = this._clientCapabilities) === null || Q === void 0 ? void 0 : Q.sampling)) throw Error(`Client does not support sampling (required for ${A})`);
                    break;
                case "elicitation/create":
                    if (!((B = this._clientCapabilities) === null || B === void 0 ? void 0 : B.elicitation)) throw Error(`Client does not support elicitation (required for ${A})`);
                    break;
                case "roots/list":
                    if (!((G = this._clientCapabilities) === null || G === void 0 ? void 0 : G.roots)) throw Error(`Client does not support listing roots (required for ${A})`);
                    break;
                case "ping":
                    break
            }
        }
        assertNotificationCapability(A) {
            var Q, B;
            switch (A) {
                case "notifications/message":
                    if (!this._capabilities.logging) throw Error(`Server does not support logging (required for ${A})`);
                    break;
                case "notifications/resources/updated":
                case "notifications/resources/list_changed":
                    if (!this._capabilities.resources) throw Error(`Server does not support notifying about resources (required for ${A})`);
                    break;
                case "notifications/tools/list_changed":
                    if (!this._capabilities.tools) throw Error(`Server does not support notifying of tool list changes (required for ${A})`);
                    break;
                case "notifications/prompts/list_changed":
                    if (!this._capabilities.prompts) throw Error(`Server does not support notifying of prompt list changes (required for ${A})`);
                    break;
                case "notifications/elicitation/complete":
                    if (!((B = (Q = this._clientCapabilities) === null || Q === void 0 ? void 0 : Q.elicitation) === null || B === void 0 ? void 0 : B.url)) throw Error(`Client does not support URL elicitation (required for ${A})`);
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
                case "completion/complete":
                    if (!this._capabilities.completions) throw Error(`Server does not support completions (required for ${A})`);
                    break;
                case "logging/setLevel":
                    if (!this._capabilities.logging) throw Error(`Server does not support logging (required for ${A})`);
                    break;
                case "prompts/get":
                case "prompts/list":
                    if (!this._capabilities.prompts) throw Error(`Server does not support prompts (required for ${A})`);
                    break;
                case "resources/list":
                case "resources/templates/list":
                case "resources/read":
                    if (!this._capabilities.resources) throw Error(`Server does not support resources (required for ${A})`);
                    break;
                case "tools/call":
                case "tools/list":
                    if (!this._capabilities.tools) throw Error(`Server does not support tools (required for ${A})`);
                    break;
                case "tasks/get":
                case "tasks/list":
                case "tasks/result":
                case "tasks/cancel":
                    if (!this._capabilities.tasks) throw Error(`Server does not support tasks capability (required for ${A})`);
                    break;
                case "ping":
                case "initialize":
                    break
            }
        }
        assertTaskCapability(A) {
            var Q, B;
            J81((B = (Q = this._clientCapabilities) === null || Q === void 0 ? void 0 : Q.tasks) === null || B === void 0 ? void 0 : B.requests, A, "Client")
        }
        assertTaskHandlerCapability(A) {
            var Q;
            if (!this._capabilities) return;
            Y81((Q = this._capabilities.tasks) === null || Q === void 0 ? void 0 : Q.requests, A, "Server")
        }
        async _oninitialize(A) {
            let Q = A.params.protocolVersion;
            return this._clientCapabilities = A.params.capabilities, this._clientVersion = A.params.clientInfo, {
                protocolVersion: O41.includes(Q) ? Q : Da,
                capabilities: this.getCapabilities(),
                serverInfo: this._serverInfo,
                ...this._instructions && {
                    instructions: this._instructions
                }
            }
        }
        getClientCapabilities() {
            return this._clientCapabilities
        }
        getClientVersion() {
            return this._clientVersion
        }
        getCapabilities() {
            return this._capabilities
        }
        async ping() {
            return this.request({
                method: "ping"
            }, cu)
        }
        async createMessage(A, Q) {
            var B, G;
            if (A.tools || A.toolChoice) {
                if (!((G = (B = this._clientCapabilities) === null || B === void 0 ? void 0 : B.sampling) === null || G === void 0 ? void 0 : G.tools)) throw Error("Client does not support sampling tools capability.")
            }
            if (A.messages.length > 0) {
                let Z = A.messages[A.messages.length - 1],
                    Y = Array.isArray(Z.content) ? Z.content : [Z.content],
                    J = Y.some((K) => K.type === "tool_result"),
                    X = A.messages.length > 1 ? A.messages[A.messages.length - 2] : void 0,
                    I = X ? Array.isArray(X.content) ? X.content : [X.content] : [],
                    W = I.some((K) => K.type === "tool_use");
                if (J) {
                    if (Y.some((K) => K.type !== "tool_result")) throw Error("The last message must contain only tool_result content if any is present");
                    if (!W) throw Error("tool_result blocks are not matching any tool_use from the previous message")
                }
                if (W) {
                    let K = new Set(I.filter((H) => H.type === "tool_use").map((H) => H.id)),
                        V = new Set(Y.filter((H) => H.type === "tool_result").map((H) => H.toolUseId));
                    if (K.size !== V.size || ![...K].every((H) => V.has(H))) throw Error("ids of tool_result blocks and tool_use blocks from previous message do not match")
                }
            }
            if (A.tools) return this.request({
                method: "sampling/createMessage",
                params: A
            }, Q60, Q);
            return this.request({
                method: "sampling/createMessage",
                params: A
            }, UjA, Q)
        }
        async elicitInput(A, Q) {
            var B, G, Z, Y, J;
            switch ((B = A.mode) !== null && B !== void 0 ? B : "form") {
                case "url": {
                    if (!((Z = (G = this._clientCapabilities) === null || G === void 0 ? void 0 : G.elicitation) === null || Z === void 0 ? void 0 : Z.url)) throw Error("Client does not support url elicitation.");
                    let I = A;
                    return this.request({
                        method: "elicitation/create",
                        params: I
                    }, _IA, Q)
                }
                case "form": {
                    if (!((J = (Y = this._clientCapabilities) === null || Y === void 0 ? void 0 : Y.elicitation) === null || J === void 0 ? void 0 : J.form)) throw Error("Client does not support form elicitation.");
                    let I = A.mode === "form" ? A : {
                            ...A,
                            mode: "form"
                        },
                        W = await this.request({
                            method: "elicitation/create",
                            params: I
                        }, _IA, Q);
                    if (W.action === "accept" && W.content && I.requestedSchema) try {
                        let V = this._jsonSchemaValidator.getValidator(I.requestedSchema)(W.content);
                        if (!V.valid) throw new w9(E4.InvalidParams, `Elicitation response content does not match requested schema: ${V.errorMessage}`)
                    } catch (K) {
                        if (K instanceof w9) throw K;
                        throw new w9(E4.InternalError, `Error validating elicitation response: ${K instanceof Error?K.message:String(K)}`)
                    }
                    return W
                }
            }
        }
        createElicitationCompletionNotifier(A, Q) {
            var B, G;
            if (!((G = (B = this._clientCapabilities) === null || B === void 0 ? void 0 : B.elicitation) === null || G === void 0 ? void 0 : G.url)) throw Error("Client does not support URL elicitation (required for notifications/elicitation/complete)");
            return () => this.notification({
                method: "notifications/elicitation/complete",
                params: {
                    elicitationId: A
                }
            }, Q)
        }
        async listRoots(A, Q) {
            return this.request({
                method: "roots/list",
                params: A
            }, Z60, Q)
        }
        async sendLoggingMessage(A, Q) {
            if (this._capabilities.logging) {
                if (!this.isMessageIgnored(A.level, Q)) return this.notification({
                    method: "notifications/message",
                    params: A
                })
            }
        }
        async sendResourceUpdated(A) {
            return this.notification({
                method: "notifications/resources/updated",
                params: A
            })
        }
        async sendResourceListChanged() {
            return this.notification({
                method: "notifications/resources/list_changed"
            })
        }
        async sendToolListChanged() {
            return this.notification({
                method: "notifications/tools/list_changed"
            })
        }
        async sendPromptListChanged() {
            return this.notification({
                method: "notifications/prompts/list_changed"
            })
        }
    }
});
