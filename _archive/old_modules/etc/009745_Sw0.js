class Sw0 {
    constructor(A) {
        this._server = A
    }
    requestStream(A, Q, B) {
        return this._server.requestStream(A, Q, B)
    }
    async getTask(A, Q) {
        return this._server.getTask({
            taskId: A
        }, Q)
    }
    async getTaskResult(A, Q, B) {
        return this._server.getTaskResult({
            taskId: A
        }, Q, B)
    }
    async listTasks(A, Q) {
        return this._server.listTasks(A ? {
            cursor: A
        } : void 0, Q)
    }
    async cancelTask(A, Q) {
        return this._server.cancelTask({
            taskId: A
        }, Q)
    }
}
