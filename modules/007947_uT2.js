function uT2(A, Q) {
    if (Q.mapStrategy === "record") return bJ1(A, Q);
    let B = i4(A.keyType._def, {
            ...Q,
            currentPath: [...Q.currentPath, "items", "items", "0"]
        }) || {},
        G = i4(A.valueType._def, {
            ...Q,
            currentPath: [...Q.currentPath, "items", "items", "1"]
        }) || {};
    return {
        type: "array",
        maxItems: 125,
        items: {
            type: "array",
            items: [B, G],
            minItems: 2,
            maxItems: 2
        }
    }
}
