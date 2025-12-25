async function YG1(A, Q, B, G) {
    let Z = await B();
    if (Z.queuedCommands.length === 0) return;
    let {
        editable: Y = [],
        nonEditable: J = []
    } = rY2(Z.queuedCommands, (K) => ZG1(K.mode) ? "editable" : "nonEditable");
    if (Y.length === 0) return;
    let X = Y.map((K) => K.value),
        I = [...X, A].filter(Boolean).join(`
`),
        W = X.join(`
`).length + 1 + Q;
    for (let K of Y) HSA("popAll", typeof K.value === "string" ? K.value : void 0);
    return G((K) => ({
        ...K,
        queuedCommands: J
    })), {
        text: I,
        cursorOffset: W
    }
}
