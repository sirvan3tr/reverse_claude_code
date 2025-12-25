var VyA, cT2 = (A, Q) => {
    let B = (A.options instanceof Map ? Array.from(A.options.values()) : A.options).map((G, Z) => i4(G._def, {
        ...Q,
        currentPath: [...Q.currentPath, "anyOf", `${Z}`]
    })).filter((G) => !!G && (!Q.strictUnions || typeof G === "object" && Object.keys(G).length > 0));
    return B.length ? {
        anyOf: B
    } : void 0
};
