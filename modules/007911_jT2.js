var jT2 = (A) => {
    let Q = _T2(A),
        B = Q.name !== void 0 ? [...Q.basePath, Q.definitionPath, Q.name] : Q.basePath;
    return {
        ...Q,
        currentPath: B,
        propertyPath: void 0,
        seen: new Map(Object.entries(Q.definitions).map(([G, Z]) => [Z._def, {
            def: Z._def,
            path: [...Q.basePath, Q.definitionPath, G],
            jsonSchema: void 0
        }]))
    }
};
