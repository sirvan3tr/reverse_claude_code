function OU3(A) {
    let Q = A.request,
        B = Ku(Q),
        G = B === null || B === void 0 ? void 0 : B.shouldDeserialize,
        Z;
    if (G === void 0) Z = !0;
    else if (typeof G === "boolean") Z = G;
    else Z = G(A);
    return Z
}
