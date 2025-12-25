function TWB(A, Q = "") {
    let B = Q === null,
        G = B ? "" : _t8(Q),
        Z = A._tokenizer ?? IYA(),
        Y = B ? Z.flush() : Z.feed(G),
        J = [],
        X = A.mode === "IN_PASTE",
        I = A.pasteBuffer;
    for (let K of Y)
        if (K.type === "sequence")
            if (K.value === oJB) X = !0, I = "";
            else if (K.value === rJB) {
        if (I) J.push(RWB(I));
        X = !1, I = ""
    } else if (X) I += K.value;
    else J.push(_WB(K.value));
    else if (K.type === "text")
        if (X) I += K.value;
        else J.push(_WB(K.value));
    if (B && X && I) J.push(RWB(I)), X = !1, I = "";
    let W = {
        mode: X ? "IN_PASTE" : "NORMAL",
        incomplete: Z.buffer(),
        pasteBuffer: I,
        _tokenizer: Z
    };
    return [J, W]
}

