function Z00(A) {
    let Q = A === null || A === void 0 ? void 0 : A.authorityHost;
    if (!Q && DMA) Q = process.env.AZURE_AUTHORITY_HOST;
    return Q !== null && Q !== void 0 ? Q : BMA
}

