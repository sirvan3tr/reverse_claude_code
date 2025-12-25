function eY2(A, Q) {
    if (A.length === 0) return;
    Q((B) => ({
        ...B,
        queuedCommands: B.queuedCommands.filter((G) => !A.some((Z) => Z.value === G.value))
    }));
    for (let B of A) HSA("remove")
}

