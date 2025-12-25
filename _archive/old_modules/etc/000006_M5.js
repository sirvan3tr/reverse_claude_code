var M5 = (A, Q) => {
    for (var B in Q) CF1(A, B, {
        get: Q[B],
        enumerable: !0,
        configurable: !0,
        set: (G) => Q[B] = () => G
    })
};
