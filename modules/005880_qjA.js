class qjA {
    constructor(A) {
        if (this._options = A, this._requestMessageId = 0, this._requestHandlers = new Map, this._requestHandlerAbortControllers = new Map, this._notificationHandlers = new Map, this._responseHandlers = new Map, this._progressHandlers = new Map, this._timeoutInfo = new Map, this._pendingDebouncedNotifications = new Set, this._taskProgressTokens = new Map, this._requestResolvers = new Map, this.setNotificationHandler(_41, (Q) => {
                this._oncancel(Q)
            }), this.setNotificationHandler(P41, (Q) => {
                this._onprogress(Q)
            }), this.setRequestHandler(T41, (Q) => ({})), this._taskStore = A === null || A === void 0 ? void 0 : A.taskStore, this._taskMessageQueue = A === null || A === void 0 ? void 0 : A.taskMessageQueue, this._taskStore) this.setRequestHandler(S41, async (Q, B) => {
            let G = await this._taskStore.getTask(Q.params.taskId, B.sessionId);
            if (!G) throw new w9(E4.InvalidParams, "Failed to retrieve task: Task not found");
            return {
                ...G
            }
        }), this.setRequestHandler(y41, async (Q, B) => {
            let G = async () => {
                var Z;
                let Y = Q.params.taskId;
                if (this._taskMessageQueue) {
                    let X;
                    while (X = await this._taskMessageQueue.dequeue(Y, B.sessionId)) {
                        if (X.type === "response" || X.type === "error") {
                            let I = X.message,
                                W = I.id,
                                K = this._requestResolvers.get(W);
                            if (K)
                                if (this._requestResolvers.delete(W), X.type === "response") K(I);
                                else {
                                    let V = I,
                                        H = new w9(V.error.code, V.error.message, V.error.data);
                                    K(H)
                                }
                            else {
                                let V = X.type === "response" ? "Response" : "Error";
                                this._onerror(Error(`${V} handler missing for request ${W}`))
                            }
                            continue
                        }
                        await ((Z = this._transport) === null || Z === void 0 ? void 0 : Z.send(X.message, {
                            relatedRequestId: B.requestId
                        }))
                    }
                }
                let J = await this._taskStore.getTask(Y, B.sessionId);
                if (!J) throw new w9(E4.InvalidParams, `Task not found: ${Y}`);
                if (!Fa(J.status)) return await this._waitForTaskUpdate(Y, B.signal), await G();
                if (Fa(J.status)) {
                    let X = await this._taskStore.getTaskResult(Y, B.sessionId);
                    return this._clearTaskQueue(Y), {
                        ...X,
                        _meta: {
                            ...X._meta,
                            [Gk]: {
                                taskId: Y
                            }
                        }
                    }
                }
                return await G()
            };
            return await G()
        }), this.setRequestHandler(v41, async (Q, B) => {
            var G;
            try {
                let {
                    tasks: Z,
                    nextCursor: Y
                } = await this._taskStore.listTasks((G = Q.params) === null || G === void 0 ? void 0 : G.cursor, B.sessionId);
                return {
                    tasks: Z,
                    nextCursor: Y,
                    _meta: {}
                }
            } catch (Z) {
                throw new w9(E4.InvalidParams, `Failed to list tasks: ${Z instanceof Error?Z.message:String(Z)}`)
            }
        }), this.setRequestHandler(ocB, async (Q, B) => {
            try {
                let G = await this._taskStore.getTask(Q.params.taskId, B.sessionId);
                if (!G) throw new w9(E4.InvalidParams, `Task not found: ${Q.params.taskId}`);
                if (Fa(G.status)) throw new w9(E4.InvalidParams, `Cannot cancel task in terminal status: ${G.status}`);
                await this._taskStore.updateTaskStatus(Q.params.taskId, "cancelled", "Client cancelled task execution.", B.sessionId), this._clearTaskQueue(Q.params.taskId);
                let Z = await this._taskStore.getTask(Q.params.taskId, B.sessionId);
                if (!Z) throw new w9(E4.InvalidParams, `Task not found after cancellation: ${Q.params.taskId}`);
                return {
                    _meta: {},
                    ...Z
                }
            } catch (G) {
                if (G instanceof w9) throw G;
                throw new w9(E4.InvalidRequest, `Failed to cancel task: ${G instanceof Error?G.message:String(G)}`)
            }
        })
    }
    async _oncancel(A) {
        let Q = this._requestHandlerAbortControllers.get(A.params.requestId);
        Q === null || Q === void 0 || Q.abort(A.params.reason)
    }
    _setupTimeout(A, Q, B, G, Z = !1) {
        this._timeoutInfo.set(A, {
            timeoutId: setTimeout(G, Q),
            startTime: Date.now(),
            timeout: Q,
            maxTotalTimeout: B,
            resetTimeoutOnProgress: Z,
            onTimeout: G
        })
    }
    _resetTimeout(A) {
        let Q = this._timeoutInfo.get(A);
        if (!Q) return !1;
        let B = Date.now() - Q.startTime;
        if (Q.maxTotalTimeout && B >= Q.maxTotalTimeout) throw this._timeoutInfo.delete(A), w9.fromError(E4.RequestTimeout, "Maximum total timeout exceeded", {
            maxTotalTimeout: Q.maxTotalTimeout,
            totalElapsed: B
        });
        return clearTimeout(Q.timeoutId), Q.timeoutId = setTimeout(Q.onTimeout, Q.timeout), !0
    }
    _cleanupTimeout(A) {
        let Q = this._timeoutInfo.get(A);
        if (Q) clearTimeout(Q.timeoutId), this._timeoutInfo.delete(A)
    }
    async connect(A) {
        var Q, B, G;
        this._transport = A;
        let Z = (Q = this.transport) === null || Q === void 0 ? void 0 : Q.onclose;
        this._transport.onclose = () => {
            Z === null || Z === void 0 || Z(), this._onclose()
        };
        let Y = (B = this.transport) === null || B === void 0 ? void 0 : B.onerror;
        this._transport.onerror = (X) => {
            Y === null || Y === void 0 || Y(X), this._onerror(X)
        };
        let J = (G = this._transport) === null || G === void 0 ? void 0 : G.onmessage;
        this._transport.onmessage = (X, I) => {
            if (J === null || J === void 0 || J(X, I), CBA(X) || icB(X)) this._onresponse(X);
            else if (WjA(X)) this._onrequest(X, I);
            else if (pcB(X)) this._onnotification(X);
            else this._onerror(Error(`Unknown message type: ${JSON.stringify(X)}`))
        }, await this._transport.start()
    }
    _onclose() {
        var A;
        let Q = this._responseHandlers;
        this._responseHandlers = new Map, this._progressHandlers.clear(), this._taskProgressTokens.clear(), this._pendingDebouncedNotifications.clear();
        let B = w9.fromError(E4.ConnectionClosed, "Connection closed");
        this._transport = void 0, (A = this.onclose) === null || A === void 0 || A.call(this);
        for (let G of Q.values()) G(B)
    }
    _onerror(A) {
        var Q;
        (Q = this.onerror) === null || Q === void 0 || Q.call(this, A)
    }
    _onnotification(A) {
        var Q;
        let B = (Q = this._notificationHandlers.get(A.method)) !== null && Q !== void 0 ? Q : this.fallbackNotificationHandler;
        if (B === void 0) return;
        Promise.resolve().then(() => B(A)).catch((G) => this._onerror(Error(`Uncaught error in notification handler: ${G}`)))
    }
    _onrequest(A, Q) {
        var B, G, Z, Y, J, X;
        let I = (B = this._requestHandlers.get(A.method)) !== null && B !== void 0 ? B : this.fallbackRequestHandler,
            W = this._transport,
            K = (Y = (Z = (G = A.params) === null || G === void 0 ? void 0 : G._meta) === null || Z === void 0 ? void 0 : Z[Gk]) === null || Y === void 0 ? void 0 : Y.taskId;
        if (I === void 0) {
            let E = {
                jsonrpc: "2.0",
                id: A.id,
                error: {
                    code: E4.MethodNotFound,
                    message: "Method not found"
                }
            };
            if (K && this._taskMessageQueue) this._enqueueTaskMessage(K, {
                type: "error",
                message: E,
                timestamp: Date.now()
            }, W === null || W === void 0 ? void 0 : W.sessionId).catch((z) => this._onerror(Error(`Failed to enqueue error response: ${z}`)));
            else W === null || W === void 0 || W.send(E).catch((z) => this._onerror(Error(`Failed to send an error response: ${z}`)));
            return
        }
        let V = new AbortController;
        this._requestHandlerAbortControllers.set(A.id, V);
        let H = (J = A.params) === null || J === void 0 ? void 0 : J.task,
            D = this._taskStore ? this.requestTaskStore(A, W === null || W === void 0 ? void 0 : W.sessionId) : void 0,
            F = {
                signal: V.signal,
                sessionId: W === null || W === void 0 ? void 0 : W.sessionId,
                _meta: (X = A.params) === null || X === void 0 ? void 0 : X._meta,
                sendNotification: async (E) => {
                    let z = {
                        relatedRequestId: A.id
                    };
                    if (K) z.relatedTask = {
                        taskId: K
                    };
                    await this.notification(E, z)
                },
                sendRequest: async (E, z, $) => {
                    var L, N;
                    let M = {
                        ...$,
                        relatedRequestId: A.id
                    };
                    if (K && !M.relatedTask) M.relatedTask = {
                        taskId: K
                    };
                    let R = (N = (L = M.relatedTask) === null || L === void 0 ? void 0 : L.taskId) !== null && N !== void 0 ? N : K;
                    if (R && D) await D.updateTaskStatus(R, "input_required");
                    return await this.request(E, z, M)
                },
                authInfo: Q === null || Q === void 0 ? void 0 : Q.authInfo,
                requestId: A.id,
                requestInfo: Q === null || Q === void 0 ? void 0 : Q.requestInfo,
                taskId: K,
                taskStore: D,
                taskRequestedTtl: H === null || H === void 0 ? void 0 : H.ttl,
                closeSSEStream: Q === null || Q === void 0 ? void 0 : Q.closeSSEStream,
                closeStandaloneSSEStream: Q === null || Q === void 0 ? void 0 : Q.closeStandaloneSSEStream
            };
        Promise.resolve().then(() => {
            if (H) this.assertTaskHandlerCapability(A.method)
        }).then(() => I(A, F)).then(async (E) => {
            if (V.signal.aborted) return;
            let z = {
                result: E,
                jsonrpc: "2.0",
                id: A.id
            };
            if (K && this._taskMessageQueue) await this._enqueueTaskMessage(K, {
                type: "response",
                message: z,
                timestamp: Date.now()
            }, W === null || W === void 0 ? void 0 : W.sessionId);
            else await (W === null || W === void 0 ? void 0 : W.send(z))
        }, async (E) => {
            var z;
            if (V.signal.aborted) return;
            let $ = {
                jsonrpc: "2.0",
                id: A.id,
                error: {
                    code: Number.isSafeInteger(E.code) ? E.code : E4.InternalError,
                    message: (z = E.message) !== null && z !== void 0 ? z : "Internal error",
                    ...E.data !== void 0 && {
                        data: E.data
                    }
                }
            };
            if (K && this._taskMessageQueue) await this._enqueueTaskMessage(K, {
                type: "error",
                message: $,
                timestamp: Date.now()
            }, W === null || W === void 0 ? void 0 : W.sessionId);
            else await (W === null || W === void 0 ? void 0 : W.send($))
        }).catch((E) => this._onerror(Error(`Failed to send response: ${E}`))).finally(() => {
            this._requestHandlerAbortControllers.delete(A.id)
        })
    }
    _onprogress(A) {
        let {
            progressToken: Q,
            ...B
        } = A.params, G = Number(Q), Z = this._progressHandlers.get(G);
        if (!Z) {
            this._onerror(Error(`Received a progress notification for an unknown token: ${JSON.stringify(A)}`));
            return
        }
        let Y = this._responseHandlers.get(G),
            J = this._timeoutInfo.get(G);
        if (J && Y && J.resetTimeoutOnProgress) try {
            this._resetTimeout(G)
        } catch (X) {
            this._responseHandlers.delete(G), this._progressHandlers.delete(G), this._cleanupTimeout(G), Y(X);
            return
        }
        Z(B)
    }
    _onresponse(A) {
        let Q = Number(A.id),
            B = this._requestResolvers.get(Q);
        if (B) {
            if (this._requestResolvers.delete(Q), CBA(A)) B(A);
            else {
                let Y = new w9(A.error.code, A.error.message, A.error.data);
                B(Y)
            }
            return
        }
        let G = this._responseHandlers.get(Q);
        if (G === void 0) {
            this._onerror(Error(`Received a response for an unknown message ID: ${JSON.stringify(A)}`));
            return
        }
        this._responseHandlers.delete(Q), this._cleanupTimeout(Q);
        let Z = !1;
        if (CBA(A) && A.result && typeof A.result === "object") {
            let Y = A.result;
            if (Y.task && typeof Y.task === "object") {
                let J = Y.task;
                if (typeof J.taskId === "string") Z = !0, this._taskProgressTokens.set(J.taskId, Q)
            }
        }
        if (!Z) this._progressHandlers.delete(Q);
        if (CBA(A)) G(A);
        else {
            let Y = w9.fromError(A.error.code, A.error.message, A.error.data);
            G(Y)
        }
    }
    get transport() {
        return this._transport
    }
    async close() {
        var A;
        await ((A = this._transport) === null || A === void 0 ? void 0 : A.close())
    }
    async * requestStream(A, Q, B) {
        var G, Z, Y, J;
        let {
            task: X
        } = B !== null && B !== void 0 ? B : {};
        if (!X) {
            try {
                yield {
                    type: "result",
                    result: await this.request(A, Q, B)
                }
            } catch (W) {
                yield {
                    type: "error",
                    error: W instanceof w9 ? W : new w9(E4.InternalError, String(W))
                }
            }
            return
        }
        let I;
        try {
            let W = await this.request(A, lu, B);
            if (W.task) I = W.task.taskId, yield {
                type: "taskCreated",
                task: W.task
            };
            else throw new w9(E4.InternalError, "Task creation did not return a task");
            while (!0) {
                let K = await this.getTask({
                    taskId: I
                }, B);
                if (yield {
                        type: "taskStatus",
                        task: K
                    }, Fa(K.status)) {
                    if (K.status === "completed") yield {
                        type: "result",
                        result: await this.getTaskResult({
                            taskId: I
                        }, Q, B)
                    };
                    else if (K.status === "failed") yield {
                        type: "error",
                        error: new w9(E4.InternalError, `Task ${I} failed`)
                    };
                    else if (K.status === "cancelled") yield {
                        type: "error",
                        error: new w9(E4.InternalError, `Task ${I} was cancelled`)
                    };
                    return
                }
                if (K.status === "input_required") {
                    yield {
                        type: "result",
                        result: await this.getTaskResult({
                            taskId: I
                        }, Q, B)
                    };
                    return
                }
                let V = (Y = (G = K.pollInterval) !== null && G !== void 0 ? G : (Z = this._options) === null || Z === void 0 ? void 0 : Z.defaultTaskPollInterval) !== null && Y !== void 0 ? Y : 1000;
                await new Promise((H) => setTimeout(H, V)), (J = B === null || B === void 0 ? void 0 : B.signal) === null || J === void 0 || J.throwIfAborted()
            }
        } catch (W) {
            yield {
                type: "error",
                error: W instanceof w9 ? W : new w9(E4.InternalError, String(W))
            }
        }
    }
    request(A, Q, B) {
        let {
            relatedRequestId: G,
            resumptionToken: Z,
            onresumptiontoken: Y,
            task: J,
            relatedTask: X
        } = B !== null && B !== void 0 ? B : {};
        return new Promise((I, W) => {
            var K, V, H, D, F, E, z;
            let $ = (b) => {
                W(b)
            };
            if (!this._transport) {
                $(Error("Not connected"));
                return
            }
            if (((K = this._options) === null || K === void 0 ? void 0 : K.enforceStrictCapabilities) === !0) try {
                if (this.assertCapabilityForMethod(A.method), J) this.assertTaskCapability(A.method)
            } catch (b) {
                $(b);
                return
            }(V = B === null || B === void 0 ? void 0 : B.signal) === null || V === void 0 || V.throwIfAborted();
            let L = this._requestMessageId++,
                N = {
                    ...A,
                    jsonrpc: "2.0",
                    id: L
                };
            if (B === null || B === void 0 ? void 0 : B.onprogress) this._progressHandlers.set(L, B.onprogress), N.params = {
                ...A.params,
                _meta: {
                    ...((H = A.params) === null || H === void 0 ? void 0 : H._meta) || {},
                    progressToken: L
                }
            };
            if (J) N.params = {
                ...N.params,
                task: J
            };
            if (X) N.params = {
                ...N.params,
                _meta: {
                    ...((D = N.params) === null || D === void 0 ? void 0 : D._meta) || {},
                    [Gk]: X
                }
            };
            let M = (b) => {
                var S;
                this._responseHandlers.delete(L), this._progressHandlers.delete(L), this._cleanupTimeout(L), (S = this._transport) === null || S === void 0 || S.send({
                    jsonrpc: "2.0",
                    method: "notifications/cancelled",
                    params: {
                        requestId: L,
                        reason: String(b)
                    }
                }, {
                    relatedRequestId: G,
                    resumptionToken: Z,
                    onresumptiontoken: Y
                }).catch((g) => this._onerror(Error(`Failed to send cancellation: ${g}`)));
                let u = b instanceof w9 ? b : new w9(E4.RequestTimeout, String(b));
                W(u)
            };
            this._responseHandlers.set(L, (b) => {
                var S;
                if ((S = B === null || B === void 0 ? void 0 : B.signal) === null || S === void 0 ? void 0 : S.aborted) return;
                if (b instanceof Error) return W(b);
                try {
                    let u = eC(Q, b.result);
                    if (!u.success) W(u.error);
                    else I(u.data)
                } catch (u) {
                    W(u)
                }
            }), (F = B === null || B === void 0 ? void 0 : B.signal) === null || F === void 0 || F.addEventListener("abort", () => {
                var b;
                M((b = B === null || B === void 0 ? void 0 : B.signal) === null || b === void 0 ? void 0 : b.reason)
            });
            let R = (E = B === null || B === void 0 ? void 0 : B.timeout) !== null && E !== void 0 ? E : av3,
                j = () => M(w9.fromError(E4.RequestTimeout, "Request timed out", {
                    timeout: R
                }));
            this._setupTimeout(L, R, B === null || B === void 0 ? void 0 : B.maxTotalTimeout, j, (z = B === null || B === void 0 ? void 0 : B.resetTimeoutOnProgress) !== null && z !== void 0 ? z : !1);
            let P = X === null || X === void 0 ? void 0 : X.taskId;
            if (P) {
                let b = (S) => {
                    let u = this._responseHandlers.get(L);
                    if (u) u(S);
                    else this._onerror(Error(`Response handler missing for side-channeled request ${L}`))
                };
                this._requestResolvers.set(L, b), this._enqueueTaskMessage(P, {
                    type: "request",
                    message: N,
                    timestamp: Date.now()
                }).catch((S) => {
                    this._cleanupTimeout(L), W(S)
                })
            } else this._transport.send(N, {
                relatedRequestId: G,
                resumptionToken: Z,
                onresumptiontoken: Y
            }).catch((b) => {
                this._cleanupTimeout(L), W(b)
            })
        })
    }
    async getTask(A, Q) {
        return this.request({
            method: "tasks/get",
            params: A
        }, x41, Q)
    }
    async getTaskResult(A, Q, B) {
        return this.request({
            method: "tasks/result",
            params: A
        }, Q, B)
    }
    async listTasks(A, Q) {
        return this.request({
            method: "tasks/list",
            params: A
        }, k41, Q)
    }
    async cancelTask(A, Q) {
        return this.request({
            method: "tasks/cancel",
            params: A
        }, rcB, Q)
    }
    async notification(A, Q) {
        var B, G, Z, Y, J;
        if (!this._transport) throw Error("Not connected");
        this.assertNotificationCapability(A.method);
        let X = (B = Q === null || Q === void 0 ? void 0 : Q.relatedTask) === null || B === void 0 ? void 0 : B.taskId;
        if (X) {
            let V = {
                ...A,
                jsonrpc: "2.0",
                params: {
                    ...A.params,
                    _meta: {
                        ...((G = A.params) === null || G === void 0 ? void 0 : G._meta) || {},
                        [Gk]: Q.relatedTask
                    }
                }
            };
            await this._enqueueTaskMessage(X, {
                type: "notification",
                message: V,
                timestamp: Date.now()
            });
            return
        }
        if (((Y = (Z = this._options) === null || Z === void 0 ? void 0 : Z.debouncedNotificationMethods) !== null && Y !== void 0 ? Y : []).includes(A.method) && !A.params && !(Q === null || Q === void 0 ? void 0 : Q.relatedRequestId) && !(Q === null || Q === void 0 ? void 0 : Q.relatedTask)) {
            if (this._pendingDebouncedNotifications.has(A.method)) return;
            this._pendingDebouncedNotifications.add(A.method), Promise.resolve().then(() => {
                var V, H;
                if (this._pendingDebouncedNotifications.delete(A.method), !this._transport) return;
                let D = {
                    ...A,
                    jsonrpc: "2.0"
                };
                if (Q === null || Q === void 0 ? void 0 : Q.relatedTask) D = {
                    ...D,
                    params: {
                        ...D.params,
                        _meta: {
                            ...((V = D.params) === null || V === void 0 ? void 0 : V._meta) || {},
                            [Gk]: Q.relatedTask
                        }
                    }
                };
                (H = this._transport) === null || H === void 0 || H.send(D, Q).catch((F) => this._onerror(F))
            });
            return
        }
        let K = {
            ...A,
            jsonrpc: "2.0"
        };
        if (Q === null || Q === void 0 ? void 0 : Q.relatedTask) K = {
            ...K,
            params: {
                ...K.params,
                _meta: {
                    ...((J = K.params) === null || J === void 0 ? void 0 : J._meta) || {},
                    [Gk]: Q.relatedTask
                }
            }
        };
        await this._transport.send(K, Q)
    }
    setRequestHandler(A, Q) {
        let B = j60(A);
        this.assertRequestHandlerCapability(B), this._requestHandlers.set(B, (G, Z) => {
            let Y = T60(A, G);
            return Promise.resolve(Q(Y, Z))
        })
    }
    removeRequestHandler(A) {
        this._requestHandlers.delete(A)
    }
    assertCanSetRequestHandler(A) {
        if (this._requestHandlers.has(A)) throw Error(`A request handler for ${A} already exists, which would be overridden`)
    }
    setNotificationHandler(A, Q) {
        let B = j60(A);
        this._notificationHandlers.set(B, (G) => {
            let Z = T60(A, G);
            return Promise.resolve(Q(Z))
        })
    }
    removeNotificationHandler(A) {
        this._notificationHandlers.delete(A)
    }
    _cleanupTaskProgressHandler(A) {
        let Q = this._taskProgressTokens.get(A);
        if (Q !== void 0) this._progressHandlers.delete(Q), this._taskProgressTokens.delete(A)
    }
    async _enqueueTaskMessage(A, Q, B) {
        var G;
        if (!this._taskStore || !this._taskMessageQueue) throw Error("Cannot enqueue task message: taskStore and taskMessageQueue are not configured");
        let Z = (G = this._options) === null || G === void 0 ? void 0 : G.maxTaskQueueSize;
        await this._taskMessageQueue.enqueue(A, Q, B, Z)
    }
    async _clearTaskQueue(A, Q) {
        if (this._taskMessageQueue) {
            let B = await this._taskMessageQueue.dequeueAll(A, Q);
            for (let G of B)
                if (G.type === "request" && WjA(G.message)) {
                    let Z = G.message.id,
                        Y = this._requestResolvers.get(Z);
                    if (Y) Y(new w9(E4.InternalError, "Task cancelled or completed")), this._requestResolvers.delete(Z);
                    else this._onerror(Error(`Resolver missing for request ${Z} during task ${A} cleanup`))
                }
        }
    }
    async _waitForTaskUpdate(A, Q) {
        var B, G, Z;
        let Y = (G = (B = this._options) === null || B === void 0 ? void 0 : B.defaultTaskPollInterval) !== null && G !== void 0 ? G : 1000;
        try {
            let J = await ((Z = this._taskStore) === null || Z === void 0 ? void 0 : Z.getTask(A));
            if (J === null || J === void 0 ? void 0 : J.pollInterval) Y = J.pollInterval
        } catch (J) {}
        return new Promise((J, X) => {
            if (Q.aborted) {
                X(new w9(E4.InvalidRequest, "Request cancelled"));
                return
            }
            let I = setTimeout(J, Y);
            Q.addEventListener("abort", () => {
                clearTimeout(I), X(new w9(E4.InvalidRequest, "Request cancelled"))
            }, {
                once: !0
            })
        })
    }
    requestTaskStore(A, Q) {
        let B = this._taskStore;
        if (!B) throw Error("No task store configured");
        return {
            createTask: async (G) => {
                if (!A) throw Error("No request provided");
                return await B.createTask(G, A.id, {
                    method: A.method,
                    params: A.params
                }, Q)
            },
            getTask: async (G) => {
                let Z = await B.getTask(G, Q);
                if (!Z) throw new w9(E4.InvalidParams, "Failed to retrieve task: Task not found");
                return Z
            },
            storeTaskResult: async (G, Z, Y) => {
                await B.storeTaskResult(G, Z, Y, Q);
                let J = await B.getTask(G, Q);
                if (J) {
                    let X = FjA.parse({
                        method: "notifications/tasks/status",
                        params: J
                    });
                    if (await this.notification(X), Fa(J.status)) this._cleanupTaskProgressHandler(G)
                }
            },
            getTaskResult: (G) => {
                return B.getTaskResult(G, Q)
            },
            updateTaskStatus: async (G, Z, Y) => {
                let J = await B.getTask(G, Q);
                if (!J) throw new w9(E4.InvalidParams, `Task "${G}" not found - it may have been cleaned up`);
                if (Fa(J.status)) throw new w9(E4.InvalidParams, `Cannot update task "${G}" from terminal status "${J.status}" to "${Z}". Terminal states (completed, failed, cancelled) cannot transition to other states.`);
                await B.updateTaskStatus(G, Z, Y, Q);
                let X = await B.getTask(G, Q);
                if (X) {
                    let I = FjA.parse({
                        method: "notifications/tasks/status",
                        params: X
                    });
                    if (await this.notification(I), Fa(X.status)) this._cleanupTaskProgressHandler(G)
                }
            },
            listTasks: (G) => {
                return B.listTasks(G, Q)
            }
        }
    }
}

