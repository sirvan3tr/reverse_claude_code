function N$(A, Q) {
    Q((B) => ({
        ...B,
        queuedCommands: [...B.queuedCommands, A]
    })), HSA("enqueue", typeof A.value === "string" ? A.value : void 0)
}
