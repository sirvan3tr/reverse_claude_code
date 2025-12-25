async function tY2(A, Q) {
    let B = await A();
    if (B.queuedCommands.length === 0) return [];
    let G = [...B.queuedCommands];
    Q((Z) => ({
        ...Z,
        queuedCommands: []
    }));
    for (let Z of G) HSA("dequeue");
    return G
}

