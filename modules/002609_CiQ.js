function CiQ(A) {
    d0((Q) => {
        if (Q.cachedDynamicConfigs?.[A] === void 0) return Q;
        return {
            ...Q,
            cachedDynamicConfigs: {
                ...Q.cachedDynamicConfigs,
                [A]: void 0
            }
        }
    })
}
