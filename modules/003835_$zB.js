async function $zB(A) {
    if (A === null || typeof A !== "object") return;
    if (A[Symbol.asyncIterator]) {
        await A[Symbol.asyncIterator]().return?.();
        return
    }
    let Q = A.getReader(),
        B = Q.cancel();
    Q.releaseLock(), await B
}

