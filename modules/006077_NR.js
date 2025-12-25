async function NR(A, Q) {
    var B, G;
    try {
        return await m30(A, Q)
    } catch (Z) {
        if (Z instanceof BWA || Z instanceof ZWA) return await ((B = A.invalidateCredentials) === null || B === void 0 ? void 0 : B.call(A, "all")), await m30(A, Q);
        else if (Z instanceof GWA) return await ((G = A.invalidateCredentials) === null || G === void 0 ? void 0 : G.call(A, "tokens")), await m30(A, Q);
        throw Z
    }
}
