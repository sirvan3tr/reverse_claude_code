function cx5(A) {
    let Q = 0,
        B = !1;
    for (let G = A.length - 1; G >= 0; G--) {
        let Z = A[G];
        if (Z?.type === "attachment" && Z.attachment.type === "ultramemory") {
            B = !0;
            break
        }
        if (Z?.type === "assistant") Q += pmB(Z)
    }
    return B ? Q : null
}

