class w30 {
    constructor(A) {
        this._client = A
    }
    async * callToolStream(A, Q = A$, B) {
        var G;
        let Z = this._client,
            Y = {
                ...B,
                task: (G = B === null || B === void 0 ? void 0 : B.task) !== null && G !== void 0 ? G : Z.isToolTask(A.name) ? {} : void 0
            },
            J = Z.requestStream({
                method: "tools/call",
                params: A
            }, Q, Y),
            X = Z.getToolOutputValidator(A.name);
        for await (let I of J) {
            if (I.type === "result" && X) {
                let W = I.result;
                if (!W.structuredContent && !W.isError) {
                    yield {
                        type: "error",
                        error: new w9(E4.InvalidRequest, `Tool ${A.name} has an output schema but did not return structured content`)
                    };
                    return
                }
                if (W.structuredContent) try {
                    let K = X(W.structuredContent);
                    if (!K.valid) {
                        yield {
                            type: "error",
                            error: new w9(E4.InvalidParams, `Structured content does not match the tool's output schema: ${K.errorMessage}`)
                        };
                        return
                    }
                } catch (K) {
                    if (K instanceof w9) {
                        yield {
                            type: "error",
                            error: K
                        };
                        return
                    }
                    yield {
                        type: "error",
                        error: new w9(E4.InvalidParams, `Failed to validate structured content: ${K instanceof Error?K.message:String(K)}`)
                    };
                    return
                }
            }
            yield I
        }
    }
    async getTask(A, Q) {
        return this._client.getTask({
            taskId: A
        }, Q)
    }
    async getTaskResult(A, Q, B) {
        return this._client.getTaskResult({
            taskId: A
        }, Q, B)
    }
    async listTasks(A, Q) {
        return this._client.listTasks(A ? {
            cursor: A
        } : void 0, Q)
    }
    async cancelTask(A, Q) {
        return this._client.cancelTask({
            taskId: A
        }, Q)
    }
    requestStream(A, Q, B) {
        return this._client.requestStream(A, Q, B)
    }
}
