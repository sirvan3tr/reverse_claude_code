async function sY2(A, Q) {
    let B = await A();
    if (B.queuedCommands.length === 0) return;
    let [G, ...Z] = B.queuedCommands;
    return Q((Y) => ({
        ...Y,
        queuedCommands: Z
    })), HSA("dequeue"), G
}
