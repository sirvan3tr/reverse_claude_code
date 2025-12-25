function LU3(A) {
    let Q, B = A.request,
        G = Ku(B),
        Z = G === null || G === void 0 ? void 0 : G.operationSpec;
    if (Z)
        if (!(G === null || G === void 0 ? void 0 : G.operationResponseGetter)) Q = Z.responses[A.status];
        else Q = G === null || G === void 0 ? void 0 : G.operationResponseGetter(Z, A);
    return Q
}

