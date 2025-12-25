function eT2(A, Q) {
    if (A.rest) return {
        type: "array",
        minItems: A.items.length,
        items: A.items.map((B, G) => i4(B._def, {
            ...Q,
            currentPath: [...Q.currentPath, "items", `${G}`]
        })).reduce((B, G) => G === void 0 ? B : [...B, G], []),
        additionalItems: i4(A.rest._def, {
            ...Q,
            currentPath: [...Q.currentPath, "additionalItems"]
        })
    };
    else return {
        type: "array",
        minItems: A.items.length,
        maxItems: A.items.length,
        items: A.items.map((B, G) => i4(B._def, {
            ...Q,
            currentPath: [...Q.currentPath, "items", `${G}`]
        })).reduce((B, G) => G === void 0 ? B : [...B, G], [])
    }
}
