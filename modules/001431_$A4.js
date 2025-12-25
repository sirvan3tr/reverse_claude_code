function $A4(A) {
    let Q = new Map;
    if (A.global.forcedFeatureValues) A.global.forcedFeatureValues.forEach((B, G) => Q.set(G, B));
    if (A.user.forcedFeatureValues) A.user.forcedFeatureValues.forEach((B, G) => Q.set(G, B));
    return Q
}

