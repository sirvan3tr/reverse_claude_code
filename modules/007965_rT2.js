var rT2 = (A, Q) => {
    if (Q.pipeStrategy === "input") return i4(A.in._def, Q);
    else if (Q.pipeStrategy === "output") return i4(A.out._def, Q);
    let B = i4(A.in._def, {
            ...Q,
            currentPath: [...Q.currentPath, "allOf", "0"]
        }),
        G = i4(A.out._def, {
            ...Q,
            currentPath: [...Q.currentPath, "allOf", B ? "1" : "0"]
        });
    return {
        allOf: [B, G].filter((Z) => Z !== void 0)
    }
};
