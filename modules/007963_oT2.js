var oT2 = (A, Q) => {
    if (Q.currentPath.toString() === Q.propertyPath?.toString()) return i4(A.innerType._def, Q);
    let B = i4(A.innerType._def, {
        ...Q,
        currentPath: [...Q.currentPath, "anyOf", "1"]
    });
    return B ? {
        anyOf: [{
            not: {}
        }, B]
    } : {}
};
