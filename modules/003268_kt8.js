function kt8(A, Q, B, G) {
    for (let Z of Q) {
        A.handleInput(Z.sequence);
        let Y = new JeA(Z);
        A.internal_eventEmitter.emit("input", Y)
    }
}
