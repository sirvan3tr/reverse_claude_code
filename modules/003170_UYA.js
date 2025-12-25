function UYA(A, Q, B) {
    if (XW(A, "createScreen width"), XW(Q, "createScreen height"), !Number.isInteger(A) || A < 0) A = Math.max(0, Math.floor(A) || 0);
    if (!Number.isInteger(Q) || Q < 0) Q = Math.max(0, Math.floor(Q) || 0);
    let G = Object.freeze({
            char: " ",
            styleId: B.none,
            width: 0,
            hyperlink: void 0
        }),
        Z = Object.freeze({
            char: "",
            styleId: B.none,
            width: 2,
            hyperlink: void 0
        }),
        Y = Array(A * Q).fill(G);
    return {
        width: A,
        height: Q,
        cells: Y,
        emptyCell: G,
        spacerCell: Z,
        damage: void 0
    }
}

