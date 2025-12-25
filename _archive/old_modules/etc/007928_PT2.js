function PT2(A, Q) {
    let B = {
        type: "array"
    };
    if (A.type?._def && A.type?._def?.typeName !== IB.ZodAny) B.items = i4(A.type._def, {
        ...Q,
        currentPath: [...Q.currentPath, "items"]
    });
    if (A.minLength) y5(B, "minItems", A.minLength.value, A.minLength.message, Q);
    if (A.maxLength) y5(B, "maxItems", A.maxLength.value, A.maxLength.message, Q);
    if (A.exactLength) y5(B, "minItems", A.exactLength.value, A.exactLength.message, Q), y5(B, "maxItems", A.exactLength.value, A.exactLength.message, Q);
    return B
}
