function TrA(A, Q) {
    let G = b1().cachedDynamicConfigs?.[A];
    return tD8(A, Q).then((Z) => {
        d0((Y) => {
            if (Z === Y.cachedDynamicConfigs?.[A]) return Y;
            return {
                ...Y,
                cachedDynamicConfigs: {
                    ...Y.cachedDynamicConfigs,
                    [A]: Z
                }
            }
        })
    }), G ?? Q
}

