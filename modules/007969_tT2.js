function tT2(A, Q) {
    let G = {
        type: "array",
        uniqueItems: !0,
        items: i4(A.valueType._def, {
            ...Q,
            currentPath: [...Q.currentPath, "items"]
        })
    };
    if (A.minSize) y5(G, "minItems", A.minSize.value, A.minSize.message, Q);
    if (A.maxSize) y5(G, "maxItems", A.maxSize.value, A.maxSize.message, Q);
    return G
}
