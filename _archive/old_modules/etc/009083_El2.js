function El2({
    placeholder: A,
    value: Q,
    showCursor: B,
    focus: G,
    terminalFocus: Z = !0
}) {
    let Y = void 0;
    if (A) {
        if (Y = V1.dim(A), B && G && Z) Y = A.length > 0 ? V1.inverse(A[0]) + V1.dim(A.slice(1)) : V1.inverse(" ")
    }
    let J = Q.length === 0 && Boolean(A);
    return {
        renderedPlaceholder: Y,
        showPlaceholder: J
    }
}
